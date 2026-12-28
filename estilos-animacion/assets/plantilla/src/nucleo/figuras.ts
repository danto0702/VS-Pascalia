import type {Elemento, Figura, Capa} from './tipos';

const c = (x: number, y: number, r: number, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
const r = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

/** Lienzo de 100x100, apoyadas cerca de y=92. `linea` empieza a la izquierda y termina a la derecha. */
export const FIGURAS: Record<string, Figura> = {
  moneda: {
    capas: [{d: c(50, 50, 42), t: 'a'}, {d: c(50, 50, 33), t: 'c'}, {d: 'M61 37C58 30 40 29 40 39C40 50 62 47 62 60C62 71 41 71 38 62M50 25V75', t: 'd', s: 6}],
    linea: 'M0 92C25 92 40 92 50 92C74 92 92 73 92 50C92 26 73 8 50 8C27 8 8 26 8 50C8 72 26 88 46 84C52 82 50 70 50 62L50 24C40 26 38 40 48 47C60 53 66 62 56 72C48 76 40 72 38 65C40 84 70 92 100 92',
  },
  alcancia: {
    capas: [
      {d: 'M22 70h12v20h-12ZM60 70h12v20h-12Z', t: 'f'},
      {d: 'M14 54C14 34 32 24 50 24C68 24 82 34 84 46L92 46V64L82 66C76 76 64 82 48 82C28 82 14 72 14 54Z', t: 'a'},
      {d: 'M58 26L74 12L76 33Z', t: 'f'}, {d: 'M87 46h7v18h-7Z', t: 'f'}, {d: r(36, 28, 20, 5), t: 'd'}, {d: c(72, 44, 3.6), t: 'd'},
      {d: 'M14 52C5 52 4 42 10 42C15 43 11 49 6 46', t: 'f', s: 4},
    ],
    linea: 'M0 92L24 92L24 74C14 68 11 58 14 48C4 52 2 40 9 41C14 42 12 47 14 48C20 30 36 23 54 25L74 11L76 33C80 37 83 41 84 46L93 46L93 64L82 66C79 70 75 74 71 76L71 92L59 92L59 80C50 83 42 82 35 80L35 92L100 92',
  },
  casa: {
    capas: [
      {d: r(68, 16, 10, 24), t: 'd'}, {d: r(18, 44, 64, 48), t: 'c'}, {d: 'M8 48L50 10L92 48Z', t: 'a'},
      {d: r(43, 62, 16, 30), t: 'b'}, {d: r(25, 56, 12, 13), t: 'e'}, {d: r(65, 56, 12, 13), t: 'e'},
    ],
    linea: 'M0 92L18 92L18 48L7 48L50 10L66 24L66 14L77 14L77 34L93 48L82 48L82 92L60 92L60 64L42 64L42 92L100 92',
  },
  planta: {
    capas: [
      {d: 'M50 66C50 50 50 40 50 26', t: 'b', s: 5}, {d: 'M50 50C34 52 20 42 18 26C36 24 50 34 50 50Z', t: 'b'},
      {d: 'M50 42C52 26 66 14 84 16C84 34 70 46 50 42Z', t: 'b'}, {d: 'M50 28C40 22 40 10 50 2C60 10 60 22 50 28Z', t: 'e'},
      {d: 'M28 64H72L66 92H34Z', t: 'a'}, {d: r(24, 60, 52, 9), t: 'c'},
    ],
    linea: 'M0 92L34 92L28 68L24 68L24 60L50 60L50 50C34 52 20 42 18 26C36 24 50 34 50 50L50 28C40 22 40 10 50 2C60 10 60 22 50 28L50 42C52 26 66 14 84 16C84 34 70 46 50 42L50 60L76 60L76 68L72 68L66 92L100 92',
  },
  foco: {
    capas: [
      {d: 'M50 6C30 6 16 20 16 39C16 54 32 58 35 72H65C68 58 84 54 84 39C84 20 70 6 50 6Z', t: 'a'},
      {d: 'M40 70L36 42L44 50L50 40L56 50L64 42L60 70', t: 'd', s: 3.5}, {d: r(35, 72, 30, 13), t: 'c'}, {d: 'M40 85H60L55 92H45Z', t: 'd'},
    ],
    linea: 'M0 92L44 92L38 84L62 84L62 74L38 74C36 58 16 54 16 38C16 20 30 6 50 6C70 6 84 20 84 38C84 54 64 58 62 74L62 74L58 50L50 58L42 50L40 74L62 78L58 92L100 92',
  },
  taza: {
    capas: [
      {d: 'M74 48C92 44 94 72 70 72', t: 'a', s: 7}, {d: 'M16 40H76C76 70 68 84 58 84H34C24 84 16 70 16 40Z', t: 'a'},
      {d: c(46, 40, 30, 7), t: 'c'}, {d: c(46, 40, 24, 4.6), t: 'd'}, {d: 'M34 28C28 20 40 16 34 6M48 28C42 20 54 16 48 6M62 28C56 20 68 16 62 6', t: 'e', s: 3.5}, {d: c(46, 88, 40, 4), t: 'b'},
    ],
    linea: 'M0 92L30 88C18 78 16 60 16 42C30 50 62 50 76 42C62 34 30 34 16 42C24 30 40 26 34 6C30 22 52 26 48 6C44 24 74 28 76 42C94 40 94 72 71 72C68 80 64 85 60 88L100 92',
  },
  carro: {
    capas: [
      {d: 'M4 58C4 50 12 48 22 46L34 26H66L80 46C92 48 96 52 96 62V76H4Z', t: 'a'}, {d: 'M30 46L39 32H49V46ZM54 32H63L72 46H54Z', t: 'e'},
      {d: c(26, 76, 12), t: 'd'}, {d: c(26, 76, 5), t: 'c'}, {d: c(74, 76, 12), t: 'd'}, {d: c(74, 76, 5), t: 'c'}, {d: r(90, 56, 6, 7), t: 'c'},
    ],
    linea: 'M0 88L26 88C10 88 10 65 26 65C42 65 42 88 26 88C16 88 13 82 14 76L4 76L4 58C6 50 14 48 22 46L34 26L66 26L80 46C92 48 96 54 96 64L96 76L86 76C86 60 62 60 62 76C62 92 86 92 86 76C86 84 80 88 74 88L100 88',
  },
  cohete: {
    capas: [
      {d: 'M40 76C38 88 46 90 50 99C54 90 62 88 60 76Z', t: 'e'}, {d: 'M32 48L16 68L18 80L34 70ZM68 48L84 68L82 80L66 70Z', t: 'b'},
      {d: 'M50 2C66 14 70 32 70 48C70 60 66 70 62 78H38C34 70 30 60 30 48C30 32 34 14 50 2Z', t: 'c'}, {d: 'M50 2C59 9 64 17 67 27H33C36 17 41 9 50 2Z', t: 'a'},
      {d: c(50, 44, 10), t: 'd'}, {d: c(50, 44, 6.4), t: 'e'},
    ],
    linea: 'M0 92C20 92 40 98 42 78L38 78L34 70L18 80L16 68L31 50C30 30 36 12 50 2C64 12 70 30 69 50L84 68L82 80L66 70L62 78L50 78L50 54C36 54 36 34 50 34C64 34 64 54 50 54L50 78L58 78C60 98 80 92 100 92',
  },
  corazon: {
    capas: [{d: 'M50 90C20 68 6 50 6 32C6 8 38 4 50 26C62 4 94 8 94 32C94 50 80 68 50 90Z', t: 'a'}, {d: 'M20 36C20 26 26 20 34 21', t: 'c', s: 6}],
    linea: 'M0 92C20 92 40 92 50 90C20 68 6 50 6 32C6 8 38 4 50 26C62 4 94 8 94 32C94 50 80 68 50 90C60 92 80 92 100 92',
  },
  arbol: {
    capas: [
      {d: 'M44 92L46 56H54L57 92Z', t: 'd'}, {d: c(30, 48, 21), t: 'b'}, {d: c(70, 48, 21), t: 'b'}, {d: c(50, 30, 26), t: 'b'}, {d: c(50, 52, 18), t: 'b'},
      {d: c(36, 36, 5), t: 'a'}, {d: c(64, 32, 5), t: 'a'}, {d: c(52, 54, 5), t: 'a'}, {d: c(76, 52, 4.5), t: 'a'}, {d: c(25, 54, 4.5), t: 'a'},
    ],
    linea: 'M0 92L42 92C46 82 46 74 45 68C30 76 8 68 10 48C10 36 18 28 26 27C28 12 40 4 50 4C62 4 72 12 74 27C84 28 92 38 90 50C90 66 70 76 55 68C54 76 54 82 58 92L100 92',
  },
  estrella: {
    capas: [{d: 'M50 6L63 36L96 39L71 60L79 92L50 75L21 92L29 60L4 39L37 36Z', t: 'a'}, {d: c(41, 52, 3.4), t: 'd'}, {d: c(59, 52, 3.4), t: 'd'}, {d: 'M43 60C46 65 54 65 57 60', t: 'd', s: 3}],
    linea: 'M0 92L21 92L29 60L4 39L37 36L50 6L63 36L96 39L71 60L79 92L50 75L21 92L100 92',
  },
  libro: {
    capas: [
      {d: 'M6 22L50 30L94 22V84L50 92L6 84Z', t: 'a'}, {d: 'M12 16C26 14 40 18 50 26V84C40 76 26 74 12 76ZM88 16C74 14 60 18 50 26V84C60 76 74 74 88 76Z', t: 'c'},
      {d: 'M20 30C28 29 36 31 42 35M20 42C28 41 36 43 42 47M20 54C28 53 36 55 42 59M80 30C72 29 64 31 58 35M80 42C72 41 64 43 58 47M80 54C72 53 64 55 58 59', t: 'd', s: 2.6},
    ],
    linea: 'M0 92L50 92L6 84L6 22L12 22L12 16C26 14 40 18 50 26L50 84C40 76 26 74 12 76L12 22L12 76C26 74 40 76 50 84C60 76 74 74 88 76L88 16C74 14 60 18 50 26L50 84L50 92L94 84L94 22L94 84L50 92L100 92',
  },
  reloj: {
    capas: [{d: c(50, 50, 43), t: 'a'}, {d: c(50, 50, 34), t: 'c'}, {d: 'M50 50V26M50 50L66 58', t: 'd', s: 6}, {d: 'M50 19v4M50 77v4M19 50h4M77 50h4', t: 'd', s: 4}, {d: c(50, 50, 5), t: 'e'}],
    linea: 'M0 93L50 93C26 93 7 74 7 50C7 26 26 7 50 7C74 7 93 26 93 50C93 74 74 93 50 93C54 80 40 66 50 50L50 24L50 50L68 60L50 50C44 66 56 82 60 93L100 93',
  },
  planeta: {
    capas: [{d: c(50, 50, 30), t: 'a'}, {d: 'M22 40C36 46 62 46 78 40L80 48C62 55 38 55 20 49ZM26 64C40 70 60 70 74 64L68 73C56 78 44 78 32 73Z', t: 'b'}, {d: 'M23 58C-6 76 6 78 40 66C76 54 106 34 92 30C88 29 82 31 76 34', t: 'c', s: 6}],
    linea: 'M0 92C20 92 40 88 34 76C14 64 16 28 40 21C62 14 82 32 80 54C78 76 50 88 34 76C4 88 -4 78 22 60C50 44 100 20 94 34C90 48 60 62 36 70C50 90 80 92 100 92',
  },
  persona: {
    capas: [{d: 'M14 92C14 68 28 58 50 58C72 58 86 68 86 92Z', t: 'a'}, {d: r(43, 48, 14, 16), t: 'c'}, {d: c(50, 34, 20), t: 'c'}, {d: 'M28 36C24 10 42 6 54 8C70 8 76 22 72 36C68 26 58 22 48 24C38 24 32 28 28 36Z', t: 'd'}, {d: c(43, 38, 2.6), t: 'd'}, {d: c(58, 38, 2.6), t: 'd'}, {d: 'M45 46C48 49 53 49 56 46', t: 'd', s: 2.4}],
    linea: 'M0 92L14 92C14 68 28 60 43 58L43 52C28 46 28 26 32 20C40 6 64 6 70 22C74 34 70 48 57 53L57 58C72 60 86 68 86 92L100 92',
  },
};
export const ICONOS = Object.keys(FIGURAS);

export const figuraDe = (e?: Elemento): Figura => {
  if (e?.figura) return e.figura;
  const f = FIGURAS[e?.icono ?? 'estrella'];
  if (!f) throw new Error(`No existe la figura "${e?.icono}". Hay: ${ICONOS.join(', ')}. También puedes pasar "figura" con tus capas.`);
  return f;
};

type Punto = [number, number];
const cachePuntos = new Map<string, Punto[]>();
/** Puntos repartidos por igual a lo largo de un trazo. */
export const puntos = (d: string, n: number): Punto[] => {
  const clave = `${n}|${d}`;
  let r0 = cachePuntos.get(clave);
  if (!r0) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    const L = p.getTotalLength();
    r0 = Array.from({length: n}, (_, i) => { const q = p.getPointAtLength((L * i) / (n - 1)); return [q.x, q.y] as Punto; });
    cachePuntos.set(clave, r0);
  }
  return r0;
};
export const subtrazos = (d: string) => d.split(/(?=M)/).filter((x) => x.trim());
export const poligono = (ps: Punto[], cerrar = true) => `M${ps.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}${cerrar ? 'Z' : ''}`;

