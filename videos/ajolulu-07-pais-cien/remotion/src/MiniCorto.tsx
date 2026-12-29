import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, Silla, Txt, Y} from './base';
import {Ciu, Oficio} from './pais';
/** Miniatura vertical: una silla vacia y los candidatos en fila. Lo importante va entre y=250 e y=1670. */
export const MINIS = ['resumen'];
const O: Oficio[] = ['medico', 'juez', 'siembra', 'musico', 'cocina', 'agua', 'tecnico'];
export const MiniCorto: React.FC<{id: string}> = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <rect width="1080" height="1920" fill="#FF7A59" /><path d="M0 1130 H1080 V1920 H0 Z" fill="#FFE5A0" {...L} strokeWidth="12" /><ellipse cx="540" cy="1650" rx="420" ry="80" fill="#EFC76F" />
  {O.map((o, i) => <Ciu key={o} x={105 + i * 145} y={1230 + (i % 2) * 36} s={1.02} o={o} i={i} brazos="arriba" />)}
  <Silla x={540} y={1530} s={1.65} c={Y} /><Txt x={540} y={1345} s={150} c="#fff">?</Txt>
  {[true, false].map((b) => ([['¿QUIÉN SE SIENTA', 370, 98, '#fff'], ['PRIMERO', 555, 190, Y], ['EN TU PAÍS?', 710, 130, '#fff']] as const).map(([t, y, s, c]) => <Txt key={t + b} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.26) : undefined}>{t}</Txt>))}
</svg></AbsoluteFill>;
void INK;
