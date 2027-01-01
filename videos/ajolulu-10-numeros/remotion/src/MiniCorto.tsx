import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, R, Taza, Txt, Y} from './base';
/** Miniatura vertical: la taza Tinto enorme muestra un cartel con +1, fondo celeste claro con cuadricula de cuaderno. Lo importante va entre y=250 e y=1670. */
export const MINIS = ['resumen'];
export const MiniCorto: React.FC<{id: string}> = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <rect width="1080" height="1920" fill="#DDF3FF" />{Array.from({length: 22}, (_, i) => <g key={i} stroke="#8FCBEF" strokeWidth="5"><path d={`M0 ${i * 90} H1080`} /><path d={`M${i * 90} 0 V1920`} /></g>)}
  {[true, false].map((b) => <g key={String(b)}><Txt x={540} y={390} s={136} c="#fff" borde={b ? 42 : undefined}>¿EL NÚMERO</Txt><Txt x={540} y={555} s={122} c={Y} borde={b ? 42 : undefined}>MÁS GRANDE?</Txt></g>)}
  <Taza x={470} y={1290} s={5.3} />
  <g transform="translate(830 870) rotate(8)"><circle r="205" fill={R} {...L} strokeWidth="22" /><circle r="172" fill="none" stroke="#fff" strokeWidth="10" /><Txt x={-6} y={82} s={230} c="#fff" borde={34}>+1</Txt></g>
  <rect width="0" height="0" fill={INK} /></svg></AbsoluteFill>;
