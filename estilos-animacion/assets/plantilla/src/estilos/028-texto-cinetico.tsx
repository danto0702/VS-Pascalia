import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import type {PropsEstilo} from '../nucleo/tipos';
import {F, medir} from '../fuente';
import {figuraDe} from '../nucleo/figuras';
import {Dibujo, Escena} from '../nucleo/dibujo';
import {lim, mezcla, rampa, sinMarcas, trozos, useLienzo} from '../nucleo/tiempo';

const FONDOS: [string, string, string][] = [['#d9ff1f', '#0d0d0d', '#ff3d2e'], ['#0d0d0d', '#f4f1ea', '#d9ff1f'], ['#ff4b33', '#0d0d0d', '#fff6e8'], ['#f4f1ea', '#0d0d0d', '#ff3d2e'], ['#3b35ff', '#ffffff', '#d9ff1f']];
const golpe = Easing.bezier(0.12, 0.9, 0.2, 1);
type Fila = {txt: string; chica: boolean; clave: boolean};

/** Agrupa: las palabras cortas van en cursiva pequeña y las demás ocupan todo el ancho. */
const filas = (linea: string): Fila[] => {
  const r: Fila[] = [];
  trozos(linea).forEach(({x, clave}) => x.trim().split(/\s+/).filter(Boolean).forEach((p) => {
    const chica = !clave && p.replace(/[^\p{L}\p{N}]/gu, '').length <= 3;
    const u = r[r.length - 1];
    if (chica && u?.chica) u.txt += ` ${p}`; else r.push({txt: p, chica, clave});
  }));
  return r;
};

export const TextoCinetico: React.FC<PropsEstilo> = ({lineas = [], elementos = []}) => {
  const {frame, W, H, v, t} = useLienzo();
  const n = Math.max(1, lineas.length), dur = 120 / n;
  const ancho = v ? 880 : 1420, altoMax = v ? 1150 : 640;
  const bloque = (i: number) => {
    const [fondo, tinta, vivo] = FONDOS[i % FONDOS.length];
    const l = t - i * dur, fs = filas(lineas[i]);
    let alturas = fs.map((f) => f.chica ? 120 : Math.min(ancho / medir(f.txt.toUpperCase(), F.anton), v ? 620 : 520));
    const suma = alturas.reduce((a, b) => a + b * 0.96, 0), k = Math.min(1, altoMax / suma);
    alturas = alturas.map((a) => a * k);
    // Cada palabra entra a su golpe; las anteriores se comprimen para hacerle sitio.
    const paso = Math.min(5, (dur * 0.45) / fs.length);
    const p = fs.map((_, j) => i === 0 && j <= 1 ? 1 : golpe(lim((l - 1.5 - j * paso) / 6)));
    const total = alturas.reduce((a, h, j) => a + h * 0.96 * p[j], 0);
    let y = -total / 2;
    const deriva = 1 + l * 0.0014;
    const e = elementos[i % Math.max(1, elementos.length)];
    return (
      <AbsoluteFill style={{background: fondo}}>
        <Escena>
          {e ? (
            <g transform={`translate(${v ? 265 : 640} ${v ? 690 : 370}) rotate(${-14 + l * 0.7}) scale(${0.9 + 0.1 * golpe(lim(l / 10))})`} opacity={0.96}>
              <Dibujo f={figuraDe(e)} tam={v ? 400 : 380} y={120} pal={{a: vivo, b: vivo, c: fondo, d: tinta, e: fondo}} contorno={tinta} grosor={3} />
            </g>
          ) : null}
          <g transform={`translate(0 ${v ? -110 : -70}) scale(${deriva})`}>
            {fs.map((f, j) => {
              const h = alturas[j], q = p[j];
              y += h * 0.96 * q;
              const estira = mezcla(2.1, 1, q), base = y - h * 0.09 * q;
              if (f.chica) return <text key={j} x={-ancho / 2 + 8} y={base - 6} opacity={lim(q * 2)} fontFamily={F.serif} fontStyle="italic" fontSize={h * 1.15} fill={tinta}>{f.txt}</text>;
              const w = medir(f.txt.toUpperCase(), F.anton) * h;
              const alCentro = w < ancho * 0.75 && !v ? -ancho / 2 + 4 : -w / 2;
              return (
                <g key={j} transform={`translate(${alCentro} ${base}) scale(1 ${q * estira})`} opacity={q > 0.02 ? 1 : 0}>
                  <text fontFamily={F.anton} fontSize={h} fill={f.clave ? vivo : tinta} stroke={f.clave ? tinta : 'none'} strokeWidth={f.clave ? h * 0.012 : 0} style={{paintOrder: 'stroke'}}>{f.txt.toUpperCase()}</text>
                </g>
              );
            })}
          </g>
          <g fontFamily={F.sora} fontWeight={600} fontSize={24} fill={tinta}>
            <rect x={-W / 2 + 60} y={H / 2 - 104} width={90} height={4} />
            <text x={-W / 2 + 60} y={H / 2 - 62}>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</text>
          </g>
        </Escena>
      </AbsoluteFill>
    );
  };
  const i = Math.min(n - 1, Math.floor(t / dur));
  // El fondo nuevo empuja al anterior, alternando dirección.
  const entra = i === 0 ? 1 : golpe(lim((t - i * dur) / 7));
  const eje = i % 2 ? 'Y' : 'X';
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}} data-lineas={sinMarcas(lineas[i] ?? '')} data-f={frame}>
      {i > 0 && entra < 1 ? <AbsoluteFill style={{transform: `translate${eje}(${-entra * 100}%)`}}>{bloque(i - 1)}</AbsoluteFill> : null}
      <AbsoluteFill style={{transform: `translate${eje}(${(1 - entra) * 100}%)`}}>{bloque(i)}</AbsoluteFill>
    </AbsoluteFill>
  );
};
