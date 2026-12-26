import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FUENTE} from './fuente';
import {tamanoTexto} from './Video';
import type {Guion} from './tipos';

/** Base de la miniatura: máximo 4 palabras, una idea y mucho contraste. */
export const Miniatura: React.FC<{g: Guion}> = ({g}) => {
  const clave = (g.miniatura.enfasis ?? '').toLowerCase().split(/\s+/);
  return (
    <AbsoluteFill style={{background: `linear-gradient(135deg, ${g.estilo.fondo}, ${g.estilo.fondo2})`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${g.estilo.acento}88, transparent 55%)`}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 540, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: tamanoTexto(g.miniatura.texto, 540, 170), lineHeight: 1, color: g.estilo.texto, textShadow: '0 10px 50px rgba(0,0,0,.6)'}}>
          {g.miniatura.texto.split(/\s+/).map((p, i) => (
            <div key={i} style={{color: clave.includes(p.toLowerCase()) ? g.estilo.acento : undefined}}>{p}</div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
