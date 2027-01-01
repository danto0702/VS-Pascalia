import React from 'react';
import {useCurrentFrame} from 'remotion';
import {brota, Carta, COL, CREMA, GranX, INK, L, R, rnd, Silla, T, Txt, useE, va, Virus, Y} from './base';

/** Rotulo superior: es el texto en pantalla de la escena. */
export const Titulo: React.FC<{t: number; hasta?: number; children: string; y?: number; s?: number; c?: string; x?: number}> = ({t, hasta = 99, children, y = 150, s = 92, c = Y, x = y > 900 ? 1180 : 960}) => {
  const {f} = useE(), k = brota(f, t, 13), o = va(f, hasta, hasta + 0.2, 1, 0), z = Math.min(s, (2 * Math.min(x, 1920 - x) - 80) / (children.length * 0.55));
  return k <= 0 || o <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><Txt x={0} y={0} s={z} c={c} borde={24}>{children}</Txt></g>;
};
export const Etiqueta: React.FC<{x: number; y: number; k?: number; c?: string; tc?: string; s?: number; children: string}> = ({x, y, k = 1, c = CREMA, tc = INK, s = 44, children}) => {
  const w = children.length * s * (children === children.toUpperCase() ? 0.82 : 0.68) + 60;
  return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.6} fill={c} {...L} /><Txt x={0} y={s * 0.36} s={s} c={tc}>{children}</Txt></g>;
};
export const Persona: React.FC<{x: number; y: number; s?: number; piel?: string; ropa?: string; pelo?: string; triste?: boolean; op?: number}> = ({x, y, s = 1, piel = '#D99A6C', ropa = T, pelo = '#3A2218', triste, op = 1}) => {
  const f = useCurrentFrame(), pest = (f + x) % 95 < 5 ? 0.1 : 1;
  return s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}><path d="M-72 150 V96 Q-72 52 0 52 Q72 52 72 96 V150 Z" fill={ropa} {...L} /><circle r="58" fill={piel} {...L} /><path d="M-58 -4 Q-66 -70 0 -70 Q66 -70 58 -4 Q40 -34 0 -34 Q-40 -34 -58 -4 Z" fill={pelo} {...L} />{[-20, 20].map((q) => <ellipse key={q} cx={q} cy="2" rx="7" ry={9 * pest} fill={INK} />)}<path d={triste ? 'M-14 34 Q0 22 14 34' : 'M-16 24 Q0 40 16 24'} {...L} strokeWidth="5" fill="none" /></g>;
};
export const Arbol: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#3E9B57'}) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 0 L-11 -120 H11 L16 0 Z" fill="#7A4A2A" {...L} /><path d="M0 -330 C80 -330 104 -262 78 -226 C124 -196 98 -112 0 -112 C-98 -112 -124 -196 -78 -226 C-104 -262 -80 -330 0 -330 Z" fill={c} {...L} /></g>;
export const Casa: React.FC<{x: number; y: number; s: number; c?: string; luz?: number; cruz?: boolean}> = ({x, y, s, c = '#FFE3B0', luz = 1, cruz}) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-110" y="-150" width="220" height="150" fill={c} {...L} /><path d="M-140 -142 L0 -250 L140 -142 Z" fill={cruz ? '#fff' : R} {...L} />{cruz ? <path d="M0 -218 V-162 M-28 -190 H28" stroke={R} strokeWidth="18" /> : null}<rect x="-28" y="-88" width="56" height="88" fill="#7A4A2A" {...L} />{[-76, 50].map((q) => <rect key={q} x={q} y="-112" width="34" height="40" fill={luz ? Y : '#3A3560'} fillOpacity={luz || 1} {...L} strokeWidth="6" />)}</g>
);
export const Lupa: React.FC<{x: number; y: number; s: number; giro?: number}> = ({x, y, s, giro = 0}) => s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}><path d="M0 76 V190" stroke={INK} strokeWidth="44" strokeLinecap="round" /><path d="M0 84 V188" stroke="#8A4B2A" strokeWidth="26" strokeLinecap="round" /><circle r="78" fill="#DDF7FF" fillOpacity=".35" stroke={INK} strokeWidth="26" /><circle r="78" fill="none" stroke="#E8EEF8" strokeWidth="11" /><path d="M-46 -22 Q-34 -46 -10 -50" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" /></g>;
export const Puerta: React.FC<{x: number; y: number; w?: number; h?: number; abre: number; c?: string; dentro?: string; s?: number; children?: React.ReactNode}> = ({x, y, w = 260, h = 460, abre, c = '#8A4B2A', dentro = '#FFF3C4', s = 1, children}) => {
  const q = w * (1 - abre * 0.82), d = abre * 34;
  return s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2 - 20} y={-h - 20} width={w + 40} height={h + 20} rx="10" fill="#5A2E1A" {...L} /><rect x={-w / 2} y={-h} width={w} height={h} fill={abre > 0.02 ? dentro : c} {...L} />{abre > 0.3 ? children : null}<path d={`M${-w / 2} ${-h} L${-w / 2 + q} ${-h + d} V${d * 0.5} L${-w / 2} 0 Z`} fill={c} {...L} /><circle cx={-w / 2 + q - 24} cy={-h / 2 + d} r="11" fill={Y} {...L} strokeWidth="6" /></g>;
};
export const Noche: React.FC<{luces?: number}> = ({luces = 1}) => {
  const f = useCurrentFrame();
  return <g><rect width="1920" height="1080" fill="#0B1230" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={rnd(`nx${i}`) * 1920} cy={rnd(`ny${i}`) * 560} r={2 + rnd(`nr${i}`) * 3} fill="#fff" opacity={0.35 + 0.3 * Math.sin(f / 16 + i)} />)}<circle cx="1770" cy="130" r="66" fill="#F4EBC8" /><circle cx="1800" cy="114" r="58" fill="#0B1230" /><path d="M0 800 Q360 640 760 770 T1500 730 T1920 780 V1080 H0 Z" fill="#141D45" /><rect y="858" width="1920" height="222" fill="#0C1030" /><circle cx="960" cy="800" r="420" fill={Y} opacity={0.13 * luces} /></g>;
};
export const Lluvia: React.FC<{op?: number}> = ({op = 0.4}) => { const f = useCurrentFrame(); return <g opacity={op}>{Array.from({length: 70}, (_, i) => { const y = (rnd(`ly${i}`) * 1200 + f * (26 + (i % 5) * 4)) % 1200 - 60, x = rnd(`lx${i}`) * 2100 - y * 0.12; return <path key={i} d={`M${x} ${y} l-7 58`} stroke="#A9D4FF" strokeWidth="4" strokeLinecap="round" />; })}</g>; };

