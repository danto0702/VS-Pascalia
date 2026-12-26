import React, {useId} from 'react';
import {interpolateColors, random} from 'remotion';

const mezcla = (t: number, a: string, b: string) => interpolateColors(Math.max(0, Math.min(1, t)), [0, 1], [a, b]);

/** Como mezcla, con un tono intermedio: evita el gris verdoso entre azul y dorado. */
const mezcla3 = (t: number, a: string, m: string, b: string) => interpolateColors(Math.max(0, Math.min(1, t)), [0, 0.45, 1], [a, m, b]);
/** Identificador único por copia: dos escenas a la vez no deben compartir degradados. */
const useIdSvg = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/** Parpadeo cada ~2,7 s: 1 abierto, 0 cerrado. */
export const parpadeo = (f: number, fase = 0) => {
  const c = (f + fase) % 82;
  return c < 6 ? Math.abs(c - 3) / 3 : 1;
};

type PropsLuma = {
  x: number; y: number; r: number; f: number;
  /** 0 = azul fría, 1 = dorada. */
  calor: number;
  mira?: [number, number];
  abre?: number;
  feliz?: number;
  brillo?: number;
  ojos?: 'normal' | 'buscando' | 'ninguno';
};

/** Luma: esfera de luz con ojos. Su color cuenta la historia. */
export const Luma: React.FC<PropsLuma> = ({x, y, r, f, calor, mira = [0, 0], abre = 1, feliz = 0, brillo = 1, ojos = 'normal'}) => {
  const id = useIdSvg();
  const claro = mezcla3(calor, '#E4F3FF', '#FFF0FB', '#FFFBEA');
  const medio = mezcla3(calor, '#6DB4FF', '#DDA6F2', '#FFD166');
  const borde = mezcla3(calor, '#2E62E8', '#A663DA', '#F59A3C');
  const halo = mezcla3(calor, '#4C8DFF', '#C58CF5', '#FFBE55');
  const flota = Math.sin(f / 22) * r * 0.06;
  const late = 1 + Math.sin(f / 14) * 0.025;
  const alto = r * 0.36 * abre * parpadeo(f, 40);
  return (
    <g transform={`translate(${x} ${y + flota})`}>
      <defs>
        <radialGradient id={`${id}h`}><stop offset="0.25" stopColor={halo} stopOpacity={0.6 * brillo} /><stop offset="0.6" stopColor={halo} stopOpacity={0.17 * brillo} /><stop offset="1" stopColor={halo} stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}c`} cx="0.38" cy="0.32" r="0.78"><stop offset="0" stopColor={claro} /><stop offset="0.5" stopColor={medio} /><stop offset="1" stopColor={borde} /></radialGradient>
      </defs>
      <circle r={r * 2.9 * late} fill={`url(#${id}h)`} />
      {Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + f / 70;
        const d = r * (1.3 + 0.14 * Math.sin(f / 25 + i * 2));
        return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.92} r={r * (0.022 + 0.016 * (i % 3))} fill={claro} opacity={0.75 * brillo} />;
      })}
      <circle r={r * late} fill={`url(#${id}c)`} />
      <ellipse cx={-r * 0.36} cy={-r * 0.55} rx={r * 0.24} ry={r * 0.13} fill="#fff" opacity={0.6} transform={`rotate(-32 ${-r * 0.36} ${-r * 0.55})`} />
      {ojos === 'normal' ? [-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * r * 0.33 + mira[0] * r * 0.16} ${r * 0.02 + mira[1] * r * 0.16})`}>
          {feliz > 0.5 ? (
            <path d={`M${-r * 0.13} ${r * 0.05} Q0 ${-r * 0.17} ${r * 0.13} ${r * 0.05}`} fill="none" stroke="#1B2559" strokeWidth={r * 0.075} strokeLinecap="round" />
          ) : (
            <>
              <ellipse rx={r * 0.125} ry={Math.max(alto * 0.55, r * 0.02)} fill="#1B2559" />
              {alto > r * 0.15 ? <circle cx={-r * 0.035} cy={-alto * 0.24} r={r * 0.042} fill="#fff" /> : null}
            </>
          )}
        </g>
      )) : null}
      {ojos === 'buscando' ? [-1, 1].map((s) => (
        <rect key={s} x={s * r * 0.33 - r * 0.17 + Math.sin(f / 3) * r * 0.1} y={-r * 0.05} width={r * 0.34} height={r * 0.1} rx={r * 0.05} fill="#1B2559" />
      )) : null}
      {ojos !== 'buscando' ? <>
        {[-1, 1].map((s) => <ellipse key={s} cx={s * r * 0.56 + mira[0] * r * 0.12} cy={r * 0.3 + mira[1] * r * 0.12} rx={r * 0.12} ry={r * 0.07} fill="#FF7A8A" opacity={0.15 + calor * 0.4} />)}
        <path d={`M${-r * 0.1 + mira[0] * r * 0.16} ${r * 0.3 + mira[1] * r * 0.14} q${r * 0.1} ${r * (0.03 + 0.1 * Math.max(calor, feliz))} ${r * 0.2} 0`} fill="none" stroke="#1B2559" strokeWidth={r * 0.045} strokeLinecap="round" />
      </> : null}
    </g>
  );
};

const PIEL = '#E0A47E';
const PELO = '#3A2430';

const Pijama: React.FC<{id: string; d: string}> = ({id, d}) => (
  <>
    <defs>
      <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#E4604E" /><rect width="34" height="11" fill="#F48C6A" /></pattern>
    </defs>
    <path d={d} fill={`url(#${id})`} />
  </>
);

