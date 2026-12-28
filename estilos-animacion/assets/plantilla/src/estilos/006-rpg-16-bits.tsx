import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import type {PropsEstilo, Tono} from '../nucleo/tipos';
import {F} from '../fuente';
import {figuraDe, trama} from '../nucleo/figuras';
import {azar, conUnidad, rampa, sinMarcas, useLienzo} from '../nucleo/tiempo';

const COL: Record<Tono, string> = {a: '#f7a81b', b: '#3fae5a', c: '#fff0b8', d: '#6b2f2a', e: '#58c7f3', f: '#d9791a'};
const SOMBRA: Record<Tono, string> = {a: '#b8620f', b: '#1f6e46', c: '#d9b26a', d: '#3d1a24', e: '#2d7fc4', f: '#9a4a10'};
// Héroe de 12x16: . vacío, k contorno, h pelo, p piel, c capa, r ropa, b bota, o ojo
const HEROE = ['...kkkkkk...', '..khhhhhhk..', '.khhhhhhhhk.', '.khhhhhhhhk.', '.khhpphpphk.', '.kppkppkppk.', '.kppkppkppk.', '..kppppppk..', '.kcrrrrrrck.', 'kcckrrrrkcck', 'kpckrrrrkcpk', 'kkckyyyykckk', '..krrrrrrk..'];
const PIERNAS = [['..kbbkkbbk..', '..kbbkkbbk..', '..kkkkkkkk..'], ['..kbbkkbbk..', '..kkkkkbbk..', '......kkkk..'], ['..kbbkkbbk..', '..kbbkkkkk..', '..kkkk......']];
const HC: Record<string, string> = {k: '#24182e', h: '#8a4a23', p: '#ffcf9e', c: '#d8323c', r: '#3565d8', y: '#f7c948', b: '#5a3422'};

