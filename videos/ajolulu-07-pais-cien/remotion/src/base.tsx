import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE} from './fuente';
import {CONGO, FRONTERAS, MALASIA, TIERRA} from './mapa';
import tiempos from './tiempos.json';
import corto from './tiempos-short.json';

export const FPS = 30, INK = '#1B1040', Y = '#FFD23F', T = '#12B5C4', R = '#FF5C7A', V = '#7BC950', M = '#8A5CF6', CREMA = '#FFFBEF';
export const COL = ['#FF7FA5', '#7BC950', '#FF9B42', '#4FA3FF', '#B07BFF', '#F9D44A'];
export const suave = Easing.inOut(Easing.cubic);
export const L = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const va = (f: number, t0: number, t1: number, a = 0, b = 1, easing = suave) =>
  interpolate(f / FPS, [t0, Math.max(t1, t0 + 0.01)], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const brota = (f: number, t: number, damping = 11) => (f <= t * FPS ? 0 : spring({frame: f - t * FPS, fps: FPS, config: {damping, stiffness: 170}}));
export const rnd = (s: string | number) => random(`k${s}`);

type Dato = {inicio: number; palabras: [string, number][]};
/** Las escenas del Short se numeran desde la 101 (la 101 es su primera frase). */
const E = {...tiempos.escenas, ...Object.fromEntries(Object.entries(corto.escenas).map(([k, e]) => [`e${100 + Number(k.slice(1))}`, e]))} as unknown as Record<string, Dato>;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
export const inicio = (n: number) => E[`e${String(n).padStart(2, '0')}`]?.inicio ?? (n > 100 ? corto.fin : tiempos.fin);
/** Segundo de la escena en que se dice una palabra (por su comienzo). */
export const dice = (n: number, p: string, vez = 1) => {
  const t = E[`e${String(n).padStart(2, '0')}`].palabras.filter(([w]) => norm(w).startsWith(p))[vez - 1];
  if (!t) throw new Error(`Escena ${n}: no se dice "${p}" (${vez})`);
  return t[1];
};
export const Esc = createContext(1);
export const useE = () => {
  const n = useContext(Esc), f = useCurrentFrame();
  const vol = n > 100 ? corto.volumen : tiempos.volumen, v = vol[Math.min(vol.length - 1, Math.round(inicio(n) * FPS) + f)] ?? 0;
  return {n, f, v, d: inicio(n + 1) - inicio(n), w: (p: string, vez = 1) => dice(n, p, vez)};
};

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={style}><svg viewBox="0 0 1920 1080" width="1920" height="1080">{children}</svg></AbsoluteFill>
);
export const Txt: React.FC<{x: number; y: number; s: number; c?: string; children: React.ReactNode; borde?: number; bc?: string; a?: 'middle' | 'start' | 'end'; op?: number}> = ({x, y, s, c = INK, children, borde, bc = INK, a = 'middle', op}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FUENTE} fontWeight="800" fontSize={s} fill={c} opacity={op} stroke={borde ? bc : undefined} strokeWidth={borde} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);
/** Personaje apoyado en (x, base). Con "habla" rebota con la voz. */
export const Pj: React.FC<{n: string; x: number; base: number; h: number; habla?: boolean; k?: number; giro?: number; espejo?: boolean; op?: number}> = ({n, x, base, h, habla, k = 1, giro = 0, espejo, op = 1}) => {
  const {f, v: vol} = useE(), v = habla ? vol : 0, sy = 1 + Math.sin(f / 11 + x) * 0.008 + v * 0.045;
  return k <= 0 ? null : (
    <Img src={staticFile(`personajes/${n}.png`)} style={{position: 'absolute', height: h, left: x, top: base - h, transformOrigin: '50% 100%', opacity: op, transform: `translateX(-50%) scale(${(espejo ? -1 : 1) * k * (2 - sy)}, ${k * sy}) rotate(${giro + v * 1.5 * Math.sin(f / 3.2)}deg)`}} />
  );
};

