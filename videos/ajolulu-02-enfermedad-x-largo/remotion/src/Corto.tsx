import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {brota, FPS, INK, inicio, L, rnd, T, Txt, Y} from './base';
import {FUENTE} from './fuente';
import {Largo} from './Root';
import tiempos from './tiempos.json';

type Def = {de: number; a: number; gancho: [string, string][]; fondo: [string, string]; pose: string; cta: string};
const E = tiempos.escenas as unknown as Record<string, {inicio: number; voz: string; palabras: [string, number][]}>;
const en = (n: number, d = 0) => inicio(n) + d;
/** Cortes verticales del video largo. gancho = lineas [texto, color]. */
export const CORTES: Record<string, Def> = {
  silla: {de: en(5), a: en(10) - 0.05, gancho: [['LA OMS GUARDA', '#fff'], ['UN PUESTO', '#fff'], ['VACÍO', Y]], fondo: ['#5B2FC4', '#170B40'], pose: 'milo-06', cta: '¿Quién se sentará ahí?'},
  murcielago: {de: en(16), a: en(20) - 0.05, gancho: [['¿LA CULPA ES', '#fff'], ['DEL', '#fff'], ['MURCIÉLAGO?', Y]], fondo: ['#B0123F', '#22082E'], pose: 'milo-08', cta: '¿Y la Enfermedad X?'},
  panzi: {de: E.e20.palabras.find(([w]) => w.startsWith('Diciembre'))![1] + en(20) - 0.12, a: en(24) - 0.05, gancho: [['CREYERON', '#fff'], ['ENCONTRAR LA', '#fff'], ['ENFERMEDAD X', Y]], fondo: ['#1B2A5E', '#070B20'], pose: 'milo-08', cta: 'La historia completa'},
  cien: {de: E.e31.palabras.find(([w]) => w === 'el')![1] + en(31) - 0.08, a: en(35) - 0.05, gancho: [['¿UNA VACUNA', '#fff'], ['EN', '#fff'], ['100 DÍAS?', Y]], fondo: ['#0E8F9E', '#0B2A5E'], pose: 'milo-08', cta: '¿Cómo se logra?'},
};
export const TARJETA = 2.4;
export const largoCorto = (id: string) => Math.round((CORTES[id].a - CORTES[id].de + TARJETA) * FPS);
const ARREGLOS: Record<string, string> = {Pansi: 'Panzi', '75': '75 %', '40': '40 %'};
type Pal = {t: string; s: number; tinto: boolean};
const PALABRAS: Pal[] = Object.values(E).flatMap((e) => e.palabras.map(([t, s]) => ({t: ARREGLOS[t] ?? t, s: s + e.inicio, tinto: e.voz === 'Orus'}))).reduce<Pal[]>((r, p) => { const u = r[r.length - 1]; if (p.t === 'educado' && u?.t === 'mal') { u.t = 'maleducado'; return r; } return [...r, p]; }, []);
/** Grupos de pocas palabras; cortan en las pausas y al cambiar de voz. */
const GRUPOS = PALABRAS.reduce<Pal[][]>((g, p) => { const u = g[g.length - 1], ant = u?.[u.length - 1]; if (!u || u.map((q) => q.t).join(' ').length + p.t.length > 17 || p.s - ant.s > 0.95 || p.tinto !== ant.tinto) g.push([p]); else u.push(p); return g; }, []);

export const Corto: React.FC<{id: string}> = ({id}) => {
  const f = useCurrentFrame(), c = CORTES[id], t = c.de + f / FPS, dur = c.a - c.de, fin = Math.round(dur * FPS), total = largoCorto(id), i = GRUPOS.reduce((r, g, k) => (g[0].s <= t + 0.06 ? k : r), 0), g = GRUPOS[i], tinto = t < c.a && g[0].tinto, v = tiempos.volumen[Math.min(tiempos.volumen.length - 1, Math.round(t * FPS))] ?? 0, visible = g[0].s >= c.de - 0.3 && t < c.a, k = brota(f - fin, 0, 12);
  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg, ${c.fondo[0]}, ${c.fondo[1]})`, overflow: 'hidden'}}>
      {Array.from({length: 22}, (_, j) => <div key={j} style={{position: 'absolute', left: rnd(`q${j}`) * 1080, top: ((rnd(`r${j}`) * 1920 - f * (0.6 + (j % 4) * 0.3)) % 1920 + 1920) % 1920, width: 10 + (j % 5) * 6, height: 10 + (j % 5) * 6, borderRadius: 40, background: '#fff', opacity: 0.1}} />)}
      <Audio src={staticFile('audio.m4a')} startFrom={Math.round(c.de * FPS)} volume={(q) => interpolate(q, [0, 4, fin, total - 4], [0, 1, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (q >= fin ? 0 : 1)} />
      {f < fin ? <>
        <svg width="1080" height="1920" style={{position: 'absolute'}}>{c.gancho.map(([s, col], j) => { const ult = j === c.gancho.length - 1; return <Txt key={j} x={540} y={[195, 310, 492][j]} s={ult ? Math.min(150, 960 / (s.length * 0.68)) : 96} c={col} borde={30}>{s}</Txt>; })}</svg>
        <div style={{position: 'absolute', left: 0, top: 548, width: 1080, height: 607.5, overflow: 'hidden', borderTop: '10px solid #fff', borderBottom: '10px solid #fff', boxSizing: 'content-box'}}><div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: 'scale(.5625)'}}><Sequence from={-Math.round(c.de * FPS)} layout="none"><Largo /></Sequence></div></div>
        {visible ? <div style={{position: 'absolute', top: 1205, left: 40, width: 1000, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 84, lineHeight: 1.12, textTransform: 'uppercase'}}>{g.map((p, j) => { const act = t + 0.06 >= p.s && (j === g.length - 1 || t + 0.06 < g[j + 1].s); return <span key={j} style={{display: 'inline-block', margin: '0 .14em', color: act ? (p.tinto ? '#7CF0F7' : Y) : '#fff', transform: `scale(${act ? 1.07 : 1})`, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill'}}>{p.t}</span>; })}</div> : null}
        <Img src={staticFile(`personajes/${tinto ? 'clara-10' : c.pose}.png`)} style={{position: 'absolute', height: tinto ? 860 : 520, left: tinto ? 250 : 540, top: tinto ? 1385 : 1410, transformOrigin: '50% 100%', transform: `translateX(${tinto ? 0 : -50}%) scale(${1 - v * 0.03}, ${1 + v * 0.05}) rotate(${v * 2 * Math.sin(f / 3)}deg)`}} />
      </> : <>
        <Img src={staticFile('personajes/logo.png')} style={{position: 'absolute', left: 130, top: 330, width: 820, transform: `scale(${k})`}} />
        <svg width="1080" height="1920" style={{position: 'absolute'}}><Txt x={540} y={1150} s={Math.min(84, 960 / (c.cta.length * 0.6))} c="#fff" borde={26}>{c.cta}</Txt><g transform={`translate(540 1330) scale(${brota(f - fin, 0.15)})`}><rect x="-450" y="-85" width="900" height="170" rx="85" fill={T} {...L} /><path d="M-385 -36 L-325 0 L-385 36 Z" fill="#fff" /><Txt x={35} y={19} s={48} c="#fff">Video completo en el canal</Txt></g></svg>
      </>}
    </AbsoluteFill>
  );
};