export const Rpg16Bits: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], lineas = [], semilla}) => {
  const {frame, width, height, v, t} = useLienzo();
  const ref = useRef<HTMLCanvasElement>(null);
  // Lienzo real de 180 píxeles de lado corto: se amplía sin suavizar.
  const w = v ? 180 : 320, h = v ? 320 : 180, esc = width / w;
  const n = Math.max(1, elementos.length);
  const paradas = useMemo(() => elementos.map((_, k) => 26 + k * 32), [elementos]);
  const s0 = (semilla ?? '').length;
  const f = Math.floor(frame / 2) * 2;
  const TILE = 16, yCam = v ? 168 : 100;
  // El héroe avanza y se detiene un momento en cada objeto.
  let mundo = 0, andando = false;
  const llegada = [0, ...paradas, 1e9];
  for (let k = 0; k < llegada.length - 1; k++) {
    const a = k === 0 ? 0 : paradas[k - 1] + 9, b = k < n ? paradas[k] : 126;
    if (t >= a) { const p = Math.min(1, (t - a) / (b - a)); mundo = (k + p) * 84; andando = p < 1; }
  }
  mundo = Math.floor(mundo);
  const cogidos = paradas.filter((p) => t >= p + 2).length;
  const total = dato ? Math.round((dato.valor * cogidos) / n) : cogidos;
  const visto = dato ? Math.round((dato.valor / n) * (Math.max(0, cogidos - 1) + (cogidos ? rampa(t, paradas[cogidos - 1] + 2, paradas[cogidos - 1] + 12) : 0))) : total;

  useLayoutEffect(() => {
    const cv = ref.current!; const c = cv.getContext('2d')!;
    const R = (x: number, y: number, a: number, b: number, col: string) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), a, b); };
    const px = -mundo;
    R(0, 0, w, h, '#4fb04a');
    const col0 = Math.floor(mundo / TILE) - 1;
    const camino = (cx: number) => yCam + Math.round(Math.sin(cx * 0.55 + s0) * 5);
    for (let i = col0; i < col0 + w / TILE + 3; i++) for (let j = 0; j < h / TILE + 1; j++) {
      const x = i * TILE + px, y = j * TILE, q = azar(i * 71 + j, 3 + s0);
      if ((i + j) % 2) R(x, y, 16, 16, '#58bb50');
      if (q > 0.45) { R(x + 3 + q * 6, y + 5, 1, 3, '#2f8a3f'); R(x + 5 + q * 6, y + 4, 1, 4, '#2f8a3f'); R(x + 7 + q * 6, y + 6, 1, 2, '#2f8a3f'); }
      if (q < 0.1) { const fc = ['#fff', '#ffd84d', '#ff86b0'][i % 3 < 0 ? 0 : i % 3]; R(x + 6, y + 6, 1, 1, fc); R(x + 8, y + 6, 1, 1, fc); R(x + 7, y + 5, 1, 1, fc); R(x + 7, y + 7, 1, 1, fc); R(x + 7, y + 6, 1, 1, '#c96a00'); }
    }
    // Camino de tierra, con borde en dos tonos.
    for (let x = 0; x < w; x++) {
      const g = x + mundo, y = camino(g / 16), b = azar(Math.floor(g / 3), 9) > 0.5 ? 1 : 0;
      R(x, y - 13 - b, 1, 31 + b * 2, '#a8743a'); R(x, y - 11, 1, 27, '#e0b66c');
      if (azar(g, 12) > 0.8) R(x, y - 9 + Math.floor(azar(g, 13) * 22), 1, 1, '#b98645');
      if (azar(g, 14) > 0.92) R(x, y - 8 + Math.floor(azar(g, 15) * 20), 2, 1, '#f5d698');
    }
    // Río arriba, con brillos que corren.
    const yR = v ? 62 : 28, aR = v ? 34 : 22;
    for (let x = 0; x < w; x++) {
      const g = x + mundo, o = Math.round(Math.sin(g * 0.06) * 3);
      R(x, yR + o - 2, 1, aR + 5, '#2f8a3f'); R(x, yR + o, 1, aR, '#2f7fd6'); R(x, yR + o, 1, 2, '#1b539e'); R(x, yR + o + aR - 1, 1, 2, '#f1dc9a');
    }
    for (let k = 0; k < 40; k++) {
      const g = azar(k, 21) * 500, x = ((g + f * 0.5 - mundo) % (w + 20) + w + 20) % (w + 20) - 10, y = yR + 5 + azar(k, 22) * (aR - 10);
      R(x, y + Math.round(Math.sin((x + mundo) * 0.06) * 3), 4 + (k % 4), 1, k % 3 ? '#7cc4ff' : '#e8f8ff');
    }
    const arbol = (x: number, y: number, s: number) => {
      R(x - 9, y - 1, 19, 4, 'rgba(20,50,40,.35)');
      R(x - 2, y - 8, 5, 9, '#24182e'); R(x - 1, y - 8, 3, 8, '#8a5a2e');
      const bola = (cx: number, cy: number, r: number, col: string) => { for (let yy = -r; yy <= r; yy++) { const a = Math.floor(Math.sqrt(r * r - yy * yy)); R(cx - a, cy + yy, a * 2 + 1, 1, col); } };
      bola(x, y - 17, 12, '#173b36'); bola(x, y - 17, 11, '#1f6e46'); bola(x - 1, y - 19, 8, '#35964e'); bola(x - 3, y - 22, 4, '#7ad05c');
      for (let k = 0; k < 7; k++) R(x - 8 + azar(k, s) * 16, y - 25 + azar(k, s + 1) * 16, 2, 1, '#54b556');
    };
    const filasA = v ? [48, 118, 226, 250, 282, 312] : [24, 62, 150, 178];
    const cosas: {y: number; f: () => void}[] = [];
    filasA.forEach((fy, j) => { for (let k = Math.floor((mundo - 40) / 38); k < (mundo + w + 60) / 38; k++) {
      const q = azar(k * 17 + j * 5, 31 + s0);
      if (q > 0.36) cosas.push({y: fy + (q * 12), f: () => arbol(k * 38 + q * 16 + px + (j % 2) * 18, fy + q * 12, k + j)});
    } });
    // Objetos: la figura convertida a 26x26 píxeles, con contorno y sombra.
    const hx = Math.round(w * 0.36), hy = camino((mundo + hx) / 16);
    elementos.forEach((e, k) => {
      const N = 30, g = trama(figuraDe(e), N), lleg = paradas[k], d = t - lleg;
      let ox = (k + 1) * 84 + hx + 16 + px, oy = camino((ox + mundo) / 16) - 3;
      if (d > 30) return;
      const flota = d < 0 ? Math.round(Math.sin(f / 7 + k)) * 2 : 0;
      // Al recogerlo sube sobre la cabeza del héroe, como un trofeo.
      if (d >= 0) { ox = hx; oy = hy - 24 - Math.round(rampa(d, 0, 5) * 12); }
      const dib = () => {
        if (d < 0) R(ox - 8, oy + 2, 17, 3, 'rgba(60,30,20,.3)');
        const X = ox - N / 2, Y = oy - N + flota;
        const es = (i: number, j: number) => i >= 0 && j >= 0 && i < N && j < N && g[j * N + i];
        for (let j = -1; j <= N; j++) for (let i = -1; i <= N; i++) {
          const q = es(i, j) as Tono | null | false;
          if (q) R(X + i, Y + j, 1, 1, !es(i + 1, j + 1) || !es(i + 2, j + 1) ? SOMBRA[q] : COL[q]);
          else if (es(i - 1, j) || es(i + 1, j) || es(i, j - 1) || es(i, j + 1)) R(X + i, Y + j, 1, 1, '#24182e');
        }
        if (d >= 0) for (let q = 0; q < 10; q++) { const a = (q / 10) * 6.28, r = 12 + d * 1.4; if ((q + f / 2) % 3 > 0.9) { const sx = ox + Math.cos(a) * r, sy = oy - 15 + Math.sin(a) * r; R(sx - 1, sy, 3, 1, '#fff6b0'); R(sx, sy - 1, 1, 3, '#fff6b0'); } }
      };
      cosas.push({y: d >= 0 ? 999 : oy, f: dib});
    });
    cosas.push({y: hy, f: () => {
      const paso = andando ? [0, 1, 0, 2][Math.floor(f / 4) % 4] : 0, bote = andando && paso ? 1 : 0;
      R(hx - 6, hy - 1, 13, 3, 'rgba(60,30,20,.4)');
      [...HEROE, ...PIERNAS[paso]].forEach((l, j) => [...l].forEach((ch, i) => { if (HC[ch]) R(hx - 6 + i, hy - 16 + j - bote, 1, 1, HC[ch]); }));
      if (andando && f % 12 < 6) { R(hx - 11, hy - 2, 2, 1, '#f5d698'); R(hx - 14, hy - 4, 1, 1, '#f5d698'); }
    }});
    cosas.sort((a, b) => a.y - b.y).forEach((q) => q.f());
  });
  const u = 8 * esc;
  const marco: React.CSSProperties = {position: 'absolute', background: '#1f2a78', border: `${esc}px solid #fff`, boxShadow: `0 0 0 ${esc}px #24182e, inset 0 0 0 ${esc}px #5b74e0, inset 0 ${8 * esc}px 0 #2b3a9a`, color: '#fff', fontFamily: F.pixel, fontSize: u, lineHeight: 1.75};
  const activo = Math.min(n - 1, paradas.findIndex((p) => t < p + 26) < 0 ? n - 1 : paradas.findIndex((p) => t < p + 26));
  const enParada = t >= paradas[activo];
  const frase = t < paradas[0] - 2 ? titulo : enParada ? `¡${elementos[activo]?.nombre}!` : sinMarcas(lineas[activo] ?? titulo);
  const ini = t < paradas[0] - 2 ? -40 : enParada ? paradas[activo] : (paradas[activo - 1] ?? 0) + 26;
  const letras = Math.floor((t - ini) * 1.6);
  const barra = Math.round((cogidos / n) * 10);
  return (
    <AbsoluteFill style={{background: '#4fb04a'}}>
      <canvas ref={ref} width={w} height={h} style={{width, height, imageRendering: 'pixelated'}} />
      <div style={{...marco, left: 8 * esc, right: v ? 8 * esc : undefined, width: v ? undefined : 150 * esc, top: (v ? 20 : 8) * esc, padding: `${4 * esc}px ${7 * esc}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{color: '#ffe066'}}>{conUnidad(visto, dato?.unidad)}</span>
        <span style={{display: 'flex', gap: esc}}>{Array.from({length: 10}, (_, k) => <i key={k} style={{width: 4 * esc, height: 8 * esc, background: k < barra ? '#ff4f5e' : '#10164a'}} />)}</span>
      </div>
      <div style={{...marco, left: 8 * esc, right: 8 * esc, bottom: (v ? 44 : 8) * esc, height: (v ? 46 : 34) * esc, padding: `${7 * esc}px ${8 * esc}px`}}>
        {frase.slice(0, letras)}
        {letras > frase.length && f % 20 < 12 ? <i style={{position: 'absolute', right: 8 * esc, bottom: 5 * esc, width: 6 * esc, height: 3 * esc, background: '#fff'}} /> : null}
      </div>
    </AbsoluteFill>
  );
};