export const Fondo: React.FC<{a: string; b: string; luz?: string; x?: string; polvo?: boolean}> = ({a, b, luz, x = '50% 40%', polvo = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(140deg, ${a}, ${b})`}}>
      {luz ? <AbsoluteFill style={{opacity: 0.62 + Math.sin(f / 28) * 0.05, background: `radial-gradient(circle at ${x}, ${luz}, transparent 58%)`}} /> : null}
      {polvo ? Array.from({length: 24}, (_, i) => { const d = 5 + (i % 6) * 4; return <div key={i} style={{position: 'absolute', left: (i * 397) % 1920, top: (((i * 263) % 1080) - f * (0.4 + (i % 5) * 0.18) + 10800) % 1080, width: d, height: d, borderRadius: d, background: '#fff', opacity: 0.08 + (i % 4) * 0.04}} />; }) : null}
    </AbsoluteFill>
  );
};
export const Rayos: React.FC<{x: number; y: number; c?: string; op?: number; v?: number}> = ({x, y, c = '#fff', op = 0.1, v = 0.35}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${f * v})`} opacity={op}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-140 -2200 H140 Z" transform={`rotate(${i * 30})`} fill={c} />)}</g>;
};
export const Piso: React.FC<{y?: number; c?: string}> = ({y = 850, c = '#120A30'}) => <g><rect y={y} width="1920" height={1080 - y} fill={c} opacity=".82" /><rect y={y - 5} width="1920" height="10" fill={INK} /></g>;

/** Laboratorio de Ajolulu. luz 0 = noche, 1 = encendido. */
export const Lab: React.FC<{luz?: number; medio?: boolean}> = ({luz = 0.5, medio}) => {
  const f = useCurrentFrame(), col = ['#FF7FA5', T, Y, M];
  return (
    <g>
      <rect width="1920" height="1080" fill="#FFB067" opacity={luz * 0.28} />
      {(medio ? [60, 700, 1340] : [40, 1380]).flatMap((x0) => [330, 600].map((y0, r) => (
        <g key={`${x0}${y0}`} opacity={0.4 + luz * 0.45}>
          <rect x={x0} y={y0} width="500" height="20" rx="8" fill="#6B4A9E" {...L} />
          {[0, 1, 2, 3].map((i) => { const c = col[(i + r + (x0 > 900 ? 2 : 0)) % 4]; return (
            <g key={i} transform={`translate(${x0 + 65 + i * 122} ${y0 - 4})`}>
              {i % 2 ? <path d="M-14 -120 V-74 L-46 -8 Q-48 0 -38 0 H38 Q48 0 46 -8 L14 -74 V-120 Z" fill="#DDF7FF" fillOpacity=".35" {...L} /> : <rect x="-30" y="-112" width="60" height="112" rx="16" fill="#DDF7FF" fillOpacity=".35" {...L} />}
              {i % 2 ? <path d="M-29 -40 H29 L43 -8 Q44 -4 38 -4 H-38 Q-44 -4 -43 -8 Z" fill={c} /> : <path d="M-26 -62 H26 V-16 Q26 -4 14 -4 H-14 Q-26 -4 -26 -16 Z" fill={c} />}
              {[0, 1].map((b) => { const p = ((f + b * 23 + i * 9) % 50) / 50; return <circle key={b} cx={Math.sin(b * 4 + i) * 12} cy={-12 - p * 40} r={5} fill="#fff" opacity={0.7 * (1 - p)} />; })}
            </g>); })}
        </g>
      )))}
      <Piso />
    </g>
  );
};
export const Biblioteca: React.FC = () => (
  <g>
    <rect width="1920" height="1080" fill="#5B2F1E" opacity=".75" />
    {[0, 1, 2].flatMap((r) => Array.from({length: 34}, (_, i) => { const w = 34 + rnd(`w${r}${i}`) * 16, h = 130 + rnd(`h${r}${i}`) * 55; return <rect key={`${r}${i}`} x={i * 58} y={285 + r * 260 - h} width={w} height={h} rx="5" fill={['#B4543F', '#2F8F8B', '#D59A3A', '#7A5AA8', '#4C6FA8'][(i + r * 2) % 5]} stroke={INK} strokeWidth="5" opacity=".5" />; }))}
    {[285, 545, 805].map((y) => <rect key={y} y={y} width="1920" height="18" fill="#3A1C12" />)}<Piso c="#2A120B" />
  </g>
);

