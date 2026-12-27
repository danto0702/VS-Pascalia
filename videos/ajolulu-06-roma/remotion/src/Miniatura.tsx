import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, Pj, R, Svg, Txt, Y} from './base';
import {Act, Brillo, Calle, Coliseo} from './roma';
/** Miniatura horizontal. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill>
  <Svg><Calle casas={false} /><Coliseo x={1500} y={800} s={1.02} /><rect width="1920" height="1080" fill="#2A0F3A" opacity=".34" /><Brillo x={1315} y={430} r={560} op={0.95} /><Act n="soldado-02" x={1680} y={1090} h={720} flip /><Act n="viajero-02" x={1140} y={1130} h={960} /></Svg>
  <Pj n="milo-07" x={300} base={1330} h={920} />
  <Svg>{[56, 0].flatMap((b) => ([['¿ERES', 60, 235, 190, '#fff'], ['MAGO?', 60, 455, 230, Y]] as const).map(([t, x, y, z, c]) => <Txt key={`${t}${b}`} x={x} y={y} s={z} c={c} a="start" borde={b || undefined}>{t}</Txt>))}<g transform="translate(1600 150) rotate(4)"><rect x="-286" y="-92" width="572" height="184" rx="40" fill="#fff" /><rect x="-272" y="-78" width="544" height="156" rx="30" fill={R} {...L} strokeWidth="10" /><Txt x={0} y={36} s={100} c="#fff">AÑO 125</Txt></g></Svg></AbsoluteFill>;
void INK;
