import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Centro} from './formato';
import type {Escena, Guion} from './tipos';

export type PropsEscena = {e: Escena; g: Guion; total: number};

/** EJEMPLO: reloj que se acelera. Reemplázalo por las escenas del guion real. */
const RelojAcelerado: React.FC<PropsEscena> = ({g, total}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, total], [0, 1], {extrapolateRight: 'clamp'});
  const giro = 40 + p * p * 1440;
  const aguja = (largo: number, grosor: number, ang: number, color: string) => (
    <line x1={150} y1={150} x2={150} y2={150 - largo} stroke={color} strokeWidth={grosor} strokeLinecap="round" transform={`rotate(${ang} 150 150)`} />
  );
  return (
    <Centro style={{justifyContent: 'flex-start'}}>
      <svg viewBox="0 0 300 300" width={360} height={360} style={{filter: 'drop-shadow(0 20px 50px rgba(0,0,0,.5))'}}>
        <circle cx={150} cy={150} r={132} fill={g.estilo.fondo} stroke={g.estilo.texto} strokeWidth={12} />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={150} y1={34} x2={150} y2={i % 3 ? 44 : 54} stroke={g.estilo.texto} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 30} 150 150)`} />
        ))}
        {aguja(62, 12, giro / 12 + 300, g.estilo.texto)}
        {aguja(94, 8, giro, g.estilo.acento)}
        <circle cx={150} cy={150} r={11} fill={g.estilo.acento} />
      </svg>
    </Centro>
  );
};

/**
 * Animación propia de cada escena, por id del guion. Aquí se construye lo que
 * describe el campo "visual". Sin componente, la escena sale solo con fondo y texto.
 * Dibuja en la parte alta de <Centro>: la parte baja la ocupa el texto en pantalla.
 */
export const ESCENAS: Record<string, React.FC<PropsEscena> | undefined> = {
  e01: RelojAcelerado,
};
