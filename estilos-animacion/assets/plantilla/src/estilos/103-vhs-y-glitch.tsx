import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import type {PropsEstilo} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe} from '../nucleo/figuras';
import {Dibujo, PatronTextura, useIds} from '../nucleo/dibujo';
import {azar, conUnidad, lim, rampa, rebote, ruido, useLienzo} from '../nucleo/tiempo';

const PAL = {a: '#ff5c7a', b: '#ffb43d', c: '#ffeec2', d: '#3a1c5c', e: '#4de1e8'};

/** Nieve de televisor, distinta en cada cuadro pero siempre igual para el mismo cuadro. */
const Nieve: React.FC<{semilla: number; style: React.CSSProperties}> = ({semilla, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!, im = c.createImageData(160, 130);
    let x = (semilla * 7919 + 13) | 0;
    for (let i = 0; i < im.data.length; i += 4) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; const q = x & 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = q; im.data[i + 3] = 255; }
    c.putImageData(im, 0, 0);
  }, [semilla]);
  return <canvas ref={ref} width={160} height={130} style={{...style, imageRendering: 'pixelated'}} />;
};

export const VhsYGlitch: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, width, W, H, v, t, aReal} = useLienzo();
  const id = useIds();
  const pal = {...PAL, ...paleta};
  const n = elementos.length + (dato ? 1 : 0), dur = 120 / Math.max(1, n);
  const i = Math.min(n - 1, Math.floor(t / dur)), l = t - i * dur;
  // Cambio de canal: seis cuadros de caos y luego la señal se asienta.
  const caos = i === 0 ? 0 : lim(1 - l / 6);
  const tic = Math.floor(frame / 3);
  const falla = azar(tic, 4) > 0.9 ? 0.5 : 0;
  const g = Math.max(caos, falla * 0.6, 0.02);
  const S = {w: 800, h: 640};
  const e = elementos[i];
  const golpe = i === 0 ? 1 : rebote(frame, aReal(i * dur) + 2, 10, 160);
  const rayado = `repeating-linear-gradient(0deg, rgba(0,0,0,.34) 0 2.5px, transparent 2.5px 5.5px)`;

  const Programa = (
    <svg viewBox="-400 -320 800 640" width={S.w} height={S.h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <linearGradient id={id('f')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={['#2b1a6e', '#0f3d6e', '#5a1656', '#102a5c'][i % 4]} /><stop offset="1" stopColor={['#e0457b', '#27a5a0', '#ff8a3d', '#c23a86'][i % 4]} /></linearGradient>
        <linearGradient id={id('m')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".48" stopColor="#ffd76b" /><stop offset=".52" stopColor="#c0392b" /><stop offset="1" stopColor="#ffb43d" /></linearGradient>
      </defs>
      <rect x={-800} y={-320} width={1600} height={640} fill={`url(#${id('f')})`} />
      <g transform="translate(0 40)">{Array.from({length: 16}, (_, k) => <path key={k} d="M0 0L-52 -620H52Z" fill="#fff" opacity={0.09} transform={`rotate(${k * 22.5 + frame * 0.8})`} />)}</g>
      {Array.from({length: 9}, (_, k) => { const y = 170 + ((k * 18 + frame * 0.8) % 150); return <path key={k} d={`M-400 ${y}H400`} stroke="#fff" strokeWidth={1 + (y - 170) / 50} opacity={0.35} />; })}
      {e ? (
        <>
          <ellipse cy={176} rx={170} ry={22} fill="#1a0b33" opacity={0.45} />
          <g transform={`translate(0 ${170 - Math.abs(Math.sin(frame / 11)) * 22}) scale(${golpe * (0.96 + 0.04 * Math.cos(frame / 13))} ${golpe}) rotate(${Math.sin(frame / 15) * 5})`}><Dibujo f={figuraDe(e)} tam={300} pal={pal} contorno="#1d0f38" grosor={2.6} /></g>
          <g transform={`translate(0 ${-150})`}>
            <text textAnchor="middle" fontFamily={F.anton} fontSize={ajustar(titulo.toUpperCase(), F.anton, 620, 78)} fill="#1a0b33" transform="translate(6 7) skewX(-9)">{titulo.toUpperCase()}</text>
            <text textAnchor="middle" fontFamily={F.anton} fontSize={ajustar(titulo.toUpperCase(), F.anton, 620, 78)} fill={`url(#${id('m')})`} stroke="#fff" strokeWidth={2} transform="skewX(-9)">{titulo.toUpperCase()}</text>
          </g>
          <g transform={`translate(${-400 + 400 * lim((i === 0 ? 20 : l) / 8)} 208)`}><path d="M-800 0H210L180 70H-800Z" fill="#1a0b33" /><path d="M-800 0H190L186 10H-800Z" fill="#ffb43d" /><text x={-330} y={54} fontFamily={F.anton} fontSize={46} fill="#fff">{e.nombre.toUpperCase()}</text></g>
        </>
      ) : dato ? (
        <g textAnchor="middle" fontFamily={F.anton} transform={`scale(${golpe})`}>
          <text y={50} fontSize={ajustar(conUnidad(dato.valor, dato.unidad), F.anton, 640, 230)} fill="#1a0b33" transform="translate(10 12)">{conUnidad(dato.valor * rampa(l, 0, 14), dato.unidad)}</text>
          <text y={50} fontSize={ajustar(conUnidad(dato.valor, dato.unidad), F.anton, 640, 230)} fill={`url(#${id('m')})`} stroke="#fff" strokeWidth={4}>{conUnidad(dato.valor * rampa(l, 0, 14), dato.unidad)}</text>
          <text y={150} fontSize={64} fill="#fff" stroke="#1a0b33" strokeWidth={10} style={{paintOrder: 'stroke'}}>{(dato.etiqueta ?? '').toUpperCase()}</text>
        </g>
      ) : null}
    </svg>
  );
  // La imagen se corta en bandas horizontales y cada una se corre por su cuenta.
  const nb = 9, cola = ((frame * 5.5) % 820) - 90;
  const seg = Math.floor(frame / 30), hh = `0:${String(12 + Math.floor((41 + seg) / 60)).padStart(2, '0')}:${String((41 + seg) % 60).padStart(2, '0')}`;
  const señal = Array.from({length: nb}, (_, k) => {
    const a = (k * S.h) / nb, dentro = Math.abs(a + 35 - cola) < 60 ? 26 : 0;
    const dx = (azar(tic * 31 + k, 6) - 0.5) * 230 * Math.max(caos, falla * 0.45) + ruido(frame / 2 + k, 8) * (0.5 + dentro);
    return <div key={k} style={{position: 'absolute', left: 0, top: a, width: S.w, height: S.h / nb + 1, clipPath: 'inset(0 -400px)'}}><div style={{position: 'absolute', top: -a, left: dx, width: S.w, height: S.h}}>{Programa}</div></div>;
  });
  const k = width / W, tvW = 960, escTv = v ? 1 : 0.86, tvY = v ? -20 : -34;
  const luz = ['#e0457b', '#27a5a0', '#ff8a3d', '#c23a86'][i % 4];
  const osd: React.CSSProperties = {position: 'absolute', fontFamily: F.vt, fontSize: 52, color: '#f4fff6', textShadow: '3px 0 #ff2a5a99, -3px 0 #2affe899, 0 0 8px #fff8', letterSpacing: 2};
  const madera = (x: number, y: number, w: number, h: number, r: number, c1: string, c2: string, key: string) => (
    <g key={key}><rect x={x} y={y} width={w} height={h} rx={r} fill={c1} /><rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id('w')})`} /><rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={Math.max(0, r - 4)} fill="none" stroke={c2} strokeWidth={5} opacity={0.6} /></g>
  );
  return (
    <AbsoluteFill style={{background: '#120b10', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: width / 2, top: '50%', transform: `scale(${k * (1 + t * 0.0004)})`}}>
        <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{position: 'absolute', left: -W / 2, top: -H / 2, width: W, height: H}}>
          <defs>
            <PatronTextura id={id('w')} tipo="madera" semilla={4} tam={520} />
            <radialGradient id={id('r')}><stop offset="0" stopColor={luz} stopOpacity=".5" /><stop offset="1" stopColor={luz} stopOpacity="0" /></radialGradient>
          </defs>
          {/* Sala a oscuras con papel de colgadura, iluminada solo por la pantalla. */}
          <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#2a1a22" />
          {Array.from({length: Math.ceil(W / 90) + 1}, (_, q) => Array.from({length: Math.ceil(H / 120) + 1}, (_, j) => <path key={`${q}${j}`} transform={`translate(${-W / 2 + q * 90 + (j % 2) * 45} ${-H / 2 + j * 120})`} d="M0 -34C20 -14 20 14 0 34C-20 14 -20 -14 0 -34ZM0 -18C9 -8 9 8 0 18C-9 8 -9 -8 0 -18Z" fill="#3d2630" fillRule="evenodd" />))}
          <ellipse cy={tvY} rx={v ? 820 : 1200} ry={v ? 1000 : 760} fill={`url(#${id('r')})`} opacity={0.75 + 0.12 * ruido(frame / 2, 3)} />
          <g transform={`translate(0 ${tvY}) scale(${escTv})`}>
            <path d="M-60 -430L-230 -640M60 -430L250 -660" stroke="#b9b2ae" strokeWidth={7} strokeLinecap="round" /><circle cx={-230} cy={-640} r={11} fill="#d8d2cd" /><circle cx={250} cy={-660} r={11} fill="#d8d2cd" />
            {madera(-tvW / 2, -432, tvW, 850, 46, '#6b3f24', '#a86d42', 'tv')}
            <rect x={-446} y={-398} width={892} height={712} rx={64} fill="#15100f" />
            <g transform="translate(0 366)">
              <rect x={-440} y={-34} width={880} height={64} rx={12} fill="#241814" />
              {Array.from({length: 22}, (_, q) => <rect key={q} x={-420 + q * 20} y={-22} width={9} height={40} rx={4} fill="#0d0807" />)}
              {[90, 170].map((x, q) => <g key={x} transform={`translate(${x} -2) rotate(${q ? 40 : i * 45 + Math.min(l, 6) * 7})`}><circle r={25} fill="#c9b08a" /><circle r={18} fill="#8d7452" /><rect x={-3} y={-24} width={6} height={22} fill="#2a1a10" /></g>)}
              <text x={240} y={10} fontFamily={F.sora} fontWeight={700} fontSize={26} letterSpacing={8} fill="#c9b08a">COLOR</text><circle cx={412} cy={0} r={7} fill="#ff4438" />
            </g>
          </g>
          <g transform={`translate(0 ${v ? 542 : 398})`}>
            {v ? <>
              <rect x={-360} y={-68} width={720} height={122} rx={14} fill="#201c22" /><rect x={-360} y={-68} width={720} height={16} rx={8} fill="#3a343d" />
              <rect x={-320} y={-32} width={360} height={46} rx={6} fill="#0a080b" /><rect x={-306} y={-22} width={332} height={26} fill="#151117" />
              <rect x={90} y={-36} width={220} height={54} rx={6} fill="#07120d" /><text x={200} y={6} textAnchor="middle" fontFamily={F.vt} fontSize={50} fill="#53ffb0" style={{filter: 'drop-shadow(0 0 7px #2dff9a)'}}>{hh.slice(2)}</text>
            </> : null}
            {madera(-W / 2 - 20, v ? 54 : 18, W + 40, 60, 0, '#5a321c', '#8a5230', 'mesa')}
            {madera(-W / 2 - 20, v ? 114 : 78, W + 40, 500, 0, '#3d2113', '#5a321c', 'frente')}
            {/* Casetes con el nombre de cada elemento. */}
            {v ? elementos.slice(0, 3).map((q, r) => (
              <g key={r} transform={`translate(${-310 + r * 310} ${222 + (r % 2) * 10}) rotate(${[-3, 1.5, 4][r]})`}>
                <rect x={-138} y={-50} width={276} height={104} rx={9} fill="#0c090c" /><rect x={-138} y={-50} width={276} height={104} rx={9} fill="none" stroke="#4a4148" strokeWidth={3} />
                <rect x={-118} y={-34} width={236} height={62} rx={4} fill={i === r ? '#fff3d0' : '#d9cba8'} /><rect x={-118} y={-34} width={236} height={14} fill={['#ff5c7a', '#ffb43d', '#4de1e8'][r]} />
                <text textAnchor="middle" y={18} fontFamily={F.mano} fontWeight={700} fontSize={ajustar(q.nombre, F.mano, 210, 42, 700)} fill="#2a1a2e">{q.nombre}</text>
              </g>
            )) : null}
          </g>
        </svg>
        <div style={{position: 'absolute', left: 0, top: tvY, transform: `scale(${escTv})`}}>
          <div style={{position: 'absolute', left: -S.w / 2 - 10, top: -380 + 8, width: S.w + 20, height: S.h + 24, borderRadius: '70px / 60px', overflow: 'hidden', background: '#000', boxShadow: `0 0 90px ${luz}66, inset 0 0 0 4px #000`}}>
            <div style={{position: 'absolute', left: 10, top: 12, width: S.w, height: S.h, transform: 'scale(1.05)'}}>
              {/* Separación de color: el mismo cuadro tres veces, un canal cada una. */}
              {(['r', 'g', 'b'] as const).map((c, q) => (
                <div key={c} style={{position: 'absolute', inset: 0, mixBlendMode: q ? 'screen' : 'normal', transform: `translateX(${(q - 1) * (2.4 + g * 24)}px)`, isolation: 'isolate', background: '#000'}}>
                  {señal}<div style={{position: 'absolute', inset: '0 -60px', background: ['#f00', '#0f0', '#00f'][q], mixBlendMode: 'multiply'}} />
                </div>
              ))}
            </div>
            <Nieve semilla={frame} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 + caos * 0.6, mixBlendMode: caos > 0.3 ? 'hard-light' : 'overlay'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: cola, height: 74, overflow: 'hidden', opacity: 0.55, mixBlendMode: 'screen', maskImage: 'linear-gradient(transparent, #000 30%, #000 60%, transparent)'}}><Nieve semilla={frame + 999} style={{width: 2600, height: 420}} /></div>
            <div style={{...osd, left: 62, top: 26}}>PLAY <span style={{fontFamily: F.sora, fontSize: 32}}>▶</span></div>
            <div style={{...osd, right: 62, top: 26}}>{hh}</div>
            <div style={{position: 'absolute', inset: 0, background: rayado, backgroundPositionY: frame % 2 ? 1 : 0}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: '70px / 60px', background: 'linear-gradient(125deg, rgba(255,255,255,.2) 0, rgba(255,255,255,.05) 24%, transparent 25%), radial-gradient(ellipse, transparent 58%, rgba(0,0,0,.62))'}} />
          </div>
        </div>
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(5,0,8,.72))'}} />
    </AbsoluteFill>
  );
};
