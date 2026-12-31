import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {brota, Calendario, Esc, Fondo, FPS, INK, inicio, L, M, Pj, R, Rayos, T, Tinto, Txt, useE, va, Y} from './base';
import {Aparece, tiembla} from './cosas';
import {Fuegos} from './dinero';
import {G} from './pais';
import {Fig} from './cicada';
import {Copa, Mes, Meta, Muro} from './anio';
import {useCurrentFrame} from 'remotion';
import {FUENTE} from './fuente';
import corto from './tiempos-short.json';

/** Short vertical en bucle: la ultima imagen es igual a la primera. Sin saludo, sin logo y sin tarjeta final.
 *  Zonas: titulo 230-520, dibujo 520-1230, subtitulos 1270-1480, personaje abajo. */
const SV: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
const Tit: React.FC<{t: number; hasta?: number; y?: number; s?: number; c?: string; children: string}> = ({t, hasta = 99, y = 400, s = 190, c = Y, children}) => { const {f} = useE(), k = brota(f, t, 13), z = Math.min(s, 850 / (children.length * 0.69)); return k <= 0 || f >= hasta * FPS ? null : <g transform={`translate(540 ${y}) scale(${k})`}><Txt x={0} y={0} s={z} c={c} borde={z * 0.24}>{children}</Txt></g>; };
const Aj: React.FC<{n: string; d?: boolean; h?: number}> = ({n, d, h = 440}) => <Pj n={n} x={d ? 800 : 280} base={1900} h={h} habla espejo={d} />;
/** Cuadro inicial y final del bucle: la hoja de DICIEMBRE. */
const Imagen: React.FC<{n?: string; z?: number; op?: number}> = ({n = '10', z = 1, op = 1}) => <g><Rayos x={540} y={850} op={0.12} /><Tit t={-1} y={400}>DIC = 10</Tit><Mes t="DICIEMBRE" n={n} x={540} y={860} w={760} h={650} nn={420} s={z} c="#8E1230" nc={n === '10' ? R : INK} op={op} /></g>;
const FA = '#E8303A', FB = '#5A0E2A';

const S1 = () => { const {f, w} = useE(), d = w('doce') - 0.25, k = f > d * FPS; return <><Fondo a={FA} b={FB} luz={Y} /><SV>{k ? <><Rayos x={540} y={850} op={0.12} /><Tit t={d}>¿Y ES EL 12?</Tit><g transform={`translate(${tiembla(f, d, 26)} 0)`}><Mes t="DICIEMBRE" n="12" x={540} y={860} w={760} h={650} nn={420} s={va(f, d, d + 0.16, 1.25, 1)} c="#8E1230" /></g></> : <Imagen z={1 + 0.05 * va(f, 0, d)} />}</SV><Aj n={k ? 'milo-07' : 'milo-06'} /></>; };
const MR = ['MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const S2 = () => { const {f, w} = useE(), m = w('marzo') - 0.3; return <><Fondo a="#C4682E" b="#4A1630" luz={Y} /><SV><Tit t={0} hasta={m}>EN ROMA…</Tit><Aparece t={0} hasta={m}><Fig n="emperador-01" x={540} y={1240} h={760} k={brota(f, 0, 9)} /></Aparece>
  <Aparece t={m}><Tit t={m}>MARZO = 1</Tit>{MR.map((t, i) => <Mes key={t} t={t} n={i + 1} x={i === 9 ? 540 : 230 + (i % 3) * 310} y={600 + Math.floor(i / 3) * 178} w={270} h={156} nn={72} s={brota(f, m + i * 0.03)} c={i === 0 ? '#3E9B57' : i === 9 ? R : T} />)}</Aparece></SV><Aj n="milo-06" d /></>; };
