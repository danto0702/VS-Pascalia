import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, Pj, Rayos, Svg, Txt, Y} from './base';
import {AZ, Luna} from './ojeras';
/** Ojeras pintadas sobre Ajolulu. Coordenadas en proporcion a la altura de milo-06/07. */
export const PjOjeras: React.FC<{n: string; x: number; base: number; h: number; ojos: [number, number][]; r: number; vb: [number, number]; op?: number}> = ({n, x, base, h, ojos, r, vb, op = 0.88}) => <><Pj n={n} x={x} base={base} h={h} /><AbsoluteFill><svg viewBox={`0 0 ${vb[0]} ${vb[1]}`} width={vb[0]} height={vb[1]}>{ojos.map(([a, b], i) => { const cx = x + a * h, cy = base - h + b * h, q = r * h; return <g key={i} transform={`translate(${cx} ${cy})`} opacity={op}><path d={`M${-q} ${-q * 0.1} Q${-q * 0.95} ${q * 1.35} 0 ${q * 1.4} Q${q * 0.95} ${q * 1.35} ${q} ${-q * 0.1} Q0 ${q * 1.05} ${-q} ${-q * 0.1} Z`} fill={AZ} stroke="#2A2470" strokeWidth={q * 0.07} strokeLinejoin="round" /><path d={`M${-q * 0.6} ${q * 0.95} Q0 ${q * 1.45} ${q * 0.6} ${q * 0.95}`} stroke="#2A2470" strokeWidth={q * 0.07} fill="none" strokeLinecap="round" opacity=".6" /></g>; })}</svg></AbsoluteFill></>;
export const OJOS7: [number, number][] = [[-0.097, 0.276], [0.139, 0.276]];
/** Miniatura horizontal. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Fondo a="#6B2FD0" b="#150B3A" luz="#FFD97A" x="72% 62%" polvo={false} />
  <Svg><Rayos x={1420} y={700} c={Y} op={0.16} /><Luna x={1330} y={760} s={1.35} animo="triste" /><g transform="translate(1390 800) rotate(-16)"><path d="M-300 0 H300" stroke="#fff" strokeWidth="96" strokeLinecap="round" /><path d="M-300 0 H300" stroke="#FF3B52" strokeWidth="62" strokeLinecap="round" /></g></Svg>
  <PjOjeras n="milo-07" x={430} base={1560} h={1520} ojos={OJOS7} r={0.08} vb={[1920, 1080]} />
  <Svg>{[60, 0].flatMap((b) => ([["NO ES", 235, 250, "#fff"], ["SUEÑO", 498, 262, Y]] as const).map(([t, y, z, c]) => <Txt key={`${t}${b}`} x={1370} y={y} s={z} c={c} borde={b || undefined}>{t}</Txt>))}</Svg></AbsoluteFill>;