/** La mesa de los invitados: motivo del video. vacia = brillo de la silla X; covid 0..1 = cambia de silla. */
export const Mesa: React.FC<{ks?: number[]; tarjeta?: number; plato?: number; covid?: number; luz?: string; brillo?: number}> = ({ks, tarjeta = 1, plato = 1, covid, luz, brillo = 0}) => {
  const f = useCurrentFrame(), xs = covid === undefined ? [330, 645, 960, 1275, 1590] : [210, 510, 810, 1110, 1410, 1710], nom = ['ébola', 'zika', 'X', 'lassa', 'nipah', 'covid-19'], vac = 2, sx = covid === undefined ? 1.06 : 1;
  const cx = covid === undefined ? 0 : xs[2] + (xs[5] - xs[2]) * covid;
  return (
    <g>
      <rect x="-200" y="-200" width="2320" height="1020" fill={luz ?? '#4A2A6A'} opacity=".55" /><rect x="-200" y="820" width="2320" height="460" fill="#2A1440" /><g transform="translate(960 0)"><path d="M0 -200 V120" {...L} /><path d="M-110 190 Q-100 110 0 110 Q100 110 110 190 Z" fill={Y} {...L} /><path d="M-110 194 L-420 860 H420 L110 194 Z" fill="#FFF3C4" opacity={0.12 + brillo * 0.16} /></g>
      {xs.map((x, i) => <Silla key={i} x={x} y={740} s={sx * 1.12} c={i === vac ? Y : '#B8743A'} />)}
      {xs.map((x, i) => i === vac || i === 5 ? null : <Virus key={i} x={x} y={540} r={88} c={COL[i]} i={i} k={ks ? ks[i] : 1} />)}
      {covid !== undefined ? <Virus x={cx} y={540 - Math.sin(covid * Math.PI) * 190} r={88} c={R} i={5} /> : null}
      <path d="M60 690 H1860 L1910 800 H10 Z" fill="#C98548" {...L} /><rect x="10" y="800" width="1900" height="56" fill="#9A5F2E" {...L} />
      {xs.map((x, i) => { const k = i === vac ? tarjeta : i === 5 ? Math.max(0, (covid ?? 0) * 10 - 9) : 1, w = i === vac ? 150 : 218; return <g key={i}>{i !== vac || plato > 0 ? <g opacity={i === vac ? plato : 1}><ellipse cx={x} cy="722" rx="84" ry="19" fill="#fff" {...L} strokeWidth="6" /><ellipse cx={x} cy="720" rx="50" ry="10" fill="#E3E9F4" /></g> : null}{k > 0 ? <g transform={`translate(${x} 790) scale(${k})`}><path d={`M${-w / 2} -38 H${w / 2} L${w / 2 + 8} 42 H${-w / 2 - 8} Z`} fill={i === vac ? Y : CREMA} {...L} />{i === vac ? <GranX x={0} y={2} s={0.2} c={INK} /> : <Txt x={0} y={17} s={42}>{nom[i]}</Txt>}</g> : null}</g>; })}
      {brillo > 0 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={xs[2] + Math.cos(f / 20 + i * 1.05) * 170} cy={560 + Math.sin(f / 20 + i * 1.05) * 170} r="8" fill={Y} opacity={brillo} />) : null}
    </g>
  );
};
/** Tarjeta con icono y rotulo que entra de golpe. */
export const Ficha: React.FC<{x: number; y: number; t: number; w?: number; h?: number; c?: string; rot: string; s?: number; giro?: number; op?: number; children?: React.ReactNode}> = ({x, y, t, w = 330, h = 400, c, rot, s = 44, giro = 0, op, children}) => {
  const {f} = useE();
  return <Carta x={x} y={y} w={w} h={h} s={brota(f, t)} giro={giro} c={c} op={op}><g transform="translate(0 -36)">{children}</g><Txt x={0} y={h / 2 - 34} s={s}>{rot}</Txt></Carta>;
};
