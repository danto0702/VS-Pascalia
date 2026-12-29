import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COL, CREMA, Fondo, GranX, L, Pj, R, Rayos, Silueta, Svg, T, Txt, Virus, Y} from './base';
import {Puerta} from './piezas';
/** Tres propuestas de miniatura. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC<{v: string}> = ({v}) => v === 'E' || v === 'D' ? <Nueva /> : <Escena v={v} />;
const Escena: React.FC<{v: string}> = ({v}) => v === 'D' || v === 'E' ? (
  <AbsoluteFill><Fondo a="#B0123F" b="#22082E" luz="#FF7A3C" x="68% 62%" polvo={false} />
    <Svg><Rayos x={1290} y={600} c={Y} op={0.2} /><GranX x={1290} y={885} s={1.02} giro={-5} c={R} /><Virus x={985} y={900} r={92} c={COL[1]} i={1} animo="triste" /><Virus x={1590} y={890} r={92} c={COL[3]} i={3} animo="triste" />
      <Txt x={1290} y={175} s={v === 'E' ? 140 : 150} c="#fff" borde={44}>{v === 'E' ? '¿LA PRÓXIMA' : 'LA PRÓXIMA'}</Txt><Txt x={1290} y={345} s={150} c="#fff" borde={44}>ENFERMEDAD</Txt><Txt x={1290} y={610} s={v === 'E' ? 216 : 250} c={Y} borde={56}>{v === 'E' ? 'MORTAL?' : 'MORTAL'}</Txt>
      <path d="M110 40 H560 Q620 40 620 100 V210 Q620 270 560 270 H430 L375 345 L340 270 H110 Q50 270 50 210 V100 Q50 40 110 40 Z" fill="#fff" {...L} strokeWidth="14" /><Txt x={335} y={212} s={160}>¿QUÉ?</Txt></Svg>
    <Pj n="milo-07" x={335} base={1130} h={790} /></AbsoluteFill>
) : v === 'A' ? (
  <AbsoluteFill><Fondo a="#C2184B" b="#3A0B3A" luz="#FF8A3C" x="68% 65%" polvo={false} />
    <Svg><Rayos x={1290} y={740} c={Y} op={0.22} /><Virus x={905} y={790} r={105} c={COL[1]} i={1} animo="triste" /><Virus x={1665} y={760} r={105} c={COL[3]} i={3} animo="triste" /><GranX x={1285} y={765} s={1.75} giro={-5} />
      <Txt x={1270} y={225} s={212} c="#fff" borde={50}>NO EXISTE</Txt><Txt x={1270} y={425} s={136} c={Y} borde={42}>Y YA LE TEMEN</Txt></Svg>
    <Pj n="milo-07" x={350} base={1120} h={930} /></AbsoluteFill>
) : v === 'B' ? (
  <AbsoluteFill><Fondo a="#0E8F9E" b="#0B2A5E" luz={Y} x="68% 60%" polvo={false} />
    <Svg><Rayos x={1290} y={700} c="#fff" op={0.14} />
      <g transform="translate(1265 735) rotate(-3)"><rect x="-430" y="-265" width="860" height="700" rx="40" fill="#fff" /><rect x="-410" y="-245" width="820" height="680" rx="28" fill={CREMA} {...L} strokeWidth="12" />
        <Virus x={-310} y={-135} r={52} c={COL[0]} i={1} animo="triste" /><Txt x={-210} y={-98} s={112} a="start">ébola</Txt><path d="M-370 -40 H370" stroke="#D8CDB0" strokeWidth="8" />
        <rect x="-450" y="0" width="900" height="250" rx="40" fill={Y} {...L} strokeWidth="14" /><Silueta x={-290} y={125} s={0.72} /><GranX x={90} y={125} s={0.8} c={R} /></g>
      <Txt x={1255} y={270} s={176} c="#fff" borde={50}>0 ENFERMOS</Txt></Svg>
    <Pj n="milo-07" x={330} base={1130} h={850} /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#2A1E6E" b="#0A0720" luz={R} x="68% 60%" polvo={false} />
    <Svg><Rayos x={1290} y={720} c={R} op={0.2} /><rect y="1010" width="1920" height="70" fill="#07041A" /><path d="M1100 1010 L700 1080 H1880 L1480 1010 Z" fill={Y} opacity=".5" />
      <Puerta x={1290} y={1012} w={440} h={650} abre={0.62} c={T} dentro="#120A30"><GranX x={70} y={-320} s={1.15} /></Puerta>
      <Txt x={1290} y={235} s={146} c="#fff" borde={50}>¿LA PRÓXIMA?</Txt></Svg>
    <Pj n="milo-07" x={350} base={1120} h={870} /></AbsoluteFill>
);
/** Version puesta en el canal: X gigante al centro y Ajolulu serio delante. */
const Nueva: React.FC = () => <AbsoluteFill><Svg>
  <rect width="1920" height="1080" fill="#FFF3D6" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0 V1080 M0 ${i * 160} H1920`} stroke="#F0DDB0" strokeWidth="6" />)}
  <GranX x={960} y={560} s={2.35} giro={0} c={R} />
  <Virus x={280} y={540} r={165} c={COL[1]} i={1} animo="triste" /><Virus x={1640} y={540} r={165} c={COL[3]} i={3} animo="triste" />
  </Svg><Pj n="milo-10" x={985} base={985} h={600} /><Svg>
  <Txt x={960} y={165} s={128} c="#fff" borde={46}>LA PRÓXIMA ENFERMEDAD</Txt><Txt x={960} y={1035} s={250} c={Y} borde={62}>MORTAL</Txt>
</Svg></AbsoluteFill>;
