import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE} from './fuente';
import tiempos from './tiempos.json';
import type {Escena, Guion} from './tipos';

export type PropsEscena = {e: Escena; g: Guion; total: number};
const FPS = 30, INK = '#1B1040', Y = '#FFD23F', T = '#12B5C4', R = '#FF5C7A';
const suave = Easing.inOut(Easing.cubic);
const va = (f: number, t0: number, t1: number, a = 0, b = 1, easing = suave) =>
  interpolate(f / FPS, [t0, t1], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const brota = (f: number, t: number, damping = 11) => (f < t * FPS ? 0 : spring({frame: f - t * FPS, fps: FPS, config: {damping, stiffness: 170}}));
const linea = {stroke: INK, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

const Lienzo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill><svg viewBox="0 0 1920 1080" width="1920" height="1080">{children}</svg></AbsoluteFill>
);

/** Personaje apoyado en (x, base). Si habla, se estira y rebota con el volumen de la voz. */
const Pj: React.FC<{n: string; x: number; base: number; h: number; e?: Escena; k?: number; giro?: number; espejo?: boolean}> = ({n, x, base, h, e, k = 1, giro = 0, espejo}) => {
  const f = useCurrentFrame();
  const v = e ? (tiempos.volumen[Math.min(tiempos.volumen.length - 1, Math.round(e.inicio * FPS) + f)] ?? 0) : 0;
  const sy = 1 + Math.sin(f / 11) * 0.008 + v * 0.05;
  return (
    <Img
      src={staticFile(`personajes/${n}.png`)}
      style={{position: 'absolute', height: h, left: x, top: base - h - 28, transformOrigin: '50% 100%', opacity: k ? 1 : 0,
        transform: `translateX(-50%) scale(${(espejo ? -1 : 1) * k * (2 - sy)}, ${k * sy}) rotate(${giro + v * 1.6 * Math.sin(f / 3.2)}deg)`}}
    />
  );
};

/** Laboratorio: estantes y frascos a los lados. luz 0 = misterio, 1 = encendido. */
const Lab: React.FC<{luz: number}> = ({luz}) => {
  const f = useCurrentFrame();
  const col = ['#FF7FA5', T, Y, '#8A5CF6'];
  return (
    <g>
      <rect width="1920" height="1080" fill="#FFB067" opacity={luz * 0.32} />
      <rect y="842" width="1920" height="238" fill="#120A30" opacity={0.75 - luz * 0.3} /><rect y="836" width="1920" height="10" fill={INK} />
      {[90, 1330].flatMap((x0) => [330, 590].map((y0, r) => (
        <g key={`${x0}${y0}`} opacity={0.45 + luz * 0.55}>
          <rect x={x0} y={y0} width="500" height="20" rx="8" fill="#6B4A9E" {...linea} />
          {[0, 1, 2, 3].map((i) => {
            const c = col[(i + r + (x0 > 900 ? 2 : 0)) % 4], x = x0 + 65 + i * 122;
            return (
              <g key={i} transform={`translate(${x} ${y0 - 4})`}>
                {i % 2 ? <path d="M-14 -120 V-74 L-46 -8 Q-48 0 -38 0 H38 Q48 0 46 -8 L14 -74 V-120 Z" fill="#DDF7FF" fillOpacity=".35" {...linea} /> : <rect x="-30" y="-112" width="60" height="112" rx="16" fill="#DDF7FF" fillOpacity=".35" {...linea} />}
                {i % 2 ? <path d="M-29 -40 H29 L43 -8 Q44 -4 38 -4 H-38 Q-44 -4 -43 -8 Z" fill={c} /> : <path d="M-26 -62 H26 V-16 Q26 -4 14 -4 H-14 Q-26 -4 -26 -16 Z" fill={c} />}
                {[0, 1, 2].map((b) => { const p = ((f + b * 17 + i * 9) % 50) / 50; return <circle key={b} cx={Math.sin(b * 4 + i) * 12} cy={-12 - p * 40} r={4 + b} fill="#fff" opacity={0.7 * (1 - p)} />; })}
              </g>
            );
          })}
        </g>
      )))}
    </g>
  );
};

export const GranX: React.FC<{x: number; y: number; s: number; giro?: number; op?: number; color?: string}> = ({x, y, s, giro = 0, op = 1, color = Y}) => {
  const d = 'M-100 -120 L100 120 M100 -120 L-100 120';
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} opacity={op} fill="none" strokeLinecap="round">
      <path d={d} stroke="#fff" strokeWidth="112" /><path d={d} stroke={INK} strokeWidth="92" /><path d={d} stroke={color} strokeWidth="66" />
      <path d="M-104 -134 L-60 -82 M92 -128 L70 -101" stroke="#fff" strokeWidth="11" opacity=".75" />
    </g>
  );
};