const S3 = () => { const {f, w} = useE(), j = w('jefes') - 0.2, s = w('salir') - 0.1, a = w('asi') - 0.1, p = w('primero') - 0.35, u = va(f, a, p + 0.2); return <><Fondo a={f < a * 30 ? '#A8455E' : '#5B2FB0'} b={f < a * 30 ? '#3A1026' : '#1B1040'} luz={Y} /><SV>
  <Aparece t={0} hasta={j}><Tit t={0}>¡REBELIÓN!</Tit><Muro x={575} y={1230} w={900} filas={4} p={va(f, 0, 0.5)} /><Fig n="pueblo-02" x={540 + tiembla(f, 0.5, 20)} y={930} h={440} k={brota(f, 0.05, 9)} /></Aparece>
  <Aparece t={j} hasta={a}><Tit t={j} hasta={s}>LOS JEFES</Tit><Tit t={s}>¡A LA GUERRA!</Tit><Fig n="emperador-07" x={f < s * 30 ? 540 : 540 + (f - s * 30) * 4} y={1230 - Math.abs(Math.sin(f / 4)) * 26} h={700} k={brota(f, j, 9)} /></Aparece>
  <Aparece t={a}><Tit t={a} hasta={p}>MÁS TEMPRANO</Tit><Tit t={p}>¡1 DE ENERO!</Tit><g transform="translate(540 0)">{['ENE', 'FEB', 'MAR'].map((t, i) => <Mes key={t} t={t} x={-330 + i * 330} y={1060} w={290} h={260} c={i === 0 ? '#3E9B57' : i === 2 ? R : T} n={i + 1} nn={120} />)}</g><Meta x={870 - 660 * u} y={730 - Math.sin(u * Math.PI) * 90} w={620} s={0.52} t="INICIO" /></Aparece></SV><Aj n={f < a * 30 ? 'milo-07' : 'milo-09'} /></>; };
const S4 = () => { const {f, w} = useE(); return <><Tinto pose="10" x={560} y={900} h0={1450} h1={1600} a="#5B2FB0" b="#1B1040" /><SV><Tit t={-1}>¿UN BRINDIS?</Tit><Copa x={850} y={1000 - 60 * va(f, w('brindo') - 0.2, w('brindo') + 0.2)} s={1.15 * brota(f, 0.05)} giro={-12} /></SV></>; };
const S5 = () => { const {f, w} = useE(), m = w('los') - 0.1, n = w('los', 2) - 0.1, y = w('y') - 0.12, q = va(f, m + 0.2, w('corrieron') + 0.3); return f < y * 30 ? <><Fondo a="#12808F" b="#0E2A5A" luz="#BFFFF0" /><SV>
  <Aparece t={0} hasta={m}><Tit t={0}>QUIZÁ SÍ</Tit><Fuegos x={300} y={760} t={0} c={Y} r={260} /><Fuegos x={780} y={880} t={0.2} c={R} r={260} /><Calendario x={540} y={900} s={1.7} arriba="ENERO" n="1" /></Aparece>
  <Aparece t={m}><Tit t={m} hasta={n}>+2 PUESTOS</Tit><Tit t={n}>MISMO NOMBRE</Tit>{([['SEPT', 7], ['OCT', 8], ['NOV', 9], ['DIC', 10]] as const).map(([t, a], i) => <G key={t} x={290 + (i % 2) * 500} y={700 + Math.floor(i / 2) * 350} s={1}><g transform={`translate(${Math.sin(q * Math.PI) * 40} 0)`}><Mes t={t} n={a + Math.round(2 * q)} x={0} y={0} w={440} h={310} nn={170} c={f > n * 30 ? '#8E1230' : M} s={f > n * 30 ? 1 + 0.05 * Math.max(0, Math.sin((f - n * 30) / 5)) : 1} /></g></G>)}</Aparece></SV><Aj n="milo-02" d /></> : <><Fondo a={FA} b={FB} luz={Y} /><SV><Imagen z={va(f, y, y + 0.3, 1.4, 1)} /></SV><Aj n="milo-06" /></>; };
void L;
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
