import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, rnd, Svg, Txt, Y} from './base';
import {Fig} from './cicada';
/** Miniatura horizontal: un numero de nueves que se aleja en perspectiva hasta perderse, sobre una carretera; Ajolulu camina encima. Verde. Esquina inferior derecha libre de texto. */
const N = 11;
export const Miniatura: React.FC = () => { let x = -30; const nueves = Array.from({length: N}, (_, i) => { const s = 720 * 0.77 ** i, r = {x: x + s * 0.36, s, y: 1060 - 560 * (1 - 0.77 ** i)}; x += s * 0.66; return r; }); return <AbsoluteFill><Svg>
  <defs><linearGradient id="nm" x2="0" y2="1"><stop offset="0" stopColor="#0E7A43" /><stop offset="1" stopColor="#7BD94B" /></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#nm)" /><path d="M0 1080 L1800 500 L1920 500 V1080 Z" fill="#0B4D33" opacity=".45" />
  {Array.from({length: 26}, (_, i) => <text key={i} x={rnd(`a${i}`) * 1900} y={80 + rnd(`b${i}`) * 420} fontSize={40 + rnd(`c${i}`) * 50} fill="#fff" opacity=".13" fontWeight="800">{Math.floor(rnd(`d${i}`) * 10)}</text>)}
  {nueves.map((n, i) => <g key={i}><Txt x={n.x + n.s * 0.03} y={n.y + n.s * 0.03} s={n.s} c={INK} borde={n.s * 0.13}>9</Txt><Txt x={n.x} y={n.y} s={n.s} c={['#FF5C8A', '#FFD23F', '#4FA3FF', '#FF9A3D', '#B47CFF'][i % 5]} borde={n.s * 0.1}>9</Txt></g>)}
  <Fig n="milo-02" x={1180} y={1050} h={470} />
  {[true, false].map((b) => <g key={String(b)}><Txt x={1210} y={135} s={112} c="#fff" borde={b ? 34 : undefined}>¿CUÁL ES EL</Txt><Txt x={1210} y={318} s={170} c={Y} borde={b ? 46 : undefined}>NÚMERO</Txt><Txt x={1210} y={485} s={146} c={Y} borde={b ? 42 : undefined}>MÁS GRANDE?</Txt></g>)}</Svg></AbsoluteFill>; };