const Virus: React.FC<{x: number; y: number; r: number; color: string; f: number; i?: number; k?: number}> = ({x, y, r, color, f, i = 0, k = 1}) => {
  const pest = (f + i * 23) % 95 < 5 ? 0.1 : 1;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 14 + i) * r * 0.07}) rotate(${Math.sin(f / 18 + i * 2) * 8}) scale(${(k * r) / 50})`}>
      {Array.from({length: 9}, (_, j) => (
        <g key={j} transform={`rotate(${j * 40 + i * 13})`}><path d="M0 -44 V-64" {...linea} strokeWidth="8" /><circle cy="-67" r="8" fill={color} {...linea} strokeWidth="5" /></g>
      ))}
      <circle r="47" fill={color} {...linea} /><path d="M-28 -20 Q-18 -34 -4 -34" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".7" />
      <g transform={`scale(1 ${pest})`}><circle cx="-15" cy="-3" r="10" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="15" cy="-3" r="10" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="-13" cy="-2" r="4.5" fill={INK} /><circle cx="17" cy="-2" r="4.5" fill={INK} /></g>
      <path d={i % 3 ? 'M-12 17 Q0 28 12 17' : 'M-10 22 Q0 14 10 22'} {...linea} strokeWidth="5" fill="none" />
    </g>
  );
};

/** Microbio desconocido: contorno punteado que gira y un signo de interrogacion. */
const Silueta: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${f * 0.7})`}>
      {Array.from({length: 10}, (_, j) => <circle key={j} cx={Math.cos(j * 0.628) * 124} cy={Math.sin(j * 0.628) * 124} r="13" fill={INK} stroke="#fff" strokeWidth="6" />)}
      <circle r="98" fill={INK} fillOpacity=".9" stroke="#fff" strokeWidth="9" strokeDasharray="24 17" strokeLinecap="round" />
    </g>
    <text textAnchor="middle" y="50" fontFamily={FUENTE} fontWeight="800" fontSize="142" fill={Y}>?</text>
  </g>
);

const Rayos: React.FC<{x: number; y: number; f: number; color: string; op: number}> = ({x, y, f, color, op}) => (
  <g transform={`translate(${x} ${y}) rotate(${f * 0.35})`} opacity={op}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-95 -1500 H95 Z" transform={`rotate(${i * 30})`} fill={color} />)}</g>
);

const Inicio: React.FC<{e: Escena; f: number; voz?: boolean}> = ({e, f, voz = true}) => {
  const m = {x: 2.08, ...e.marcas}, pega = voz ? brota(f, m.x, 7) - va(f, m.x + 0.1, m.x + 0.6) : 0;
  const k = voz ? 1 - 0.1 * (1 - brota(f, 0, 8)) : 0.9;
  return (
    <>
      <Lienzo><Lab luz={0} /><Rayos x={960} y={330} f={f} color={Y} op={0.09} /><GranX x={960} y={325} s={1.5 + Math.sin(f / 9) * 0.035 + pega * 0.22} giro={Math.sin(f / 16) * 3} /></Lienzo>
      <Pj n="milo-07" x={945} base={735} h={455} e={voz ? e : undefined} k={k} />
    </>
  );
};
const Gancho: React.FC<PropsEscena> = ({e}) => <Inicio e={e} f={useCurrentFrame()} />;

