// Hoja de contacto: saca fotogramas de uno o varios estilos y los une en una imagen.
// Uso: node hoja.mjs clave[,clave] [--t 0,40,80,115] [--escala 0.4] [--props archivo.json] [--sal out/hoja]
import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import {existsSync, mkdirSync, readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const [claves, ...r] = process.argv.slice(2);
const op = (n, d) => { const i = r.indexOf(`--${n}`); return i < 0 ? d : r[i + 1]; };
const escala = +op('escala', 0.4), sal = op('sal', 'out/hoja');
const inputProps = op('props') ? JSON.parse(readFileSync(op('props'), 'utf8')) : {};
const local = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell';
const browserExecutable = existsSync(local) ? local : undefined;
const chromiumOptions = {gl: process.env.REMOTION_GL ?? 'swangle'};
mkdirSync(sal, {recursive: true});
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const puppeteerInstance = await openBrowser('chrome', {browserExecutable, chromiumOptions});
const comps = await getCompositions(serveUrl, {inputProps, puppeteerInstance, browserExecutable, chromiumOptions});
const pedidas = claves === 'todos' ? comps.filter((c) => !['muestrario', 'seguidos', 'guion'].includes(c.id) && !c.id.endsWith('-h')).map((c) => c.id) : claves.split(',');
const tareas = pedidas.flatMap((id) => {
  const composition = comps.find((c) => c.id === id);
  if (!composition) throw new Error(`No existe "${id}". Hay: ${comps.map((c) => c.id).join(', ')}`);
  const ts = op('t') ? op('t').split(',').map(Number) : [0, 0.5, 0.97].map((p) => Math.floor(composition.durationInFrames * p));
  return ts.map((frame) => ({composition, frame, output: `${sal}/${id}-${String(frame).padStart(4, '0')}.png`}));
});
const cola = [...tareas];
await Promise.all(Array.from({length: 4}, async () => {
  for (let q; (q = cola.shift());) {
    try { await renderStill({...q, serveUrl, inputProps, scale: escala, puppeteerInstance, browserExecutable, chromiumOptions, timeoutInMilliseconds: 90000}); }
    catch (e) { console.error(`FALLA ${q.composition.id} @${q.frame}: ${String(e).slice(0, 600)}`); process.exitCode = 1; }
  }
}));
await puppeteerInstance.close({silent: true});
for (const id of pedidas) {
  const fs = tareas.filter((q) => q.composition.id === id && existsSync(q.output));
  if (!fs.length) continue;
  try { execFileSync('ffmpeg', ['-v', 'error', '-y', ...fs.flatMap((q) => ['-i', q.output]), ...(fs.length > 1 ? ['-filter_complex', `hstack=${fs.length}`] : []), '-q:v', '2', '-frames:v', '1', `${sal}/${id}.jpg`]); console.log(`${sal}/${id}.jpg`); }
  catch { console.log(`Sin ffmpeg: mira los PNG de ${sal}/`); }
}
