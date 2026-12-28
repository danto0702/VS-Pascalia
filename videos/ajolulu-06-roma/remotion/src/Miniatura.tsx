import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, Pj, Svg, Txt, Y} from './base';
import {Act, Brillo, Calle, Coliseo} from './roma';
/** Miniatura horizontal. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill>
  <Svg><Calle casas={false} /><Coliseo x={1500} y={800} s={1.02} /><rect width="1920" height="1080" fill="#2A0F3A" opacity=".34" /><Brillo x={1060} y={700} r={520} op={0.95} /><Act n="soldado-02" x={1660} y={1100} h={660} flip /><Act n="viajero-02" x={1060} y={1110} h={700} /></Svg>
  <Pj n="milo-07" x={330} base={1300} h={870} />
  <Svg>{[56, 0].flatMap((b) => ([['TU MOCHILA EN LA', 960, 160, 126, '#fff'], ['ANTIGUA ROMA', 960, 365, 208, Y]] as const).map(([t, x, y, z, c]) => <Txt key={`${t}${b}`} x={x} y={y} s={z} c={c} borde={b || undefined}>{t}</Txt>))}</Svg></AbsoluteFill>;
void INK;
