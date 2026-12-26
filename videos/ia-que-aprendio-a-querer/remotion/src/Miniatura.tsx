import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FUENTE} from './fuente';
import {Cuarto, Luma, MateoEspalda} from './personajes';
import type {Guion} from './tipos';

/** Luma mitad azul y mitad dorada frente a Mateo. El texto cabe en la franja central. */
export const Miniatura: React.FC<{g: Guion}> = ({g}) => {
  const [a, ...resto] = g.miniatura.texto.split(' ');
  const luma = {x: 960, y: 390, r: 235, f: 0, mira: [0, 0.75] as [number, number], abre: 1.15, brillo: 1.3};
  const linea = (t: string, y: number, color: string) => (
    <text x="960" y={y} textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize="92" letterSpacing="-3" fill={color} stroke="#0A1230" strokeWidth="22" strokeLinejoin="round" paintOrder="stroke">{t}</text>
  );
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080">
        <defs>
          <clipPath id="izq"><rect x="-200" y="-200" width="1160" height="1480" /></clipPath>
          <clipPath id="der"><rect x="960" y="-200" width="1160" height="1480" /></clipPath>
        </defs>
        <g clipPath="url(#izq)"><Cuarto f={0} dia={0} /><Luma {...luma} calor={0} /></g>
        <g clipPath="url(#der)"><Cuarto f={0} dia={0.9} /><Luma {...luma} x={960.6} r={235.6} calor={1} /></g>
        <MateoEspalda x={960} y={760} s={1.25} luz="#FFE9A8" f={0} />
        {linea(a, 905, g.estilo.acento)}
        {linea(resto.join(' '), 1000, '#fff')}
      </svg>
    </AbsoluteFill>
  );
};
