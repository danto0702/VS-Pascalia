import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, INK, L, Pj, R, Rayos, Txt, Y} from './base';
import {Arco, Balon, Cel, Cerebro, Cuartito, Mano, Ojo, Reloj10, Tenis, Vision} from './cosas';

/** Miniaturas verticales de los cortes. Todo lo importante va entre y=250 e y=1670: la cuadricula de Instagram recorta arriba y abajo. */
const V: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
/** Primero todos los bordes y despues los rellenos: asi una tilde no tapa el renglon de arriba. */
const Lineas: React.FC<{l: [string, number, number, string][]}> = ({l}) => <>{[true, false].map((b) => l.map(([t, y, s, c]) => <Txt key={`${t}${b}`} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.24) : undefined}>{t}</Txt>))}</>;
const Rotulo: React.FC<{x: number; y: number; w: number; t: string; s?: number; c?: string; tc?: string}> = ({x, y, w, t, s = 76, c = Y, tc = INK}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx="26" fill={c} {...L} strokeWidth="12" /><Txt x={0} y={s * 0.26} s={s} c={tc}>{t}</Txt></g>;

export const MINIS = ['resumen', 'portero', 'cerebro', 'paradoja'];
export const MiniCorto: React.FC<{id: string}> = ({id}) => id === 'resumen' ? (
  <AbsoluteFill><Fondo a="#5B2FC4" b="#0E1C4F" luz="#7CF0F7" x="60% 60%" polvo={false} />
    <V><Rayos x={640} y={1150} c={Y} op={0.18} /><Lineas l={[['VER EL', 390, 170, '#fff'], ['FUTURO', 610, 225, Y]]} />
      <Reloj10 x={690} y={1010} r={290} p={0.72} n={10} /><Rotulo x={775} y={1420} w={520} t="SEGUNDOS" s={76} c={R} tc="#fff" /></V>
    <Pj n="milo-06" x={240} base={1790} h={600} /></AbsoluteFill>
) : id === 'portero' ? (
  <AbsoluteFill><Fondo a="#2F9E5B" b="#0B2A3E" luz={Y} x="55% 45%" polvo={false} />
    <V><rect y="1330" width="1080" height="590" fill="#3E9B57" {...L} /><Lineas l={[['¿POR QUÉ SE', 370, 134, '#fff'], ['LANZA', 565, 215, Y], ['ANTES?', 775, 215, Y]]} /><Arco x={540} y={1345} s={1.05} /><Balon x={830} y={1500} s={2.2} giro={20} /></V>
    <Pj n="milo-09" x={410} base={1680} h={700} giro={-22} /></AbsoluteFill>
) : id === 'cerebro' ? (
  <AbsoluteFill><Fondo a="#9A2FB0" b="#1C0F4A" luz="#FF7FA5" x="55% 55%" polvo={false} />
    <V><Rayos x={600} y={1050} c="#7CF0F7" op={0.18} /><Lineas l={[['TU CEREBRO', 385, 146, '#fff'], ['TE ENGAÑA', 570, 156, Y]]} /><Cerebro x={620} y={930} s={2.3} /><Ojo x={760} y={1370} s={1.25} mira={-30} /><Tenis x={320} y={1300} s={0.01} /></V>
    <Pj n="milo-07" x={270} base={1790} h={640} /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#D0305F" b="#2A0F45" luz={Y} x="60% 55%" polvo={false} />
    <V><Rayos x={600} y={1050} op={0.12} /><Lineas l={[['SI NO SE CAYÓ…', 370, 114, '#fff'], ['¿QUÉ VISTE?', 550, 146, Y]]} />
      <Vision id="mp" x={560} y={880} w={840} h={500} rot="+10 s"><Cuartito base={190} /><Cel x={0} y={20} s={1.7} giro={72} animo="roto" /></Vision><Cel x={760} y={1370} s={1.15} giro={-8} /><Mano x={760} y={1590} s={1.05} /></V>
    <Pj n="milo-08" x={290} base={1800} h={640} /></AbsoluteFill>
);
