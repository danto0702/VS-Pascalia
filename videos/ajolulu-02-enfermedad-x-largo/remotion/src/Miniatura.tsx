import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {COL, CREMA, Fondo, GranX, L, Pj, R, Rayos, Silueta, Svg, T, Txt, Virus, Y} from './base';
import {Puerta} from './piezas';
/** Tres propuestas de miniatura. La esquina inferior derecha queda libre: ahi YouTube pone la duracion. */
export const Miniatura: React.FC<{v: string}> = ({v}) => <Freeze frame={40}><Escena v={v} /></Freeze>;
const Escena: React.FC<{v: string}> = ({v}) => v === 'A' ? (
  <AbsoluteFill><Fondo a="#C2184B" b="#3A0B3A" luz="#FF8A3C" x="68% 65%" polvo={false} />
    <Svg><Rayos x={1290} y={740} c={Y} op={0.22} /><Virus x={905} y={790} r={105} c={COL[1]} i={0} animo="triste" /><Virus x={1665} y={760} r={105} c={COL[3]} i={3} animo="triste" /><GranX x={1285} y={765} s={1.75} giro={-5} />
      <Txt x={1270} y={225} s={212} c="#fff" borde={50}>NO EXISTE</Txt><Txt x={1270} y={425} s={136} c={Y} borde={42}>Y YA LE TEMEN</Txt></Svg>
    <Pj n="milo-07" x={350} base={1120} h={930} /></AbsoluteFill>
) : v === 'B' ? (
  <AbsoluteFill><Fondo a="#0E8F9E" b="#0B2A5E" luz={Y} x="68% 60%" polvo={false} />
    <Svg><Rayos x={1290} y={700} c="#fff" op={0.14} />
      <g transform="translate(1265 735) rotate(-3)"><rect x="-430" y="-265" width="860" height="700" rx="40" fill="#fff" /><rect x="-410" y="-245" width="820" height="680" rx="28" fill={CREMA} {...L} strokeWidth="12" />
        <Virus x={-310} y={-135} r={52} c={COL[0]} i={0} /><Txt x={-210} y={-98} s={112} a="start">ébola</Txt><path d="M-370 -40 H370" stroke="#D8CDB0" strokeWidth="8" />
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

