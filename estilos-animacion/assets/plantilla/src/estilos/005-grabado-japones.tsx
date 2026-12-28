import React from 'react';
import type {PropsEstilo} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe} from '../nucleo/figuras';
import {Dibujo, Escena, PatronTextura, conPaleta, useIds} from '../nucleo/dibujo';
import {conUnidad, lim, mezcla, rampa, useLienzo} from '../nucleo/tiempo';

const BASE = {a: '#c8553d', b: '#7d9a7a', c: '#f1e4c6', d: '#2b3f5c', e: '#e0a94e', fondo: '#efe3c8', fondo2: '#24456b', tinta: '#182b45'};

/** Una cresta con garra de espuma. Mide unos 300x170 y rompe hacia la izquierda. */
const Cresta: React.FC<{x: number; y: number; e: number; tinta: string; c1: string; c2: string; espuma: string}> = ({x, y, e, tinta, c1, c2, espuma}) => {
  const garras: [number, number, number][] = [[-116, -58, 13], [-126, -38, 11], [-118, -20, 9], [-100, -76, 14], [-78, -92, 14], [-52, -104, 13], [-24, -110, 12], [6, -108, 10], [32, -100, 8], [-104, -8, 7]];
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M190 80C150 -10 90 -104 -10 -108C-70 -108 -112 -74 -118 -30C-96 -58 -58 -66 -34 -44C-8 -20 -26 40 -90 80Z" fill={c1} stroke={tinta} strokeWidth={5} />
      <path d="M150 80C124 4 76 -66 4 -78C36 -46 40 30 -6 80ZM96 80C92 40 74 -4 50 -26C62 10 60 50 44 80Z" fill={c2} />
      <path d="M170 80C138 -4 86 -84 0 -92M122 80C108 20 72 -40 26 -62M72 80C72 40 58 0 38 -20" fill="none" stroke={espuma} strokeWidth={6} />
      <path d="M-118 -30C-112 -74 -70 -108 -10 -108C30 -106 60 -90 84 -66C50 -86 10 -94 -24 -86C-60 -78 -80 -58 -88 -40C-98 -42 -108 -38 -118 -30Z" fill={espuma} stroke={tinta} strokeWidth={4} />
      {garras.map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill={espuma} stroke={tinta} strokeWidth={3.4} />)}
      {garras.slice(0, 7).map(([a, b, r], k) => <circle key={k} cx={a + 7} cy={b + 7} r={r * 0.9} fill={espuma} />)}
      {[[-150, -84, 5], [-164, -52, 4], [-140, -112, 4], [-108, -124, 5], [-172, -90, 3], [-66, -136, 4]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill={espuma} stroke={tinta} strokeWidth={2} />)}
    </g>
  );
};

