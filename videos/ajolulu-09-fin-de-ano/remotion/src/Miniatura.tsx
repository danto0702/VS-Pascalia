import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CREMA, INK, L, R, rnd, Svg, T, Txt, V, Y} from './base';
import {Fig} from './cicada';
/** Miniatura horizontal: la hoja del calendario ocupa todo y la pregunta va escrita en ella; se despega y detras hay fuegos. Esquina inferior derecha libre de texto. */
const Estallido: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => <g transform={`translate(${x} ${y})`}>{Array.from({length: 18}, (_, i) => <g key={i} transform={`rotate(${i * 20})`}><path d={`M${r * 0.3} 0 H${r * 0.86}`} stroke={i % 2 ? c : '#fff'} strokeWidth="13" strokeLinecap="round" /><circle cx={r} r="13" fill={i % 2 ? c : '#fff'} /></g>)}</g>;
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <defs><linearGradient id="nm" x2="0" y2="1"><stop offset="0" stopColor="#2A1278" /><stop offset="1" stopColor="#8E2FB0" /></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#nm)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={rnd(`mx${i}`) * 1920} cy={rnd(`my${i}`) * 1080} r={3 + rnd(`mr${i}`) * 4} fill="#fff" opacity=".7" />)}
  <Estallido x={1690} y={170} r={250} c={Y} /><Estallido x={1770} y={600} r={210} c={T} /><Estallido x={1500} y={930} r={230} c={R} /><Estallido x={60} y={1000} r={200} c={V} />
  <g transform="rotate(-3 800 540)">
    <path d="M70 60 H1560 V700 Q1500 900 1180 1010 H70 Z" fill="#B9A9E8" {...L} strokeWidth="16" transform="translate(26 26)" />
    <path d="M70 60 H1560 V650 Q1460 860 1120 1000 H70 Z" fill={CREMA} {...L} strokeWidth="16" /><path d="M70 60 H1560 V240 H70 Z" fill={R} {...L} strokeWidth="16" /><Txt x={815} y={205} s={150} c="#fff">DICIEMBRE</Txt>
    {[260, 815, 1370].map((x) => <rect key={x} x={x - 26} y="-10" width="52" height="130" rx="26" fill="#E8EEF8" {...L} strokeWidth="13" />)}
    <Txt x={815} y={400} s={148}>¿POR QUÉ EL AÑO</Txt><Txt x={120} y={660} s={156} a="start">ACABA</Txt><Txt x={120} y={850} s={156} a="start">EL</Txt>
    <Txt x={1040} y={840} s={400} c={R} borde={0}>31</Txt><path transform="translate(24 44)" d="M770 640 C790 470 1290 440 1330 640 C1360 850 800 900 760 700 C740 600 860 500 1010 480" fill="none" stroke="#6E2A86" strokeWidth="20" strokeLinecap="round" /><Txt x={1455} y={730} s={240}>?</Txt>
    <path d="M1560 650 Q1460 860 1120 1000 Q1230 860 1200 800 Q1420 800 1560 650 Z" fill="#E6D9B8" {...L} strokeWidth="14" /></g>
  <Fig n="milo-05" x={1610} y={1040} h={430} /></Svg></AbsoluteFill>;
