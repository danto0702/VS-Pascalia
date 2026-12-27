import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {brota, dice, FPS, INK, inicio, L, rnd, T, Txt, Y} from './base';
import {FUENTE} from './fuente';
import {Largo} from './Root';
import tiempos from './tiempos.json';

type Def = {tramos: [number, number][]; gancho: [string, string][]; fondo: [string, string]; pose: string; cta: string};
const E = tiempos.escenas as unknown as Record<string, {inicio: number; voz: string; palabras: [string, number][]}>;
/** De la escena a hasta el final de la escena b. */
const es = (a: number, b = a): [number, number] => [inicio(a), inicio(b + 1) - 0.05];
/** Verticales: un resumen armado con trozos y tres cortes. gancho = lineas [texto, color]. */
export const CORTES: Record<string, Def> = {
  resumen: {tramos: [es(1), es(3), es(16, 18), es(24), es(36), es(61, 62)], gancho: [['GASTA', '#fff'], ['MIL MILLONES', '#fff'], ['EN 7 DÍAS', Y]], fondo: ['#1E9A5B', '#0A2A2E'], pose: 'milo-06', cta: '¿Tú lo lograrías?'},
  toneladas: {tramos: [es(6, 12)], gancho: [['¿CUÁNTO ES', '#fff'], ['DE VERDAD', '#fff'], ['MIL MILLONES?', Y]], fondo: ['#C77B2F', '#2A1033'], pose: 'milo-06', cta: '¿Te lo imaginabas?'},
  isla: {tramos: [[inicio(33) + dice(33, 'alquilas') - 0.12, inicio(39) - 0.05]], gancho: [['ALQUILÉ', '#fff'], ['UNA ISLA Y…', '#fff'], ['NO SE NOTÓ', Y]], fondo: ['#0E6F86', '#0A1F3A'], pose: 'milo-08', cta: '¿Qué comprarías tú?'},
  gastar: {tramos: [es(1), es(63), es(65, 68)], gancho: [['COMPRAR', '#fff'], ['NO ES', '#fff'], ['GASTAR', Y]], fondo: ['#6B2FD0', '#150B3A'], pose: 'milo-06', cta: '¿Pizza o bicicleta?'},
};
export const TARJETA = 2.4;
const cuadros = (id: string) => { let p = 0; return CORTES[id].tramos.map(([de, a]) => { const n = Math.round((a - de) * FPS), r = {de, a, desde: p, n}; p += n; return r; }); };
const duracion = (id: string) => cuadros(id).reduce((r, q) => r + q.n, 0);
export const largoCorto = (id: string) => duracion(id) + Math.round(TARJETA * FPS);
const ARREGLOS: Record<string, string> = {};
type Pal = {t: string; s: number; tinto: boolean};
const PALABRAS: Pal[] = Object.values(E).flatMap((e) => e.palabras.map(([t, s]) => ({t: ARREGLOS[t] ?? t, s: s + e.inicio, tinto: e.voz === 'Orus'})));
/** Grupos de pocas palabras; cortan en las pausas y al cambiar de voz. */
const GRUPOS = PALABRAS.reduce<Pal[][]>((g, p) => { const u = g[g.length - 1], ant = u?.[u.length - 1]; if (!u || u.map((q) => q.t).join(' ').length + p.t.length > 17 || p.s - ant.s > 0.95 || p.tinto !== ant.tinto) g.push([p]); else u.push(p); return g; }, []);

