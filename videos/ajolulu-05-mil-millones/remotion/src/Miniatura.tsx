import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Pj, Svg, Txt, Y} from './base';
import {Billete, Montana} from './dinero';
/** Miniatura horizontal: Ajolulu pequeno celebra en la cima de una montana de billetes. La esquina inferior derecha queda libre para la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <linearGradient id="ci" x2="0" y2="1"><stop offset="0" stopColor="#1C9BE8" /><stop offset="1" stopColor="#BDEBFF" /></linearGradient><rect width="1920" height="1080" fill="url(#ci)" />
  {[[210, 150, 1], [1060, 110, 0.7], [1790, 420, 0.9]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity=".85"><circle r="62" /><circle cx="74" cy="-26" r="76" /><circle cx="156" r="58" /><rect x="-20" y="4" width="190" height="56" rx="28" /></g>)}
  <Montana x={1370} y={1120} s={1.12} filas={9} />
  {[[1010, 420, -24], [1090, 640, 18], [1770, 230, 22], [1010, 190, 12]].map(([x, y, g]) => <Billete key={`${x}${y}`} x={x} y={y} s={0.9} giro={g} />)}
  </Svg><Pj n="milo-09" x={1370} base={500} h={470} /><Svg>
  <Txt x={50} y={300} s={190} c="#fff" borde={52} a="start">¿GASTAR</Txt><Txt x={50} y={540} s={250} c={Y} borde={60} a="start">MIL</Txt><Txt x={50} y={760} s={210} c={Y} borde={56} a="start">MILLONES</Txt><Txt x={50} y={960} s={160} c="#fff" borde={48} a="start">EN 7 DÍAS?</Txt>
</Svg></AbsoluteFill>;
