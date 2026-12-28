import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, Sequence, interpolateColors, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Estilo, PropsEstilo} from '../nucleo/tipos';
import {ESTILOS} from '../estilos/indice';
import {F, ajustar} from '../fuente';
import {azar, lim, mezcla, rampa} from '../nucleo/tiempo';

export type Montaje = 'corte' | 'diagonal' | 'pila' | 'cuadricula' | 'muro';
export type Seccion = {montaje: Montaje; claves: string[]};
export type PropsMuestrario = {secciones: Seccion[]; /** Cuadros que dura cada estilo. */ cuadros: number; contenido: PropsEstilo};

export const COLOR: Record<Montaje, string> = {corte: '#fbd245', diagonal: '#4ec6f4', pila: '#fd6854', cuadricula: '#8ceea2', muro: '#c98aff'};
export const SECCIONES: Seccion[] = [
  {montaje: 'corte', claves: ['mundo-de-voxeles', 'rpg-16-bits']},
  {montaje: 'diagonal', claves: ['linea-continua']},
  {montaje: 'pila', claves: ['papel-recortado', 'grabado-japones']},
  {montaje: 'cuadricula', claves: ['texto-cinetico', 'neon', 'vhs-y-glitch']},
  {montaje: 'muro', claves: ['chat-de-celular']},
];
const CIERRE = 60, FONDO = '#0e0b1f';
export const duracionMuestrario = (p: Pick<PropsMuestrario, 'secciones' | 'cuadros'>) => p.secciones.reduce((a, s) => a + s.claves.length, 0) * p.cuadros + CIERRE;

const estilo = (clave: string): Estilo => {
  const e = ESTILOS.find((x) => x.clave === clave);
  if (!e) throw new Error(`Estilo desconocido: ${clave}`);
  return e;
};
const sale = Easing.out(Easing.cubic);

/** El estilo en marcha, comprimido para que su historia quepa en los cuadros que le tocan. */
const Vivo: React.FC<{e: Estilo; local: number; cuadros: number; contenido: PropsEstilo}> = ({e, local, cuadros, contenido}) => (
  <Freeze frame={Math.round(lim(4 + (local * 112) / cuadros, 0, 118))}>
    <Sequence durationInFrames={120} layout="none"><AbsoluteFill><e.Componente {...contenido} /></AbsoluteFill></Sequence>
  </Freeze>
);
/** Lienzo completo reducido a una tarjeta. */
const Tarjeta: React.FC<{x: number; y: number; w: number; giro?: number; borde?: string; grosor?: number; radio?: number; opacidad?: number; children: React.ReactNode; alto?: number}> = ({x, y, w, giro = 0, borde = '#fff', grosor = 12, radio = 14, opacidad = 1, alto, children}) => {
  const {width, height} = useVideoConfig();
  const k = w / width, h = alto ?? height * k;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${giro}deg)`, opacity: opacidad, borderRadius: radio, overflow: 'hidden', boxShadow: '0 18px 44px rgba(0,0,0,.5)'}}>
      <div style={{width, height, transform: `scale(${k})`, transformOrigin: '0 0', position: 'relative'}}>{children}</div>
      <div style={{position: 'absolute', inset: 0, borderRadius: radio, border: `${grosor}px solid ${borde}`}} />
    </div>
  );
};
const Mini: React.FC<{clave: string; style?: React.CSSProperties}> = ({clave, style}) => <Img src={staticFile(`miniaturas/${clave}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} />;

