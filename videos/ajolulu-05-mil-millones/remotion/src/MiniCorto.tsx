import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, INK, L, Pj, R, Rayos, Txt, Y} from './base';
import {Bici, Billete, Camion, Isla, Mar, Montana, Pizza, VE} from './dinero';

/** Miniaturas verticales de los cortes. Todo lo importante va entre y=250 e y=1670: la cuadricula de Instagram recorta arriba y abajo. */
const V: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
/** Primero todos los bordes y despues los rellenos: asi una tilde no tapa el renglon de arriba. */
const Lineas: React.FC<{l: [string, number, number, string][]}> = ({l}) => <>{[true, false].map((b) => l.map(([t, y, s, c]) => <Txt key={`${t}${b}`} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.24) : undefined}>{t}</Txt>))}</>;
const Rotulo: React.FC<{x: number; y: number; w: number; t: string; s?: number; c?: string; tc?: string}> = ({x, y, w, t, s = 76, c = Y, tc = INK}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx="26" fill={c} {...L} strokeWidth="12" /><Txt x={0} y={s * 0.26} s={s} c={tc}>{t}</Txt></g>;

export const MINIS = ['resumen', 'toneladas', 'isla', 'gastar'];
export const MiniCorto: React.FC<{id: string}> = ({id}) => id === 'resumen' ? (
  <AbsoluteFill><Fondo a="#1E9A5B" b="#0A2A2E" luz="#FFE98A" x="50% 60%" polvo={false} />
    <V><Rayos x={540} y={1100} c={Y} op={0.18} /><Lineas l={[['¿GASTAR', 355, 130, '#fff'], ['MIL', 510, 160, Y], ['MILLONES', 700, 176, Y]]} /><Montana x={700} y={1800} s={0.95} filas={6} /><Billete x={150} y={480} s={1.1} giro={-20} /><Billete x={935} y={470} s={1.1} giro={24} /><Rotulo x={540} y={850} w={760} t="EN 7 DÍAS?" s={116} c={R} tc="#fff" /></V>
    <Pj n="milo-07" x={300} base={1900} h={860} /></AbsoluteFill>
) : id === 'toneladas' ? (
  <AbsoluteFill><Fondo a="#C77B2F" b="#2A1033" luz={Y} x="50% 55%" polvo={false} />
    <V><Rayos x={540} y={1000} c={Y} op={0.16} /><Lineas l={[['ESTO PESA', 380, 160, '#fff'], ['10 TONELADAS', 560, 122, Y]]} /><Camion x={560} y={1390} s={1.42}><Montana x={-105} y={-96} s={0.52} filas={6} /></Camion></V>
    <Pj n="milo-07" x={270} base={1900} h={560} /></AbsoluteFill>
) : id === 'isla' ? (
  <AbsoluteFill><Fondo a="#6FD0F2" b="#2F8FD8" luz="#fff" x="70% 45%" polvo={false} />
    <V><Lineas l={[['ALQUILÉ UNA ISLA', 370, 104, '#fff'], ['Y NO SE NOTÓ', 545, 134, Y]]} /><circle cx="880" cy="760" r="90" fill={Y} {...L} /><Isla x={540} y={1090} s={1.12} /><Mar y={1160} c="#17A8B8" /><Rotulo x={740} y={1500} w={480} t="0,1 %" s={130} c={R} tc="#fff" /></V>
    <Pj n="milo-10" x={260} base={1880} h={720} /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#6B2FD0" b="#150B3A" luz={VE} x="50% 50%" polvo={false} />
    <V><Lineas l={[['COMPRAR', 385, 172, '#fff'], ['NO ES GASTAR', 575, 130, Y]]} /><Pizza x={310} y={910} s={1.25} resta={0.75} /><Bici x={740} y={1230} s={1.15} v={0} /></V>
    <Pj n="milo-06" x={260} base={1880} h={640} /></AbsoluteFill>
);
