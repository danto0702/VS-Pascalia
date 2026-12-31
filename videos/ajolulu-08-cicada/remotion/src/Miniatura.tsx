import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CREMA, INK, L, rnd, Svg, Txt, Y} from './base';
import {Cigarra} from './cicada';
import {G} from './pais';
/** Miniatura horizontal: de noche, un cartel con una cigarra verde que brilla y una taza de espaldas que la alumbra. Sin Ajolulu. Esquina inferior derecha libre. */
const LUZ = '#4DFFA0';
export const Miniatura: React.FC = () => <AbsoluteFill><Svg>
  <defs><radialGradient id="ng"><stop offset="0" stopColor="#1FAF6B" stopOpacity=".85" /><stop offset="1" stopColor="#1FAF6B" stopOpacity="0" /></radialGradient></defs>
  <rect width="1920" height="1080" fill="#04100B" />
  {Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 220 - 30} y={560 - rnd(`e${i}`) * 230} width="190" height="800" fill="#0A2419" />{Array.from({length: 12}, (_, k) => rnd(`v${i}${k}`) < 0.6 ? null : <rect key={k} x={i * 220 + (k % 3) * 52} y={600 + Math.floor(k / 3) * 90} width="28" height="42" fill="#1F6B48" />)}</g>)}
  <circle cx="1210" cy="640" r="760" fill="url(#ng)" />
  <path d="M640 800 L920 330 H1500 V1040 H920 Z" fill="#E9FFD0" opacity=".28" />
  <rect x="1160" y="250" width="110" height="900" fill="#3B3A34" {...L} strokeWidth="14" />
  <g transform="translate(1215 700) rotate(3)"><rect x="-300" y="-330" width="600" height="690" fill="#07150F" stroke={LUZ} strokeWidth="16" /><rect x="-60" y="-372" width="120" height="70" fill="#F3DE93" {...L} />
    <circle cy="10" r="250" fill="url(#ng)" /><Cigarra x={0} y={-50} s={1.62} abre={0.42} linea={LUZ} /></g>
  {/* La taza, de espaldas, con linterna */}
  <G x={410} y={850} s={1.22}><path d="M-60 -250 q-50 -60 0 -110 q46 -52 0 -104 M40 -250 q-44 -52 4 -96" stroke="#CFEFDD" strokeWidth="20" fill="none" strokeLinecap="round" opacity=".75" />
    <path d="M-172 -120 Q-290 -120 -280 10 Q-270 110 -160 96" stroke={INK} strokeWidth="66" fill="none" /><path d="M-172 -120 Q-290 -120 -280 10 Q-270 110 -160 96" stroke="#D8CFB8" strokeWidth="42" fill="none" />
    <path d="M-180 -200 H180 L160 170 Q150 220 100 220 H-100 Q-150 220 -160 170 Z" fill={CREMA} {...L} strokeWidth="15" /><path d="M60 -194 H176 L156 168 Q148 214 100 214 H70 Q110 60 60 -194 Z" fill="#C9F5D8" /><ellipse cy="-200" rx="182" ry="42" fill="#5A3A28" {...L} strokeWidth="15" />
    <g transform="translate(200 0) rotate(-18)"><rect x="-90" y="-34" width="170" height="68" rx="16" fill="#D8274A" {...L} strokeWidth="12" /><path d="M76 -34 L140 -66 V66 L76 34 Z" fill="#D8274A" {...L} strokeWidth="12" /><ellipse cx="140" rx="20" ry="66" fill="#FFF9C4" {...L} strokeWidth="9" /></g><path d="M150 -60 Q206 -56 204 6 Q180 36 146 30" fill={CREMA} {...L} strokeWidth="13" /></G>
  <Txt x={960} y={150} s={112} c="#fff" borde={42}>EL ACERTIJO</Txt><Txt x={960} y={330} s={188} c={Y} borde={56}>CICADA 3301</Txt>
</Svg></AbsoluteFill>;
