import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {PropsEstilo} from '../nucleo/tipos';
import {F, medir} from '../fuente';
import {figuraDe} from '../nucleo/figuras';
import {Dibujo, conPaleta} from '../nucleo/dibujo';
import {lim, mezcla, rampa, rebote, sinMarcas, trozos, useLienzo} from '../nucleo/tiempo';

const BASE = {a: '#ff8a5c', b: '#7a5cf0', c: '#fff3d6', d: '#3a2a6b', e: '#ffd166', fondo: '#cdbdfb', fondo2: '#8f74ee', tinta: '#241a4a'};
const TECLAS = ['qwertyuiop', 'asdfghjklñ', '⇧zxcvbnm⌫'];

export const ChatDeCelular: React.FC<PropsEstilo> = ({titulo = '', lineas = [], elementos = [], paleta}) => {
  const {frame, width, height, W, H, v, t, aReal} = useLienzo();
  const pal = conPaleta(BASE, paleta);
  const n = Math.max(1, lineas.length);
  // Medidas en unidades del celular (430 x 900) y luego se escala todo junto.
  const PW = 430, PH = 900, z = v ? 1.84 : 1.72;
  const ritmo = 78 / n;
  // Los mensajes pares los recibes; los impares los escribes tú, con el teclado.
  const msgs = lineas.map((l, i) => {
    const mio = i % 2 === 1, sale = i === 0 ? -20 : 6 + i * ritmo;
    return {l, i, mio, sale, escribe: sale - Math.min(16, ritmo * 0.75)};
  });
  const px = 17, linea = 25, anchoTexto = 252;
  const alto = (l: string) => Math.ceil((medir(sinMarcas(l), F.sora, 600) * px) / anchoTexto) * linea + 40;
  // Los mensajes que llegan traen su figura como pegatina.
  const pega = (i: number) => (i % 2 === 0 && elementos[i] ? 118 : 0);
  let y = 0;
  const pos = msgs.map((m) => { const p = y; y += alto(m.l) + 12 + pega(m.i); return p; });
  const visibles = msgs.filter((m) => t >= m.sale);
  const zona = 412;
  const contenido = msgs.reduce((q, m) => q + rampa(t, m.sale - 1, m.sale + 5) * (alto(m.l) + 12 + pega(m.i)), 0);
  const escribiendo = msgs.find((m) => t >= m.escribe && t < m.sale);
  const corre = Math.max(0, contenido + (escribiendo && !escribiendo.mio ? 54 : 0) - zona);
  const borrador = escribiendo?.mio ? sinMarcas(escribiendo.l).slice(0, Math.ceil(sinMarcas(escribiendo.l).length * lim((t - escribiendo.escribe) / (escribiendo.sale - escribiendo.escribe - 1.5)))) : '';
  const tecla = borrador.slice(-1).toLowerCase();
  // La lupa busca la última frase con palabra clave.
  const clave = [...msgs].reverse().find((m) => /\*/.test(m.l)) ?? msgs[n - 1];
  const lupa = rebote(t, 88, 14, 90);
  const yClave = 104 + pos[clave.i] + pega(clave.i) + alto(clave.l) / 2 - Math.max(0, y - zona);
  // Centro de la palabra clave dentro de su burbuja.
  const largo = (q: string) => medir(q, F.sora, 600) * px;
  const partes = trozos(clave.l), kc = Math.max(0, partes.findIndex((p) => p.clave));
  const centro = largo(partes.slice(0, kc).map((p) => p.x).join('')) + largo(partes[kc]?.x ?? '') / 2;
  const total = Math.min(anchoTexto, largo(sinMarcas(clave.l)));
  const xClave = (clave.mio ? PW - 31 - total : 31) + (centro % anchoTexto);
  const barre = (1 - lim((t - 88) / 16)) * 46;
  const lx = mezcla(560, xClave + barre, lupa), ly = mezcla(760, yClave, lupa);

  const pantalla = (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#f3eeff,#e4d9ff)', fontFamily: F.sora, color: pal.tinta}}>
      <div style={{position: 'absolute', inset: '0 0 auto 0', height: 96, background: 'rgba(255,255,255,.94)', borderBottom: '1px solid #d9ccfa', zIndex: 2}}>
        <div style={{position: 'absolute', left: 30, top: 13, fontSize: 14, fontWeight: 700}}>9:41</div>
        <div style={{position: 'absolute', right: 28, top: 16, width: 24, height: 11, borderRadius: 4, border: `1.6px solid ${pal.tinta}`}}><div style={{margin: 1.4, height: 5, width: 15, background: pal.tinta, borderRadius: 1.5}} /></div>
        <svg style={{position: 'absolute', left: 14, top: 54}} width="14" height="22" viewBox="0 0 14 22"><path d="M12 2L3 11L12 20" stroke={pal.fondo2} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{position: 'absolute', left: 38, top: 45, width: 42, height: 42, borderRadius: 21, background: pal.b, overflow: 'hidden'}}>
          <svg viewBox="0 0 100 100" width="42" height="42"><Dibujo f={figuraDe({nombre: '', icono: 'persona'})} x={50} y={98} tam={88} pal={{a: pal.a, b: pal.b, c: '#f3c49c', d: pal.d, e: pal.e}} /></svg>
        </div>
        <div style={{position: 'absolute', left: 90, top: 46, fontSize: 16, fontWeight: 700, width: 270, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{titulo}</div>
        <div style={{position: 'absolute', left: 90, top: 68, fontSize: 12.5, color: '#7a68b8'}}>{escribiendo && !escribiendo.mio ? 'escribiendo…' : 'en línea'}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 104, height: zona, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: -corre}}>
          {visibles.map((m) => {
            const s = m.i === 0 ? 1 : rebote(frame, aReal(m.sale), 13, 220);
            return (
              <div key={m.i} style={{position: 'absolute', top: pos[m.i], [m.mio ? 'right' : 'left']: 16, transform: `scale(${mezcla(0.6, 1, s)}) translateY(${(1 - s) * 26}px)`, transformOrigin: m.mio ? '100% 100%' : '0 100%', opacity: lim(s * 2)}}>
                {pega(m.i) ? <svg width={108} height={108} viewBox="0 0 100 100" style={{display: 'block', marginBottom: 8, transform: `rotate(${Math.sin(frame / 9) * 5}deg)`, filter: 'drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 5px 6px rgba(60,30,130,.35))'}}><Dibujo f={figuraDe(elementos[m.i])} x={50} y={90} tam={92} pal={pal} /></svg> : null}
                <div style={{maxWidth: anchoTexto + 34, padding: '9px 15px 7px', borderRadius: 19, [m.mio ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 5, background: m.mio ? 'linear-gradient(120deg,#8a63f5,#6a41e0)' : '#fff', color: m.mio ? '#fff' : pal.tinta, fontSize: px, lineHeight: `${linea}px`, fontWeight: 450, boxShadow: '0 2px 5px rgba(60,30,130,.16)'}}>
                  {trozos(m.l).map((p, k) => <span key={k} style={p.clave ? {fontWeight: 800, color: m.mio ? '#ffe27a' : '#e0452f'} : undefined}>{p.x}</span>)}
                  <div style={{fontSize: 10.5, lineHeight: '12px', textAlign: 'right', opacity: 0.65}}>9:{41 + m.i}{m.mio ? ' ✓✓' : ''}</div>
                </div>
              </div>
            );
          })}
          {escribiendo && !escribiendo.mio ? (
            <div style={{position: 'absolute', left: 16, top: pos[escribiendo.i], background: '#fff', borderRadius: 19, padding: '15px 16px', display: 'flex', gap: 6}}>
              {[0, 1, 2].map((k) => <i key={k} style={{width: 9, height: 9, borderRadius: 9, background: '#9a86dd', transform: `translateY(${-Math.max(0, Math.sin(frame / 3.2 - k * 0.9)) * 7}px)`}} />)}
            </div>
          ) : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: '#d9cdf8'}}>
        <div style={{margin: '10px 12px', minHeight: 44, background: '#fff', borderRadius: 24, padding: '10px 60px 10px 18px', fontSize: 16, lineHeight: '24px', boxSizing: 'border-box', height: 44, overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', justifyContent: borrador.length > 32 ? 'flex-end' : 'flex-start'}}>
          <span>{borrador || <span style={{color: '#a99bd6'}}>Mensaje</span>}{frame % 24 < 13 ? <span style={{color: pal.fondo2}}>|</span> : null}</span>
        </div>
        <svg style={{position: 'absolute', right: 16, top: 13}} width="38" height="38" viewBox="0 0 38 38"><circle cx="19" cy="19" r="19" fill="#6a41e0" /><path d="M11 10L29 19L11 28L14 19Z" fill="#fff" /></svg>
        {TECLAS.map((f, j) => (
          <div key={j} style={{display: 'flex', justifyContent: 'center', gap: 5, marginTop: 11}}>
            {[...f].map((c) => {
              const on = c === tecla && frame % 4 < 3;
              return <div key={c} style={{width: '⇧⌫'.includes(c) ? 48 : 36, height: 50, borderRadius: 7, background: on ? '#8a63f5' : '⇧⌫'.includes(c) ? '#b9a8ee' : '#fff', color: on ? '#fff' : pal.tinta, display: 'grid', placeItems: 'center', fontSize: 20, boxShadow: '0 2px 0 #a896de', transform: on ? 'translateY(-5px) scale(1.18)' : undefined}}>{c === '⇧' ? <b style={{fontSize: 15}}>▲</b> : c === '⌫' ? <b style={{fontSize: 14}}>◀</b> : c}</div>;
            })}
          </div>
        ))}
        <div style={{display: 'flex', gap: 6, margin: '11px 9px'}}>
          <div style={{width: 80, height: 50, borderRadius: 7, background: '#b9a8ee', display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 600}}>123</div>
          <div style={{flex: 1, height: 50, borderRadius: 7, background: tecla === ' ' ? '#8a63f5' : '#fff', boxShadow: '0 2px 0 #a896de'}} />
          <div style={{width: 80, height: 50, borderRadius: 7, background: '#6a41e0', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 600}}>Enviar</div>
        </div>
      </div>
    </div>
  );
  const R = 106, zoom = 1.45;
  const k = width / W;
  const flota = Math.sin(frame / 26) * 0.7;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 30% 20%, #efe6ff, ${pal.fondo} 45%, ${pal.fondo2})`, overflow: 'hidden'}}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: v ? 10 : 14}, (_, i) => {
          const e = elementos[i % Math.max(1, elementos.length)];
          if (!e) return null;
          const lado = i % 2 ? 1 : -1, cerca = i % 3 === 0;
          const x = lado * (v ? 440 + (i % 3) * 30 : 420 + ((i * 97) % 420)), yy = -H / 2 + 120 + ((i * (H - 160)) / (v ? 10 : 14)) + Math.sin(frame / 22 + i) * 22;
          return <g key={i} style={{filter: `blur(${cerca ? 9 : 2}px)`}} transform={`rotate(${Math.sin(frame / 30 + i) * 14} ${x} ${yy})`}><Dibujo f={figuraDe(e)} x={x} y={yy + 60} tam={cerca ? 230 : 130} pal={pal} /></g>;
        })}
      </svg>
      <div style={{position: 'absolute', left: width / 2, top: height / 2, width: 0, height: 0, transform: `scale(${k * z}) translateY(${v ? 0 : mezcla(130, 20, rampa(t, 60, 100))}px) rotate(${flota}deg)`}}>
        <div style={{position: 'absolute', left: -PW / 2 - 11, top: -PH / 2 - 11, width: PW + 22, height: PH + 22, borderRadius: 62, background: 'linear-gradient(120deg,#3a3350,#14101f 30%,#14101f 70%,#4a4168)', boxShadow: '0 40px 70px rgba(50,20,120,.5)'}} />
        <div style={{position: 'absolute', left: -PW / 2, top: -PH / 2, width: PW, height: PH, borderRadius: 52, overflow: 'hidden'}}>
          {pantalla}
          <div style={{position: 'absolute', left: PW / 2 - 52, top: 10, width: 104, height: 28, borderRadius: 16, background: '#0b0812', zIndex: 5}} />
        </div>
        {lupa > 0.01 ? (
          <div style={{position: 'absolute', left: -PW / 2 + lx, top: -PH / 2 + ly}}>
            <div style={{position: 'absolute', left: R * 0.66, top: R * 0.62, width: 150, height: 26, borderRadius: 13, transform: 'rotate(47deg)', transformOrigin: '0 50%', background: 'linear-gradient(#5b4a7e,#2a2040)', boxShadow: '0 10px 14px rgba(40,10,90,.4)'}} />
            <div style={{position: 'absolute', left: -R, top: -R, width: 2 * R, height: 2 * R, borderRadius: R, overflow: 'hidden', boxShadow: '0 14px 30px rgba(40,10,90,.45)'}}>
              <div style={{position: 'absolute', left: R - lx * zoom, top: R - ly * zoom, width: PW, height: PH, transform: `scale(${zoom})`, transformOrigin: '0 0'}}>{pantalla}</div>
              <div style={{position: 'absolute', inset: 0, borderRadius: R, background: 'radial-gradient(circle at 32% 24%, rgba(255,255,255,.55), transparent 32%), radial-gradient(circle, transparent 62%, rgba(80,50,160,.35))', border: '9px solid #3a2d58', boxSizing: 'border-box'}} />
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
