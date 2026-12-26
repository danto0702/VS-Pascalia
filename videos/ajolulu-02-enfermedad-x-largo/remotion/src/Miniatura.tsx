import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, GranX, INK, L, Pj, R, Rayos, Silla, Svg, Txt, Virus, Y} from './base';
export const Miniatura: React.FC = () => (
  <AbsoluteFill><Fondo a="#5B2FC4" b="#170B40" luz="#FF5C7A" x="66% 55%" polvo={false} />
    <Svg><Rayos x={1270} y={620} c={Y} op={0.2} /><Silla x={860} y={860} s={1.5} /><Virus x={860} y={590} r={135} c="#7BC950" i={1} animo="triste" /><Silla x={1690} y={860} s={1.5} /><Virus x={1690} y={590} r={135} c="#4FA3FF" i={2} animo="triste" />
      <g transform="translate(1275 900)"><Silla x={0} y={0} s={2.25} c={Y} /></g><GranX x={1275} y={550} s={1.35} c={R} />
      <path d="M560 930 H1980 V1100 H500 Z" fill="#C98548" {...L} strokeWidth="14" />
      <Txt x={1250} y={225} s={150} c="#fff" borde={46} bc={INK}>¿QUIÉN FALTA?</Txt></Svg>
    <Pj n="milo-07" x={350} base={1110} h={900} /></AbsoluteFill>
);
