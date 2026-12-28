import React, {useMemo} from 'react';
import type {Figura, PropsEstilo} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe, poligono, puntos, subtrazos} from '../nucleo/figuras';
import {Escena, PatronTextura, conPaleta, tono, useIds} from '../nucleo/dibujo';
import {aPasos, azar, conUnidad, rampa, rebote, ruido, useLienzo} from '../nucleo/tiempo';

const BASE = {a: '#e9573f', b: '#3f8f6b', c: '#f6e7c4', d: '#4a3b52', e: '#f4b63f', fondo: '#9fd3d6', fondo2: '#5fa8b0', tinta: '#3b2f42'};
const cache = new Map<string, {dentro: string; borde: string}>();
/** Rasga un contorno: borde de color irregular y, debajo, el blanco del papel roto. */
const rasgar = (d: string, amp: number, s: number, n = 130) => {
  const clave = `${d}|${amp}|${s}`;
  let r = cache.get(clave);
  if (!r) {
    const hacer = (am: number, se: number, fuera: number) => subtrazos(d).map((sub) => {
      const ps = puntos(sub, n);
      const mx = ps.reduce((q, p) => q + p[0], 0) / n, my = ps.reduce((q, p) => q + p[1], 0) / n;
      return poligono(ps.slice(0, -1).map(([x, y], i) => {
        const l = Math.hypot(x - mx, y - my) || 1, e = fuera + ruido(i / 1.7, se) * am + ruido(i / 6, se + 3) * am;
        return [x + ((x - mx) / l) * e, y + ((y - my) / l) * e];
      }));
    }).join('');
    r = {dentro: hacer(amp, s, 0), borde: hacer(amp * 1.5, s + 9, amp * 2.1)};
    cache.set(clave, r);
  }
  return r;
};

