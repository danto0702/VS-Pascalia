import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo, INK, L, Pj, R, Rayos, Txt, Y} from './base';
import {Flecha, OJOS7, PjOjeras} from './Miniatura';
import {Cara, Foco, Foto, Parpado} from './ojeras';

/** Miniaturas verticales de los cortes. Todo lo importante va entre y=250 e y=1670: la cuadricula de Instagram recorta arriba y abajo. */
const V: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920">{children}</svg></AbsoluteFill>;
/** Primero todos los bordes y despues los rellenos: asi una tilde no tapa el renglon de arriba. */
const Lineas: React.FC<{l: [string, number, number, string][]}> = ({l}) => <>{[true, false].map((b) => l.map(([t, y, s, c]) => <Txt key={`${t}${b}`} x={540} y={y} s={s} c={c} borde={b ? Math.round(s * 0.24) : undefined}>{t}</Txt>))}</>;
const Rotulo: React.FC<{x: number; y: number; w: number; t: string; s?: number; c?: string; tc?: string}> = ({x, y, w, t, s = 76, c = Y, tc = INK}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx="26" fill={c} {...L} strokeWidth="12" /><Txt x={0} y={s * 0.26} s={s} c={tc}>{t}</Txt></g>;

export const MINIS = ['resumen', 'azul', 'sueno', 'lampara'];
export const MiniCorto: React.FC<{id: string}> = ({id}) => id === 'resumen' ? (
  <AbsoluteFill><Fondo a="#6B2FD0" b="#150B3A" luz="#FFD97A" x="50% 60%" polvo={false} />
    <V><Rayos x={540} y={1100} c={Y} op={0.18} /></V>
    <PjOjeras n="milo-07" x={540} base={2090} h={1330} ojos={OJOS7} r={0.08} vb={[1080, 1920]} />
    <V><Lineas l={[['DORMÍ 8 HORAS', 350, 108, '#fff'], ['¿Y ESTAS', 510, 138, '#fff'], ['OJERAS?', 720, 204, Y]]} /><Flecha d="M905 1640 Q985 1500 895 1390" x={822} y={1290} giro={232} /></V></AbsoluteFill>
) : id === 'azul' ? (
  <AbsoluteFill><Fondo a="#3F5BE0" b="#0E1240" luz="#9EC5FF" x="50% 55%" polvo={false} />
    <V><Lineas l={[['TU SANGRE', 380, 165, '#fff'], ['NO ES AZUL', 575, 154, Y]]} /><Parpado id="ma" x={540} y={945} s={1.02} fuerza={0.8} venas={1} /><g transform="translate(790 1440)"><path d="M0 -190 Q142 4 108 104 Q76 194 0 194 Q-76 194 -108 104 Q-142 4 0 -190 Z" fill="#E3203F" {...L} strokeWidth="14" /><path d="M-50 94 Q-42 138 0 146" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" /></g></V>
    <Pj n="milo-06" x={310} base={1840} h={640} /></AbsoluteFill>
) : id === 'sueno' ? (
  <AbsoluteFill><Fondo a="#12998A" b="#0A1F2E" luz={Y} x="50% 55%" polvo={false} />
    <V><Lineas l={[['UNA NOCHE', 375, 148, '#fff'], ['SIN DORMIR', 560, 152, Y]]} /><g transform="translate(300 930) rotate(-5) scale(1.22)"><Foto x={0} y={0} rot="durmió"><Cara x={0} y={0} s={0.88} fuerza={0.45} largo /></Foto></g><g transform="translate(780 960) rotate(5) scale(1.22)"><Foto x={0} y={0} rot="en vela" fondo="#6B74A8"><Cara x={0} y={0} s={0.88} fuerza={0.45} largo cierra={0.35} /></Foto></g><Rotulo x={775} y={1430} w={510} t="¿IGUALES?" s={76} c={R} tc="#fff" /></V>
    <Pj n="milo-07" x={255} base={1860} h={600} /></AbsoluteFill>
) : (
  <AbsoluteFill><Fondo a="#0E8FA8" b="#0A1F3A" luz={Y} x="50% 40%" polvo={false} />
    <V><Lineas l={[['¿QUÉ OJERA', 380, 156, '#fff'], ['TIENES?', 580, 208, Y]]} /><Foco x={640} y={790} s={1.1} largo={760} ancho={400} /><Cara x={640} y={1190} s={1.35} tipo="sombra" fuerza={0.95} largo /><Rotulo x={690} y={1610} w={640} t="HAZ LA PRUEBA" s={68} /></V>
    <Pj n="milo-06" x={215} base={1850} h={560} /></AbsoluteFill>
);
