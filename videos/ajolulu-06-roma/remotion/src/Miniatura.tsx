import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Svg, Txt, Y} from './base';
import {Act, Brillo, Calle, Coliseo, Encendedor, Obj} from './roma';
/** Miniatura horizontal: de noche, el soldado ve prender el encendedor. Sin Ajolulu. La esquina inferior derecha queda libre para la duracion. */
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <Calle casas={false} noche={0.72} /><Coliseo x={420} y={800} s={0.95} />
  <rect width="1920" height="1080" fill="#0B0A3A" opacity=".42" />
  <Brillo x={880} y={330} r={760} c="#FFB23C" op={0.75} />
  <Act n="soldado-05" x={1440} y={1330} h={1320} quieto flip={false} />
  <Obj n="objeto-02" x={270} y={430} h={620} giro={-8} />
  <Encendedor x={850} y={480} s={1.5} giro={-6} />
  <Txt x={40} y={890} s={128} c="#fff" borde={44} a="start">TU MOCHILA EN LA</Txt><Txt x={40} y={1045} s={176} c={Y} borde={52} a="start">ANTIGUA ROMA</Txt>
</Svg></AbsoluteFill>;
