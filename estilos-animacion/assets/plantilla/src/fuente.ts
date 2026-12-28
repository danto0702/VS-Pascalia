import {continueRender, delayRender} from 'remotion';
import sora from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2';
import fredoka from '@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2';
import caveat from '@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2';
import pixel from '@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2';
import anton from '@fontsource/anton/files/anton-latin-400-normal.woff2';
import serif from '@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2';
import neon from '@fontsource/tilt-neon/files/tilt-neon-latin-400-normal.woff2';
import vt from '@fontsource/vt323/files/vt323-latin-400-normal.woff2';
import mincho from '@fontsource/shippori-mincho/files/shippori-mincho-latin-700-normal.woff2';

/** Fuentes libres (OFL) empaquetadas: el render no depende de la red. */
export const F = {
  sora: 'E-Sora', fredoka: 'E-Fredoka', mano: 'E-Caveat', pixel: 'E-Pixel', anton: 'E-Anton',
  serif: 'E-Serif', neon: 'E-Neon', vt: 'E-VT', mincho: 'E-Mincho',
};
const lista: [string, string, string][] = [
  [F.sora, sora, '100 800'], [F.fredoka, fredoka, '300 700'], [F.mano, caveat, '400 700'], [F.pixel, pixel, '400'],
  [F.anton, anton, '400'], [F.serif, serif, '400'], [F.neon, neon, '400'], [F.vt, vt, '400'], [F.mincho, mincho, '700'],
];
const espera = delayRender('Cargando fuentes');
Promise.all(lista.map(([n, u, weight]) => new FontFace(n, `url(${u})`, {weight}).load().then((f) => document.fonts.add(f))))
  .then(() => continueRender(espera));

let ctx: CanvasRenderingContext2D | null = null;
/** Ancho real de un texto, para ajustarlo a su espacio en vez de adivinar. */
export const medir = (texto: string, fuente: string, peso = 400) => {
  ctx ??= document.createElement('canvas').getContext('2d')!;
  ctx.font = `${peso} 100px ${fuente}`;
  return ctx.measureText(texto).width / 100;
};
/** Tamaño de letra que hace caber el texto en `ancho`, con tope `max`. */
export const ajustar = (texto: string, fuente: string, ancho: number, max: number, peso = 400) =>
  Math.min(max, ancho / Math.max(0.01, medir(texto, fuente, peso)));
