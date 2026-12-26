// Renderiza el proyecto sin abrir el editor: node render.mjs  ->  output/project.mp4
import {existsSync, rmSync, statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {createServer} from 'vite';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const salida = 'output/project.mp4';
rmSync(salida, {force: true});

const server = await createServer({server: {port: 9123}, logLevel: 'error'});
await server.listen();
const browser = await chromium.launch();
let estado = 1;
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('Error en la página:', e.message));
  page.on('console', (m) => m.type() === 'error' && console.error(m.text()));
  await page.goto(`${server.resolvedUrls.local[0]}?render`);
  // El archivo está listo cuando existe y deja de crecer.
  let previo = -1, quieto = 0;
  for (let i = 0; i < 240 && quieto < 4; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const n = existsSync(salida) ? statSync(salida).size : 0;
    quieto = n > 0 && n === previo ? quieto + 1 : 0;
    previo = n;
  }
  if (quieto >= 4) { console.log(`Listo: ${salida}`); estado = 0; }
  else console.error('No se generó el video en 2 minutos.');
} finally {
  await browser.close();
  await server.close();
}
process.exit(estado);
