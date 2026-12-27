import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Animal, Carta, COL, Crono, Fondo, GranX, INK, L, Pj, R, Rayos, Silla, Silueta, Txt, Virus, Y} from './base';
import {Lupa} from './piezas';

/** Miniaturas verticales de los cortes. Todo lo importante va entre y=250 e y=1670: la cuadricula de Instagram recorta arriba y abajo. */
const V: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
/** Primero todos los bordes y despues los rellenos: asi una tilde no tapa el renglon de arriba. */
const Lineas: React.FC<{l: [string, number, number, string][]}> = ({l}) => <>{[true, false].map((b) => l.map(([t, y, s, c]) => <Txt key={`${t}${b}`} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.24) : undefined}>{t}</Txt>))}</>;
const Rotulo: React.FC<{x: number; y: number; w: number; t: string; s?: number; c?: string; tc?: string}> = ({x, y, w, t, s = 76, c = Y, tc = INK}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx="26" fill={c} {...L} strokeWidth="12" /><Txt x={0} y={s * 0.26} s={s} c={tc}>{t}</Txt></g>;

export const MINIS = ['silla', 'murcielago', 'panzi', 'cien'];
export const MiniCorto: React.FC<{id: string}> = ({id}) => id === 'silla' ? (
  <AbsoluteFill><Fondo a="#5B2FC4" b="#170B40" luz={Y} x="62% 62%" polvo={false} />
    <V><Rayos x={680} y={1180} c={Y} op={0.2} /><Lineas l={[['¿QUIÉN SE', 380, 158, '#fff'], ['SIENTA', 565, 178, '#fff'], ['AQUÍ?', 845, 262, Y]]} />
      <Virus x={965} y={965} r={70} c={COL[1]} i={1} animo="triste" />
      <Silla x={720} y={1590} s={2.35} c={Y} /><GranX x={720} y={1285} s={0.62} c={R} /></V>
    <Pj n="milo-07" x={280} base={1720} h={700} /></AbsoluteFill>
) : id === 'murcielago' ? (
  <AbsoluteFill><Fondo a="#C2184B" b="#22082E" luz="#FF8A3C" x="50% 55%" polvo={false} />
    <V><Rayos x={540} y={960} c={Y} op={0.18} /><Lineas l={[['TODOS LO', 390, 150, '#fff'], ['ACUSAN', 580, 190, '#fff']]} />
      <Carta x={540} y={930} w={860} h={500} giro={-3} c="#FFF3D0">{[-150, -50, 50, 150].map((y) => <path key={y} d={`M-400 ${y} H400`} stroke="#E2D2A4" strokeWidth="8" />)}<Animal t="murcielago" x={10} y={0} s={2.25} /></Carta>
      <Rotulo x={540} y={1250} w={940} t="¿CULPABLE?" s={138} c={Y} /></V>
    <Pj n="milo-10" x={560} base={1880} h={560} /></AbsoluteFill>
) : id === 'panzi' ? (
  <AbsoluteFill><Fondo a="#1F3A78" b="#070B20" luz="#3C6BD0" x="60% 60%" polvo={false} />
    <V><Lineas l={[['NADIE SABÍA', 390, 140, '#fff'], ['QUÉ ERA', 640, 212, Y]]} />
      <Lupa x={690} y={1040} s={3.3} giro={-32} /><Silueta x={690} y={1040} s={1.3} /></V>
    <Pj n="milo-08" x={330} base={1740} h={720} espejo /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#12A5B4" b="#0B2A5E" luz={Y} x="60% 55%" polvo={false} />
    <V><Rayos x={660} y={1060} op={0.16} /><Lineas l={[['¿TAN', 400, 200, '#fff'], ['RÁPIDO?', 655, 200, Y]]} />
      <Crono x={715} y={1100} s={1.42} n={100} giro={60} c={Y} /><Rotulo x={740} y={1495} w={430} t="DÍAS" s={132} c={R} tc="#fff" /></V>
    <Pj n="milo-07" x={275} base={1800} h={680} /></AbsoluteFill>
);