export const GrabadoJapones: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, W, H, v, t} = useLienzo();
  const id = useIds();
  const pal = conPaleta(BASE, paleta);
  const n = Math.max(1, elementos.length), dur = 120 / n;
  const i = Math.min(n - 1, Math.floor(t / dur)), l = t - i * dur;
  // Cada tinta es una plancha: llega un poco corrida y se asienta en su registro.
  const plancha = (k: number) => { const p = rampa(t, k * 5, k * 5 + 9); return {opacity: mezcla(k === 0 ? 0.9 : 0.45, 1, p), transform: `translate(${(1 - p) * (k % 2 ? -9 : 9)} ${(1 - p) * 6})`}; };
  const mar = v ? 250 : 150, monte = v ? 60 : -20;
  const picoY = v ? -300 : -300, mx = v ? -90 : -360, an = v ? 520 : 560;
  const base = mar + 40;
  const monteD = `M${mx - an} ${base}C${mx - an * 0.5} ${mezcla(base, picoY, 0.42)} ${mx - 130} ${picoY + 130} ${mx - 62} ${picoY}L${mx - 34} ${picoY + 12}L${mx - 8} ${picoY - 5}L${mx + 24} ${picoY + 10}L${mx + 60} ${picoY - 2}C${mx + 140} ${picoY + 130} ${mx + an * 0.5} ${mezcla(base, picoY, 0.42)} ${mx + an} ${base}Z`;
  const nieve = `M${mx - 62} ${picoY}L${mx - 34} ${picoY + 12}L${mx - 8} ${picoY - 5}L${mx + 24} ${picoY + 10}L${mx + 60} ${picoY - 2}C${mx + 92} ${picoY + 66} ${mx + 126} ${picoY + 112} ${mx + 172} ${picoY + 172}L${mx + 128} ${picoY + 150}L${mx + 112} ${picoY + 204}L${mx + 76} ${picoY + 146}L${mx + 48} ${picoY + 232}L${mx + 18} ${picoY + 158}L${mx - 14} ${picoY + 216}L${mx - 44} ${picoY + 146}L${mx - 82} ${picoY + 210}L${mx - 106} ${picoY + 146}L${mx - 166} ${picoY + 170}C${mx - 124} ${picoY + 110} ${mx - 92} ${picoY + 66} ${mx - 62} ${picoY}Z`;
  const nube = (x: number, y: number, w: number, k: number) => {
    const dx = ((x + frame * (0.35 + k * 0.12) + W) % (W + w * 2)) - W / 2 - w;
    return <g key={k} transform={`translate(${dx} ${y})`}><path d={`M0 0H${w}a17 17 0 0 1 0 34H${w * 0.72}a15 15 0 0 0 0 30H${w * 0.9}a16 16 0 0 1 0 32H${w * 0.2}a16 16 0 0 1 0 -32H${w * 0.34}a15 15 0 0 0 0 -30H0a17 17 0 0 1 0 -34Z`} fill={k % 2 ? '#f7eeda' : '#f0cdb0'} stroke={pal.tinta} strokeWidth={3} /></g>;
  };
  const fila = (y: number, e: number, vel: number, fase: number, c1: string, c2: string, k: number) => {
    const paso = 330 * e, off = (((frame * vel + fase) % paso) + paso) % paso;
    const sube = Math.sin(frame / 16 + k * 1.4) * 12;
    let ondas = `M${-W / 2 - 40} ${H / 2 + 40}L${-W / 2 - 40} ${y + 60 * e}`;
    for (let x = -W / 2 - 40; x < W / 2 + 40; x += 60) ondas += `Q${x + 30} ${y + 60 * e - 26 + Math.sin(x / 90 + frame / 14) * 8} ${x + 60} ${y + 60 * e + Math.sin((x + 60) / 90 + frame / 14) * 5}`;
    return (
      <g key={k} transform={`translate(0 ${sube})`}>
        {Array.from({length: Math.ceil(W / paso) + 3}, (_, q) => <Cresta key={q} x={-W / 2 - paso + q * paso - off + paso} y={y} e={e} tinta={pal.tinta} c1={c1} c2={c2} espuma="#f6f0df" />)}
        <path d={`${ondas}L${W / 2 + 40} ${H / 2 + 40}Z`} fill={c1} stroke={pal.tinta} strokeWidth={4} />
        {[0, 1, 2].map((r) => { let d = ''; for (let x = -W / 2 - 40; x < W / 2 + 60; x += 20) d += `${d ? 'L' : 'M'}${x} ${y + (95 + r * 34) * e + Math.sin(x / 70 + frame / 14 + r) * 8}`; return <path key={r} d={d} fill="none" stroke={r % 2 ? '#dfe6dc' : c2} strokeWidth={5} strokeDasharray={r % 2 ? '120 60' : undefined} />; })}
      </g>
    );
  };
  // El objeto viaja en una barca; al cambiar, la ola lo tapa y sale el siguiente.
  const hunde = Math.max(i > 0 ? 1 - rampa(l, 0, 9) : 0, i < n - 1 ? rampa(l, dur - 7, dur) : 0);
  const bx = (v ? 60 : 330) + Math.sin(frame / 34) * 34, by = mar + (v ? 128 : 92) + Math.sin(frame / 16 + 1.4) * 15 + hunde * 330, giro = Math.sin(frame / 16 + 0.4) * 5;
  const e = elementos[i];
  const figPal = {...pal, c: '#f6ecd4'};
  const cx0 = v ? W / 2 - 170 : W / 2 - 190, cTop = v ? -H / 2 + 120 : -H / 2 + 70;
  const palabras = titulo.split(' ');
  const cw = 200, minimo = Math.min(...palabras.map((p) => ajustar(p, F.mincho, cw - 36, 60))), tams = palabras.map(() => minimo);
  const ch = tams.reduce((a, b) => a + b * 1.12, 0) + 50;
  const m = 34;
  const fin = rampa(t, 90, 104);
  return (
    <Escena fondo={pal.fondo}>
      <defs>
        <PatronTextura id={id('m')} tipo="madera" semilla={9} tam={620} />
        <PatronTextura id={id('p')} tipo="fibra" semilla={5} />
        <linearGradient id={id('c')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.fondo2} /><stop offset=".17" stopColor="#6f93a8" /><stop offset=".34" stopColor="#efe3c8" /><stop offset=".56" stopColor="#eeb48d" /></linearGradient>
        <linearGradient id={id('f')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3d61" /><stop offset=".62" stopColor="#4b7391" /><stop offset="1" stopColor="#b9c4b0" /></linearGradient>
        <clipPath id={id('k')}><rect x={-W / 2 + m} y={-H / 2 + m} width={W - 2 * m} height={H - 2 * m} /></clipPath>
      </defs>
      <g clipPath={`url(#${id('k')})`}>
        <g {...plancha(1)}><rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('c')})`} /></g>
        <g {...plancha(2)}><circle cx={v ? 210 : 230} cy={monte + mezcla(-130, -290, rampa(t, 0, 120, (x) => x))} r={v ? 118 : 100} fill={pal.a} /></g>
        <g {...plancha(0)}>
          {nube(-300, v ? -470 : -390, 260, 1)}{nube(260, v ? -330 : -250, 210, 2)}
          <path d={monteD} fill={`url(#${id('f')})`} stroke={pal.tinta} strokeWidth={5} strokeLinejoin="round" />
          <path d={nieve} fill="#f7f1e2" stroke={pal.tinta} strokeWidth={4} strokeLinejoin="round" />
          {[-150, -80, -20, 60, 130].map((q, k) => <path key={k} d={`M${mx + q * 0.55} ${picoY + 260}C${mx + q * 1.2} ${picoY + 380} ${mx + q * 1.8} ${picoY + 460} ${mx + q * 2.5} ${base}`} fill="none" stroke={pal.tinta} strokeWidth={2.4} opacity={0.5} />)}
          {nube(80, v ? 60 : 10, 380, 3)}{nube(-520, v ? 130 : 70, 300, 4)}
        </g>
        <g {...plancha(3)}>{fila(mar, 0.62, 1.1, 40, '#5d8aa0', '#86a9b2', 0)}</g>
        <g {...plancha(0)}>
          {e ? (
            <g transform={`translate(${bx} ${by}) rotate(${giro})`}>
              <Dibujo f={figuraDe(e)} tam={v ? 330 : 240} y={10} pal={figPal} contorno={pal.tinta} grosor={2} />
              <path d="M-230 -22C-150 14 150 14 240 -40C214 40 170 70 90 72H-110C-170 66 -206 30 -230 -22Z" fill="#b98a55" stroke={pal.tinta} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-214 4C-140 34 150 34 222 -8M-190 30C-120 52 130 52 196 26" fill="none" stroke={pal.tinta} strokeWidth={3} />
            </g>
          ) : null}
        </g>
        <g {...plancha(2)}>{fila(mar + (v ? 250 : 165), v ? 1 : 0.8, 2, 150, '#2f5f86', '#5d8aa0', 1)}</g>
        <g {...plancha(3)}>{fila(mar + (v ? 470 : 300), v ? 1.35 : 1.05, 3.1, 260, '#1f3f66', '#3f7196', 2)}</g>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('m')})`} opacity={0.42} />
      </g>
      <rect x={-W / 2 + m} y={-H / 2 + m} width={W - 2 * m} height={H - 2 * m} fill="none" stroke={pal.tinta} strokeWidth={6} />
      <rect x={-W / 2 + m - 11} y={-H / 2 + m - 11} width={W - 2 * m + 22} height={H - 2 * m + 22} fill="none" stroke={pal.tinta} strokeWidth={2} />
      <g transform={`translate(${v ? -W / 2 + 175 : cx0} ${cTop})`}>
        <rect x={-cw / 2} width={cw} height={ch} fill="#f2dfae" stroke={pal.tinta} strokeWidth={5} /><rect x={-cw / 2 + 9} y={9} width={cw - 18} height={ch - 18} fill="none" stroke={pal.a} strokeWidth={2.5} />
        {palabras.map((p, k) => { const y = 25 + tams.slice(0, k + 1).reduce((a, b) => a + b * 1.12, 0) - tams[k] * 0.28; return <text key={k} y={y} textAnchor="middle" fontFamily={F.mincho} fontWeight={700} fontSize={tams[k]} fill={pal.tinta}>{p}</text>; })}
        <g transform={`translate(0 ${ch + 62}) rotate(-4) scale(${mezcla(1.5, 1, rampa(t, 4, 9))})`} opacity={lim((t - 2) / 4)}><rect x={-38} y={-38} width={76} height={76} rx={10} fill={pal.a} /><g><Dibujo f={figuraDe(elementos[0])} tam={56} y={24} pal={{a: '#f6e9cf', b: '#f6e9cf', c: pal.a, d: '#f6e9cf', e: pal.a}} /></g></g>
        {e ? <text y={ch + 152} textAnchor="middle" fontFamily={F.mincho} fontWeight={700} fontSize={ajustar(e.nombre, F.mincho, 210, 46)} fill="#f6ecd4" stroke={pal.tinta} strokeWidth={9} strokeLinejoin="round" style={{paintOrder: 'stroke'}} opacity={1 - hunde}>{e.nombre}</text> : null}
      </g>
      {dato ? (
        <g opacity={fin} transform={`translate(0 ${v ? 720 : 408}) scale(${mezcla(1.12, 1, fin)})`} textAnchor="middle" fontFamily={F.mincho} fontWeight={700}>
          <rect x={v ? -300 : -270} y={v ? -86 : -62} width={v ? 600 : 540} height={v ? 156 : 104} fill="#f2dfae" stroke={pal.tinta} strokeWidth={5} /><rect x={v ? -290 : -260} y={v ? -76 : -52} width={v ? 580 : 520} height={v ? 136 : 84} fill="none" stroke={pal.a} strokeWidth={2.5} />
          <text y={v ? 12 : -2} fontSize={v ? 100 : 70} fill={pal.a}>{conUnidad(dato.valor, dato.unidad)}</text><text y={v ? 50 : 26} fontSize={v ? 34 : 24} fill={pal.tinta}>{dato.etiqueta}</text>
        </g>
      ) : null}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('p')})`} opacity={0.45} />
    </Escena>
  );
};
