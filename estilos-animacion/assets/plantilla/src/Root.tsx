import React from 'react';
import {AbsoluteFill, Composition, Folder, Sequence, getInputProps} from 'remotion';
import {EJEMPLO, ESTILOS} from './estilos/indice';
import type {PropsEstilo} from './nucleo/tipos';
import {Guion, type PropsGuion} from './montajes/Guion';
import {Muestrario, duracionMuestrario, SECCIONES} from './montajes/Muestrario';

const FPS = 30;
/** Remotion mezcla los props con el ejemplo. Si llega contenido propio, se usa solo ese: así no se cuela la cifra del ejemplo. */
const soloLoSuyo = ({props}: {props: PropsEstilo}) => {
  const propio = getInputProps() as PropsEstilo;
  return {props: Object.keys(propio).length ? propio : props};
};
/** Todos los estilos seguidos, cada uno completo: sirve para juzgar el movimiento. */
const Seguidos: React.FC<PropsEstilo> = (p) => (
  <AbsoluteFill>{ESTILOS.map((e, i) => <Sequence key={e.clave} from={i * 120} durationInFrames={120}><e.Componente {...p} /></Sequence>)}</AbsoluteFill>
);
/** Cada estilo sale en vertical (clave) y horizontal (clave-h), 4 segundos por defecto. */
export const Root: React.FC = () => (
  <>
    <Folder name="estilos">
      {ESTILOS.flatMap((e) => [
        <Composition key={e.clave} id={e.clave} component={e.Componente} width={1080} height={1920} fps={FPS} durationInFrames={120} defaultProps={EJEMPLO} calculateMetadata={soloLoSuyo} />,
        <Composition key={`${e.clave}-h`} id={`${e.clave}-h`} component={e.Componente} width={1920} height={1080} fps={FPS} durationInFrames={120} defaultProps={EJEMPLO} calculateMetadata={soloLoSuyo} />,
      ])}
    </Folder>
    {(['guion', 'guion-h'] as const).map((id) => (
      <Composition
        key={id} id={id} component={Guion} width={id === 'guion' ? 1080 : 1920} height={id === 'guion' ? 1920 : 1080} fps={FPS} durationInFrames={120}
        defaultProps={{estilo: 'neon', escenas: [{id: 'e01', nombre: 'Ejemplo', inicio: 0, fin: 4, contenido: EJEMPLO}]} as PropsGuion}
        calculateMetadata={({props}) => ({durationInFrames: Math.round(Math.max(...props.escenas.map((e) => e.fin)) * FPS)})}
      />
    ))}
    <Composition id="seguidos" component={Seguidos} width={1080} height={1920} fps={FPS} durationInFrames={120 * ESTILOS.length} defaultProps={EJEMPLO} calculateMetadata={soloLoSuyo} />
    <Composition
      id="muestrario" component={Muestrario} width={1080} height={1920} fps={FPS} durationInFrames={300}
      defaultProps={{secciones: SECCIONES, cuadros: 60, contenido: EJEMPLO}}
      calculateMetadata={({props}) => ({durationInFrames: duracionMuestrario(props)})}
    />
  </>
);
