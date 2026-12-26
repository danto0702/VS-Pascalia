import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame} from 'remotion';
import {FUENTE} from './fuente';
import {Cuarto, Estrellas, Interrogacion, Luma, Manta, MateoEspalda, MateoFrente, MateoPerfil} from './personajes';
import type {Escena, Guion} from './tipos';

export type PropsEscena = {e: Escena; g: Guion; total: number};

const FPS = 30;
const AZUL = '#7FB9FF';
const ORO = '#FFD166';
const suave = Easing.inOut(Easing.cubic);
/** Pasa de a a b entre los segundos t0 y t1 de la escena. */
const va = (f: number, t0: number, t1: number, a = 0, b = 1, easing = suave) =>
  interpolate(f / FPS, [t0, t1], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const brota = (f: number, t: number, damping = 11) => spring({frame: f - t * FPS, fps: FPS, config: {damping, stiffness: 150}});

const Lienzo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill><svg viewBox="0 0 1920 1080" width="1920" height="1080">{children}</svg></AbsoluteFill>
);

const Encuentro: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  return (
    <Lienzo>
      <Cuarto f={f} dia={0} luna={0.4} />
      <Luma x={960} y={285} r={92} f={f} calor={0} mira={[0, 0.9]} />
      <MateoEspalda x={960} y={560} s={0.88} luz={AZUL} f={f} />
      <Manta dia={0} />
    </Lienzo>
  );
};

const Intriga: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const p = va(f, 0.1, 1.35);
  const llega = va(f, 1.25, 1.5);
  return (
    <Lienzo>
      <Cuarto f={f + 66} dia={0} luna={0.42} cama={false} />
      <Estrellas f={f * 2} n={60} w={1920} h={1000} semilla="i" op={0.5} />
      <Luma x={960} y={340} r={158 + llega * 8} f={f + 66} calor={0} mira={[0, 0.9 - p * 0.9]} abre={1 + llega * 0.45} brillo={1 + llega * 0.7} />
      <Interrogacion x={960 + Math.sin(p * 5) * 26} y={660 - p * 250} s={1.15 - llega * 0.9} f={f} color="#FFF3CF" op={(1 - llega) * va(f, 0, 0.2)} />
    </Lienzo>
  );
};

const Burbuja: React.FC<{x: number; y: number; t: number; f: number; children: React.ReactNode}> = ({x, y, t, f, children}) => {
  const k = brota(f, t);
  if (f < t * FPS) return null;
  const cx = 960 + (x - 960) * k;
  const cy = 235 + (y - 235) * k + Math.sin(f / 18 + x) * 6;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <circle r="98" fill="#4F86F0" opacity="0.32" /><circle r="98" fill="none" stroke="#BFE0FF" strokeWidth="5" />
      {children}
      <path d="M-66 -44 A80 80 0 0 1 -30 -74" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.8" />
    </g>
  );
};