const cacheTrama = new Map<string, (string | null)[]>();
/** Convierte la figura en una cuadrícula n x n de tonos (fila 0 = arriba). */
export const trama = (f: Figura, n: number): (string | null)[] => {
  const clave = `${n}|${f.capas.map((x) => x.d).join()}`;
  let g = cacheTrama.get(clave);
  if (!g) {
    const ctx = document.createElement('canvas').getContext('2d')!;
    const capas = f.capas.map((k: Capa) => ({...k, p: new Path2D(k.d)}));
    g = Array.from({length: n * n}, (_, i) => {
      const x = ((i % n) + 0.5) * (100 / n), y = (Math.floor(i / n) + 0.5) * (100 / n);
      let tono: string | null = null;
      for (const k of capas) {
        ctx.lineWidth = Math.max(k.s ?? 0, 100 / n);
        if (k.s ? ctx.isPointInStroke(k.p, x, y) : ctx.isPointInPath(k.p, x, y)) tono = k.t;
      }
      return tono;
    });
    cacheTrama.set(clave, g);
  }
  return g;
};
/** Igual que `trama`, pero para texto. */
export const tramaTexto = (texto: string, fuente: string, alto: number) => {
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d', {willReadFrequently: true})!;
  ctx.font = `${alto}px ${fuente}`;
  const ancho = Math.ceil(ctx.measureText(texto).width);
  const lienzo = Math.ceil(alto * 1.5);
  cv.width = ancho; cv.height = lienzo;
  ctx.font = `${alto}px ${fuente}`;
  ctx.textBaseline = 'top';
  ctx.fillText(texto, 0, 0);
  const px = ctx.getImageData(0, 0, ancho, lienzo).data;
  const todas = Array.from({length: ancho * lienzo}, (_, i) => px[i * 4 + 3] > 110);
  // Se recortan las filas vacías de arriba y abajo.
  const f0 = Math.floor(todas.indexOf(true) / ancho), f1 = Math.floor(todas.lastIndexOf(true) / ancho) + 1;
  return {ancho, alto: f1 - f0, celdas: todas.slice(f0 * ancho, f1 * ancho)};
};
