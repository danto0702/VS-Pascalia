import React, {useId, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import type {Figura, Paleta, Tono, TonoBase} from './tipos';
import {azar, ruido2, useLienzo} from './tiempo';

/** SVG a pantalla completa con origen en el centro y lado corto de 1000. */
export const Escena: React.FC<{children: React.ReactNode; fondo?: string; style?: React.CSSProperties}> = ({children, fondo, style}) => {
  const {W, H} = useLienzo();
  return (
    <AbsoluteFill style={{background: fondo, overflow: 'hidden', ...style}}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} width="100%" height="100%">{children}</svg>
    </AbsoluteFill>
  );
};

export const oscurecer = (hex: string, k: number) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
/** Traduce un tono de figura al color de la paleta. */
export const tono = (pal: Record<TonoBase, string>, t: Tono) => (t === 'f' ? oscurecer(pal.a, 0.78) : pal[t]);

/** Una figura con colores planos. (x, y) es el centro de su base. */
export const Dibujo: React.FC<{f: Figura; x?: number; y?: number; tam: number; pal: Record<TonoBase, string>; contorno?: string; grosor?: number; children?: React.ReactNode}> =
  ({f, x = 0, y = 0, tam, pal, contorno, grosor = 2.4}) => (
    <g transform={`translate(${x - tam / 2} ${y - tam * 0.92}) scale(${tam / 100})`} strokeLinejoin="round" strokeLinecap="round">
      {f.capas.map((k, i) => k.s
        ? <React.Fragment key={i}>
            {contorno ? <path d={k.d} fill="none" stroke={contorno} strokeWidth={k.s + grosor * (k.t === 'd' ? 0 : 1.6)} /> : null}
            <path d={k.d} fill="none" stroke={tono(pal, k.t)} strokeWidth={k.s} />
          </React.Fragment>
        : <path key={i} d={k.d} fill={tono(pal, k.t)} stroke={contorno} strokeWidth={contorno ? grosor : 0} />)}
    </g>
  );

export type TipoTextura = 'fibra' | 'madera' | 'grano';
const cache = new Map<string, string>();
/** Textura gris transparente, repetible, hecha con ruido y semilla fija. */
export const textura = (tipo: TipoTextura, semilla = 1, n = 256) => {
  const clave = `${tipo}${semilla}`;
  const ya = cache.get(clave);
  if (ya) return ya;
  const cv = document.createElement('canvas');
  cv.width = cv.height = n;
  const ctx = cv.getContext('2d')!;
  const im = ctx.createImageData(n, n);
  // Se mezcla con su copia desplazada para que el borde no se note al repetir.
  const val = (x: number, y: number) => {
    if (tipo === 'madera') return ruido2(x / 90, y / 2.2, semilla) * 0.7 + ruido2(x / 40, y / 7, semilla + 5) * 0.5;
    const g = azar(y * n + x, semilla) * 2 - 1;
    if (tipo === 'grano') return g;
    return ruido2(x / 7, y / 7, semilla) * 0.16 + ruido2(x / 2.4, y / 1.6, semilla + 9) * 0.42 + g * 0.4;
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const m = 40, fx = Math.max(0, (x - (n - m)) / m), fy = Math.max(0, (y - (n - m)) / m);
    let q = val(x, y) * (1 - fx) + val(x - n, y) * fx;
    if (fy) q = q * (1 - fy) + (val(x, y - n) * (1 - fx) + val(x - n, y - n) * fx) * fy;
    const i = (y * n + x) * 4, claro = q > 0 ? 255 : 0;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = claro;
    im.data[i + 3] = Math.min(255, Math.abs(q) * 90);
  }
  ctx.putImageData(im, 0, 0);
  if (tipo === 'fibra') {
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 70; i++) {
      const x = 20 + azar(i, semilla + 1) * (n - 50), y = 20 + azar(i, semilla + 2) * (n - 50), a = azar(i, semilla + 3) * 6.28;
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.3)';
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8, x + Math.cos(a + 0.8) * 16, y + Math.sin(a + 0.8) * 16);
      ctx.stroke();
    }
  }
  const url = cv.toDataURL();
  cache.set(clave, url);
  return url;
};

/** Patrón SVG con una textura. El render espera a que la imagen esté lista. */
export const PatronTextura: React.FC<{id: string; tipo: TipoTextura; semilla?: number; tam?: number}> = ({id, tipo, semilla = 1, tam = 420}) => {
  const url = useMemo(() => textura(tipo, semilla), [tipo, semilla]);
  const [espera] = useState(() => delayRender(`Textura ${tipo}`));
  return (
    <pattern id={id} width={tam} height={tam} patternUnits="userSpaceOnUse">
      <image href={url} width={tam} height={tam} preserveAspectRatio="none" onLoad={() => continueRender(espera)} />
    </pattern>
  );
};
export const useIds = () => { const b = useId().replace(/[^a-zA-Z0-9]/g, ''); return (s: string) => `i${b}${s}`; };
export const conPaleta = <T extends Record<string, string>>(base: T, p?: Partial<Paleta>): T => ({...base, ...p}) as T;
