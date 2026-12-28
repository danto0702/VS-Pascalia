import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, Pj, R, Rayos, Svg, Txt, Y} from './base';
import {AZ} from './ojeras';
/** Ojeras pintadas sobre Ajolulu. Coordenadas en proporcion a la altura de milo-06/07. */
export const PjOjeras: React.FC<{n: string; x: number; base: number; h: number; ojos: [number, number][]; r: number; vb: [number, number]; op?: number}> = ({n, x, base, h, ojos, r, vb, op = 0.88}) => <><Pj n={n} x={x} base={base} h={h} /><AbsoluteFill><svg viewBox={`0 0 ${vb[0]} ${vb[1]}`} width={vb[0]} height={vb[1]}>{ojos.map(([a, b], i) => { const cx = x + a * h, cy = base - h + b * h, q = r * h; return <g key={i} transform={`translate(${cx} ${cy})`} opacity={op}><path d={`M${-q} ${-q * 0.1} Q${-q * 0.95} ${q * 1.35} 0 ${q * 1.4} Q${q * 0.95} ${q * 1.35} ${q} ${-q * 0.1} Q0 ${q * 1.05} ${-q} ${-q * 0.1} Z`} fill={AZ} stroke="#2A2470" strokeWidth={q * 0.07} strokeLinejoin="round" /><path d={`M${-q * 0.6} ${q * 0.95} Q0 ${q * 1.45} ${q * 0.6} ${q * 0.95}`} stroke="#2A2470" strokeWidth={q * 0.07} fill="none" strokeLinecap="round" opacity=".6" /></g>; })}</svg></AbsoluteFill></>;
export const OJOS7: [number, number][] = [[-0.097, 0.276], [0.139, 0.276]];
/** Flecha roja con borde blanco: senala el tema de la miniatura. d = curva; la punta va en (x, y) mirando a "giro". */
export const Flecha: React.FC<{d: string; x: number; y: number; giro: number; s?: number}> = ({d, x, y, giro, s = 1}) => <>{([["#fff", 40], [R, 0]] as const).map(([c, b]) => <g key={c} stroke={c} fill={c} strokeLinejoin="round" strokeLinecap="round"><path d={d} fill="none" strokeWidth={54 * s + b} /><path transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} d="M0 0 L-120 -84 L-120 84 Z" strokeWidth={14 + b / s} /></g>)}</>;
/** Miniatura horizontal: el tema (OJERAS) es la palabra mas grande. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Fondo a="#6B2FD0" b="#150B3A" luz="#FFD97A" x="72% 45%" polvo={false} />
  <Svg><Rayos x={1400} y={480} c={Y} op={0.16} /></Svg>
  <PjOjeras n="milo-07" x={395} base={1560} h={1520} ojos={OJOS7} r={0.08} vb={[1920, 1080]} />
  <Svg>{[50, 0].flatMap((b) => ([["DORMÍ 8 HORAS", 180, 116, "#fff"], ["¿Y ESTAS", 375, 170, "#fff"], ["OJERAS?", 580, 200, Y]] as const).map(([t, y, z, c]) => <Txt key={`${t}${b}`} x={1392} y={y} s={z} c={c} borde={b || undefined}>{t}</Txt>))}<Flecha d="M1300 890 Q1040 895 836 702" x={752} y={630} giro={222} s={1.05} /></Svg></AbsoluteFill>;
