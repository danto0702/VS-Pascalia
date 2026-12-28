import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import type {PropsEstilo, Tono, TonoBase} from '../nucleo/tipos';
import {F, ajustar} from '../fuente';
import {figuraDe, trama, tramaTexto} from '../nucleo/figuras';
import {tono} from '../nucleo/dibujo';
import {azar, conUnidad, lim, mezcla, rampa, useLienzo} from '../nucleo/tiempo';

type Cubo = {x: number; y: number; z: number; c: string};
const COL: Record<TonoBase, string> = {a: '#ffb21a', b: '#35b36b', c: '#fff2c9', d: '#5b3aa8', e: '#ff5a36'};
const R = 13;
const alturaIsla = (x: number, z: number) => { const d = Math.hypot(x, z * 1.25); return d < R + (azar(x * 57 + z, 3) - 0.5) * 2.2; };

/** Isla, árboles y agua: cubos que no cambian. */
const isla = (): Cubo[] => {
  const r: Cubo[] = [];
  for (let x = -R - 2; x <= R + 2; x++) for (let z = -R; z <= R; z++) {
    if (!alturaIsla(x, z)) continue;
    const d = Math.hypot(x, z * 1.25), agua = Math.hypot(x - 7.5, (z - 4.5) * 1.3) < 3.2, senda = Math.abs(z - 2.6 - Math.sin(x / 4)) < 1.1;
    const q = azar(x * 31 + z * 7, 8);
    r.push({x, y: agua ? -0.18 : 0, z, c: agua ? (q > 0.5 ? '#3fb4f0' : '#5cc6f7') : senda ? (q > 0.5 ? '#f0d79a' : '#e6c987') : q > 0.66 ? '#8edb4a' : q > 0.33 ? '#7fd042' : '#9ae456'});
    const hondo = Math.floor((1 - d / R) * 7 + q * 2);
    for (let y = 1; y <= hondo + 1; y++) if (y <= 2 || !alturaIsla(x + 2, z) || d > R * 0.35 || y > hondo - 2) r.push({x, y: -y, z, c: y < 2 ? '#c98f58' : y < 4 ? (q > 0.5 ? '#a96b43' : '#96593a') : q > 0.5 ? '#4b3f8f' : '#3b3178'});
  }
  const arbol = (x: number, z: number, h: number) => {
    for (let y = 1; y <= h; y++) r.push({x, y, z, c: '#8a5230'});
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let y = 0; y < 3; y++) if (!(y === 2 && (a || b) && azar(a * 3 + b + x, 2) > 0.4)) r.push({x: x + a, y: h + 1 + y, z: z + b, c: azar(a * 9 + b * 3 + y + x, 6) > 0.5 ? '#2fa65a' : '#259150'});
  };
  arbol(-10, -3, 2); arbol(-11, 2, 2); arbol(10, -3, 3); arbol(-5, -7, 3); arbol(6, -7, 2);
  return r;
};

const Cubos: React.FC<{cubos: Cubo[]; tam: number; brillo?: boolean; pose?: (i: number, m: THREE.Object3D) => void; colores: string[]}> = ({cubos, tam, brillo, pose, colores}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const o = useMemo(() => new THREE.Object3D(), []);
  useLayoutEffect(() => {
    const m = ref.current!;
    const c = new THREE.Color();
    cubos.forEach((q, i) => {
      o.position.set(q.x, q.y, q.z); o.rotation.set(0, 0, 0); o.scale.setScalar(1);
      pose?.(i, o);
      o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(colores[i]));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, cubos.length]} castShadow receiveShadow frustumCulled={false}>
      <boxGeometry args={[tam, tam, tam]} />{brillo ? <meshBasicMaterial toneMapped={false} /> : <meshStandardMaterial roughness={0.75} />}
    </instancedMesh>
  );
};

const Camara: React.FC<{ang: number; dist: number; alto: number; mira: number}> = ({ang, dist, alto, mira}) => {
  const cam = useThree((s) => s.camera);
  useLayoutEffect(() => { cam.position.set(Math.sin(ang) * dist, alto, Math.cos(ang) * dist); cam.lookAt(0, mira, 0); cam.updateProjectionMatrix(); });
  return null;
};

