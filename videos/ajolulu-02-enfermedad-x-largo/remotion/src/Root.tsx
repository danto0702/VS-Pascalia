import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, Still, staticFile} from 'remotion';
import {Esc, FPS, INK, inicio, L, Svg, T, Txt, useE, va} from './base';
import {PARTE1} from './escenas1';
import {PARTE2} from './escenas2';
import {Cierre} from './cierre';
import {Corto, CORTES, largoCorto} from './Corto';
import {Miniatura} from './Miniatura';
import {MiniCorto, MINIS} from './MiniCorto';
import tiempos from './tiempos.json';

/** Segundos de pantalla final, despues de la ultima frase. */
export const COLA = 8;
const ESC = [...PARTE1, ...PARTE2, Cierre];
const CAP: Record<number, string> = {4: 'La lista de la OMS', 12: '¿Dónde se esconde?', 20: 'El día que creyeron encontrarla', 26: 'El plan de los 100 días', 39: '¿Y si llega mañana?', 43: 'No es una alarma'};

/** Rotulo de capitulo abajo a la izquierda y cortinilla de medio segundo. */
const Capitulo: React.FC<{n: number}> = ({n}) => {
  const {f} = useE(), t = CAP[n], i = Object.keys(CAP).indexOf(String(n)) + 1, w = t.length * 30 + 190, serio = n === 20;
  const x = -w - 60 + (w + 100) * va(f, 0.5, 0.95) - (w + 100) * va(f, 3.6, 4);
  return <Svg>{serio ? <rect width="1920" height="1080" fill="#050818" opacity={va(f, 0, 0.8, 1, 0)} /> : <path d={`M${-400 + 2700 * va(f, 0, 0.5)} 0 H2600 V1080 H${-700 + 2700 * va(f, 0, 0.5)} Z`} fill={T} />}<g transform={`translate(${x} 900)`}><rect width={w} height="112" rx="34" fill="#fff" {...L} /><rect width="104" height="112" rx="34" fill={T} {...L} /><Txt x={52} y={76} s={58} c="#fff">{i}</Txt><Txt x={134} y={74} s={46} a="start">{t}</Txt></g></Svg>;
};
export const Largo: React.FC<{voz?: boolean}> = ({voz}) => (
  <AbsoluteFill style={{backgroundColor: INK}}>
    {ESC.map((C, i) => { const n = i + 1, a = Math.round(inicio(n) * FPS), b = Math.round((inicio(n + 1) + (n === ESC.length ? COLA : 0)) * FPS); return <Sequence key={n} name={`e${n}`} from={a} durationInFrames={Math.max(1, b - a)}><Esc.Provider value={n}><AbsoluteFill style={{overflow: 'hidden'}}><C /></AbsoluteFill>{CAP[n] ? <Capitulo n={n} /> : null}</Esc.Provider></Sequence>; })}
    {voz ? <Audio src={staticFile('audio.m4a')} /> : null}
  </AbsoluteFill>
);
export const Root: React.FC = () => <><Composition id="Largo" component={Largo} defaultProps={{voz: false}} width={1920} height={1080} fps={FPS} durationInFrames={Math.round((tiempos.fin + COLA) * FPS)} /><Still id="Miniatura" component={Miniatura} defaultProps={{v: "D"}} width={1920} height={1080} />{MINIS.map((id) => <Still key={id} id={`Mini-${id}`} component={MiniCorto} defaultProps={{id}} width={1080} height={1920} />)}{Object.keys(CORTES).map((id) => <Composition key={id} id={`Corto-${id}`} component={Corto} defaultProps={{id}} width={1080} height={1920} fps={FPS} durationInFrames={largoCorto(id)} />)}</>;
