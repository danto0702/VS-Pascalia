import React, {useMemo} from 'react';
import type {PropsEstilo, Tono, TonoBase} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe} from '../nucleo/figuras';
import {Escena, PatronTextura, useIds} from '../nucleo/dibujo';
import {azar, conUnidad, useLienzo} from '../nucleo/tiempo';

const LUZ: Record<TonoBase, string> = {a: '#ff4fa0', b: '#33ff9c', c: '#4fd8ff', d: '#ffd23f', e: '#b07bff'};

/** Encendido de tubo real: dos o tres intentos fallidos y luego un zumbido leve. */
const brillo = (f: number, desde: number, s: number) => {
  const x = f - desde;
  if (x < 0) return 0;
  if (x < 14) return azar(Math.floor(x / 2), s) > 0.45 ? 0.85 : 0.06;
  if (azar(Math.floor(f / 3), s + 77) > 0.965) return 0.45;
  return 0.94 + 0.06 * Math.sin(f * 1.3 + s);
};

export const Neon: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, W, H, v, t, aReal: real} = useLienzo();
  const id = useIds();
  const base = {...LUZ, ...paleta} as Record<TonoBase, string>;
  const luz: Record<Tono, string> = {...base, f: base.a};
  const n = Math.max(1, elementos.length);
  const suelo = v ? 560 : 400;
  const ladrillos = useMemo(() => {
    const w = 96, h = 40, r: React.ReactNode[] = [];
    for (let j = 0; j * h < H; j++) for (let i = -1; i * w < W + w; i++) {
      const q = azar(j * 131 + i, 5);
      r.push(<rect key={`${i}-${j}`} x={-W / 2 + i * w + (j % 2 ? w / 2 : 0)} y={-H / 2 + j * h} width={w - 5} height={h - 5} rx={3} fill={`hsl(${250 + q * 30} ${18 + q * 16}% ${20 + q * 12}%)`} />);
    }
    return r;
  }, [W, H]);

  /** Tubo: soporte apagado, halo ancho, cuerpo de color y núcleo casi blanco. */
  const Tubo: React.FC<{color: string; on: number; g?: number; children: React.ReactElement<React.SVGProps<SVGPathElement>>}> = ({color, on, g = 13, children}) => {
    const con = (p: React.SVGProps<SVGPathElement>) => React.cloneElement(children, {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke', ...p});
    return (
      <>
        {con({stroke: '#2b2838', strokeWidth: g})}
        {con({stroke: '#58536b', strokeWidth: g * 0.25})}
        {on > 0.02 ? (
          <g opacity={on} style={{mixBlendMode: 'screen'}}>
            <g filter={`url(#${id('g')})`}>{con({stroke: color, strokeWidth: g * 3.2, opacity: 0.75})}</g>
            <g filter={`url(#${id('h')})`}>{con({stroke: color, strokeWidth: g * 1.7})}</g>
            {con({stroke: color, strokeWidth: g})}
            {con({stroke: '#fff', strokeWidth: g * 0.42, opacity: 0.92})}
          </g>
        ) : null}
      </>
    );
  };
  const tamT = ajustar(titulo, F.neon, 780, v ? 118 : 92);
  const yT = v ? -500 : -345;
  const onT = frame < 2 ? 0.95 : brillo(frame + 14, 0, 3);
  const pasoF = v ? 0 : 480;
  const figs = elementos.slice(0, 4).map((e, k) => {
    // En vertical, una figura grande por turno; en horizontal, todas en fila.
    const dur = 84 / n, ini = v ? k * dur : k * 20, fin = v && k < n - 1 ? (k + 1) * dur : 1e9;
    const viva = t >= ini && t < fin;
    const on = !viva ? 0 : k === 0 ? brillo(frame + 14, 0, 11) : brillo(frame, real(ini), 11 + k);
    return {e, k, on, x: v ? 0 : (k - (n - 1) / 2) * pasoF, tam: v ? 560 : 320, y: v ? 160 : 78};
  });
  const onD = brillo(frame, real(82), 29);
  const bomb = Math.floor(frame / 4);
  const letrero = (
    <>
      <Tubo color="#ff7a2f" on={onT}><path d={`M${-440 + 40} ${yT - 100}H400a40 40 0 0 1 40 40V${yT + 45}a40 40 0 0 1 -40 40H-400a40 40 0 0 1 -40 -40V${yT - 60}a40 40 0 0 1 40 -40Z`} /></Tubo>
      <g fontFamily={F.neon} fontSize={tamT} textAnchor="middle">
        <text y={yT + tamT * 0.3} fill="#2b2838">{titulo}</text>
        <g opacity={onT} style={{mixBlendMode: 'screen'}}>
          <text y={yT + tamT * 0.3} fill="#ffd23f" stroke="#ffb300" strokeWidth={9} filter={`url(#${id('g')})`}>{titulo}</text>
          <text y={yT + tamT * 0.3} fill="#ffe487" filter={`url(#${id('h')})`}>{titulo}</text>
          <text y={yT + tamT * 0.3} fill="#fff6cf">{titulo}</text>
        </g>
      </g>
      {figs.map(({e, k, on, x, tam, y}) => (v && on === 0 ? null : (
        <g key={k}>
          <g transform={`translate(${x - tam / 2} ${y - tam * 0.8}) scale(${tam / 100})`}>
            {figuraDe(e).capas.map((c, i) => <Tubo key={i} color={luz[c.t]} on={on * (azar(i + k * 7, 2) > 0.85 ? 0.96 : 1)} g={c.s ? 11 : 13}><path d={c.d} /></Tubo>)}
          </g>
          <text x={x} y={y + tam * 0.2 + (v ? 92 : 56)} textAnchor="middle" fontFamily={F.neon} fontSize={v ? 72 : 52} fill={luz.c} opacity={on} style={{filter: `drop-shadow(0 0 12px ${luz.c}) drop-shadow(0 0 34px ${luz.c})`}}>{e.nombre}</text>
        </g>
      )))}
    </>
  );
  const yD = v ? 560 : 330;
  const cifra = dato ? conUnidad(dato.valor, dato.unidad) : '';
  const tamD = ajustar(cifra, F.neon, 620, v ? 150 : 96);
  const wD = 380, hD = v ? 100 : 66;
  const dorado = dato ? (
    <>
      {Array.from({length: 40}, (_, k) => {
        const per = 4 * (wD + hD), s = (k / 40) * per;
        const [x, y] = s < 2 * wD ? [-wD + s, -hD] : s < 2 * wD + 2 * hD ? [wD, -hD + s - 2 * wD] : s < 4 * wD + 2 * hD ? [wD - (s - 2 * wD - 2 * hD), hD] : [-wD, hD - (s - 4 * wD - 2 * hD)];
        const enc = onD * ((k + bomb) % 4 < 2 ? 1 : 0.25);
        return <g key={k} transform={`translate(${x} ${yD + y})`}><circle r={9} fill="#3a3344" /><circle r={7} fill="#fff1b8" opacity={enc} style={{filter: 'drop-shadow(0 0 9px #ffb300) drop-shadow(0 0 20px #ff8a00)'}} /></g>;
      })}
      <text y={yD + tamD * 0.24 - (v ? 14 : 8)} textAnchor="middle" fontFamily={F.neon} fontSize={tamD} fill="#322d40">{cifra}</text>
      <text y={yD + tamD * 0.24 - (v ? 14 : 8)} textAnchor="middle" fontFamily={F.neon} fontSize={tamD} fill="#d9fff0" opacity={onD} style={{filter: 'drop-shadow(0 0 10px #1dffa0) drop-shadow(0 0 34px #00e08a)'}}>{cifra}</text>
      <text y={yD + hD - (v ? 20 : 14)} textAnchor="middle" fontFamily={F.neon} fontSize={v ? 42 : 30} fill="#ffc4e0" opacity={onD} style={{filter: 'drop-shadow(0 0 10px #ff4fa0)'}}>{dato.etiqueta}</text>
    </>
  ) : null;
  const luzMuro = figs.reduce((a, q) => Math.max(a, q.on), 0);
  const sub = v ? 90 : 0;
  return (
    <Escena fondo="#0a0812">
      <defs>
        <PatronTextura id={id('p')} tipo="fibra" semilla={8} />
        <filter id={id('g')} x="-60%" y="-60%" width="220%" height="220%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="30" /></filter>
        <filter id={id('h')} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="8" /></filter>
        <filter id={id('m')} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".008 .05" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="60" xChannelSelector="R" result="d" /><feGaussianBlur in="d" stdDeviation="7 14" />
        </filter>
        <radialGradient id={id('l')}><stop offset="0" stopColor="#ff7a2f" stopOpacity=".62" /><stop offset="1" stopColor="#ff7a2f" stopOpacity="0" /></radialGradient>
        <radialGradient id={id('l2')}><stop offset="0" stopColor="#d05bff" stopOpacity=".55" /><stop offset="1" stopColor="#5a5bff" stopOpacity="0" /></radialGradient>
        <radialGradient id={id('l3')}><stop offset="0" stopColor="#1dffa0" stopOpacity=".4" /><stop offset="1" stopColor="#1dffa0" stopOpacity="0" /></radialGradient>
        <linearGradient id={id('s')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0812" stopOpacity="0" /><stop offset="1" stopColor="#0a0812" stopOpacity=".7" /></linearGradient>
      </defs>
      <g opacity={0.62}>{ladrillos}</g>
      <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id('p')})`} opacity={0.5} />
      {/* El muro recibe la luz de cada tubo: sin esto el neón parece pegado encima. */}
      <g style={{mixBlendMode: 'overlay'}}>
        <ellipse cy={yT} rx={760} ry={430} fill={`url(#${id('l')})`} opacity={onT * 1.5} /><ellipse cy={v ? 0 : -20} rx={v ? 640 : 960} ry={560} fill={`url(#${id('l2')})`} opacity={luzMuro * 1.5} /><ellipse cy={yD} rx={640} ry={330} fill={`url(#${id('l3')})`} opacity={dato ? onD * 1.5 : 0} />
      </g>
      <g style={{mixBlendMode: 'screen'}}>
        <ellipse cy={yT} rx={700} ry={340} fill={`url(#${id('l')})`} opacity={onT * 0.4} /><ellipse cy={0} rx={600} ry={460} fill={`url(#${id('l2')})`} opacity={luzMuro * 0.35} />
      </g>
      <g transform={`translate(0 ${v ? -60 : -20})`}>{letrero}{dorado}</g>
      {/* Piso mojado: el mismo letrero, invertido y ondulado. */}
      <rect x={-W / 2} y={suelo + sub} width={W} height={H} fill="#07060d" />
      <svg x={-W / 2} y={suelo + sub} width={W} height={H / 2 - suelo - sub} viewBox={`${-W / 2} ${suelo + sub} ${W} ${H / 2 - suelo - sub}`}>
        <g transform={`translate(0 ${2 * (suelo + sub)}) scale(1 -1)`} filter={`url(#${id('m')})`}>
          {dato ? <g opacity={onD}><rect x={-wD} y={yD - hD - 60} width={2 * wD} height={2 * hD} fill="none" stroke="#ffb300" strokeWidth={12} strokeDasharray="14 24" /><text y={yD - 30} textAnchor="middle" fontFamily={F.neon} fontSize={tamD} fill="#6dffc4">{cifra}</text></g> : null}
          {figs.map(({e, k, on, x, tam, y}) => on ? <g key={k} opacity={on} transform={`translate(${x - tam / 2} ${y - tam * 0.8 + (v ? 60 : 0)}) scale(${tam / 100})`}>{figuraDe(e).capas.map((c, i) => <path key={i} d={c.d} fill="none" stroke={luz[c.t]} strokeWidth={6} />)}</g> : null)}
        </g>
        <rect x={-W / 2} y={suelo + sub} width={W} height={H} fill={`url(#${id('s')})`} />
      </svg>
      {Array.from({length: 46}, (_, k) => {
        const vel = 38 + azar(k, 1) * 26, largo = 50 + azar(k, 2) * 70, x = -W / 2 + azar(k, 3) * W, y = -H / 2 + ((azar(k, 4) * (H + 200) + frame * vel) % (H + 200)) - 100;
        return <path key={k} d={`M${x} ${y}l-5 ${largo}`} stroke="#cfe4ff" strokeWidth={1.8} opacity={0.1 + azar(k, 5) * 0.2} />;
      })}
    </Escena>
  );
};