/** Mateo de espaldas; (x, y) es el centro de la cabeza. luz = color del contorno. */
export const MateoEspalda: React.FC<{x: number; y: number; s: number; luz: string; f: number}> = ({x, y, s, luz, f}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 26) * 1.5}) scale(${s})`}>
    <Pijama id="pe" d="M-34 52 C-92 62 -112 110 -118 420 L118 420 C112 110 92 62 34 52 Z" />
    <path d="M-34 52 C-92 62 -112 110 -116 200 M34 52 C92 62 112 110 116 200" fill="none" stroke={luz} strokeWidth="6" opacity="0.75" />
    <rect x="-20" y="38" width="40" height="28" rx="12" fill="#C98962" />
    <circle cx="-61" cy="8" r="14" fill={PIEL} /><circle cx="61" cy="8" r="14" fill={PIEL} />
    <path d="M-60 6 C-68 -62 -30 -82 2 -78 C44 -84 68 -48 60 6 C58 40 34 58 0 56 C-34 58 -58 40 -60 6 Z" fill={PELO} />
    <path d="M-8 -76 C-20 -96 -2 -106 6 -98 C0 -94 4 -86 12 -76 Z" fill={PELO} />
    <path d="M-60 -6 C-62 -62 -30 -80 2 -77 C42 -82 66 -50 60 -6" fill="none" stroke={luz} strokeWidth="6" strokeLinecap="round" opacity="0.85" />
    <path d="M-22 -40 Q-30 -10 -22 24 M12 -46 Q22 -12 14 28" stroke="#54364A" strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
);

/** Mateo de perfil mirando a la derecha. brazo 0..1 lo extiende hacia la luz. */
export const MateoPerfil: React.FC<{x: number; y: number; s: number; luz: string; f: number; brazo?: number; feliz?: number; arriba?: number}> = ({x, y, s, luz, f, brazo = 0, feliz = 0, arriba = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 26) * 1.5}) scale(${s})`}>
    <Pijama id="pp" d="M-26 50 C-74 62 -88 120 -90 210 L70 210 C70 130 58 66 22 50 Z" />
    <path d="M22 50 C58 66 70 130 70 210" fill="none" stroke={luz} strokeWidth="6" opacity="0.85" />
    <g transform={`rotate(${-arriba * 12})`}>
      <rect x="-18" y="36" width="36" height="30" rx="12" fill="#C98962" />
      <path d="M-56 0 C-58 -60 -20 -72 10 -68 C44 -62 56 -36 56 -8 C64 0 70 8 66 14 C62 18 58 17 56 18 C56 44 34 56 8 56 C-34 56 -56 36 -56 0 Z" fill={PIEL} />
      <path d="M56 -30 C58 -20 57 -14 56 -8 C64 0 70 8 66 14 C62 18 58 17 56 18 C54 36 46 48 34 52" fill="none" stroke={luz} strokeWidth="5" opacity="0.9" strokeLinecap="round" />
      <path d="M52 -26 C36 -34 24 -34 10 -28 C0 -14 -6 -6 -8 8 C-14 20 -26 40 -40 46 C-66 26 -72 -30 -48 -60 C-24 -86 36 -88 54 -54 C58 -46 57 -34 52 -26 Z" fill={PELO} />
      <circle cx="-10" cy="12" r="13" fill={PIEL} /><path d="M-13 8 q7 3 3 10" stroke="#B9744E" strokeWidth="3" fill="none" />
      {feliz > 0.5
        ? <path d="M28 2 Q36 -10 44 2" stroke="#2A1A24" strokeWidth="5" fill="none" strokeLinecap="round" />
        : <ellipse cx="37" cy="0" rx="6" ry={Math.max(1.2, 9.5 * parpadeo(f))} fill="#2A1A24" />}
      <path d={feliz > 0.5 ? 'M34 28 Q42 38 54 28' : 'M40 30 Q46 33 53 30'} stroke="#8E4A38" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="20" rx="10" ry="6" fill="#F0766A" opacity="0.45" />
    </g>
    {(() => {
      const mx = 48 + brazo * 92, my = 150 - brazo * 128;
      return (
        <>
          <path d={`M-6 96 Q${28 + brazo * 20} ${138 - brazo * 22} ${mx} ${my}`} stroke="#D2523F" strokeWidth="36" fill="none" strokeLinecap="round" />
          <circle cx={mx + 9} cy={my - 4} r="17" fill={PIEL} stroke={luz} strokeWidth={4 * brazo} />
        </>
      );
    })()}
  </g>
);