export const PapelRecortado: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, W, H, v, t} = useLienzo();
  const id = useIds();
  const pal = conPaleta(BASE, paleta);
  // Todo el mundo de papel va a 12 dibujos por segundo.
  const f = aPasos(frame), tt = aPasos(t);
  const Hoja: React.FC<{d: string; color: string; amp?: number; s?: number; n?: number; alto?: number}> = ({d, color, amp = 3, s = 1, n, alto = 1}) => {
    const r = rasgar(d, amp, s, n);
    return (
      <g style={{filter: `drop-shadow(0 ${7 * alto}px ${6 * alto}px rgba(40,25,50,.38))`}}>
        <path d={r.borde} fill="#fffaf0" />
        <path d={r.dentro} fill={color} />
        <path d={r.dentro} fill={`url(#${id('p')})`} />
      </g>
    );
  };
  const Fig: React.FC<{f: Figura; tam: number; s: number}> = ({f: fig, tam, s}) => (
    <g transform={`translate(${-tam / 2} ${-tam * 0.92}) scale(${tam / 100})`}>
      {fig.capas.map((k, i) => k.s ? (
        <path key={i} d={k.d} fill="none" stroke={tono(pal, k.t)} strokeWidth={k.s} strokeLinecap="butt" strokeLinejoin="bevel" style={{filter: 'drop-shadow(0 .6px .5px rgba(40,25,50,.4))'}} />
      ) : (
        <g key={i} style={{filter: 'drop-shadow(0 1px .8px rgba(40,25,50,.42))'}}>
          <path d={rasgar(k.d, 0.32, s + i, 90).borde} fill="#fffaf0" />
          <path d={rasgar(k.d, 0.32, s + i, 90).dentro} fill={tono(pal, k.t)} />
          <g clipPath={undefined}><path d={rasgar(k.d, 0.32, s + i, 90).dentro} fill={`url(#${id('q')})`} /></g>
        </g>
      ))}
    </g>
  );
  const abajo = H / 2 + 60;
  const colina = (y: number, a: number, fase: number) => useMemo(() => {
    let d = `M${-W / 2 - 120} ${abajo}`;
    for (let k = 0; k <= 14; k++) { const x = -W / 2 - 120 + ((W + 240) * k) / 14; d += `L${x} ${y + Math.sin(k * 0.75 + fase) * a + Math.sin(k * 1.7 + fase * 2) * a * 0.3}`; }
    return `${d}L${W / 2 + 120} ${abajo}Z`;
  }, [y, a, fase]);
  const c1 = colina(v ? 90 : 10, 70, 0.4), c2 = colina(v ? 300 : 150, 60, 2.2), c3 = colina(v ? 590 : 330, 45, 4.1);
  const rayos = useMemo(() => Array.from({length: 12}, (_, k) => {
    const a = (k / 12) * Math.PI * 2, p = (r: number, o: number) => `${Math.cos(a + o) * r} ${Math.sin(a + o) * r}`;
    return `M${p(132, -0.17)}L${p(205 + (k % 2) * 26, 0)}L${p(132, 0.17)}Z`;
  }), []);
  const nube = 'M-120 30C-150 -10 -90 -50 -60 -30C-40 -80 40 -80 55 -35C95 -60 150 -10 115 30Z';
  const deriva = f * 0.5;
  const bal = (s: number, amp = 3) => Math.sin(f / 9 + s) * amp;
  const solX = v ? 250 : 720, solY = v ? -330 : -270;
  const lugares = v
    ? [{x: 0, y: 520, tam: 430}, {x: -285, y: 150, tam: 350}, {x: 280, y: 130, tam: 370}, {x: 330, y: 500, tam: 240}]
    : [{x: 0, y: 330, tam: 430}, {x: -480, y: 70, tam: 330}, {x: 420, y: 50, tam: 330}, {x: 720, y: 330, tam: 220}];
  // Las piezas del fondo van detrás de su colina, y la principal delante de todo.
  const pieza = (k: number) => {
    const e = elementos[k], l = lugares[k];
    if (!e || !l) return null;
    const sube = k === 0 ? 1 : rebote(f, 14 + k * 14, 9, 130);
    const salto = k === 0 ? Math.abs(Math.sin(f / 9.5)) * 26 : 0;
    return (
      <g key={k} transform={`translate(${l.x} ${l.y + (1 - sube) * 420 - salto}) rotate(${bal(k * 2, 4) + (1 - sube) * 30})`}>
        <Fig f={figuraDe(e)} tam={l.tam} s={k * 17} />
        <g transform={`translate(0 ${k === 0 ? 44 : 14}) rotate(${-bal(k * 2, 3)})`}>
          <Hoja d={`M${-e.nombre.length * 13 - 26} -30H${e.nombre.length * 13 + 26}V30H${-e.nombre.length * 13 - 26}Z`} color="#fff" s={k + 120} amp={1.4} n={80} />
          <text textAnchor="middle" y={15} fontFamily={F.fredoka} fontWeight={600} fontSize={44} fill={pal.tinta}>{e.nombre}</text>
        </g>
      </g>
    );
  };
  const palabras = titulo.split(' ');
  const tam = ajustar(titulo, F.fredoka, 760, v ? 92 : 74, 700);
  const cartel = rebote(tt, 84, 10, 150);
  return (
    <Escena fondo={pal.fondo}>
      <defs>
        <PatronTextura id={id('p')} tipo="fibra" semilla={2} />
        <PatronTextura id={id('q')} tipo="fibra" semilla={6} tam={62} />
      </defs>
      <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('p')})`} />
      <g transform={`translate(${solX} ${solY})`}>
        <g transform={`rotate(${f * 0.9})`}>{rayos.map((d, k) => <Hoja key={k} d={d} color={k % 2 ? '#f08a3c' : '#f7cf5e'} amp={1.6} s={k} n={40} />)}</g>
        <Hoja d="M-122 0a122 122 0 1 0 244 0a122 122 0 1 0 -244 0Z" color={pal.e} s={5} />
      </g>
      {[[-300, v ? -430 : -330, 1.15], [v ? -60 : 160, v ? -170 : -250, 0.75], [-640, -260, 1.2], [1050, -380, 1]].map(([x, y, e], k) => (
        <g key={k} transform={`translate(${x + deriva * (k % 2 ? -0.7 : 1)} ${y}) rotate(${bal(k, 2.5)} 0 -900)`}>
          <path d="M0 -40V-900" stroke="#f8f2e4" strokeWidth={3} strokeDasharray="7 5" />
          <g transform={`scale(${e})`}><Hoja d={nube} color="#fdfaf2" s={k + 30} amp={2} /></g>
        </g>
      ))}
      <g transform={`translate(${-deriva * 0.4} 0)`}><Hoja d={c1} color="#7fbf9d" s={11} n={260} amp={4} /></g>
      {pieza(1)}{pieza(2)}
      <g transform={`translate(${-deriva * 0.8} 0)`}><Hoja d={c2} color="#4f9f7e" s={12} n={260} amp={4} /></g>
      {pieza(3)}
      <g transform={`translate(${-deriva * 1.2} 0)`}><Hoja d={c3} color="#e0a458" s={13} n={260} amp={4} /></g>
      {pieza(0)}
      {Array.from({length: v ? 9 : 16}, (_, k) => {
        const x = -W / 2 + 30 + (k * W) / (v ? 8.4 : 15.4), a = 90 + azar(k, 8) * 90;
        return (
          <g key={k} transform={`translate(${x} ${H / 2 + 30}) rotate(${bal(k * 1.3, 6)})`}>
            <Hoja d={`M-20 0C-16 ${-a * 0.6} -6 ${-a} 4 ${-a * 1.5}C10 ${-a} 18 ${-a * 0.6} 20 0Z`} color={k % 2 ? '#2f7a5c' : '#5aa874'} s={k + 60} n={50} amp={1.4} />
          </g>
        );
      })}
      {/* Título: cada palabra es su propio recorte. */}
      <g transform={`translate(${-(palabras.reduce((q, p) => q + p.length * 0.56 * tam + 44, 0) - 14) / 2} ${v ? -650 : -415})`}>
        {palabras.reduce<{x: number; n: React.ReactNode[]}>((ac, p, k) => {
          const w = p.length * 0.56 * tam + 30;
          ac.n.push(
            <g key={k} transform={`translate(${ac.x + w / 2} 0) rotate(${(azar(k, 4) - 0.5) * 9 + bal(k * 3, 0.9)})`}>
              <Hoja d={`M${-w / 2} ${-tam * 0.66}H${w / 2}V${tam * 0.62}H${-w / 2}Z`} color={k % 2 ? pal.c : '#fff'} s={k + 80} amp={1.8} />
              <text textAnchor="middle" y={tam * 0.33} fontFamily={F.fredoka} fontWeight={700} fontSize={tam * 0.94} fill={k % 2 ? pal.a : pal.tinta}>{p}</text>
            </g>);
          return {x: ac.x + w + 14, n: ac.n};
        }, {x: 0, n: []}).n}
      </g>
      {dato ? (
        <g transform={`translate(0 ${v ? 690 : 395}) scale(${cartel}) rotate(${-3 + bal(1, 1.4)})`}>
          <Hoja d={`M-330 ${v ? -105 : -78}H330V${v ? 95 : 72}H-330Z`} color={pal.a} s={91} />
          <text textAnchor="middle" y={v ? 18 : 12} fontFamily={F.fredoka} fontWeight={700} fontSize={v ? 122 : 92} fill="#fffaf0">{conUnidad(dato.valor * rampa(tt, 86, 104), dato.unidad)}</text>
          <text textAnchor="middle" y={v ? 70 : 52} fontFamily={F.fredoka} fontWeight={600} fontSize={v ? 44 : 34} fill={pal.c}>{dato.etiqueta}</text>
        </g>
      ) : null}
    </Escena>
  );
};
