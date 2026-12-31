import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, Still, staticFile} from 'remotion';
import {Esc, FPS, INK, inicio, L, Svg, T, Txt, useE, va} from './base';
import {PARTE1} from './escenas1';
import {PARTE2} from './escenas2';
import {LetraVerde} from './cicada';
import {Cierre} from './cierre';
import {Resumen, LARGO_RESUMEN} from './Resumen';
import {Miniatura} from './Miniatura';
import {MiniCorto, MINIS} from './MiniCorto';
import tiempos from './tiempos.json';

/** Segundos de pantalla final, despues de la ultima frase. */
export const COLA = 8;
const ESC = [...PARTE1, ...PARTE2, Cierre];
const CAP: Record<number, string> = {7: 'El truco del emperador', 14: 'El pato que se burlaba', 20: 'Llame ya', 27: 'El acertijo sale a la calle', 33: 'Tres semanas tarde', 39: 'Detrás de la puerta', 47: 'El libro que nadie puede leer', 54: '¿Quién está detrás?', 61: 'Tu turno'};
/** Una letra escondida en cada uno de los primeros ocho capitulos: [letra, x, y, segundo de la escena]. */
const LETRA: Record<number, [string, number, number, number]> = {6: ['G', 1790, 110, 4.4], 11: ['E', 130, 120, 2.5], 16: ['J', 1770, 960, 9.8], 23: ['I', 1810, 960, 5.2], 30: ['X', 130, 130, 4], 37: ['I', 1780, 950, 2.4], 45: ['V', 130, 130, 5], 51: ['E', 130, 130, 4.8]};

/** Rotulo de capitulo abajo a la izquierda y cortinilla de medio segundo. */
const Capitulo: React.FC<{n: number}> = ({n}) => {
  const {f} = useE(), t = CAP[n], i = Object.keys(CAP).indexOf(String(n)) + 2, w = t.length * 30 + 190;
  const x = -w - 60 + (w + 100) * va(f, 0.5, 0.95) - (w + 100) * va(f, 3.6, 4);
  return <Svg><path d={`M${-400 + 2700 * va(f, 0, 0.5)} 0 H2600 V1080 H${-700 + 2700 * va(f, 0, 0.5)} Z`} fill={T} /><g transform={`translate(${x} 900)`}><rect width={w} height="112" rx="34" fill="#fff" {...L} /><rect width="104" height="112" rx="34" fill={T} {...L} /><Txt x={52} y={76} s={58} c="#fff">{i}</Txt><Txt x={134} y={74} s={46} a="start">{t}</Txt></g></Svg>;
};
export const Largo: React.FC<{voz?: boolean}> = ({voz}) => (
  <AbsoluteFill style={{backgroundColor: INK}}>
    {ESC.map((C, i) => { const n = i + 1, a = Math.round(inicio(n) * FPS), b = Math.round((inicio(n + 1) + (n === ESC.length ? COLA : 0)) * FPS); return <Sequence key={n} name={`e${n}`} from={a} durationInFrames={Math.max(1, b - a)}><Esc.Provider value={n}><AbsoluteFill style={{overflow: 'hidden'}}><C /></AbsoluteFill>{LETRA[n] ? <Svg><LetraVerde l={LETRA[n][0]} x={LETRA[n][1]} y={LETRA[n][2]} t={LETRA[n][3]} /></Svg> : null}{CAP[n] ? <Capitulo n={n} /> : null}</Esc.Provider></Sequence>; })}
    {voz ? <Audio src={staticFile('audio.m4a')} /> : null}
  </AbsoluteFill>
);
export const Root: React.FC = () => <><Composition id="Largo" component={Largo} defaultProps={{voz: false}} width={1920} height={1080} fps={FPS} durationInFrames={Math.round((tiempos.fin + COLA) * FPS)} /><Still id="Miniatura" component={Miniatura}  width={1920} height={1080} />{MINIS.map((id) => <Still key={id} id={`Mini-${id}`} component={MiniCorto} defaultProps={{id}} width={1080} height={1920} />)}<Composition id="Resumen" component={Resumen} width={1080} height={1920} fps={FPS} durationInFrames={LARGO_RESUMEN} /></>;