/** Mateo de frente. sonrisa 0..1. */
export const MateoFrente: React.FC<{x: number; y: number; s: number; luz: string; f: number; sonrisa: number}> = ({x, y, s, luz, f, sonrisa}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 26) * 1.5}) scale(${s})`}>
    <Pijama id="pf" d="M-34 52 C-92 62 -112 110 -118 420 L118 420 C112 110 92 62 34 52 Z" />
    <path d="M-24 54 Q0 82 24 54" fill="#C98962" stroke="#F6C39A" strokeWidth="6" />
    <circle cx="-61" cy="8" r="14" fill={PIEL} /><circle cx="61" cy="8" r="14" fill={PIEL} />
    <path d="M-60 -4 C-60 -60 60 -60 60 -4 C62 38 36 62 0 62 C-36 62 -62 38 -60 -4 Z" fill={PIEL} />
    <path d="M-62 2 C-74 -62 -34 -86 2 -80 C44 -88 74 -56 62 2 C56 -16 48 -28 38 -36 C22 -24 6 -26 -4 -38 C-16 -22 -40 -22 -48 -26 C-56 -18 -60 -8 -62 2 Z" fill={PELO} />
    <path d="M-8 -78 C-20 -98 -2 -108 6 -100 C0 -96 4 -88 12 -78 Z" fill={PELO} />
    <path d="M63 -2 C73 -56 44 -87 4 -81" fill="none" stroke={luz} strokeWidth="6" opacity="0.8" strokeLinecap="round" />
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(${k * 25} 4)`}>
        <ellipse rx="8.5" ry={Math.max(1.5, 12 * parpadeo(f, 20))} fill="#2A1A24" />
        {parpadeo(f, 20) > 0.6 ? <><circle cx="-3" cy="-4.5" r="3.4" fill="#fff" /><circle cx="3" cy="4" r="1.7" fill="#FFE3A3" /></> : null}
        <path d="M-9 -20 Q0 -25 9 -20" stroke={PELO} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <ellipse cx={k * 14} cy="22" rx="11" ry="7" fill="#F0766A" opacity={0.3 + sonrisa * 0.3} />
      </g>
    ))}
    <path d="M-3 16 q3 4 6 0" stroke="#B9744E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d={`M${-10 - sonrisa * 11} ${33 - sonrisa * 3} Q0 ${35 + sonrisa * 22} ${10 + sonrisa * 11} ${33 - sonrisa * 3} Z`} fill={sonrisa > 0.4 ? '#7E2F33' : 'none'} stroke="#8E4A38" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
    {sonrisa > 0.6 ? <path d="M-15 32 Q0 36 15 32 L12 37 Q0 41 -12 37 Z" fill="#fff" /> : null}
  </g>
);

