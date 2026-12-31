import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, Txt, Y} from './base';
/** Miniatura vertical: DICIEMBRE partida en dos por un 10 gigante, sobre rojo. Lo importante va entre y=250 e y=1670. */
export const MINIS = ['resumen'];
export const MiniCorto: React.FC<{id: string}> = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <rect width="1080" height="1920" fill="#D8202E" /><path d="M0 1000 L1080 700 V1920 H0 Z" fill="#A81028" />
  {[true, false].map((b) => <g key={String(b)}><Txt x={540} y={400} s={160} c="#fff" borde={b ? 40 : undefined}>DICIEMBRE</Txt><Txt x={540} y={545} s={112} c="#fff" borde={b ? 30 : undefined}>SIGNIFICA</Txt></g>)}
  <g transform="rotate(-5 540 900)"><rect x="90" y="610" width="900" height="640" rx="60" fill="#fff" {...L} strokeWidth="22" /><Txt x={540} y={1125} s={560} c={Y} borde={66}>10</Txt></g>
  {[true, false].map((b) => <g key={String(b)}><Txt x={540} y={1450} s={128} c="#fff" borde={b ? 34 : undefined}>¿POR QUÉ ES</Txt><Txt x={540} y={1620} s={170} c={Y} borde={b ? 44 : undefined}>EL MES 12?</Txt></g>)}
  <rect width="0" height="0" fill={INK} /></svg></AbsoluteFill>;