const Etiqueta: React.FC<{texto: string; local: number; x: number; y: number; ancho: number; max?: number}> = ({texto, local, x, y, ancho, max = 56}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${mezcla(0.82, 1, sale(lim(local / 4)))})`, background: 'rgba(20,16,38,.94)', color: '#fff', fontFamily: F.sora, fontWeight: 700, fontSize: ajustar(texto, F.sora, ancho, max, 700), padding: '.32em .7em', borderRadius: '.5em', whiteSpace: 'nowrap'}}>{texto}</div>
);

const Muro: React.FC<{luz: number; destino?: number; brillo?: number}> = ({luz, destino, brillo = 0}) => {
  const {width, height} = useVideoConfig();
  const col = 8, w = width / col, h = w * 1.5, fil = Math.ceil(height / h);
  return (
    <AbsoluteFill>
      {Array.from({length: col * fil}, (_, i) => {
        const e = ESTILOS[(i * 4 + Math.floor(i / col) * 2) % ESTILOS.length];
        const on = i === destino ? Math.max(luz, brillo) : luz;
        return <div key={i} style={{position: 'absolute', left: (i % col) * w + 3, top: Math.floor(i / col) * h + 3, width: w - 6, height: h - 6, borderRadius: 8, overflow: 'hidden', opacity: mezcla(0.24, 1, on)}}><Mini clave={e.clave} /></div>;
      })}
    </AbsoluteFill>
  );
};

export const Muestrario: React.FC<PropsMuestrario> = ({secciones, cuadros, contenido}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const items = secciones.flatMap((s, si) => s.claves.map((clave, k) => ({clave, e: estilo(clave), si, k, m: s.montaje})));
  const total = items.length, i = Math.min(total - 1, Math.floor(frame / cuadros));
  const it = items[i], local = frame - i * cuadros, color = COLOR[it.m];
  const local_ = (j: number) => frame - j * cuadros;
  const vivo = (j: number) => <Vivo e={items[j].e} local={local_(j)} cuadros={cuadros} contenido={contenido} />;
  const cierre = frame - total * cuadros;
  const cx = width / 2, abajo = height - 150;

  let cuerpo: React.ReactNode, rotulo: React.ReactNode = <Etiqueta texto={it.e.nombre} local={local} x={cx} y={abajo} ancho={820} />;
  if (it.m === 'corte') cuerpo = vivo(i);
  else if (it.m === 'diagonal') {
    // La línea cruza en pocos cuadros y descubre el siguiente estilo.
    const p = i ? lim(local / 7) : 1, x = mezcla(-0.45, 1.05, p) * width, inc = 0.42 * width;
    cuerpo = (
      <>
        {p < 1 ? vivo(i - 1) : null}
        <AbsoluteFill style={{clipPath: p < 1 ? `polygon(0 0, ${x}px 0, ${x + inc}px 100%, 0 100%)` : undefined}}>{vivo(i)}</AbsoluteFill>
        {p < 1 ? <svg style={{position: 'absolute', inset: 0}} width={width} height={height}><path d={`M${x} 0L${x + inc} ${height}`} stroke={color} strokeWidth={13} /></svg> : null}
      </>
    );
  } else if (it.m === 'pila') {
    const w = width * 0.8, y = height * 0.56;
    const antes = items.slice(0, i - it.k), base = i - it.k;
    cuerpo = (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 60%, #2c2358, ${FONDO})`}}>
        {it.k === 0 && local < 6 && i ? <AbsoluteFill style={{opacity: 1 - local / 6}}>{vivo(i - 1)}</AbsoluteFill> : null}
        {antes.slice(-3).map((q, j) => <Tarjeta key={q.clave} x={cx + (azar(j, 5) - 0.5) * 40} y={y + (azar(j, 6) - 0.5) * 40} w={w} giro={(azar(j, 7) - 0.5) * 15} opacidad={it.k ? 1 : lim(local / 6)}><Mini clave={q.clave} /></Tarjeta>)}
        {Array.from({length: it.k + 1}, (_, j) => {
          const l = local_(base + j), p = sale(lim(l / 6)), g = (j % 2 ? 1 : -1) * (2.2 + azar(j, 9) * 2.6);
          return <Tarjeta key={j} x={cx + (j % 2 ? 14 : -10)} y={y + (1 - p) * 60} w={w * mezcla(1.16, 1, p)} giro={g * mezcla(2.2, 1, p)} opacidad={lim(l / 3)}>{j === it.k ? vivo(base + j) : <Freeze frame={frame}>{vivo(base + j)}</Freeze>}</Tarjeta>;
        })}
      </AbsoluteFill>
    );
    rotulo = <Etiqueta texto={it.e.nombre} local={local} x={cx} y={abajo + 10} ancho={760} />;
  } else if (it.m === 'cuadricula') {
    const base = i - it.k, w = width * 0.462, h = height * 0.393, y0 = height * 0.18 + h / 2, dy = h + 18;
    const lugar = (c: number) => ({x: cx + (c % 2 ? 1 : -1) * (w / 2 + 9), y: y0 + Math.floor(c / 2) * dy});
    // Al entrar, lo que había en la pila se reparte en las cuatro celdas.
    const r = it.k === 0 ? sale(lim(local / 12)) : 1;
    const fondoCeldas = Array.from({length: 4}, (_, c) => items[Math.max(0, base - 1 - ((3 - c) % Math.max(1, base)))]);
    cuerpo = (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 60%, #261d4c, ${FONDO})`}}>
        {Array.from({length: 4}, (_, c) => {
          const ult = [...Array(it.k + 1).keys()].filter((j) => j % 4 === c).pop();
          const q = lugar(c), activo = ult === it.k;
          const l = ult === undefined ? 0 : local_(base + ult), p = ult === undefined ? 1 : sale(lim(l / 5));
          return (
            <React.Fragment key={c}>
              {ult === undefined || l < 5 ? <Tarjeta x={mezcla(cx, q.x, r)} y={mezcla(height * 0.56, q.y, r)} w={mezcla(width * 0.8, w, r)} alto={mezcla(height * 0.8, h, r)} giro={(1 - r) * (c - 1.5) * 4} borde="#6b639055" grosor={4} radio={26} opacidad={0.55 + 0.45 * (1 - r)}><Mini clave={fondoCeldas[c].clave} /></Tarjeta> : null}
              {ult !== undefined ? <>
                <Tarjeta x={q.x} y={q.y} w={w * mezcla(0.86, 1, p)} alto={h * mezcla(0.86, 1, p)} borde={activo ? color : '#6b6390'} grosor={activo ? 9 : 4} radio={26} opacidad={lim(l / 3)}><div style={{position: 'absolute', inset: 0, transform: `translateY(${-(height - (h * width) / w) * 0.35}px)`}}>{vivo(base + ult)}</div></Tarjeta>
                <Etiqueta texto={items[base + ult].e.nombre} local={l} x={q.x} y={q.y + h / 2 - 48} ancho={w - 130} max={38} />
              </> : null}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    );
    rotulo = null;
  } else {
    // La tarjeta crece sobre el muro oscuro y al final vuela a su casilla.
    const p = sale(lim(local / 6)), ultimo = i === total - 1, v = ultimo ? rampa(cierre, 0, 14) : 0;
    const col = 8, cw = width / col, casilla = {x: cw * 2.5, y: cw * 1.5 * 7.5};
    const w = mezcla(width * 0.72 * mezcla(0.78, 1, p), cw - 6, v);
    cuerpo = (
      <AbsoluteFill style={{background: FONDO}}>
        <Muro luz={ultimo ? rampa(cierre, 6, 26) * (1 - 0.72 * rampa(cierre, 26, 40)) : 0} destino={7 * col + 2} brillo={v} />
        {v < 1 ? <Tarjeta x={mezcla(cx, casilla.x, v)} y={mezcla(height * 0.55, casilla.y, v)} w={w} borde="#fff" grosor={mezcla(9, 2, v)} radio={mezcla(40, 8, v)}>{vivo(i)}</Tarjeta> : null}
      </AbsoluteFill>
    );
    if (cierre >= 0) rotulo = null;
  }
  const marca = cierre < 0 ? 1 : 1 - lim(cierre / 6), fin = rampa(cierre, 28, 40);
  return (
    <AbsoluteFill style={{background: FONDO, overflow: 'hidden'}}>
      {cuerpo}
      <AbsoluteFill style={{opacity: marca}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 330, background: `linear-gradient(${FONDO} 72%, transparent)`}} />
        <div style={{position: 'absolute', left: 95, right: 95, top: 66, display: 'flex', gap: 12}}>
          {secciones.map((s, k) => {
            const n0 = secciones.slice(0, k).reduce((a, q) => a + q.claves.length, 0) * cuadros;
            return <div key={k} style={{flex: 1, height: 10, borderRadius: 5, background: '#ffffff30', overflow: 'hidden'}}><div style={{height: '100%', width: `${lim((frame - n0) / (s.claves.length * cuadros)) * 100}%`, background: COLOR[s.montaje], borderRadius: 5}} /></div>;
          })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center', fontFamily: F.sora, fontWeight: 800, color, fontSize: 118, lineHeight: '130px', transform: `scale(${mezcla(1.16, 1, sale(lim(local / 4)))})`}}>{i + 1}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 212, textAlign: 'center', fontFamily: F.sora, fontWeight: 600, color: '#fff', fontSize: 32}}>de {total} estilos</div>
      </AbsoluteFill>
      {rotulo}
      {cierre >= 0 ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: fin, transform: `scale(${mezcla(0.8, 1, fin)})`, fontFamily: F.sora, fontWeight: 800}}>
          <div style={{fontSize: 400, lineHeight: 1, color: interpolateColors(fin, [0, 1], ['#ffffff', '#fbd245']), textShadow: '0 12px 50px #000'}}>{total}</div>
          <div style={{fontSize: 100, color: '#fff', textShadow: '0 6px 30px #000'}}>estilos</div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
