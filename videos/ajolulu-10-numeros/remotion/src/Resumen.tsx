import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {brota, Esc, Fondo, FPS, INK, inicio, L, M, Pj, R, Rayos, T, Taza, Tinto, Txt, useE, va, Y} from './base';
import {Aparece} from './cosas';
import {Sello} from './comunes';
import {Fuegos} from './dinero';
import {G} from './pais';
import {alAzar, Arbolito, Ceros, Universo} from './numeros';
import {useCurrentFrame} from 'remotion';
import {FUENTE} from './fuente';
import corto from './tiempos-short.json';

/** Short vertical en bucle: la ultima imagen es igual a la primera. Sin saludo, sin logo y sin tarjeta final. Cerca del cierre va la invitacion al video completo.
 *  Zonas: titulo 230-520, dibujo 520-1230, subtitulos 1270-1480, personaje abajo. */
const SV: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
const Tit: React.FC<{t: number; hasta?: number; y?: number; s?: number; c?: string; children: string}> = ({t, hasta = 99, y = 400, s = 190, c = Y, children}) => { const {f} = useE(), k = brota(f, t, 13), z = Math.min(s, 850 / (children.length * 0.69)); return k <= 0 || f >= hasta * FPS ? null : <g transform={`translate(540 ${y}) scale(${k})`}><Txt x={0} y={0} s={z} c={c} borde={z * 0.24}>{children}</Txt></g>; };
const Aj: React.FC<{n: string; d?: boolean; h?: number}> = ({n, d, h = 440}) => <Pj n={n} x={d ? 800 : 280} base={1900} h={h} habla espejo={d} />;
/** Cuadro inicial y final del bucle: un numero enorme y la pregunta. */
const Imagen: React.FC<{z?: number; q?: string}> = ({z = 1, q = '999.999.999'}) => <g><Rayos x={540} y={850} op={0.14} /><Tit t={-1} y={400}>¿TE GANO?</Tit><g transform={`translate(540 860) scale(${z})`}><rect x="-460" y="-280" width="920" height="560" rx="70" fill="#fff" {...L} strokeWidth="20" />{[-120, 40, 200].map((y, i) => <Txt key={y} x={0} y={y} s={112} c={i === 1 ? INK : R}>{q + (i === 2 ? '' : '.')}</Txt>)}</g></g>;
const FA = '#1D74C4', FB = '#0B1F4D';
const S1 = () => { const {f, w} = useE(), g = w('te') - 0.15; return <><Fondo a={FA} b={FB} luz={Y} /><SV><Imagen z={1 + 0.05 * Math.sin(f / 5)} />{f > g * 30 ? <G x={800} y={1080} s={brota(f, g)}><circle r="170" fill={R} stroke="#fff" strokeWidth="20" /><Txt x={0} y={66} s={180} c="#fff" borde={26}>+1</Txt></G> : null}</SV><Aj n={f < g * 30 ? 'milo-06' : 'milo-09'} /></>; };
const S2 = () => { const {f, w} = useE(), u = w('un', 2) - 0.1; return f < u * 30 ? <><Tinto pose="10" x={560} y={940} h0={1350} h1={1500} a="#1D74C4" b="#0B1F4D" /><SV><Tit t={0}>¡UN GÚGOL!</Tit></SV></> : <><Fondo a={FA} b={FB} luz={T} /><SV><Tit t={-1}>¡UN GÚGOL!</Tit><Ceros x={540} y={560} n={100} cols={13} dx={76} dy={88} s={84} p={va(f, u, w('ceros') + 0.1)} /><Taza x={540} y={1680} s={1.5 * brota(f, u)} /></SV></>; };
const S3 = () => { const {f, w} = useE(), p = w('pero') - 0.1, s = w('sale') - 0.1, c = w('casi') - 0.3, n = Math.floor(45 * va(f, w('tres') - 0.1, s + 0.5)); return <><Fondo a={f < p * 30 ? '#3A2A8C' : '#3E8F3A'} b={f < p * 30 ? '#120A30' : '#0E2E22'} luz={f < p * 30 ? M : '#E0FF9B'} /><SV>
  <Aparece t={0} hasta={p}><Tit t={0}>¡ENORME!</Tit><Universo id="us" x={540} y={860} r={350} s={brota(f, 0, 9)} cara /></Aparece>
  <Aparece t={p} hasta={s}><Tit t={p}>CON ARBOLITOS</Tit>{n < 4 ? <Arbolito x={540} y={1170} n={[[0, 0, -1, Y], [-170, -230, 0, '#4FA3FF'], [170, -230, 0, R], [170, -460, 2, Y]]} r={84} s={brota(f, p, 9)} /> : null}</Aparece>
  <Aparece t={p}>{Array.from({length: n}, (_, i) => <Arbolito key={i} n={alAzar(i)} x={100 + (i % 9) * 112} y={620 + Math.floor(i / 9) * 145} s={0.5} r={46} />)}</Aparece>
  <Aparece t={s}><Tit t={s}>ÁRBOL DE 3</Tit>{f > c * 30 ? <g transform={`translate(540 880) scale(${brota(f, c)})`}><rect x="-460" y="-200" width="920" height="400" rx="60" fill={INK} stroke="#fff" strokeWidth="14" /><Txt x={-200} y={30} s={120 * (1 - 0.6 * va(f, c + 0.2, c + 0.9))} c="#fff">GÚGOL</Txt><Txt x={200} y={60} s={190} c={Y}>≈ 0</Txt></g> : null}</Aparece></SV><Aj n={f < p * 30 ? 'milo-07' : 'milo-06'} d={f > p * 30} /></>; };