export const Corto: React.FC<{id: string}> = ({id}) => {
  const f = useCurrentFrame(), c = CORTES[id], qs = cuadros(id), fin = duracion(id), q0 = [...qs].reverse().find((z) => f >= z.desde)!, t = q0.de + (f - q0.desde) / FPS, total = largoCorto(id), i = GRUPOS.reduce((r, g, k) => (g[0].s <= t + 0.06 ? k : r), 0), g = GRUPOS[i], tinto = f < fin && g[0].tinto, v = tiempos.volumen[Math.min(tiempos.volumen.length - 1, Math.round(t * FPS))] ?? 0, visible = g[0].s >= q0.de - 0.3 && f < fin, k = brota(f - fin, 0, 12);
  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg, ${c.fondo[0]}, ${c.fondo[1]})`, overflow: 'hidden'}}>
      {Array.from({length: 22}, (_, j) => <div key={j} style={{position: 'absolute', left: rnd(`q${j}`) * 1080, top: ((rnd(`r${j}`) * 1920 - f * (0.6 + (j % 4) * 0.3)) % 1920 + 1920) % 1920, width: 10 + (j % 5) * 6, height: 10 + (j % 5) * 6, borderRadius: 40, background: '#fff', opacity: 0.1}} />)}
      {qs.map((z) => <Sequence key={z.desde} from={z.desde} durationInFrames={z.n} layout="none"><Audio src={staticFile('audio.m4a')} startFrom={Math.round(z.de * FPS)} volume={(q) => interpolate(q, [0, 3, z.n - 4, z.n], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></Sequence>)}
      {f < fin ? <>
        <svg width="1080" height="1920" style={{position: 'absolute'}}>{c.gancho.map(([s, col], j) => { const ult = j === c.gancho.length - 1; return <Txt key={j} x={540} y={[195, 310, 492][j]} s={ult ? Math.min(150, 960 / (s.length * 0.68)) : 96} c={col} borde={30}>{s}</Txt>; })}</svg>
        <div style={{position: 'absolute', left: 0, top: 548, width: 1080, height: 607.5, overflow: 'hidden', borderTop: '10px solid #fff', borderBottom: '10px solid #fff', boxSizing: 'content-box'}}><div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: 'scale(.5625)'}}>{qs.map((z) => f >= z.desde && f < z.desde + z.n ? <Sequence key={z.desde} from={z.desde - Math.round(z.de * FPS)} layout="none"><Largo /></Sequence> : null)}</div></div>
        {visible ? <div style={{position: 'absolute', top: 1205, left: 40, width: 1000, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 84, lineHeight: 1.12, textTransform: 'uppercase'}}>{g.map((p, j) => { const act = t + 0.06 >= p.s && (j === g.length - 1 || t + 0.06 < g[j + 1].s); return <span key={j} style={{display: 'inline-block', margin: '0 .14em', color: act ? (p.tinto ? '#7CF0F7' : Y) : '#fff', transform: `scale(${act ? 1.07 : 1})`, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill'}}>{p.t}</span>; })}</div> : null}
        <Img src={staticFile(`personajes/${tinto ? 'clara-10' : c.pose}.png`)} style={{position: 'absolute', height: tinto ? 860 : 520, left: tinto ? 250 : 540, top: tinto ? 1385 : 1410, transformOrigin: '50% 100%', transform: `translateX(${tinto ? 0 : -50}%) scale(${1 - v * 0.03}, ${1 + v * 0.05}) rotate(${v * 2 * Math.sin(f / 3)}deg)`}} />
      </> : <>
        <Img src={staticFile('personajes/logo.png')} style={{position: 'absolute', left: 130, top: 330, width: 820, transform: `scale(${k})`}} />
        <svg width="1080" height="1920" style={{position: 'absolute'}}><Txt x={540} y={1150} s={Math.min(84, 960 / (c.cta.length * 0.6))} c="#fff" borde={26}>{c.cta}</Txt><g transform={`translate(540 1330) scale(${brota(f - fin, 0.15)})`}><rect x="-450" y="-85" width="900" height="170" rx="85" fill={T} {...L} /><path d="M-385 -36 L-325 0 L-385 36 Z" fill="#fff" /><Txt x={35} y={19} s={48} c="#fff">Video completo en el canal</Txt></g></svg>
      </>}
    </AbsoluteFill>
  );
};
