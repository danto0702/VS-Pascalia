// Revisión rápida: node fotogramas.mjs Vertical 0.25 0,2.5,5 out/hoja   (tiempos en segundos)
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {existsSync, mkdirSync} from 'node:fs';
import path from 'node:path';

const [id, escala, tiempos, dir] = process.argv.slice(2);
const local = '/opt/pw-browsers/chromium_headless_shell';
const browserExecutable = existsSync(local) ? local : undefined;
mkdirSync(dir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id, puppeteerInstance});
const cola = tiempos.split(',').map((t, i) => [i, Math.min(composition.durationInFrames - 1, Math.round(Number(t) * composition.fps))]);
await Promise.all(Array.from({length: 4}, async () => {
  for (let x; (x = cola.shift());) {
    await renderStill({composition, serveUrl, puppeteerInstance, frame: x[1], scale: Number(escala), imageFormat: 'jpeg', output: `${dir}/${String(x[0]).padStart(3, '0')}.jpeg`});
  }
}));
await puppeteerInstance.close({silent: true});