const Ficha: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {sintomas: 0.7, cura: 2.2, enfermo: 3, ...e.marcas};
  const filas = [m.sintomas + 0.25, m.cura, m.enfermo + 0.35], entra = brota(f, 0);
  const icono = [
    <g key="t"><rect x="-10" y="-42" width="20" height="58" rx="10" fill="#fff" {...linea} strokeWidth="6" /><circle cy="24" r="19" fill={R} {...linea} strokeWidth="6" /><path d="M0 -12 V20" stroke={R} strokeWidth="9" strokeLinecap="round" /></g>,
    <g key="f"><rect x="-23" y="-22" width="46" height="60" rx="9" fill="#8CE9F1" {...linea} strokeWidth="6" /><rect x="-16" y="-41" width="32" height="18" rx="4" fill={T} {...linea} strokeWidth="6" /><path d="M0 -6 V22 M-14 8 H14" stroke="#fff" strokeWidth="9" /></g>,
    <g key="c"><path d="M-46 -30 V32 M-46 16 H46 M46 32 V0" {...linea} strokeWidth="8" fill="none" /><rect x="-42" y="-6" width="86" height="21" rx="7" fill="#A98BFF" {...linea} strokeWidth="6" /><rect x="-40" y="-20" width="28" height="15" rx="6" fill="#fff" {...linea} strokeWidth="5" /></g>,
  ];
  return (
    <>
      <Lienzo>
        <Lab luz={0.12} />
        <g transform={`translate(862 ${392 + (1 - entra) * 500}) rotate(${-3 + (1 - entra) * 14})`}>
          <rect x="-180" y="-262" width="360" height="530" rx="26" fill="#fff" /><rect x="-168" y="-250" width="336" height="506" rx="20" fill="#C98A4B" {...linea} />
          <rect x="-146" y="-218" width="292" height="452" rx="8" fill="#FFFBEF" {...linea} strokeWidth="5" /><rect x="-58" y="-274" width="116" height="46" rx="14" fill="#C9D3E6" {...linea} />
          <text x="0" y="-168" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="34" fill={INK}>FICHA MÉDICA</text>
          {filas.map((t, i) => (
            <g key={i} transform={`translate(0 ${-90 + i * 122})`}>
              <path d="M-128 58 H128" stroke="#DCD3BC" strokeWidth="4" /><g transform="translate(-76 0)">{icono[i]}</g>
              <rect x="-8" y="-19" width="126" height="13" rx="6" fill="#D9D2C0" /><rect x="-8" y="8" width="84" height="13" rx="6" fill="#D9D2C0" />
              <g fill="none" stroke={R} strokeWidth="17" strokeLinecap="round" strokeDasharray="250"><path d="M-116 -44 L116 44" strokeDashoffset={250 - va(f, t, t + 0.16) * 250} opacity={f > t * FPS ? 1 : 0} /><path d="M116 -44 L-116 44" strokeDashoffset={250 - va(f, t + 0.13, t + 0.3) * 250} opacity={f > (t + 0.13) * FPS ? 1 : 0} /></g>
            </g>
          ))}
        </g>
      </Lienzo>
      <Pj n="milo-08" x={1118} base={745} h={345} e={e} k={brota(f, 0.15)} />
    </>
  );
};