const Noches: React.FC<PropsEscena> = ({e, total}) => {
  const m = {volcan: 2.5, ballena: 3.55, miedo: 4.55, ...e.marcas};
  const f = useCurrentFrame();
  const luna = ((f / total) * 3) % 1;
  return (
    <Lienzo>
      <Cuarto f={f} dia={0.03 + 0.03 * Math.sin((f / total) * Math.PI * 6)} luna={luna} />
      <Luma x={960} y={232} r={74} f={f} calor={0.04} mira={[Math.sin(f / 20), 0.6]} feliz={f > (m.miedo + 0.65) * FPS ? 1 : 0} />
      <Burbuja x={796} y={400} t={m.volcan} f={f}>
        <path d="M-62 56 L-18 -22 H18 L62 56 Z" fill="#6B4A78" /><path d="M-18 -22 H18 L26 -6 Q14 6 6 -4 Q-4 14 -12 -2 Q-20 6 -26 -6 Z" fill="#FF7A45" />
        {Array.from({length: 9}, (_, i) => {
          const v = ((f + i * 5) % 34) / 34;
          return <circle key={i} cx={(i - 4) * 9 * v * 1.4} cy={-24 - Math.sin(v * Math.PI) * 48 + v * 14} r={6 - v * 3} fill={i % 2 ? '#FFD166' : '#FF8A4C'} opacity={1 - v * 0.7} />;
        })}
      </Burbuja>
      <Burbuja x={1124} y={400} t={m.ballena} f={f}>
        <g transform={`translate(${Math.sin(f / 14) * 8} ${Math.cos(f / 14) * 5}) rotate(${Math.sin(f / 16) * 6})`}>
          <path d="M-58 4 C-56 -36 6 -42 34 -8 C44 2 52 -4 54 -22 C60 -30 66 -26 64 -18 C76 -24 80 -16 72 -8 C64 24 34 40 -6 38 C-40 38 -58 26 -58 4 Z" fill="#8FD0FF" />
          <path d="M-57 12 C-40 26 -8 28 14 24 C2 40 -44 42 -57 12 Z" fill="#E8F6FF" /><circle cx="-34" cy="-2" r="5" fill="#1B2559" />
          <path d="M-20 -34 q-12 -20 -20 -14 M-20 -34 q10 -20 20 -14" stroke="#E8F6FF" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      </Burbuja>
      <Burbuja x={960} y={512} t={m.miedo} f={f}>
        {(() => { const on = va(f, m.miedo + 0.45, m.miedo + 0.75); return (<>
          <circle r="86" cy="-6" fill="#FFD166" opacity={on * 0.45} />
          <path d="M-36 6 L-20 -44 H20 L36 6 Z" fill={on > 0.5 ? '#FFE9A8' : '#7C86BC'} /><path d="M0 6 V44 M-24 48 H24" stroke="#DDE4FF" strokeWidth="9" strokeLinecap="round" />
        </>); })()}
      </Burbuja>
    </Lienzo>
  );
};

const Toque: React.FC<PropsEscena> = ({e}) => {
  const q = e.marcas?.pregunta ?? 2.7;
  const f = useCurrentFrame();
  const brazo = va(f, q - 1.5, q - 0.3);
  const chispa = va(f, q - 0.45, q + 0.6);
  return (
    <Lienzo>
      <defs><radialGradient id="ch"><stop offset="0" stopColor="#FFE9AE" stopOpacity="0.9" /><stop offset="0.35" stopColor={ORO} stopOpacity="0.4" /><stop offset="1" stopColor={ORO} stopOpacity="0" /></radialGradient></defs>
      <Cuarto f={f} dia={0} luna={0.7} oscuro={0.42} />
      <Luma x={1075} y={440} r={104} f={f} calor={chispa * 0.12} mira={[-0.9, 0.35]} abre={1 + chispa * 0.2} brillo={0.75} />
      <MateoPerfil x={815} y={468} s={1.0} luz={AZUL} f={f} brazo={brazo} arriba={0.3} />
      <Manta dia={0} oscuro={0.42} />
      <circle cx={966} cy={484} r={8 + chispa * 130} fill="url(#ch)" opacity={chispa} />
      <circle cx={966} cy={484} r={chispa * 15} fill="#FFF3CF" opacity={chispa} />
    </Lienzo>
  );
};

