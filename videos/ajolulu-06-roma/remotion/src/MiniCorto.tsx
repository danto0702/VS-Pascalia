import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, INK, L, Pj, R, Rayos, Txt, Y} from './base';
import {Act, Brillo, Calle, Coliseo, Encendedor, EspejoM, Obj, Polvo, RelojD, SolS} from './roma';

/** Miniaturas verticales de los cortes. Todo lo importante va entre y=250 e y=1670: la cuadricula de Instagram recorta arriba y abajo. */
const V: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
/** Primero todos los bordes y despues los rellenos: asi una tilde no tapa el renglon de arriba. */
const Lineas: React.FC<{l: [string, number, number, string][]}> = ({l}) => <>{[true, false].map((b) => l.map(([t, y, s, c]) => <Txt key={`${t}${b}`} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.24) : undefined}>{t}</Txt>))}</>;
const Rotulo: React.FC<{x: number; y: number; w: number; t: string; s?: number; c?: string; tc?: string}> = ({x, y, w, t, s = 76, c = Y, tc = INK}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx="26" fill={c} {...L} strokeWidth="12" /><Txt x={0} y={s * 0.26} s={s} c={tc}>{t}</Txt></g>;

export const MINIS = ['resumen', 'encendedor', 'dientes', 'reloj'];
export const MiniCorto: React.FC<{id: string}> = ({id}) => id === 'resumen' ? (
  <AbsoluteFill><V><g transform="translate(-420 0) scale(1.8)"><Calle casas={false} /></g><Coliseo x={600} y={1290} s={0.98} /><rect width="1080" height="1920" fill="#2A0F3A" opacity=".3" /><Act n="viajero-06" x={730} y={1760} h={860} /><Lineas l={[['SOLO CON', 390, 160, '#fff'], ['TU MOCHILA', 575, 150, Y]]} /></V>
    <Pj n="milo-07" x={250} base={1880} h={640} /><V><Rotulo x={760} y={1680} w={540} t="ROMA, AÑO 125" s={56} c={R} tc="#fff" /></V></AbsoluteFill>
) : id === 'encendedor' ? (
  <AbsoluteFill><Fondo a="#C2461E" b="#2A0F1E" luz={Y} x="60% 50%" polvo={false} />
    <V><Rayos x={640} y={1000} c={Y} op={0.18} /><Lineas l={[['ESTO, EN ROMA', 380, 126, '#fff'], ['¿ERA MAGIA?', 565, 150, Y]]} /><Encendedor x={650} y={1130} s={1.75} giro={8} /><Act n="pueblo-03" x={880} y={1830} h={560} /></V>
    <Pj n="milo-07" x={270} base={1880} h={680} /></AbsoluteFill>
) : id === 'dientes' ? (
  <AbsoluteFill><Fondo a="#1E8A8A" b="#0C2440" luz="#fff" x="50% 50%" polvo={false} />
    <V><Rayos x={540} y={1000} c={Y} op={0.14} /><Lineas l={[['¿BRUJO POR', 380, 150, '#fff'], ['SUS DIENTES?', 560, 134, Y]]} /><Polvo x={320} y={960} s={1.7} giro={-8} /><EspejoM x={790} y={860} s={1.5} giro={10} /><Act n="pueblo-02" x={790} y={1820} h={640} /></V>
    <Pj n="milo-08" x={270} base={1880} h={680} /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#4A2A86" b="#120C30" luz="#7FF0FF" x="50% 50%" polvo={false} />
    <V><Lineas l={[['UNA HORA DE', 380, 136, '#fff'], ['75 MINUTOS', 560, 156, Y]]} /><RelojD x={560} y={980} s={1.5} giro={-8} /><SolS x={900} y={760} s={0.9} /><Act n="emperador-03" x={790} y={1840} h={600} /></V>
    <Pj n="milo-07" x={270} base={1880} h={680} /></AbsoluteFill>
);
void [Brillo, Obj];
