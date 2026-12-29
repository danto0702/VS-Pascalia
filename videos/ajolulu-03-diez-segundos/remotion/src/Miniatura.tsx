import React from 'react';
import {AbsoluteFill} from 'remotion';
import {L, Pj, R, Svg, Txt, Y} from './base';
import {Cel} from './cosas';
/** Miniatura horizontal: celular cayendo en grande y Ajolulu a la derecha. La esquina inferior derecha queda libre para la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <rect width="1920" height="1080" fill="#FF8A3C" /><path d="M0 0 H1920 V330 L0 560 Z" fill="#FFB347" /><rect y="940" width="1920" height="140" fill="#8A3F1C" /><path d="M0 940 H1920" {...L} strokeWidth="12" />
  {[250, 400, 550].map((x, i) => <path key={x} d={`M${x} ${[180, 60, 150][i]} v-190`} stroke="#fff" strokeWidth="24" strokeLinecap="round" />)}
  <Cel x={330} y={560} s={2.9} giro={-24} animo="susto" />
  </Svg><Pj n="milo-06" x={1620} base={900} h={600} espejo /><Svg>
  <Txt x={1240} y={190} s={146} c="#fff" borde={52}>¿VER EL FUTURO</Txt>
  <g transform="translate(990 560) rotate(-5)"><rect x="-340" y="-300" width="680" height="530" rx="60" fill={R} {...L} strokeWidth="16" /><Txt x={0} y={20} s={360} c={Y} borde={50}>10</Txt><Txt x={0} y={170} s={116} c="#fff" borde={30}>SEGUNDOS</Txt></g>
  <Txt x={990} y={985} s={190} c="#fff" borde={46}>ANTES?</Txt>
</Svg></AbsoluteFill>;
