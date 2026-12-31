import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {brota, Esc, Fondo, FPS, INK, inicio, L, M, Pj, R, Rayos, T, Tinto, Txt, useE, va, Y} from './base';
import {Aparece, tiembla} from './cosas';
import {Gente, Sello} from './comunes';
import {Lupa, Noche, Puerta} from './piezas';
import {FUENTE} from './fuente';
import {Ciu, G} from './pais';
import {Capucha, Cigarra, Hoja, Liber, Negra, Pato, Poste, Tel} from './cicada';
import corto from './tiempos-short.json';

/** Short vertical en bucle: la ultima imagen es igual a la primera. Sin saludo, sin logo y sin tarjeta final.
 *  Zonas: titulo 230-520, dibujo 520-1230, subtitulos 1270-1480, personaje abajo. */
const SV: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
const Tit: React.FC<{t: number; hasta?: number; y?: number; s?: number; c?: string; children: string}> = ({t, hasta = 99, y = 400, s = 190, c = Y, children}) => { const {f} = useE(), k = brota(f, t, 13), z = Math.min(s, 960 / (children.length * 0.69)); return k <= 0 || f >= hasta * FPS ? null : <g transform={`translate(540 ${y}) scale(${k})`}><Txt x={0} y={0} s={z} c={c} borde={z * 0.24}>{children}</Txt></g>; };
const Aj: React.FC<{n: string; d?: boolean; h?: number}> = ({n, d, h = 440}) => <Pj n={n} x={d ? 800 : 280} base={1900} h={h} habla espejo={d} />;
/** Cuadro inicial y final del bucle. */
const Imagen: React.FC<{z?: number; lupa?: number}> = ({z = 1, lupa = 0}) => { const f = useCurrentFrame(); return <><Tit t={-1} y={400}>¿LO VES?</Tit><Negra x={540} y={850} s={1.2 * z} />{lupa > 0 ? <Lupa x={540 + Math.sin(f / 11) * 280} y={870 + Math.cos(f / 15) * 130} s={1.6 * lupa} giro={-24} /> : null}</>; };

const S1 = () => { const {f, w} = useE(); return <><Fondo a="#1B2A5E" b="#05060F" luz="#5FA8FF" /><SV><Imagen z={1 + 0.05 * va(f, 0, 2.7)} lupa={brota(f, w('mensaje') - 0.2)} /></SV><Aj n="milo-08" /></>; };
const S2 = () => { const {f, w} = useE(), p = w('pato') - 0.3, t = w('telefono') - 0.25, c = w('carteles') - 0.2, v = w('varios') - 0.1; return <><Fondo a={f < p * 30 ? '#6B2FD0' : f < t * 30 ? '#F0A24A' : '#8A2E5A'} b={f < p * 30 ? '#1B1040' : f < t * 30 ? '#A8406A' : '#1E0E30'} luz="#fff" /><SV>
  <Aparece t={0} hasta={p}><Tit t={0}>LO HALLARON</Tit>{[0, 1, 2].map((i) => <Ciu key={i} i={i} x={210 + i * 330} y={1200} s={2.1 * brota(f, i * 0.07)} brazos="arriba" />)}</Aparece>
  <Aparece t={p} hasta={t}><Rayos x={540} y={850} op={0.14} /><Tit t={p}>UN PATO</Tit><Pato x={510} y={920 - Math.abs(tiembla(f, p, 30))} s={1.75 * brota(f, p, 9)} habla={Math.abs(Math.sin(f / 3))} /></Aparece>
  <Aparece t={t} hasta={c}><Tit t={t}>UN TELÉFONO</Tit><Tel x={540} y={960} s={1.9 * brota(f, t, 9)} suena={1} /></Aparece>
  <Aparece t={c}><g transform="translate(-420 0) scale(1.78)"><Noche luces={0} /></g><Poste x={540} y={1920} s={1.3} alto={1420} luz={false} /><Hoja x={540} y={870} s={1.62 * brota(f, c, 9)} giro={-2} /><Tit t={c} hasta={v}>CARTELES</Tit><Tit t={v}>EN 5 PAÍSES</Tit></Aparece></SV><Aj n={f < p * 30 ? 'milo-09' : f < c * 30 ? 'milo-05' : 'milo-07'} d /></>; };
