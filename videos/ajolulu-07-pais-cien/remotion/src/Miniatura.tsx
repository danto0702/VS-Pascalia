import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, R, Svg, Txt, Y} from './base';
import {Bandera, Ciu, Palmera} from './pais';
/** Miniatura horizontal: isla vista desde arriba con 100 habitantes y una bandera gigante. Ajolulu solo es la silueta. Esquina inferior derecha libre. */
const GENTE = Array.from({length: 100}, (_, i) => { const r = Math.sqrt((i + 6) / 106), a = i * 2.39996; return {i, x: 940 + Math.cos(a) * r * 600, y: 820 + Math.sin(a) * r * 175}; }).sort((a, b) => a.y - b.y);
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <rect width="1920" height="1080" fill="#19C3C9" />
  {Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 397) % 1900} ${40 + ((i * 173) % 1040)} q24 -20 48 0 t48 0`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".4" />)}
  <ellipse cx="940" cy="850" rx="800" ry="262" fill="#8FF0E6" /><ellipse cx="940" cy="846" rx="742" ry="232" fill="#FFE5A0" {...L} strokeWidth="14" /><ellipse cx="940" cy="828" rx="660" ry="192" fill="#5CC45A" {...L} strokeWidth="8" />
  <Bandera x={700} y={800} s={1} w={560} h={400} alto={740} c={R} />
  <Palmera x={350} y={830} s={0.62} /><Palmera x={1560} y={830} s={0.62} flip />
  {GENTE.map((p) => <Ciu key={p.i} x={p.x} y={p.y + 28} s={0.32} i={p.i} brazos={p.i % 3 ? 'abajo' : 'arriba'} />)}
  <Txt x={330} y={215} s={142} c="#fff" borde={46}>FUNDA</Txt><Txt x={330} y={385} s={150} c={Y} borde={48}>TU PAÍS</Txt>
  <Txt x={1620} y={125} s={92} c="#fff" borde={34}>CON</Txt><Txt x={1620} y={305} s={200} c={Y} borde={54}>100</Txt><Txt x={1620} y={420} s={92} c="#fff" borde={34}>PERSONAS</Txt>
</Svg></AbsoluteFill>;
void INK;