const Busqueda: React.FC<PropsEscena> = ({e}) => {
  const f = useCurrentFrame();
  const para = e.marcas?.cero ?? 2.6;
  const buscando = f < para * FPS;
  const giro = Math.min(f, para * FPS);
  const cae = va(f, para, para + 1.1, 0, 1, Easing.in(Easing.quad));
  const n = Math.round(9999999 * (1 - va(f, 0.1, para, 0, 1, Easing.linear)));
  return (
    <Lienzo>
      <defs><radialGradient id="bq"><stop offset="0" stopColor="#163A8C" /><stop offset="1" stopColor="#060B2A" /></radialGradient></defs>
      <rect x="-200" y="-200" width="2320" height="1480" fill="url(#bq)" />
      {Array.from({length: 300}, (_, i) => {
        const d = 175 + random(`d${i}`) * 860;
        const a = random(`a${i}`) * Math.PI * 2 + (giro / FPS) * (420 / d) * 1.7;
        return <circle key={i} cx={960 + Math.cos(a) * d} cy={360 + Math.sin(a) * d * 0.72 + cae * (300 + random(`c${i}`) * 700)} r={2 + random(`r${i}`) * 4} fill={i % 7 ? '#7FC4FF' : '#DDF1FF'} opacity={(0.3 + random(`o${i}`) * 0.6) * (1 - cae)} />;
      })}
      <Luma x={960} y={350} r={128 - cae * 10} f={f} calor={0.02} ojos={buscando ? 'buscando' : 'normal'} mira={[0, cae * 0.9]} abre={0.8} brillo={buscando ? 0.8 + 0.4 * Math.sin(f * 1.3) : 0.45} />
      {buscando ? <text x="960" y="640" textAnchor="middle" fontFamily={FUENTE} fontWeight="700" fontSize="58" fill="#BFE3FF" style={{fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('es-CO')}</text> : null}
    </Lienzo>
  );
};

const Persona: React.FC<{tipo: number}> = ({tipo}) => {
  if (tipo === 0) return (<g>
    <path d="M-58 104 C-58 44 -34 26 0 26 C34 26 58 44 58 104 Z" fill="#4F9A8C" />
    <path d="M-40 -26 C-46 -78 46 -78 40 -26 C46 10 40 34 30 42 H-30 C-40 34 -46 10 -40 -26 Z" fill="#5A3427" /><circle cy="-20" r="31" fill="#D99A74" />
    <path d="M-31 -24 C-28 -52 24 -54 31 -26 C12 -28 -4 -36 -10 -42 C-14 -32 -24 -26 -31 -24 Z" fill="#5A3427" />
    <path d="M-18 -16 q6 5 12 0 M6 -16 q6 5 12 0" stroke="#3A2430" strokeWidth="3.6" fill="none" strokeLinecap="round" /><path d="M-7 0 q7 4 14 0" stroke="#9E5340" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <g transform="translate(6 66) rotate(-14)"><ellipse rx="40" ry="21" fill="#FFF1DC" /><circle cx="-26" cy="-7" r="16" fill="#EDB48F" /><path d="M-33 -6 q3 3 6 0 M-24 -6 q3 3 6 0" stroke="#3A2430" strokeWidth="2.4" fill="none" /></g>
  </g>);
  if (tipo === 1) return (<g>
    <path d="M-56 104 C-56 46 -34 28 0 28 C34 28 56 46 56 104 Z" fill="#6C6FB0" /><path d="M-10 30 L0 52 L10 30 Z" fill="#FFF1DC" />
    <circle cy="-16" r="35" fill="#E6B08C" /><path d="M-37 -14 C-46 -36 -32 -46 -29 -40 C-32 -28 -30 -18 -33 -6 Z M37 -14 C46 -36 32 -46 29 -40 C32 -28 30 -18 33 -6 Z" fill="#F4F4FA" />
    <circle cx="-13" cy="-17" r="11" fill="none" stroke="#3A2430" strokeWidth="3.4" /><circle cx="13" cy="-17" r="11" fill="none" stroke="#3A2430" strokeWidth="3.4" /><path d="M-2 -17 h4" stroke="#3A2430" strokeWidth="3.4" /><circle cx="-13" cy="-16" r="3.4" fill="#3A2430" /><circle cx="13" cy="-16" r="3.4" fill="#3A2430" />
    <path d="M-18 4 Q-8 -5 0 2 Q8 -5 18 4 Q8 13 0 8 Q-8 13 -18 4 Z" fill="#F4F4FA" />
    <path d="M52 108 V58 Q52 44 40 46" stroke="#8A5A3C" strokeWidth="8" fill="none" strokeLinecap="round" />
  </g>);
  return (<g>
    <path d="M-66 104 C-70 10 -50 -62 0 -62 C50 -62 70 10 66 104 Z" fill="#5C7FD0" /><path d="M-42 104 C-46 30 -40 -38 0 -38 C40 -38 46 30 42 104 Z" fill="#35488F" />
    <circle cy="4" r="32" fill="#C98962" /><path d="M-32 2 C-34 -30 34 -30 32 2 C18 -12 -14 -14 -32 2 Z" fill="#2C1C26" />
    <circle cx="-12" cy="8" r="7.5" fill="#fff" /><circle cx="12" cy="8" r="7.5" fill="#fff" /><circle cx="-12" cy="9" r="4" fill="#2A1A24" /><circle cx="12" cy="9" r="4" fill="#2A1A24" />
    <path d="M-18 -4 l10 -4 M18 -4 l-10 -4" stroke="#2C1C26" strokeWidth="3.4" strokeLinecap="round" /><path d="M-6 24 q6 -5 12 0" stroke="#7E3F33" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <circle cx="-22" cy="56" r="10" fill="#C98962" /><circle cx="22" cy="56" r="10" fill="#C98962" />
  </g>);
};

const Escuchar: React.FC<PropsEscena> = ({e}) => {
  const m = {detras: 2.5, madre: 5.05, abuelo: 6.7, nino: 7.6, ...e.marcas};
  const llegan = m.detras - 0.1;
  const f = useCurrentFrame();
  const vueltas = [m.madre, m.abuelo, m.nino].map((t) => t - 0.1);
  const calor = 0.1 + vueltas.reduce((s, t) => s + va(f, t + 0.5, t + 1) * 0.14, 0);
  const noche = 1 - va(f, m.madre, m.nino + 1.2) * 0.35;
  return (
    <Lienzo>
      <defs><linearGradient id="ec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E1748" /><stop offset="1" stopColor={noche > 0.8 ? '#33307F' : '#4A3583'} /></linearGradient></defs>
      <rect x="-200" y="-200" width="2320" height="1480" fill="url(#ec)" />
      <Estrellas f={f} n={70} w={1920} h={520} semilla="e" op={0.6} />
      {/* Ciudad: las ventanas se van encendiendo. */}
      {Array.from({length: 22}, (_, i) => {
        const h = 230 + random(`h${i}`) * 330, x = i * 90 - 20;
        const centro = x > 600 && x < 1260;
        const alto = centro ? h * 0.45 : h;
        return (<g key={i}><rect x={x} y={1080 - alto} width="84" height={alto + 200} fill={i % 2 ? '#141C52' : '#192263'} />
          {Array.from({length: Math.floor(alto / 62)}, (_, j) => [0, 1].map((k) => {
            const on = va(f, random(`w${i}${j}${k}`) * 8, random(`w${i}${j}${k}`) * 8 + 0.3);
            return <rect key={`${j}${k}`} x={x + 15 + k * 32} y={1080 - alto + 20 + j * 62} width="20" height="28" rx="4" fill={on > 0.5 ? '#FFD78A' : '#26327C'} opacity={on > 0.5 ? 0.9 : 0.7} />;
          }))}</g>);
      })}
      <Luma x={960} y={228} r={74} f={f} calor={calor} mira={[Math.sin(f / 26) * 0.6 * (f < llegan * FPS ? 1 : 0.3), f < llegan * FPS ? 0 : 0.8]} />
      {/* Primero solo se ven mensajes; suben y Luma los escucha. */}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = va(f, 0.1 + i * 0.38, 1.7 + i * 0.38);
        return p > 0 && p < 1 ? (<g key={i} transform={`translate(${830 + (i * 137) % 270} ${640 - p * 330}) scale(${1 - p * 0.55})`} opacity={Math.sin(p * Math.PI)}><path d="M-60 -32 h120 a16 16 0 0 1 16 16 v32 a16 16 0 0 1 -16 16 h-84 l-22 22 v-22 h-14 a16 16 0 0 1 -16 -16 v-32 a16 16 0 0 1 16 -16 Z" fill="#6FA6FF" /><path d="M-44 -8 H44 M-44 12 H18" stroke="#fff" strokeWidth="9" strokeLinecap="round" /></g>) : null;
      })}
      {vueltas.map((t, i) => {
        const k = brota(f, llegan + i * 0.22, 14);
        const giro = va(f, t, t + 0.45);
        const cara = giro > 0.5;
        const x = 772 + i * 188;
        if (f < (llegan + i * 0.22) * FPS) return null;
        const v = va(f, t + 0.45, t + 1.0);
        return (<g key={i}>
          <g transform={`translate(${x} ${485 + (1 - k) * 240}) scale(${Math.max(0.03, Math.abs(Math.cos(giro * Math.PI)))} 1)`}>
            <rect x="-85" y="-118" width="170" height="236" rx="24" fill={cara ? '#FFE3B3' : '#4A78E0'} stroke={cara ? ORO : '#A9CCFF'} strokeWidth="6" />
            {cara ? <g transform="translate(0 6)"><Persona tipo={i} /></g> : <text y="34" textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="100" fill="#fff">?</text>}
          </g>
          {v > 0 && v < 1 ? <circle cx={x + (960 - x) * v} cy={400 - 170 * v} r={15 - v * 5} fill={ORO} /> : null}
        </g>);
      })}
    </Lienzo>
  );
};