const Lista: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {oms: 1.2, lista: 3.4, ...e.marcas};
  const alto = va(f, 0, 0.7, 60, 520), x = m.lista + 0.1, luz = va(f, x, x + 0.4);
  return (
    <>
      <Lienzo>
        <Lab luz={0.1} />
        {Array.from({length: 150}, (_, i) => { const a = random(`a${i}`) * 1920, b = 120 + random(`b${i}`) * 640; const c = Math.sin(a / 190) + Math.cos(b / 105 + a / 260); return c > 0.25 ? <circle key={i} cx={a} cy={b} r="7" fill={T} opacity=".35" /> : null; })}
        <g transform="translate(905 108)">
          <rect x="-200" y="0" width="400" height={alto} fill="#fff" /><rect x="-190" y="0" width="380" height={alto} fill="#FFEFC4" {...linea} />
          <clipPath id="rollo"><rect x="-190" y="0" width="380" height={alto - 6} /></clipPath>
          <g clipPath="url(#rollo)">
            <text x="0" y="92" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="42" fill={INK}>PRIORIDADES</text>
            {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(-150 ${148 + i * 62})`}><circle cx="14" r="14" fill={['#FF7FA5', T, '#8A5CF6', '#7BC950'][i]} {...linea} strokeWidth="5" /><rect x="46" y="-10" width={[230, 190, 250, 170][i]} height="20" rx="10" fill="#D8BE84" /></g>)}
            <rect x="-168" y="374" width="336" height="112" rx="18" fill={Y} opacity={luz * 0.6} /><path d="M-60 474 H140" stroke="#B89650" strokeWidth="5" strokeDasharray="14 12" />
            <text x="-140" y="450" fontFamily={FUENTE} fontWeight="800" fontSize="40" fill={INK}>1 más:</text>
          </g>
          {[0, alto].map((y, i) => <g key={i}><rect x="-218" y={y - 20} width="436" height="40" rx="20" fill="#E0B565" {...linea} /></g>)}
        </g>
        {f > x * FPS ? <GranX x={962} y={537} s={0.31 * brota(f, x, 8)} giro={(1 - brota(f, x)) * 120} /> : null}
      </Lienzo>
      <Pj n="bip9-07" x={1168} base={752 + Math.sin(f / 10) * 9} h={255} k={brota(f, 0.25)} giro={luz * Math.sin(f / 2.5) * 2} />
    </>
  );
};

const Tinto: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {existe: 1.9, no: 3.1, ...e.marcas};
  const z = va(f, 0.35, 0.95), v = tiempos.volumen[Math.round(e.inicio * FPS) + f] ?? 0;
  // se acerca a la taza: en la imagen esta al 85,7 % del ancho y al 46,7 % del alto
  const h = 600 + z * 1150, w = h * (1624 / 2444);
  const x = 935 * (1 - z) + z * (955 - (0.857 - 0.5) * w), base = 780 * (1 - z) + z * (505 + 0.533 * h);
  const entra = va(f, 0, 0.3, -900, 0, Easing.out(Easing.cubic));
  const vapor = (t: number, dx: number, s: number) => {
    const p = va(f, t, t + 1.5, 0, 1, Easing.out(Easing.quad));
    return <g transform={`translate(${960 + dx * p} ${330 - p * 120}) scale(${s * (0.3 + p * 0.7)}) rotate(${Math.sin(f / 9 + dx) * 9})`} opacity={p > 0 ? Math.min(1, p * 6) * (1 - va(f, t + 1.7, t + 2.2)) : 0}><text textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="190" fill="#fff" stroke={INK} strokeWidth="14" paintOrder="stroke">?</text></g>;
  };
  return (
    <>
      <Lienzo><rect width="1920" height="1080" fill="#0E6F86" opacity=".75" /><Rayos x={960} y={480} f={f} color="#fff" op={0.07} /></Lienzo>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '955px 560px', transform: `translateX(${entra}px) rotate(${v * Math.sin(f / 2.6) * 2.2}deg) scale(${1 + v * 0.035})`}}><Pj n="clara-10" x={x} base={base + 28} h={h} /></div>
      <Lienzo>{vapor(m.existe, -150, 0.85)}{vapor(m.no, 150, 1)}</Lienzo>
    </>
  );
};

const COL = ['#FF7FA5', '#7BC950', '#FF9B42', '#4FA3FF', '#B07BFF', '#F9D44A'];
const Revelacion: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {microbio: 2.2, epidemia: 5, ...e.marcas};
  const abre = va(f, m.microbio - 0.35, m.microbio + 0.35), tem = va(f, m.epidemia, m.epidemia + 0.3);
  return (
    <>
      <Lienzo>
        <rect width="1920" height="1080" fill="#3A1E86" opacity=".8" /><Rayos x={960} y={300} f={f} color="#B79BFF" op={0.13} />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={random(`c${i}`) * 1920} cy={(random(`d${i}`) * 1080 + f * 0.5) % 1080} r={14 + random(`r${i}`) * 34} fill="none" stroke="#fff" strokeWidth="5" opacity=".13" />)}
        {[[-198, -120], [-200, 48], [198, -120], [200, 64], [0, -226]].map(([dx, dy], i) => {
          const k = brota(f, m.microbio + 0.75 + i * 0.16);
          return k ? <g key={i}><Virus x={960 + dx * k} y={330 + dy * k * (i === 4 ? 0.88 : 1)} r={40} color={COL[i]} f={f} i={i} k={k} /></g> : null;
        })}
        {abre > 0 ? <Silueta x={960 + tem * Math.sin(f * 1.6) * 5} y={330} s={abre * (1.02 + tem * 0.12)} f={f} /> : null}
        <g transform={`translate(${-abre * 420} 0)`} opacity={1 - va(f, m.microbio + 0.1, m.microbio + 0.35)}><clipPath id="xi"><rect x="600" y="0" width="360" height="700" /></clipPath><g clipPath="url(#xi)"><GranX x={960} y={330} s={1.55} /></g></g>
        <g transform={`translate(${abre * 420} 0)`} opacity={1 - va(f, m.microbio + 0.1, m.microbio + 0.35)}><clipPath id="xd"><rect x="960" y="0" width="360" height="700" /></clipPath><g clipPath="url(#xd)"><GranX x={960} y={330} s={1.55} /></g></g>
      </Lienzo>
      <Pj n="milo-06" x={800} base={755} h={300} e={e} k={brota(f, 0.1)} />
    </>
  );
};

const Escudo: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {nombre: 1, preparar: 2.6, llegue: 3.7, ...e.marcas};
  const sale = va(f, m.preparar - 0.45, m.preparar - 0.05), vuelve = va(f, m.preparar + 0.5, m.llegue, 0, 1, Easing.in(Easing.quad)), choque = brota(f, m.llegue, 6);
  const x = 1068 + sale * 380 - vuelve * 270 + (f > m.llegue * FPS ? 14 * choque : 0), tam = 0.95 - sale * 0.45, etiq = brota(f, m.nombre, 8);
  const contorno = 'M0 -150 C44 -118 88 -112 118 -112 C122 10 92 96 0 156 C-92 96 -122 10 -118 -112 C-88 -112 -44 -118 0 -150 Z';
  return (
    <>
      <Lienzo>
        <rect width="1920" height="1080" fill="#5B2F1E" opacity=".62" />
        {[0, 1, 2].flatMap((r) => Array.from({length: 34}, (_, i) => { const w = 34 + random(`w${r}${i}`) * 16, h = 130 + random(`h${r}${i}`) * 55, X = i * 58; return X > 640 && X < 1260 ? null : <rect key={`${r}${i}`} x={X} y={285 + r * 230 - h} width={w} height={h} rx="5" fill={['#B4543F', '#2F8F8B', '#D59A3A', '#7A5AA8', '#4C6FA8'][(i + r * 2) % 5]} stroke={INK} strokeWidth="5" opacity=".8" />; }))}
        {[285, 515, 745].map((y) => <rect key={y} y={y} width="1920" height="16" fill="#3A1C12" />)}
        <rect x="640" width="640" height="1080" fill="#4A2618" />
        <Rayos x={1010} y={350} f={f} color={Y} op={0.1} />
        {/* linea de tiempo */}
        <path d="M690 640 H1228" stroke="#fff" strokeWidth="12" strokeLinecap="round" /><path d="M1206 618 L1232 640 L1206 662" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <Silueta x={x} y={350} s={tam} f={f} />
        {etiq && sale < 1 ? <g transform={`translate(${x + 62} ${470}) rotate(${10 + Math.sin(f / 7) * 5}) scale(${etiq * (1 - sale)})`}><path d="M-74 0 L-38 -46 H88 V46 H-38 Z" fill="#fff" stroke="#fff" strokeWidth="24" strokeLinejoin="round" /><path d="M-74 0 L-38 -46 H88 V46 H-38 Z" fill={Y} {...linea} /><circle cx="-40" r="9" fill={INK} /><text x="30" y="30" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="82" fill={INK}>X</text></g> : null}
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) => {
          const k = va(f, m.preparar - 0.1 + i * 0.17, m.preparar + 0.28 + i * 0.17, 0, 1, Easing.out(Easing.back(1.6)));
          return (
            <g key={i} transform={`translate(${1040 + (a ? 1 : -1) * (1 - k) * 260 - (f > m.llegue * FPS ? Math.sin(choque * 3.1) * 8 : 0)} ${350 + (b ? 1 : -1) * (1 - k) * 300}) scale(0.86)`} opacity={k > 0.02 ? 1 : 0}>
              <clipPath id={`p${i}`}><rect x={a ? 0 : -160} y={b ? -10 : -180} width="160" height={b ? 200 : 170} /></clipPath>
              <g clipPath={`url(#p${i})`}><path d={contorno} fill="#fff" stroke="#fff" strokeWidth="26" /><path d={contorno} fill={a === b ? T : '#3FD0DC'} {...linea} strokeWidth="10" /><path d="M-52 2 L-14 44 L58 -44" fill="none" stroke={Y} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /></g>
            </g>
          );
        })}
      </Lienzo>
      <Pj n="pluma" x={818} base={752} h={318} k={brota(f, 0.05)} giro={Math.sin(f / 14) * 1.2} />
    </>
  );
};

