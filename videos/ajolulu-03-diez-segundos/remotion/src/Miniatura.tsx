import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, L, Pj, Rayos, Svg, Txt, Y} from './base';
import {Cel, Cuartito, Mano, Vision} from './cosas';
/** Miniatura horizontal. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Fondo a="#5B2FC4" b="#0E1C4F" luz="#7CF0F7" x="62% 60%" polvo={false} />
  <Svg><Rayos x={1180} y={640} c={Y} op={0.16} /><g transform="rotate(4 1560 640)"><Vision id="mv" x={1560} y={680} w={600} h={520} rot="+10 s" c={'#7CF0F7'}><Cuartito base={190} /><Cel x={0} y={20} s={1.75} giro={74} animo="roto" /></Vision></g>
    <Mano x={960} y={930} s={1.35} /><Cel x={950} y={640} s={1.55} giro={-16} animo="susto" />{[-1, 0, 1].map((i) => <path key={i} d={`M${950 + i * 90} ${430 - (i ? 0 : 20)} v-60`} stroke="#fff" strokeWidth="14" strokeLinecap="round" {...{opacity: 0.8}} />)}
    <Txt x={1275} y={195} s={190} c="#fff" borde={50}>YA LO VI</Txt><Txt x={1275} y={345} s={103} c={Y} borde={34}>10 SEGUNDOS ANTES</Txt><g {...L} /></Svg>
  <Pj n="milo-07" x={350} base={1130} h={860} /></AbsoluteFill>;