const Millones: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const alba = va(f, 0.2, 4.5);
  const sube = va(f, 0, 2.2);
  const cy = 1330, R = 790, ly = 300 - sube * 15;
  return (
    <Lienzo>
      <defs>
        <linearGradient id="mc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141B56" /><stop offset="0.45" stopColor={alba > 0.5 ? '#A6508F' : '#4B3A8A'} /><stop offset="0.75" stopColor="#FF9A5A" stopOpacity={0.25 + alba * 0.75} /></linearGradient>
        <radialGradient id="mp" cx="0.5" cy="0.1" r="0.75"><stop offset="0" stopColor="#4E63B8" /><stop offset="0.5" stopColor="#2A3580" /><stop offset="1" stopColor="#161D55" /></radialGradient>
      </defs>
      <rect x="-200" y="-200" width="2320" height="1480" fill="#2A2468" /><rect x="-200" y="-200" width="2320" height="1480" fill="url(#mc)" />
      <Estrellas f={f} n={110} w={1920} h={560} semilla="m" op={1 - alba * 0.6} />
      <circle cx="960" cy={cy} r={R + 26} fill="#FFC27A" opacity={0.25 + alba * 0.3} /><circle cx="960" cy={cy} r={R} fill="url(#mp)" />
      <g fill="#5B7ACB" opacity="0.55"><path d="M430 790 q110 -90 230 -60 q70 30 20 90 q-70 90 -170 70 q-110 -20 -80 -100 Z" /><path d="M1010 650 q130 -50 270 40 q60 80 -40 110 q-160 30 -230 -40 q-60 -70 0 -110 Z" /><path d="M700 930 q120 -50 240 10 q40 80 -90 120 h-120 q-80 -60 -30 -130 Z" /></g>
      {Array.from({length: 230}, (_, i) => {
        const a = -Math.PI / 2 + (random(`pa${i}`) - 0.5) * 1.75;
        const d = R - 8 - random(`pd${i}`) ** 1.4 * 420;
        const x = 960 + Math.cos(a) * d, y = cy + Math.sin(a) * d;
        const t = 0.2 + random(`pt${i}`) * 2.6;
        const on = va(f, t, t + 0.3);
        const hilo = i % 6 === 0 ? va(f, t + 0.2, t + 1.1) : 0;
        return (<g key={i}>
          {hilo > 0 ? <path d={`M${x} ${y} Q${(x + 960) / 2 + (x - 960) * 0.25} ${(y + ly) / 2 - 40} 960 ${ly}`} pathLength={1} strokeDasharray={`${hilo} 1`} stroke={ORO} strokeWidth="2.6" fill="none" opacity="0.6" /> : null}
          <circle cx={x} cy={y} r={11 * on} fill={ORO} opacity="0.22" /><circle cx={x} cy={y} r={(3 + random(`pr${i}`) * 3) * on} fill="#FFE9AE" opacity={0.75 + 0.25 * Math.sin(f / 7 + i)} />
        </g>);
      })}
      <Luma x={960} y={ly} r={88 + sube * 14} f={f} calor={0.52 + alba * 0.4} mira={[0, 0.8]} feliz={f > 2.7 * FPS ? 1 : 0} brillo={1 + alba * 0.35} />
    </Lienzo>
  );
};