const Estrellas: React.FC<{f: number; n: number; w: number; h: number; semilla: string; op: number}> = ({f, n, w, h, semilla, op}) => (
  <g opacity={op}>
    {Array.from({length: n}, (_, i) => (
      <circle key={i} cx={random(`${semilla}x${i}`) * w} cy={random(`${semilla}y${i}`) * h} r={1.5 + random(`${semilla}r${i}`) * 2.6} fill="#fff" opacity={0.45 + 0.45 * Math.sin(f / 12 + i * 1.7)} />
    ))}
  </g>
);
export {Estrellas};

/** Manta de la cama. Se dibuja otra vez delante de Mateo para que quede arropado. */
export const Manta: React.FC<{dia: number; oscuro?: number}> = ({dia, oscuro = 0}) => {
  const id = useIdSvg();
  const forma = 'M280 690 Q960 630 1640 690 L1700 1300 H220 Z';
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mezcla(dia, '#26348A', '#7C4A8C')} /><stop offset="1" stopColor={mezcla(dia, '#101845', '#47285E')} /></linearGradient></defs>
      <path d={forma} fill={`url(#${id})`} />
      <path d="M280 690 Q960 630 1640 690 L1644 730 Q960 672 276 730 Z" fill={mezcla(dia, '#4358B8', '#F2B79A')} />
      <path d={forma} fill="#050820" opacity={oscuro} />
    </g>
  );
};

