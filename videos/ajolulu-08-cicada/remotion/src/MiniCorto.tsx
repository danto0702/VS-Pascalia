import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, L, R, Txt, Y} from './base';
import {Cigarra} from './cicada';
import {G} from './pais';
/** Miniatura vertical: lupa gigante que descubre una cigarra dentro de la imagen negra. Lo importante va entre y=250 e y=1670. */
export const MINIS = ['resumen'];
export const MiniCorto: React.FC<{id: string}> = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <rect width="1080" height="1920" fill={Y} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M540 1130 L${540 + Math.cos(i * 0.449) * 1700} ${1130 + Math.sin(i * 0.449) * 1700} L${540 + Math.cos(i * 0.449 + 0.22) * 1700} ${1130 + Math.sin(i * 0.449 + 0.22) * 1700} Z`} fill="#FFE27A" />)}
  <g transform="rotate(-4 540 1130)"><rect x="70" y="810" width="940" height="760" rx="30" fill="#050507" stroke="#fff" strokeWidth="22" />{['Hola. Buscamos personas', 'muy inteligentes. Hay un', 'mensaje escondido en', 'esta imagen.'].map((t, i) => <text key={t} x="120" y={920 + i * 88} fontFamily="Courier New, monospace" fontWeight="700" fontSize="58" fill="#fff">{t}</text>)}<text x="150" y="1500" fontFamily="Courier New, monospace" fontWeight="700" fontSize="120" fill="#fff">3301</text></g>
  <G x={690} y={1230} giro={-32}><rect x="-44" y="300" width="88" height="330" rx="40" fill={R} {...L} strokeWidth="18" /><circle r="318" fill={INK} /><circle r="296" fill="#fff" /><circle r="258" fill="#CFF7E0" {...L} strokeWidth="14" /></G>
  <Cigarra x={690} y={1205} s={1.25} abre={0.5} /><path d="M520 1090 q40 -90 130 -110" stroke="#fff" strokeWidth="26" fill="none" strokeLinecap="round" />
  {[true, false].map((b) => ([['¿VES EL MENSAJE', 400, 104, '#fff'], ['ESCONDIDO?', 570, 132, R], ['CICADA 3301', 715, 104, '#fff']] as const).map(([t, y, s, c]) => <Txt key={t + b} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.26) : undefined}>{t}</Txt>))}
</svg></AbsoluteFill>;