export const MundoDeVoxeles: React.FC<PropsEstilo> = ({titulo = '', dato, elementos = [], paleta}) => {
  const {frame, width, height, W, H, v, t} = useLienzo();
  const base = useMemo(isla, []);
  const col = {...COL, ...paleta} as Record<TonoBase, string>;
  const cifra = dato ? conUnidad(dato.valor, dato.unidad) : '';
  // Cada forma es una nube de cubos; todas comparten los mismos cubos.
  const formas = useMemo(() => {
    const N = 26, paso = 0.62;
    const f: Cubo[][] = elementos.map((e) => {
      const g = trama(figuraDe(e), N), r: Cubo[] = [];
      g.forEach((q, i) => { if (q) for (let z = 0; z < 3; z++) r.push({x: ((i % N) - N / 2 + 0.5) * paso, y: (N * 0.93 - Math.floor(i / N)) * paso + 0.6, z: (z - 1) * paso - 2.4, c: tono(col, q as Tono)}); });
      return r;
    });
    if (dato) {
      const g = tramaTexto(cifra, F.anton, 19), p = Math.min(0.75, (v ? 17.5 : 24) / g.ancho), r: Cubo[] = [];
      g.celdas.forEach((on, i) => { if (on) { const y = g.alto - Math.floor(i / g.ancho); for (let z = 0; z < 4; z++) r.push({x: ((i % g.ancho) - g.ancho / 2 + 0.5) * p, y: y * p + 2.6, z: z * p + 1.6, c: z < 3 ? '#e0452f' : y > 12 ? '#ffd83d' : y > 7 ? '#ffb31f' : '#ff8a2a'}); } });
      // La cifra usa cubos algo distintos; se marca su escala para igualarlos.
      (r as Cubo[] & {k?: number}).k = p / 0.6;
      f.push(r);
    }
    return f;
  }, [elementos, cifra, v]);
  const total = Math.max(...formas.map((f) => f.length)), n = formas.length, dur = 120 / n;
  const i = Math.min(n - 1, Math.floor(t / dur)), l = t - i * dur;
  // Primeros cuadros: la figura termina de armarse. Después, cada cambio es un estallido.
  const arma = i === 0 ? mezcla(0.8, 1, rampa(t, 0, 12)) : 1;
  const cambio = i < n - 1 ? lim((l - dur * 0.6) / (dur * 0.4)) : 0;
  const A = formas[i], B = formas[Math.min(n - 1, i + 1)];
  const kA = (A as {k?: number}).k ?? 1, kB = (B as {k?: number}).k ?? 1;
  const pool = useMemo(() => Array.from({length: total}, (_, q) => ({x: 0, y: 0, z: 0, c: String(q)})), [total]);
  const ca = (q: number) => A[Math.floor((q * A.length) / total)], cb = (q: number) => B[Math.floor((q * B.length) / total)];
  const mz = (q: number) => rampa(cambio, azar(q, 41) * 0.35, 0.65 + azar(q, 41) * 0.35);
  const pose = (q: number, o: THREE.Object3D) => {
    const a = ca(q), b = cb(q), m = mz(q), aire = Math.sin(m * Math.PI);
    const ang = azar(q, 42) * 6.28, lejos = 3 + azar(q, 43) * 8;
    const caida = lim(1 - (arma - azar(q, 44) * 0.8) * 5) * (i === 0 ? 1 : 0);
    o.position.set(
      mezcla(a.x, b.x, m) + Math.cos(ang) * lejos * aire,
      mezcla(a.y, b.y, m) + aire * (2 + azar(q, 45) * 8) + caida * 9 + Math.sin(frame / 14) * 0.12,
      mezcla(a.z, b.z, m) + Math.sin(ang) * lejos * aire * 0.9 + aire * 3);
    o.rotation.set(aire * azar(q, 46) * 9, aire * azar(q, 47) * 9, 0);
    o.scale.setScalar(mezcla(kA, kB, m) * (1 - caida * 0.4));
  };
  const colores = pool.map((_, q) => (mz(q) < 0.5 ? ca(q).c : cb(q).c));
  const colBase = useMemo(() => base.map((q) => q.c), [base]);
  // Personaje: ocho cubos que brincan cuando algo se arma.
  const brinca = Math.abs(Math.sin(frame / 6)) * (cambio > 0 ? 1.7 : 0.35);
  const muñeco = useMemo<Cubo[]>(() => [
    ...[-0.5, 0.5].map((x) => ({x, y: 0.9, z: 0, c: '#2350b8'})), ...[-0.5, 0.5].flatMap((x) => [{x, y: 1.8, z: 0, c: '#3f8bff'}, {x, y: 2.7, z: 0, c: '#ffe0bd'}, {x, y: 3.35, z: 0, c: '#5b3aa8'}]),
    {x: -1.3, y: 1.9, z: 0, c: '#ffe0bd'}, {x: 1.3, y: 1.9, z: 0, c: '#ffe0bd'},
  ], []);
  const ojos = useMemo<Cubo[]>(() => [-0.42, 0.42].map((x) => ({x, y: 2.62, z: 0.46, c: '#1d1233'})), []);
  const nubes = useMemo<Cubo[]>(() => [[-13, 13, -8], [12, 17, -10], [-4, 21, -14], [15, 7, -12]].flatMap(([x, y, z], k) => Array.from({length: 9}, (_, q) => ({x: x + (q % 5) * 1.3, y: y + (q > 4 ? 1.1 : 0), z: z + (azar(q, k) > 0.5 ? 1 : 0), c: '#ffffff'}))), []);
  const confeti = useMemo<Cubo[]>(() => Array.from({length: 170}, (_, k) => ({x: (azar(k, 51) - 0.5) * 26, y: 0, z: (azar(k, 52) - 0.5) * 14 + 3, c: ['#ff5a36', '#ffd83d', '#4fc3ff', '#7fd042', '#b07bff'][k % 5]})), []);
  const fiesta = dato && i === n - 1 ? l : -1;
  const ang = -0.42 + t * 0.0052;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2f6fc4, #7cc3f0 45%, #c6ecfb)'}}>
      <ThreeCanvas width={width} height={height} shadows camera={{fov: 30, near: 1, far: 200}} gl={{antialias: true}}>
        <Camara ang={ang} dist={v ? 73 - rampa(t, 0, 120) * 5 : 48 - rampa(t, 0, 120) * 3} alto={v ? 24 : 17} mira={v ? 6.4 : 5.6} />
        <hemisphereLight args={['#dff3ff', '#8a7a9a', 1.5]} />
        <directionalLight position={[-14, 26, 20]} intensity={3} color="#fff1d6" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.04}>
          <orthographicCamera attach="shadow-camera" args={[-24, 24, 24, -24, 1, 90]} />
        </directionalLight>
        <Cubos cubos={base} tam={0.985} colores={colBase} />
        <Cubos cubos={pool} tam={0.6} colores={colores} pose={pose} />
        <Cubos cubos={muñeco} tam={0.9} colores={muñeco.map((q) => q.c)} pose={(q, o) => { o.position.x -= v ? 6.5 : 8; o.position.y += brinca - 0.1; o.position.z += 6.4; if (q >= 8) o.position.y += cambio > 0 ? 1.2 : 0; }} />
        <Cubos cubos={ojos} tam={0.26} colores={ojos.map((q) => q.c)} pose={(_, o) => { o.position.x -= v ? 6.5 : 8; o.position.y += brinca - 0.1; o.position.z += 6.4; }} />
        <Cubos brillo cubos={nubes} tam={1.28} colores={nubes.map((q) => q.c)} pose={(_, o) => { o.position.x += Math.sin(frame / 90) * 1.5 + t * 0.015; }} />
        {fiesta >= 0 ? <Cubos brillo cubos={confeti} tam={0.32} colores={confeti.map((q) => q.c)} pose={(q, o) => { const s = fiesta - azar(q, 53) * 5; o.position.y = 3 + s * (0.9 + azar(q, 54) * 0.7) - s * s * 0.021; o.position.x *= lim(s / 14, 0, 1.2); o.rotation.set(s * 0.3 * azar(q, 55), s * 0.25, 0); o.scale.setScalar(s > 0 ? 1 : 0); }} /> : null}
      </ThreeCanvas>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <g textAnchor="middle" fontFamily={F.sora} fontWeight={800} fill="#fff" stroke="#173a73" strokeLinejoin="round" style={{paintOrder: 'stroke'}}>
          <text y={v ? -560 : -385} fontSize={ajustar(titulo, F.sora, 860, v ? 92 : 70, 800)} strokeWidth={16}>{titulo}</text>
          <text y={v ? 560 : 445} fontSize={v ? 66 : 52} strokeWidth={13} opacity={1 - lim(cambio * 3)}>{i < elementos.length ? elementos[i].nombre : dato?.etiqueta}</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
