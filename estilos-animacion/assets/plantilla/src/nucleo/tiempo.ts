import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/** Azar determinista y barato: misma entrada, mismo valor entre 0 y 1. */
export const azar = (n: number, semilla = 0) => {
  let h = Math.imul(Math.floor(n) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(Math.floor(semilla) + 0x7f4a7c15, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
};
export const semillaDe = (s = '') => [...s].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) | 0, 7);
/** Ruido suave de una dimensión, entre -1 y 1. */
export const ruido = (x: number, semilla = 0) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return (azar(i, semilla) * (1 - u) + azar(i + 1, semilla) * u) * 2 - 1;
};
export const ruido2 = (x: number, y: number, semilla = 0) => {
  const j = Math.floor(y), f = y - j, u = f * f * (3 - 2 * f);
  return ruido(x, semilla + j * 131) * (1 - u) + ruido(x, semilla + (j + 1) * 131) * u;
};

export const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mezcla = (a: number, b: number, p: number) => a + (b - a) * p;
export const rampa = (x: number, a: number, b: number, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(x, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const rebote = (x: number, desde: number, damping = 11, stiffness = 170) =>
  spring({frame: x - desde, fps: 30, config: {damping, stiffness}});
/** Baja la cadencia: 12 dibujos por segundo para papel, plastilina, tela. */
export const aPasos = (frame: number, dibujos = 12, fps = 30) => Math.floor((frame * dibujos) / fps) * (fps / dibujos);

/**
 * Lienzo común: el lado corto mide siempre 1000 y el origen está en el centro.
 * `t` va de 0 a 120 sea cual sea la duración (para la historia);
 * `frame` es el tiempo real (para ciclos y rebotes).
 */
export const useLienzo = () => {
  const frame = useCurrentFrame();
  const {width, height, fps, durationInFrames} = useVideoConfig();
  const k = 1000 / Math.min(width, height);
  return {frame, fps, width, height, k, W: width * k, H: height * k, v: height > width, t: (frame / durationInFrames) * 120,
    /** Pasa un momento de la historia (0 a 120) a cuadros reales, para los rebotes. */
    aReal: (x: number) => (x / 120) * durationInFrames};
};

/** Miles con punto y decimales con coma. Solo conserva decimales escritos a propósito (2.5), no los de un conteo en marcha. */
export const miles = (n: number) => {
  const [ent, dec] = String(Number(n.toFixed(2)) === n ? n : Math.round(n)).split('.');
  return ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec ? `,${dec}` : '');
};
/** "$" va delante; las demás unidades, detrás. */
export const conUnidad = (n: number, unidad = '') =>
  unidad === '$' ? `$${miles(n)}` : unidad === '%' ? `${miles(n)}%` : unidad ? `${miles(n)} ${unidad}` : miles(n);
/** Separa "hola *mundo*" en trozos, marcando los que son clave. */
export const trozos = (s: string) => s.split('*').map((x, i) => ({x, clave: i % 2 === 1})).filter((p) => p.x);
export const sinMarcas = (s: string) => s.replace(/\*/g, '');
