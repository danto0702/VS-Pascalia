import React from 'react';
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {Centro, Guias} from './formato';
import {FUENTE} from './fuente';
import {ESCENAS} from './escenas';
import type {Escena, Guion} from './tipos';

const tope = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const limpio = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}%$]/gu, '');

export const tamanoTexto = (texto: string, ancho: number, max: number) => {
  const larga = Math.max(...texto.split(/\s+/).map((p) => p.length), 1);
  const porTotal = texto.length > 40 ? 0.62 : texto.length > 22 ? 0.8 : 1;
  return Math.min(max * porTotal, ancho / (larga * 0.7));
};

/** Texto que entra palabra por palabra, con el énfasis en color de acento. */
export const TextoAnimado: React.FC<{texto: string; enfasis?: string; g: Guion; inmediato?: boolean}> = ({texto, enfasis, g, inmediato}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const clave = new Set((enfasis ?? '').split(/\s+/).map(limpio).filter(Boolean));
  const size = tamanoTexto(texto, 490, 68);
  return (
    <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: g.estilo.texto, letterSpacing: '-0.02em'}}>
      {texto.split(/(\n)| +/).filter(Boolean).map((p, i) => {
        if (p === '\n') return <br key={i} />;
        // En el gancho el texto ya está completo en el fotograma 0: es lo primero que se ve.
        const s = inmediato ? 1 : spring({frame: frame + 4 - i * 2, fps, config: {damping: 14, stiffness: 190}});
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              margin: '0 0.12em',
              color: clave.has(limpio(p)) ? g.estilo.acento : undefined,
              opacity: Math.min(1, s * 1.4),
              transform: `translateY(${(1 - s) * 40}px) scale(${0.85 + s * 0.15})`,
              textShadow: '0 3px 6px rgba(5,8,30,.55), 0 4px 28px rgba(5,8,30,.75)',
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

const POS = {arriba: '50% 0%', abajo: '50% 100%', centro: '50% 45%', izquierda: '30% 45%', derecha: '70% 45%'};

const Fondo: React.FC<{e: Escena; g: Guion}> = ({e, g}) => {
  const frame = useCurrentFrame();
  const pulso = 0.5 + Math.sin(frame / 28) * 0.06;
  return (
    <AbsoluteFill style={{background: `linear-gradient(135deg, ${g.estilo.fondo}, ${g.estilo.fondo2})`}}>
      <AbsoluteFill style={{opacity: pulso, background: `radial-gradient(circle at ${POS[e.iluminacion.posicion]}, ${e.iluminacion.color}, transparent 52%)`}} />
      {/* Los laterales solo llevan ambiente: desaparecen en el vertical. */}
      {Array.from({length: 26}, (_, i) => {
        const x = (i * 397) % 1920;
        const y = (((i * 263) % 1080) - frame * (0.4 + (i % 5) * 0.18) + 10800) % 1080;
        const d = 4 + (i % 6) * 3;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: d, height: d, borderRadius: d, background: g.estilo.acento, opacity: 0.12 + (i % 4) * 0.06}} />;
      })}
    </AbsoluteFill>
  );
};

const camara = (e: Escena, frame: number, total: number, fps: number) => {
  const p = interpolate(frame, [0, total], [0, 1], tope);
  switch (e.camara.movimiento) {
    case 'acercar': return `scale(${1 + p * 0.1})`;
    case 'alejar': return `scale(${1.1 - p * 0.1})`;
    // Paneo corto a propósito: uno amplio sacaría al sujeto de la franja central.
    case 'paneo-izquierda': return `scale(1.06) translateX(${20 - p * 40}px)`;
    case 'paneo-derecha': return `scale(1.06) translateX(${-20 + p * 40}px)`;
    case 'golpe': return `scale(${1.18 - 0.18 * spring({frame, fps, config: {damping: 11, stiffness: 210}})})`;
    default: return 'none';
  }
};

const Clip: React.FC<{src: string}> = ({src}) => (
  <OffthreadVideo muted src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
);

const EscenaBase: React.FC<{e: Escena; g: Guion; primera: boolean}> = ({e, g, primera}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = Math.round((e.fin - e.inicio) * fps);
  const Propia = ESCENAS[e.id];
  const entra = interpolate(frame, [0, 8], [0, 1], {...tope, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        opacity: e.transicion === 'fundido' ? entra : 1,
        clipPath: e.transicion === 'barrido' ? `inset(0 ${(1 - entra) * 100}% 0 0)` : undefined,
      }}
    >
      <AbsoluteFill style={{transform: camara(e, frame, total, fps)}}>
        <Fondo e={e} g={g} />
        {e.clip ? <AbsoluteFill><Clip src={e.clip} /></AbsoluteFill> : null}
        {Propia ? <Propia e={e} g={g} total={total} /> : null}
      </AbsoluteFill>
      {/* El texto queda fuera de la cámara para que nunca se salga de la zona segura. */}
      <Centro style={Propia || e.clip ? {justifyContent: 'flex-end', left: 685, width: 550, bottom: 196} : undefined}>
        <Sequence
          from={Math.round((e.texto_desde ?? 0) * fps)}
          durationInFrames={Math.round(((e.texto_hasta ?? e.fin - e.inicio + 1) - (e.texto_desde ?? 0)) * fps)}
          layout="none"
        >
          <TextoAnimado texto={e.texto_pantalla} enfasis={e.enfasis} g={g} inmediato={primera} />
        </Sequence>
      </Centro>
      {e.transicion === 'destello' ? <AbsoluteFill style={{background: 'white', opacity: interpolate(frame, [0, 7], [0.85, 0], tope)}} /> : null}
    </AbsoluteFill>
  );
};

export const Video: React.FC<{g: Guion; guias?: boolean}> = ({g, guias}) => (
  <AbsoluteFill style={{backgroundColor: g.estilo.fondo}}>
    {g.escenas.map((e, i) => {
      const desde = Math.round(e.inicio * g.fps);
      const hasta = Math.round(e.fin * g.fps);
      // La escena saliente aguanta 8 fotogramas para que el fundido no pase por negro.
      const cola = i < g.escenas.length - 1 ? 8 : 0;
      return (
        <Sequence key={e.id} name={`${e.id} ${e.nombre}`} from={desde} durationInFrames={hasta - desde + cola}>
          <EscenaBase e={e} g={g} primera={i === 0} />
        </Sequence>
      );
    })}
    {g.narracion_audio ? <Audio src={staticFile(g.narracion_audio)} /> : null}
    {guias ? <Guias /> : null}
  </AbsoluteFill>
);
