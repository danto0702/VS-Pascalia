import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import type {PropsEstilo} from '../nucleo/tipos';
import {ESTILOS} from '../estilos/indice';

/** Escena de un `guion.json` de la skill guion-viral-video, con dos campos más: `estilo` y `contenido`. */
export type EscenaGuion = {id: string; nombre: string; inicio: number; fin: number; texto_pantalla?: string; enfasis?: string; estilo?: string; contenido?: PropsEstilo};
export type PropsGuion = {/** Estilo de las escenas que no dicen el suyo. */ estilo?: string; escenas: EscenaGuion[]};

const contenidoDe = (e: EscenaGuion): PropsEstilo => {
  const texto = e.texto_pantalla ?? e.nombre;
  const clave = e.enfasis && texto.includes(e.enfasis) ? texto.replace(e.enfasis, `*${e.enfasis}*`) : texto;
  const c = {titulo: texto, lineas: [clave], semilla: e.id, ...e.contenido};
  if (!c.elementos?.length) throw new Error(`La escena ${e.id} necesita contenido.elementos (al menos uno, con icono o figura).`);
  return c;
};

export const Guion: React.FC<PropsGuion> = ({escenas, estilo}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      {escenas.map((e) => {
        const clave = e.estilo ?? estilo, s = ESTILOS.find((x) => x.clave === clave);
        if (!s) throw new Error(`Escena ${e.id}: no existe el estilo "${clave}". Hay: ${ESTILOS.map((x) => x.clave).join(', ')}`);
        const from = Math.round(e.inicio * fps);
        return <Sequence key={e.id} name={e.id} from={from} durationInFrames={Math.round(e.fin * fps) - from}><s.Componente {...contenidoDe(e)} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