const S3 = () => { const {f} = useE(); return <><Tinto pose="10" x={600} y={900} h0={1450} h1={1600} a="#F0A24A" b="#A8406A" /><SV><Tit t={-1}>¿UN PATO?</Tit><Pato x={820} y={1050} s={0.95 * brota(f, 0.05)} /></SV></>; };
const S4 = () => { const {f, w} = useE(), m = w('miles') - 0.15, p = w('muy', 2) - 0.1, u = w('uno') - 0.1, t = w('tarea') - 0.15; return <><Fondo a={f < u * 30 ? '#1F7FC4' : '#A8622F'} b={f < u * 30 ? '#1B1E5A' : '#2A1238'} luz={f < u * 30 ? '#CDEFFA' : Y} /><SV>
  <Aparece t={0} hasta={m}><Tit t={0}>SE BUSCAN</Tit><Tit t={w('inteligentes') - 0.2} y={550} s={150} c="#fff">GENIOS</Tit><Capucha x={540} y={1000} s={1.05} /></Aparece>
  <Aparece t={m} hasta={p}><Tit t={m}>MILES</Tit><Gente x={130} y={600} n={112} cols={14} paso={63} p={va(f, m, m + 0.6)} /></Aparece>
  <Aparece t={p} hasta={u}><Tit t={p}>ENTRAN POCOS</Tit><Puerta x={540} y={1230} w={400} h={690} abre={va(f, p, p + 0.4)} c="#4A3A8A" dentro="#FFF3C4"><Ciu x={0} y={-20} s={1.7 * brota(f, p + 0.3)} i={2} brazos="arriba" /></Puerta></Aparece>
  <Aparece t={u} hasta={t}><Tit t={u}>¿EL PREMIO?</Tit><G x={540} y={900} s={1.5 * brota(f, u)}><path d="M-210 0 H210 V190 H-210 Z" fill="#A8622F" {...L} strokeWidth="12" /><path d="M-210 0 Q-210 -140 0 -140 Q210 -140 210 0 Z" fill="#C98840" {...L} strokeWidth="12" /><rect x="-40" y="-34" width="80" height="84" rx="12" fill={Y} {...L} /><Txt x={0} y={-190} s={150} c="#fff">?</Txt></G></Aparece>
  <Aparece t={t}><Rayos x={540} y={880} op={0.14} /><Tit t={t}>¡TAREA!</Tit><G x={540 + tiembla(f, t, 24)} y={880} giro={-5} s={brota(f, t, 9)}><rect x="-300" y="-340" width="600" height="680" rx="24" fill="#FFF6DF" {...L} strokeWidth="13" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x="-230" y={-270 + i * 118} width="72" height="72" rx="12" fill="#fff" {...L} /><path d={`M-120 ${-234 + i * 118} H${[210, 130, 220, 90, 170][i]}`} stroke="#C9BFA5" strokeWidth="24" strokeLinecap="round" /></g>)}</G></Aparece></SV><Aj n={f < m * 30 ? 'milo-06' : f < u * 30 ? 'milo-08' : f < t * 30 ? 'milo-05' : 'milo-10'} /></>; };
const S5 = () => { const {f, w} = useE(), n = w('nadie') - 0.15; return <><Fondo a="#4A2A1A" b="#120A14" luz={Y} /><SV><Rayos x={540} y={880} op={0.12} c={Y} /><Tit t={0} hasta={n}>UN LIBRO RARO</Tit><Tit t={n}>¿QUIÉN LO LEE?</Tit><Liber x={540} y={890} s={0.98 * brota(f, 0, 9)} />{f > n * 30 ? <Sello x={540} y={900} t={w('completo') - 0.3} s={130}>¡AÚN NO!</Sello> : null}</SV><Aj n="milo-07" d /></>; };
const S6 = () => { const {f, w} = useE(), s = w('nadie') - 0.1, e = w('todo') - 0.15; return f < e * 30 ? <><Fondo a="#2B1650" b="#0A0618" luz={M} /><SV><Rayos x={540} y={850} op={0.12} /><Capucha x={540} y={1000} s={1.75 * brota(f, 0, 9)} /><Tit t={0} hasta={s}>¿QUIÉN FUE?</Tit><Tit t={s}>MISTERIO</Tit>{f > w('solo') * 30 ? <Cigarra x={860} y={620} s={0.8 * brota(f, w('solo'))} /> : null}</SV><Aj n="milo-08" /></> : <><Fondo a="#1B2A5E" b="#05060F" luz="#5FA8FF" /><SV><Imagen z={va(f, e, e + 0.3, 1.5, 1)} /></SV><Aj n="milo-08" /></>; };
const ESC = [S1, S2, S3, S4, S5, S6];
export const LARGO_RESUMEN = Math.round((corto.fin + 0.1) * FPS);

type Pal = {t: string; s: number; n: number; tinto: boolean};
const PAL: Pal[] = Object.entries(corto.escenas).flatMap(([k, e]) => (e.palabras as [string, number][]).map(([t, s]) => ({t, s: s + e.inicio, n: Number(k.slice(1)), tinto: e.voz === 'Orus'})));
const GRUPOS = PAL.reduce<Pal[][]>((g, p) => { const u = g[g.length - 1], a = u?.[u.length - 1]; if (!u || a.n !== p.n || /[.?!:…]$/.test(a.t) || (/,$/.test(a.t) && u.map((q) => q.t).join(' ').length > 7) || u.map((q) => q.t).join(' ').length + p.t.length > 19) g.push([p]); else u.push(p); return g; }, []);
const Subs: React.FC = () => { const f = useCurrentFrame(), t = f / FPS, i = GRUPOS.reduce((r, g, k) => (g[0].s <= t + 0.06 ? k : r), 0), g = GRUPOS[i]; return <div style={{position: 'absolute', top: 1262, left: 30, width: 1020, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 96, lineHeight: 1.08, textTransform: 'uppercase'}}>{g.map((p, j) => { const act = t + 0.06 >= p.s && (j === g.length - 1 || t + 0.06 < g[j + 1].s); return <span key={j} style={{display: 'inline-block', margin: '0 .13em', color: act ? (p.tinto ? '#7CF0F7' : Y) : '#fff', transform: `scale(${act ? 1.06 : 1})`, WebkitTextStroke: `24px ${INK}`, paintOrder: 'stroke fill'}}>{p.t}</span>; })}</div>; };
export const Resumen: React.FC = () => <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}>
  {ESC.map((C, i) => { const n = 101 + i, a = Math.round(inicio(n) * FPS), b = i === ESC.length - 1 ? LARGO_RESUMEN : Math.round(inicio(n + 1) * FPS); return <Sequence key={n} from={a} durationInFrames={b - a}><Esc.Provider value={n}><C /></Esc.Provider></Sequence>; })}
  <Subs /><Audio src={staticFile('audio-short.m4a')} />
</AbsoluteFill>;
void [R, T];
