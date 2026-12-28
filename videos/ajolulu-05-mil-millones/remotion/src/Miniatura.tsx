import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, INK, L, Pj, R, Rayos, Svg, Txt, Y} from './base';
import {Billete, Montana, VE} from './dinero';
const B: [number, number, number, number][] = [[760, 120, 1, -20], [1010, 470, 0.9, 18], [1800, 500, 1.1, -14], [120, 170, 1.1, 24], [1830, 90, 0.9, 30], [880, 900, 1.1, -30], [640, 60, 0.7, 12]];
/** Miniatura horizontal. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Fondo a="#1E9A5B" b="#0A2A2E" luz="#FFE98A" x="70% 60%" polvo={false} />
  <Svg><Rayos x={1340} y={760} c={Y} op={0.2} /><Montana x={1310} y={1090} s={1.02} filas={6} />{B.map(([x, y, s, g], i) => <Billete key={i} x={x} y={y} s={s * 1.3} giro={g} />)}</Svg>
  <Pj n="milo-07" x={410} base={1560} h={1480} />
  <Svg>{[60, 0].flatMap((b) => ([['¿GASTAR', 170, 140, '#fff'], ['MIL', 345, 180, Y], ['MILLONES', 540, 186, Y]] as const).map(([t, y, z, c]) => <Txt key={`${t}${b}`} x={1360} y={y} s={z} c={c} borde={b || undefined}>{t}</Txt>))}<g transform="translate(1290 745) rotate(-5)"><rect x="-400" y="-112" width="800" height="224" rx="44" fill="#fff" /><rect x="-384" y="-96" width="768" height="192" rx="34" fill={R} {...L} strokeWidth="10" /><Txt x={0} y={46} s={122} c="#fff">EN 7 DÍAS?</Txt></g></Svg></AbsoluteFill>;
void [INK, VE];