/** El cuarto. dia: 0 noche, 1 amanecer. luna: 0..1 posición en la ventana. */
export const Cuarto: React.FC<{f: number; dia: number; luna?: number; cama?: boolean; oscuro?: number}> = ({f, dia, luna = 0.45, cama = true, oscuro = 0}) => {
  const id = useIdSvg();
  const pared = mezcla(dia, '#18245C', '#E9A987');
  const pared2 = mezcla(dia, '#0D1640', '#C9788A');
  const madera = mezcla(dia, '#101A48', '#A85F6B');
  const objeto = mezcla(dia, '#2B3A80', '#F6CFA6');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}cp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pared2} /><stop offset="1" stopColor={pared} /></linearGradient>
        <linearGradient id={`${id}cc`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mezcla(dia, '#070C2A', '#F9B072')} /><stop offset="1" stopColor={mezcla(dia, '#23347F', '#FFE6A8')} /></linearGradient>
        <clipPath id={`${id}cv`}><rect x="0" y="0" width="360" height="420" rx="18" /></clipPath>
      </defs>
      <rect x="-200" y="-200" width="2320" height="1480" fill={`url(#${id}cp)`} />
      {/* Izquierda: ventana. Queda fuera del recorte vertical. */}
      <g transform="translate(170 150)">
        <g clipPath={`url(#${id}cv)`}>
          <rect width="360" height="420" fill={`url(#${id}cc)`} />
          <Estrellas f={f} n={34} w={360} h={330} semilla="v" op={1 - dia} />
          <g opacity={1 - dia} transform={`translate(${-60 + luna * 480} ${190 - Math.sin(luna * Math.PI) * 110})`}><circle r="38" fill="#FFF3CF" /><circle cx="15" cy="-9" r="31" fill="#0E1746" /></g>
          <circle cx="190" cy={470 - dia * 170} r="64" fill="#FFF1B8" opacity={dia} />
          <path d="M0 420 V330 h50 v-40 h60 v60 h45 v-90 h70 v70 h50 v-40 h50 v130 Z" fill={mezcla(dia, '#0A1138', '#B4687C')} />
        </g>
        <path d="M180 0 V420 M0 210 H360" stroke={objeto} strokeWidth="12" />
        <rect width="360" height="420" rx="18" fill="none" stroke={objeto} strokeWidth="18" />
        <path d={`M-40 -30 H20 Q${40 + Math.sin(f / 40) * 8} 220 -10 470 H-60 Z`} fill={mezcla(dia, '#33408F', '#F2B79A')} />
        <path d={`M400 -30 H340 Q${320 + Math.sin(f / 40) * 8} 220 370 470 H420 Z`} fill={mezcla(dia, '#33408F', '#F2B79A')} />
      </g>
      {/* Derecha: repisas con juguetes. */}
      <g transform="translate(1360 210)">
        {[0, 210].map((y, k) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <rect y="130" width="400" height="16" rx="8" fill={objeto} />
            {k === 0 ? (<>
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24 + i * 34} y={40 + (i % 3) * 12} width="27" height={90 - (i % 3) * 12} rx="4" fill={mezcla(dia, ['#4256B4', '#6A4FA8', '#35509E', '#8A5CA8', '#4B66C4'][i], ['#E4604E', '#F6C667', '#7C9CC9', '#F48C6A', '#8A5CA8'][i])} />)}
              <g transform="translate(290 82)"><circle r="44" fill={mezcla(dia, '#3E6FC0', '#7FB7C9')} /><path d="M-30 -20 q20 -18 34 0 q4 20 -14 22 q-18 0 -20 -22 M8 14 q20 -6 24 8 q-8 16 -20 10 Z" fill={mezcla(dia, '#5FA08C', '#8CC28A')} /><path d="M-20 48 h40" stroke={objeto} strokeWidth="10" strokeLinecap="round" /></g>
            </>) : (<>
              <g transform="translate(90 70)"><path d="M0 -60 Q34 -20 22 40 H-22 Q-34 -20 0 -60" fill={mezcla(dia, '#7084D6', '#FFF1DC')} /><path d="M-22 20 L-44 58 H-14 Z M22 20 L44 58 H14 Z" fill={mezcla(dia, '#8A4C9C', '#E4604E')} /><circle cy="-10" r="11" fill={mezcla(dia, '#2C3E8C', '#7FB7C9')} /></g>
              <g transform="translate(280 78)"><circle r="42" cy="8" fill={mezcla(dia, '#7A5AA0', '#C98A5E')} /><circle cx="-28" cy="-34" r="16" fill={mezcla(dia, '#7A5AA0', '#C98A5E')} /><circle cx="28" cy="-34" r="16" fill={mezcla(dia, '#7A5AA0', '#C98A5E')} /><circle cx="-13" cy="0" r="5" fill="#1B1430" /><circle cx="13" cy="0" r="5" fill="#1B1430" /><ellipse cy="17" rx="13" ry="9" fill={mezcla(dia, '#A58AC4', '#F2D2AC')} /></g>
            </>)}
          </g>
        ))}
      </g>
      {/* Luz del sol entrando en diagonal. */}
      <path d="M200 180 L520 180 L1500 1080 L820 1080 Z" fill="#FFE6A8" opacity={dia * 0.2} />
      {cama ? (<g>
        <rect x="330" y="560" width="1260" height="170" rx="60" fill={madera} />
        <rect x="430" y="610" width="230" height="90" rx="40" fill={mezcla(dia, '#5365B8', '#FFF1DC')} />
        <Manta dia={dia} />
      </g>) : null}
      <rect x="-200" y="-200" width="2320" height="1480" fill="#050820" opacity={oscuro} />
    </g>
  );
};

/** Signo de interrogación hecho de puntos de luz, centrado en (x, y). */
export const Interrogacion: React.FC<{x: number; y: number; s: number; f: number; color: string; op?: number}> = ({x, y, s, f, color, op = 1}) => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 15; i++) {
    const a = Math.PI * (1.08 + (i / 15) * 1.32);
    pts.push([Math.cos(a) * 30, -34 + Math.sin(a) * 30]);
  }
  for (let i = 1; i <= 5; i++) pts.push([9 - i * 1.8, -8 + i * 5.5]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {pts.map(([px, py], i) => <circle key={i} cx={px + Math.sin(f / 9 + i) * 1.1} cy={py + Math.cos(f / 11 + i * 2) * 1.1} r={4.6 + Math.sin(f / 6 + i) * 0.8} fill={color} />)}
      <circle cy="42" r="8" fill={color} />
      <circle cy="-8" r="62" fill={color} opacity="0.13" />
    </g>
  );
};