const Vuelta: React.FC<PropsEscena> = ({e}) => {
  const q = e.marcas?.pregunta ?? 3.3;
  const f = useCurrentFrame();
  const baja = va(f, 0, 1.4);
  const p = va(f, q, q + 1.4);
  return (
    <Lienzo>
      <Cuarto f={f} dia={0.3 + va(f, 0, 5) * 0.3} luna={0.95} />
      <Luma x={1085} y={270 + baja * 160} r={104} f={f} calor={0.95} mira={[-0.9, 0.3]} abre={1.1} />
      <MateoPerfil x={810} y={468} s={1.0} luz="#FFE09A" f={f} arriba={0.35 - baja * 0.25} />
      <Manta dia={0.3 + va(f, 0, 5) * 0.3} />
      <Interrogacion x={1035 - p * 125} y={345 - Math.sin(p * Math.PI) * 60} s={0.9 * va(f, q - 0.2, q + 0.2)} f={f} color="#FFF6DA" />
    </Lienzo>
  );
};

const Mirada: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  return (
    <Lienzo>
      <Cuarto f={f} dia={0.85} cama={false} />
      <Luma x={1100} y={262 - va(f, 0.5, 1.1) * 22} r={84} f={f + 10} calor={1} mira={[-0.2, 0.1]} abre={1.1} />
      <MateoFrente x={925} y={400} s={1.7} luz="#FFF0B8" f={f} sonrisa={va(f, 0.1, 0.7)} />
      <defs><linearGradient id="mz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#47285E" stopOpacity="0" /><stop offset="1" stopColor="#47285E" stopOpacity="0.85" /></linearGradient></defs>
      <rect x="-200" y="560" width="2320" height="720" fill="url(#mz)" />
    </Lienzo>
  );
};

