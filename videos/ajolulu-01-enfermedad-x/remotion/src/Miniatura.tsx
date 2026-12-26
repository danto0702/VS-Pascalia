import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FUENTE} from './fuente';
import {GranX} from './escenas';
import type {Guion} from './tipos';

/** Portada vertical: todo cabe en la franja central. */
export const Portada: React.FC<{g: Guion}> = ({g}) => {
  const linea = (t: string, y: number, size: number, color: string) => (
    <text x="960" y={y} textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize={size} letterSpacing="-3" fill={color} stroke="#1B1040" strokeWidth="26" strokeLinejoin="round" paintOrder="stroke">{t}</text>
  );
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #6B3BE0, #1B1040 75%)'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute'}}>
        {Array.from({length: 14}, (_, i) => <path key={i} d="M960 430 L870 -1200 H1050 Z" transform={`rotate(${i * 25.7} 960 430)`} fill="#FFD23F" opacity=".13" />)}
        <GranX x={960} y={405} s={2.35} />
      </svg>
      <Img src={staticFile('personajes/milo-07.png')} style={{position: 'absolute', height: 740, left: 945, top: 130, transform: 'translateX(-50%)'}} />
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute'}}>{linea('¿ENFERMEDAD', 868, 76, '#fff')}{linea('X?', 1010, 168, g.estilo.acento)}</svg>
    </AbsoluteFill>
  );
};

/** Miniatura horizontal: Ajolulu a la izquierda y letras gigantes a la derecha (esquina inferior derecha libre para la duracion). */
export const Miniatura: React.FC<{g: Guion}> = ({g}) => {
  const linea = (t: string, x: number, y: number, size: number, color: string) => (
    <text x={x} y={y} textAnchor="middle" fontFamily={FUENTE} fontWeight="800" fontSize={size} letterSpacing="-5" fill={color} stroke="#1B1040" strokeWidth="44" strokeLinejoin="round" paintOrder="stroke">{t}</text>
  );
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 68% 45%, #7A45F0, #1B1040 78%)'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute'}}>
        {Array.from({length: 14}, (_, i) => <path key={i} d="M1330 600 L1200 -1600 H1460 Z" transform={`rotate(${i * 25.7} 1330 600)`} fill="#FFD23F" opacity=".13" />)}
        <GranX x={1290} y={655} s={2.2} giro={6} />
      </svg>
      <Img src={staticFile('personajes/milo-07.png')} style={{position: 'absolute', height: 1080, left: 420, top: 70, transform: 'translateX(-50%) rotate(-4deg)'}} />
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute'}}><g transform="rotate(-2 1368 200)">{linea('¿ENFERMEDAD', 1368, 225, 134, '#fff')}</g><g transform="rotate(8 1700 800)">{linea('?', 1705, 760, 420, g.estilo.acento)}</g></svg>
    </AbsoluteFill>
  );
};
