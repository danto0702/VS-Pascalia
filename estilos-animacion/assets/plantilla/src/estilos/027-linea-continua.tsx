import React, {useMemo} from 'react';
import {interpolateColors} from 'remotion';
import type {PropsEstilo} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe, poligono, puntos} from '../nucleo/figuras';
import {Escena, PatronTextura, useIds} from '../nucleo/dibujo';
import {conUnidad, lim, mezcla, rampa, ruido, useLienzo} from '../nucleo/tiempo';

const N = 700;
const MANCHAS = ['#e9b44c', '#7fa7c9', '#9dbf8a', '#e08e79', '#b9a3d0'];

/** Un solo trazo que nunca se corta: se dibuja, se transforma y sale por el otro lado. */
export const LineaContinua: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, W, H, v, t} = useLienzo();
  const id = useIds();
  const n = Math.max(1, elementos.length), dur = 120 / n;
  const S = v ? 7.6 : 5.2, cy = v ? 60 : 30;
  const formas = useMemo(() => elementos.map((e) => puntos(figuraDe(e).linea, N)), [elementos]);
  const i = Math.min(n - 1, Math.floor(t / dur));
  const local = t - i * dur;
  // Se transforma al final de cada tramo para que la figura quieta se alcance a leer.
  const m = i < n - 1 ? rampa(local, dur * 0.62, dur) : 0;
  const A = formas[i], B = formas[Math.min(n - 1, i + 1)];
  const lazo = Math.sin(m * Math.PI);
  const px = A.map(([x, y], k): [number, number] => {
    const q = k / (N - 1), [x2, y2] = B[k];
    const giro = lazo * Math.sin(q * Math.PI) * 9;
    // Temblor mínimo de mano, distinto cada cuatro cuadros.
    const tiembla = 0.22, s = Math.floor(frame / 4);
    return [
      (mezcla(x, x2, m) + Math.sin(q * 14 + m * 4) * giro + ruido(k / 9, s) * tiembla - 50) * S,
      (mezcla(y, y2, m) + Math.cos(q * 11 + m * 3) * giro + ruido(k / 9, s + 50) * tiembla - 50) * S + cy,
    ];
  });
  const suelo = 42 * S + cy;
  const izq: [number, number][] = Array.from({length: 24}, (_, k) => [-W / 2 - 30 + (k / 24) * (W / 2 + 30 - 50 * S), suelo + Math.sin(k / 3.4 + frame / 30) * 7 * Math.sin((k / 24) * Math.PI)]);
  const der: [number, number][] = Array.from({length: 24}, (_, k) => [50 * S + ((k + 1) / 24) * (W / 2 + 30 - 50 * S), suelo + Math.sin(k / 3.1 - frame / 28) * 7 * Math.sin((k / 24) * Math.PI)]);
  const todo = [...izq, ...px, ...der];
  // El primer cuadro ya trae más de la mitad dibujada: se entiende sin esperar.
  const avance = mezcla(0.62, 1, rampa(t, 0, 22));
  const visto = todo.slice(0, Math.max(2, Math.floor(todo.length * avance)));
  const punta = visto[visto.length - 1];
  const color = interpolateColors(i + m, [0, 1, 2, 3, 4], MANCHAS);
  const final = rampa(t, 92, 106);
  const numero = dato ? conUnidad(dato.valor * final, dato.unidad) : '';
  const manchaD = (r0: number, s: number) => poligono(Array.from({length: 60}, (_, k) => {
    const a = (k / 60) * Math.PI * 2, r = r0 * (1 + 0.09 * Math.sin(a * 3 + frame / 40 + s) + 0.05 * Math.sin(a * 5 - frame / 33));
    return [Math.cos(a) * r, Math.sin(a) * r] as [number, number];
  }));
  const tinta = paleta?.tinta ?? '#1d1b1a';
  return (
    <Escena fondo={paleta?.fondo ?? '#f3ead9'}>
      <defs>
        <PatronTextura id={id('p')} tipo="fibra" semilla={3} />
        <filter id={id('a')} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="46" result="d" />
          <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 .22" result="k" />
          <feComposite in="d" in2="k" operator="in" />
        </filter>
      </defs>
      <g transform={`translate(${Math.sin(i * 2.1 + m * 2) * 60 + 20} ${cy + 10})`} filter={`url(#${id('a')})`}>
        <path d={manchaD(265 + lazo * 40, 0)} fill={color} opacity={0.85} />
        <path d={manchaD(210 + lazo * 40, 2)} fill={color} opacity={0.6} transform="translate(26 -18)" />
      </g>
      <path d={poligono(visto, false)} fill="none" stroke={tinta} strokeWidth={v ? 7.5 : 6} strokeLinejoin="round" strokeLinecap="round" />
      {avance < 1 ? <circle cx={punta[0]} cy={punta[1]} r={9} fill={tinta} /> : null}
      <text textAnchor="middle" y={v ? -520 : -330} fontFamily={F.serif} fontStyle="italic" fontSize={ajustar(titulo, F.serif, 880, v ? 108 : 84)} fill={tinta}>{titulo}</text>
      {elementos.map((e, k) => {
        const cerca = lim(1 - Math.abs(k - (i + m)) * 2.4) * (k === n - 1 && dato ? 1 - rampa(t, 84, 92) : 1);
        return <text key={k} textAnchor="middle" y={suelo + (v ? 130 : 92)} opacity={cerca} fontFamily={F.serif} fontStyle="italic" fontSize={v ? 76 : 58} fill={tinta}>{e.nombre}</text>;
      })}
      {dato ? (
        <g opacity={final} transform={`translate(0 ${(1 - final) * 24})`} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fill={tinta}>
          <text y={suelo + (v ? 205 : 118)} fontSize={v ? 176 : 112}>{numero}</text>
          <text y={suelo + (v ? 278 : 158)} fontSize={v ? 60 : 42} opacity={0.65}>{dato.etiqueta}</text>
        </g>
      ) : null}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('p')})`} opacity={0.55} />
    </Escena>
  );
};