const Compartir: React.FC<PropsEscena> = ({total}) => {
  const f = useCurrentFrame();
  const fin = total / FPS;
  // La luz llena la pantalla y, al irse, ya es de noche: igual que el primer fotograma.
  const llena = va(f, fin - 1.0, fin - 0.45, 0, 1, Easing.in(Easing.cubic));
  const noche = f > (fin - 0.45) * FPS ? 1 : 0;
  const seVa = va(f, fin - 0.42, fin - 0.03);
  return (
    <Lienzo>
      <Cuarto f={noche ? f - total : f} dia={noche ? 0 : 0.85} luna={0.4} />
      <Luma x={960} y={285} r={92} f={noche ? f - total : f} calor={noche ? 0 : 1} mira={[0, noche ? 0.9 : 0.3]} feliz={noche ? 0 : 1} />
      <MateoEspalda x={960} y={560} s={0.88} luz={noche ? AZUL : '#FFE9A8'} f={noche ? f - total : f} />
      <Manta dia={noche ? 0 : 0.85} />
      {!noche ? Array.from({length: 26}, (_, i) => {
        const v = ((f / FPS) * 0.55 + random(`s${i}`)) % 1;
        const a = random(`sa${i}`) * Math.PI * 2;
        return <circle key={i} cx={960 + Math.cos(a) * (110 + v * 820)} cy={285 + Math.sin(a) * (110 + v * 480)} r={7 - v * 4} fill={ORO} opacity={(1 - v) * 0.9} />;
      }) : null}
      <circle cx="960" cy="285" r={llena * 1500} fill="#FFF3CF" opacity={noche ? 1 - seVa : 1} />
    </Lienzo>
  );
};

export const ESCENAS: Record<string, React.FC<PropsEscena> | undefined> = {
  e01: Encuentro, e02: Intriga, e03: Noches, e04: Toque, e05: Busqueda,
  e06: Escuchar, e07: Millones, e08: Vuelta, e09: Mirada, e10: Compartir,
};