const S4 = () => { const {f, w} = useE(), m = w('mas') - 0.15; return <><Tinto pose="10" x={560} y={900} h0={1450} h1={1600} a="#A8352E" b="#2E0B1E" /><SV><Tit t={-1}>¿Y ESTE?</Tit>{f > m * 30 ? <G x={800} y={640} s={brota(f, m, 8)}><circle r="210" fill={R} stroke="#fff" strokeWidth="24" /><Txt x={0} y={82} s={230} c="#fff" borde={32}>+1</Txt></G> : null}</SV></>; };
const S5 = () => { const {f, w} = useE(), e = w('el') - 0.1, s = w('si') - 0.1, y = w('y') - 0.1; return f < y * 30 ? <><Fondo a={f < s * 30 ? '#0E8FA6' : '#D8202E'} b={f < s * 30 ? '#1B1660' : '#5A0E2A'} luz={Y} /><SV>
  <Aparece t={0} hasta={e}><Rayos x={540} y={850} op={0.16} v={1.5} /><Tit t={-1}>¡GANÓ TINTO!</Tit><Fuegos x={540} y={860} t={0} c={Y} r={400} /><Taza x={540} y={900} s={2.3 * brota(f, 0)} /></Aparece>
  <Aparece t={e} hasta={s}><Tit t={e}>¿EL MÁS GRANDE?</Tit><Sello x={540} y={860} t={w('no') - 0.15} s={118}>NO EXISTE</Sello></Aparece>
  <Aparece t={s}><Rayos x={540} y={850} op={0.12} /><Tit t={s} y={400}>¿QUIERES MÁS?</Tit><G x={540} y={700} s={brota(f, s + 0.1) * (1 + 0.04 * Math.sin(f / 4))}><rect x="-200" y="-135" width="400" height="270" rx="76" fill="#fff" {...L} strokeWidth="18" /><path d="M-52 -74 L84 0 L-52 74 Z" fill={R} {...L} strokeWidth="12" /></G><G x={540} y={1040} s={brota(f, s + 0.3)}><rect x="-490" y="-170" width="980" height="340" rx="56" fill={Y} {...L} strokeWidth="18" /><Txt x={0} y={-28} s={94}>VIDEO COMPLETO</Txt><Txt x={0} y={108} s={118} c={R}>EN EL CANAL</Txt></G></Aparece></SV><Aj n={f < e * 30 ? 'milo-09' : f < s * 30 ? 'milo-07' : 'milo-06'} d={f > s * 30} /></> : <><Fondo a={FA} b={FB} luz={Y} /><SV><Imagen z={va(f, y, y + 0.3, 1.4, 1)} /></SV><Aj n="milo-06" /></>; };
void T;
const ESC = [S1, S2, S3, S4, S5];
export const LARGO_RESUMEN = Math.round((corto.fin + 0.1) * FPS);

type Pal = {t: string; s: number; n: number; tinto: boolean};
const PAL: Pal[] = Object.entries(corto.escenas).flatMap(([k, e]) => (e.palabras as [string, number][]).map(([t, s]) => ({t, s: s + e.inicio, n: Number(k.slice(1)), tinto: e.voz === 'Orus'})));
const GRUPOS = PAL.reduce<Pal[][]>((g, p) => { const u = g[g.length - 1], a = u?.[u.length - 1]; if (!u || a.n !== p.n || /[.?!:…]$/.test(a.t) || (/,$/.test(a.t) && u.map((q) => q.t).join(' ').length > 7) || u.map((q) => q.t).join(' ').length + p.t.length > 19) g.push([p]); else u.push(p); return g; }, []);
const Subs: React.FC = () => { const f = useCurrentFrame(), t = f / FPS, i = GRUPOS.reduce((r, g, k) => (g[0].s <= t + 0.06 ? k : r), 0), g = GRUPOS[i]; return <div style={{position: 'absolute', top: 1262, left: 30, width: 1020, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 96, lineHeight: 1.08, textTransform: 'uppercase'}}>{g.map((p, j) => { const act = t + 0.06 >= p.s && (j === g.length - 1 || t + 0.06 < g[j + 1].s); return <span key={j} style={{display: 'inline-block', margin: '0 .13em', color: act ? (p.tinto ? '#7CF0F7' : Y) : '#fff', transform: `scale(${act ? 1.06 : 1})`, WebkitTextStroke: `24px ${INK}`, paintOrder: 'stroke fill'}}>{p.t}</span>; })}</div>; };
export const Resumen: React.FC = () => <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}>
  {ESC.map((C, i) => { const n = 101 + i, a = Math.round(inicio(n) * FPS), b = i === ESC.length - 1 ? LARGO_RESUMEN : Math.round(inicio(n + 1) * FPS); return <Sequence key={n} from={a} durationInFrames={b - a}><Esc.Provider value={n}><C /></Esc.Provider></Sequence>; })}
  <Subs /><Audio src={staticFile('audio-short.m4a')} />
</AbsoluteFill>;
