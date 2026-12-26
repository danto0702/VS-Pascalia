import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Todo se dibuja en este lienzo maestro. */
export const MAESTRO = {ancho: 1920, alto: 1080};
/** Franja central 9:16 que sobrevive al recorte vertical (31,6 % del ancho). */
export const FRANJA = {ancho: 1080 * (9 / 16), alto: 1080};
/**
 * Zona segura dentro de la franja: deja libre lo que tapan los botones, el nombre
 * de usuario y la descripción en TikTok, Reels y Shorts.
 */
export const SEGURA = {ancho: 460, arriba: 130, abajo: 240};

/** Recorta la franja central y la amplía. Es vectorial: el vertical sale nítido a 1080x1920. */
export const RecorteVertical: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: 'black'}}>
    <div
      style={{
        position: 'absolute',
        width: MAESTRO.ancho,
        height: MAESTRO.alto,
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) scale(${1920 / 1080})`,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/** Contenedor de lo importante: sujeto, texto y acción van siempre aquí dentro. */
export const Centro: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      left: (MAESTRO.ancho - SEGURA.ancho) / 2,
      width: SEGURA.ancho,
      top: SEGURA.arriba,
      bottom: SEGURA.abajo,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Guías de revisión: rojo = se pierde en vertical, verde = zona segura. */
export const Guias: React.FC = () => {
  const lado = (MAESTRO.ancho - FRANJA.ancho) / 2;
  const velo: React.CSSProperties = {position: 'absolute', top: 0, bottom: 0, width: lado, background: 'rgba(255,0,60,.22)'};
  return (
    <AbsoluteFill>
      <div style={{...velo, left: 0}} />
      <div style={{...velo, right: 0}} />
      <Centro style={{outline: '3px dashed #3dff9a'}}>{null}</Centro>
    </AbsoluteFill>
  );
};