export const GranX: React.FC<{x: number; y: number; s: number; giro?: number; op?: number; c?: string}> = ({x, y, s, giro = 0, op = 1, c = Y}) => {
  const d = 'M-100 -120 L100 120 M100 -120 L-100 120';
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} opacity={op} fill="none" strokeLinecap="round">
      <path d={d} stroke="#fff" strokeWidth="112" /><path d={d} stroke={INK} strokeWidth="92" /><path d={d} stroke={c} strokeWidth="66" /><path d="M-104 -134 L-60 -82 M92 -128 L70 -101" stroke="#fff" strokeWidth="11" opacity=".75" />
    </g>
  );
};
export const Virus: React.FC<{x: number; y: number; r: number; c: string; i?: number; k?: number; animo?: 'feliz' | 'triste'; ojos?: boolean; giro?: number; op?: number}> = ({x, y, r, c, i = 0, k = 1, animo, ojos = true, giro = 0, op = 1}) => {
  const f = useCurrentFrame(), pest = (f + i * 23) % 95 < 5 ? 0.1 : 1, feliz = animo ? animo === 'feliz' : i % 3 > 0;
  return k <= 0 ? null : (
    <g opacity={op} transform={`translate(${x} ${y + Math.sin(f / 14 + i) * r * 0.07}) rotate(${giro + Math.sin(f / 18 + i * 2) * 8}) scale(${(k * r) / 50})`}>
      {Array.from({length: 9}, (_, j) => <g key={j} transform={`rotate(${j * 40 + i * 13})`}><path d="M0 -44 V-64" {...L} /><circle cy="-67" r="8" fill={c} {...L} strokeWidth="5" /></g>)}
      <circle r="47" fill={c} {...L} strokeWidth="7" /><path d="M-28 -20 Q-18 -34 -4 -34" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".7" />
      {ojos ? <><g transform={`scale(1 ${pest})`}>{[-15, 15].map((q) => <g key={q}><circle cx={q} cy="-3" r="10" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx={q + 2} cy="-2" r="4.5" fill={INK} /></g>)}</g><path d={feliz ? 'M-12 17 Q0 28 12 17' : 'M-10 23 Q0 14 10 23'} {...L} strokeWidth="5" fill="none" /></> : null}
    </g>
  );
};
/** Microbio desconocido: contorno punteado y signo de interrogacion. */
export const Silueta: React.FC<{x: number; y: number; s: number; que?: string; c?: string}> = ({x, y, s, que = '?', c = INK}) => {
  const f = useCurrentFrame();
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${f * 0.7})`}>{Array.from({length: 10}, (_, j) => <circle key={j} cx={Math.cos(j * 0.628) * 124} cy={Math.sin(j * 0.628) * 124} r="13" fill={c} stroke="#fff" strokeWidth="6" />)}<circle r="98" fill={c} fillOpacity=".92" stroke="#fff" strokeWidth="9" strokeDasharray="24 17" strokeLinecap="round" /></g>
      <Txt x={0} y={50} s={142} c={Y}>{que}</Txt>
    </g>
  );
};
/** Tarjeta con borde de calcomania. */
export const Carta: React.FC<{x: number; y: number; w: number; h: number; s?: number; giro?: number; c?: string; op?: number; children?: React.ReactNode}> = ({x, y, w, h, s = 1, giro = 0, c = CREMA, op = 1, children}) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} opacity={op}><rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx="36" fill="#fff" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx="26" fill={c} {...L} />{children}</g>
);
export const Animal: React.FC<{t: 'murcielago' | 'cerdo' | 'vaca' | 'mono' | 'ave' | 'raton' | 'camello'; x: number; y: number; s?: number; enojo?: boolean; giro?: number}> = ({t, x, y, s = 1, enojo, giro = 0}) => {
  const f = useCurrentFrame(), al = Math.sin(f / 5) * 9, pest = (f + x) % 100 < 5 ? 0.1 : 1;
  const c = {murcielago: '#6B4FA0', cerdo: '#FFA3B8', vaca: '#F4EDE2', mono: '#A86B3C', ave: '#4FA3FF', raton: '#A9B2C3', camello: '#D9A860'}[t];
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
      {t === 'murcielago' ? [-1, 1].map((q) => <path key={q} transform={`scale(${q} 1) rotate(${al})`} d="M38 0 Q90 -78 170 -56 Q150 -28 154 6 Q128 -8 112 24 Q92 4 72 34 Q62 18 38 24 Z" fill="#54398A" {...L} />) : null}
      {t === 'murcielago' ? [-1, 1].map((q) => <path key={q} transform={`scale(${q} 1)`} d="M18 -40 L46 -96 L58 -28 Z" fill={c} {...L} />) : null}
      {t === 'cerdo' || t === 'vaca' || t === 'camello' ? [-1, 1].map((q) => <path key={q} transform={`scale(${q} 1)`} d={t === 'cerdo' ? 'M26 -46 L64 -84 L66 -26 Z' : 'M48 -30 Q98 -62 100 -28 Q84 -2 54 -8 Z'} fill={c} {...L} />) : null}
      {t === 'vaca' ? [-1, 1].map((q) => <path key={q} transform={`scale(${q} 1)`} d="M24 -52 Q34 -92 54 -86 Q52 -62 44 -42 Z" fill="#FFF3C4" {...L} />) : null}
      {t === 'mono' || t === 'raton' ? [-1, 1].map((q) => <g key={q}><circle cx={q * 62} cy={t === 'mono' ? -6 : -48} r={t === 'mono' ? 26 : 34} fill={c} {...L} /><circle cx={q * 62} cy={t === 'mono' ? -6 : -48} r="14" fill="#FFC9B0" /></g>) : null}
      {t === 'ave' ? <path d="M-10 -58 Q-30 -100 2 -90 Q10 -112 24 -84 Q42 -88 20 -56 Z" fill={c} {...L} /> : null}
      <circle r="62" fill={c} {...L} />
      {t === 'mono' ? <path d="M0 -26 C-22 -48 -52 -26 -44 4 C-60 38 -28 54 0 54 C28 54 60 38 44 4 C52 -26 22 -48 0 -26 Z" fill="#FFD9B8" /> : null}
      {t === 'vaca' ? <path d="M22 -58 Q60 -40 60 -4 Q36 0 24 -20 Z" fill="#5A4B45" /> : null}
      {[-22, 22].map((q) => <g key={q} transform={`translate(${q} -10) scale(1 ${pest})`}><circle r="14" fill="#fff" stroke={INK} strokeWidth="5" /><circle cx={enojo ? 0 : 3} cy="2" r="7" fill={INK} /></g>)}
      {enojo ? <path d="M-42 -34 L-12 -24 M42 -34 L12 -24" {...L} fill="none" /> : null}
      {t === 'cerdo' ? <g><ellipse cy="24" rx="26" ry="18" fill="#FF7F9C" {...L} strokeWidth="6" /><circle cx="-9" cy="24" r="5" fill={INK} /><circle cx="9" cy="24" r="5" fill={INK} /></g>
        : t === 'ave' ? <path d="M-14 8 H14 L0 34 Z" fill={Y} {...L} strokeWidth="6" />
        : t === 'vaca' || t === 'camello' ? <g><ellipse cy="28" rx="36" ry="22" fill="#FFC9B0" {...L} strokeWidth="6" /><circle cx="-13" cy="24" r="4" fill={INK} /><circle cx="13" cy="24" r="4" fill={INK} /></g>
        : <g><circle cy="14" r="7" fill={INK} /><path d={enojo ? 'M-14 38 Q0 26 14 38' : 'M-16 28 Q0 42 16 28'} {...L} strokeWidth="5" fill="none" />{t === 'murcielago' ? <path d="M-9 33 L-5 43 L-1 35 M9 33 L5 43 L1 35" fill="#fff" stroke={INK} strokeWidth="2.5" /> : null}</g>}
    </g>
  );
};
export const Mapa: React.FC<{cx: number; cy: number; z: number; marca?: 'congo' | 'malasia'; op?: number; tierra?: string; children?: React.ReactNode}> = ({cx, cy, z, marca, op = 1, tierra = '#4B7F9E', children}) => (
  <g transform={`translate(960 450) scale(${z}) translate(${-cx} ${-cy})`} opacity={op}>
    <path d={TIERRA} fill={tierra} stroke={INK} strokeWidth={4 / z} /><path d={FRONTERAS} fill="none" stroke={INK} strokeWidth={2 / z} opacity=".35" />
    {marca ? <path d={marca === 'congo' ? CONGO : MALASIA} fill={Y} stroke={INK} strokeWidth={5 / z} /> : null}{children}
  </g>
);
export const Pin: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = R}) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 C-14 -38 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -38 0 0 Z" fill={c} stroke="#fff" strokeWidth="18" /><path d="M0 0 C-14 -38 -44 -52 -44 -86 A44 44 0 0 1 44 -86 C44 -52 14 -38 0 0 Z" fill={c} {...L} /><circle cy="-86" r="17" fill="#fff" {...L} /></g>;
export const Crono: React.FC<{x: number; y: number; s: number; n: number | string; giro: number; c?: string}> = ({x, y, s, n, giro, c = T}) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-32" y="-262" width="64" height="60" rx="14" fill="#C9D3E6" {...L} /><circle r="222" fill="#fff" /><circle r="206" fill={c} {...L} /><circle r="164" fill={CREMA} {...L} />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -148 V-130" transform={`rotate(${i * 30})`} {...L} strokeWidth="7" />)}<path d="M0 0 V-120" transform={`rotate(${giro})`} stroke={R} strokeWidth="10" strokeLinecap="round" /><circle r="78" fill={CREMA} opacity=".94" /><Txt x={0} y={36} s={100}>{n}</Txt></g>
);
export const Calendario: React.FC<{x: number; y: number; s: number; arriba: string; n: string}> = ({x, y, s, arriba, n}) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-3)`}><rect x="-192" y="-170" width="384" height="350" rx="36" fill="#fff" /><rect x="-178" y="-156" width="356" height="322" rx="28" fill={CREMA} {...L} /><path d="M-178 -66 V-128 Q-178 -156 -150 -156 H150 Q178 -156 178 -128 V-66 Z" fill={R} {...L} />{[-90, 90].map((q) => <rect key={q} x={q - 12} y="-188" width="24" height="62" rx="12" fill="#E8EEF8" {...L} />)}<Txt x={0} y={-88} s={44} c="#fff">{arriba}</Txt><Txt x={0} y={86} s={124}>{n}</Txt></g>
);
/** Taza dibujada, para grupos de Tintos. */
export const Taza: React.FC<{x: number; y: number; s: number; c?: string; i?: number}> = ({x, y, s, c = '#FFF6E3', i = 0}) => {
  const f = useCurrentFrame();
  return s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 13 + i) * 2})`}><path d="M78 -30 Q140 -34 132 20 Q124 66 72 58" fill="none" stroke={INK} strokeWidth="38" /><path d="M78 -30 Q140 -34 132 20 Q124 66 72 58" fill="none" stroke={c} strokeWidth="20" /><path d="M-92 -84 H92 L80 82 Q78 100 58 100 H-58 Q-78 100 -80 82 Z" fill={c} {...L} /><ellipse cy="-84" rx="92" ry="22" fill="#5A2E1A" {...L} />{[-32, 32].map((q) => <g key={q}><circle cx={q} cy="-4" r="19" fill="#fff" stroke={INK} strokeWidth="5" /><circle cx={q * 0.94} cy="-1" r="9" fill={INK} /><rect x={q - 22} y="-27" width="44" height="19" fill={c} /></g>)}<path d="M-60 -34 L-14 -14 M60 -34 L14 -14" {...L} strokeWidth="11" fill="none" /><path d="M-24 50 Q0 32 24 50" {...L} fill="none" /></g>;
};
export const Silla: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#B8743A'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-78" y="-230" width="156" height="200" rx="28" fill={c} {...L} /><rect x="-46" y="-196" width="92" height="120" rx="18" fill="#7A4520" {...L} strokeWidth="6" /><rect x="-88" y="-44" width="176" height="36" rx="14" fill={c} {...L} /><path d="M-70 -8 V80 M70 -8 V80" stroke={INK} strokeWidth="26" strokeLinecap="round" /><path d="M-70 -8 V78 M70 -8 V78" stroke={c} strokeWidth="11" strokeLinecap="round" /></g>;

/** Primer plano de Tinto en la mano de dona Clara. mug = donde esta la taza dentro de la imagen. */
const MUG: Record<string, [number, number, number]> = {'01': [0.88, 0.43, 0], '06': [0.6, 0.57, 0], '07': [0.77, 0.56, 0], '08': [0.8, 0.58, 0], '09': [0.61, 0.555, 0], '10': [0.857, 0.467, 0]};
export const Tinto: React.FC<{pose: string; a?: string; b?: string; h0?: number; h1?: number; x?: number; y?: number; t?: number; razon?: number; children?: React.ReactNode}> = ({pose, a = '#0E6F86', b = '#0A3F63', h0 = 1500, h1 = 1950, x = 1080, y = 500, t = 0.5, razon, children}) => {
  const {f, v} = useE(), z = va(f, 0, t), h = h0 + (h1 - h0) * z + f * 0.25, [mx, my] = MUG[pose], w = h * (razon ?? ({'01': 0.74, '06': 0.62, '07': 0.6, '08': 0.6, '09': 0.6656, '10': 0.6645} as Record<string, number>)[pose]);
  return (
    <>
      <Fondo a={a} b={b} /><Svg><Rayos x={x} y={y} op={0.08} /></Svg>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y + 120}px`, transform: `rotate(${v * Math.sin(f / 2.6) * 1.8}deg) scale(${1 + v * 0.03})`}}><Img src={staticFile(`personajes/clara-${pose}.png`)} style={{position: 'absolute', height: h, left: x - w * mx, top: y - h * my}} /></div>
      {children ? <Svg>{children}</Svg> : null}
    </>
  );
};