const Familias: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {veinticinco: 1.8, infectan: 3.7, ...e.marcas};
  const lupa = va(f, m.veinticinco + 0.9, m.infectan + 0.7), lx = 730 + lupa * 440, ly = 250 + Math.sin(lupa * Math.PI * 2) * 130;
  const n = Math.round(va(f, 0.3, m.veinticinco + 0.35, 0, 25, Easing.linear));
  return (
    <Lienzo>
      <rect width="1920" height="1080" fill="#0B1B4F" opacity=".85" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`s${i}`) * 1920} cy={random(`t${i}`) * 500} r={2 + random(`u${i}`) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
      {Array.from({length: 60}, (_, i) => { const X = (i % 12) * 165 + 20, yy = 300 + Math.floor(i / 12) * 130; return X > 560 && X < 1290 ? null : <g key={i} opacity=".55"><path d={`M${X} ${yy} L${X + 60} ${yy - 48} L${X + 120} ${yy} V${yy + 74} H${X} Z`} fill="#27408B" {...linea} strokeWidth="5" /><rect x={X + 40} y={yy + 14} width="40" height="36" fill={Y} opacity={i % 3 ? 0.9 : 0.2} /></g>; })}
      {Array.from({length: 25}, (_, i) => {
        const x = 960 + ((i % 5) - 2) * 108, y = 152 + Math.floor(i / 5) * 116, on = i < n, k = on ? brota(f, 0.3 + (i / 25) * (m.veinticinco + 0.05), 9) : 0;
        const cerca = lupa > 0 && lupa < 1 && Math.hypot(x - lx, y - ly) < 85 ? 0.18 : 0;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${1 + cerca})`}>
            <path d="M-47 -14 L0 -56 L47 -14 V46 H-47 Z" fill={on ? '#5C7BE0' : '#22356F'} {...linea} strokeWidth="6" /><path d="M-52 -12 L0 -58 L52 -12" fill="none" stroke={on ? R : '#3B4C86'} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-31" y="-14" width="62" height="54" rx="8" fill={on ? '#FFF1B8' : '#15224E'} stroke={INK} strokeWidth="5" />{on ? <Virus x={0} y={14} r={17} color={COL[(i * 5 + Math.floor(i / 5)) % 6]} f={f} i={i} k={k} /> : null}
          </g>
        );
      })}
      {lupa > 0 && lupa < 1 ? <g transform={`translate(${lx} ${ly}) rotate(-18)`}><path d="M0 84 V178" stroke={INK} strokeWidth="38" strokeLinecap="round" /><path d="M0 92 V176" stroke={R} strokeWidth="22" strokeLinecap="round" /><circle r="78" fill="#BFF6FF" fillOpacity=".2" stroke={INK} strokeWidth="26" /><circle r="78" fill="none" stroke="#E8EEF8" strokeWidth="13" /></g> : null}
    </Lienzo>
  );
};

const CienDias: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {vacuna: 1.7, cien: 2.6, ...e.marcas};
  const c = va(f, 0.35, m.cien, 1, 100, Easing.in(Easing.quad)), n = Math.round(c), fija = f >= m.cien * FPS, hoja = fija ? 1 : (c * 0.6) % 1;
  const golpe = brota(f, m.cien, 7), fr = brota(f, m.vacuna, 9);
  return (
    <>
      <Lienzo>
        <Lab luz={0.35} /><Rayos x={900} y={330} f={f * 2} color={T} op={0.2} />
        <g transform={`translate(888 330) scale(${1 + (fija ? (golpe - 1) * 0.3 + 0.06 : 0)}) rotate(-3)`}>
          <rect x="-192" y="-200" width="384" height="420" rx="36" fill="#fff" /><rect x="-178" y="-186" width="356" height="392" rx="28" fill="#FFFBEF" {...linea} /><path d="M-178 -96 V-158 Q-178 -186 -150 -186 H150 Q178 -186 178 -158 V-96 Z" fill={R} {...linea} />
          {[-90, 90].map((x) => <rect key={x} x={x - 12} y="-218" width="24" height="62" rx="12" fill="#E8EEF8" {...linea} />)}
          <text y="-118" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="50" fill="#fff">DÍA</text><text y="106" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize={fija ? 168 : 178} letterSpacing="-8" fill={INK}>{n}</text>
          {!fija && f > 12 ? <g transform={`translate(${hoja * 90} ${-hoja * 260}) rotate(${hoja * 38})`} opacity={1 - hoja}><rect x="-172" y="-90" width="344" height="290" rx="16" fill="#FFF3D0" {...linea} strokeWidth="5" /></g> : null}
        </g>
        {fr ? <g transform={`translate(752 575) scale(${fr * 0.98}) rotate(${-10 + Math.sin(f / 9) * 4})`}>
          <rect x="-66" y="-116" width="132" height="222" rx="30" fill="#fff" /><rect x="-54" y="-64" width="108" height="158" rx="22" fill="#D9F9FC" {...linea} /><path d="M-50 -6 H50 V72 Q50 90 32 90 H-32 Q-50 90 -50 72 Z" fill={T} /><rect x="-40" y="-104" width="80" height="42" rx="9" fill={Y} {...linea} />
          <g transform="translate(0 34) rotate(-24)"><rect x="-50" y="-17" width="100" height="34" rx="17" fill="#FFC79A" {...linea} strokeWidth="5" /><rect x="-15" y="-17" width="30" height="34" fill="#FFE4CC" stroke={INK} strokeWidth="4" /></g>
        </g> : null}
      </Lienzo>
      <Pj n="bip9-10" x={1135} base={740 - (fija ? Math.abs(Math.sin(f / 5)) * 32 : 0) + Math.sin(f / 10) * 6} h={285} k={brota(f, 0.1)} />
    </>
  );
};

const Alivio: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame(), m = {alarma: 0.9, plan: 2.2, ...e.marcas};
  const cambia = va(f, m.plan - 0.18, m.plan + 0.12), giro = f * 9, k = brota(f, m.plan - 0.05, 8);
  return (
    <>
      <Lienzo>
        <rect width="1920" height="1080" fill="#6A0F2E" opacity={(1 - cambia) * 0.7} /><Lab luz={cambia} />
        {cambia < 1 ? <g opacity={1 - cambia}>{[0, 180].map((a) => <path key={a} d="M0 0 L-260 -1300 H260 Z" transform={`translate(960 225) rotate(${giro + a})`} fill={R} opacity=".35" />)}</g> : null}
        {cambia > 0 ? <Rayos x={960} y={215} f={f} color={Y} op={cambia * 0.42} /> : null}
        <g transform={`translate(960 225) scale(${1 - cambia})`}><path d="M-94 104 V56 H-78 V-24 A78 78 0 0 1 78 -24 V56 H94 V104 Z" fill="#fff" stroke="#fff" strokeWidth="30" strokeLinejoin="round" /><path d="M-78 56 V-24 A78 78 0 0 1 78 -24 V56 Z" fill={R} {...linea} /><path d="M-44 20 V-20 A44 44 0 0 1 -6 -62" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" opacity=".7" /><rect x="-94" y="56" width="188" height="48" rx="14" fill="#5A4B7C" {...linea} /></g>
        {k ? <g transform={`translate(960 205) scale(${k})`}><path d="M-46 74 C-46 34 -96 16 -96 -40 A96 96 0 0 1 96 -40 C96 16 46 34 46 74 Z" fill="#fff" stroke="#fff" strokeWidth="30" strokeLinejoin="round" /><path d="M-46 74 C-46 34 -96 16 -96 -40 A96 96 0 0 1 96 -40 C96 16 46 34 46 74 Z" fill={Y} {...linea} strokeWidth="9" /><path d="M-24 70 V6 L0 -18 L24 6 V70" fill="none" stroke="#C97B12" strokeWidth="8" strokeLinejoin="round" /><rect x="-46" y="74" width="92" height="50" rx="12" fill="#C9D3E6" {...linea} /></g> : null}
      </Lienzo>
      <Pj n="clara-09" x={1140} base={745} h={360} k={brota(f, m.plan + 0.05)} />
      <Pj n={cambia > 0.5 ? 'milo-09' : 'milo-08'} x={cambia > 0.5 ? 835 : 930} base={745 - (cambia > 0.5 ? Math.abs(Math.sin((f - m.plan * FPS) / 6)) * 42 : 0)} h={375} e={e} />
    </>
  );
};

const Cierre: React.FC<PropsEscena> = ({e, g, total}) => {
  const f = useCurrentFrame(), m = {nombre: 0.8, ...e.marcas}, k = brota(f, m.nombre, 8), t = total / FPS;
  // los ultimos fotogramas funden con el primero para que el video se repita sin salto
  const bucle = va(f, t - 0.4, t - 0.05);
  return (
    <>
      <Lienzo>
        <Lab luz={0.25} /><Rayos x={960} y={290} f={f} color={Y} op={0.12} /><GranX x={960} y={255} s={1.12 + Math.sin(f / 9) * 0.03} giro={Math.sin(f / 16) * 3} />
      </Lienzo>
      <Pj n="milo-01" x={945} base={748} h={350} e={e} />
      <Lienzo>
        <g transform={`translate(960 285) rotate(-5) scale(${k})`} opacity={k ? 1 : 0}><rect x="-226" y="-72" width="452" height="144" rx="26" fill="#fff" /><rect x="-214" y="-60" width="428" height="120" rx="20" fill="#FFFBEF" {...linea} /><rect x="-214" y="-60" width="428" height="42" rx="16" fill={R} {...linea} /><text y="-27" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="28" fill="#fff">SE LLAMA</text>
          <path d="M-165 36 H165" stroke="#C9BFA6" strokeWidth="6" strokeDasharray="22 14" />{Math.floor(f / 10) % 2 ? <rect x="-160" y="-8" width="7" height="38" fill={INK} /> : null}</g>
      </Lienzo>
      {bucle > 0 ? <AbsoluteFill style={{opacity: bucle, background: `linear-gradient(135deg, ${g.estilo.fondo}, ${g.estilo.fondo2})`}}><AbsoluteFill style={{opacity: 0.5, background: `radial-gradient(circle at 50% 45%, ${Y}, transparent 52%)`}} /><Inicio e={{...e, marcas: undefined}} f={0} voz={false} /></AbsoluteFill> : null}
    </>
  );
};

export const ESCENAS: Record<string, React.FC<PropsEscena> | undefined> = {
  e01: Gancho, e02: Ficha, e03: Lista, e04: Tinto, e05: Revelacion, e06: Escudo, e07: Familias, e08: CienDias, e09: Alivio, e10: Cierre,
};
