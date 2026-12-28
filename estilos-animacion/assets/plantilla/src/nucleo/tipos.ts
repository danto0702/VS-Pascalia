import type React from 'react';

export type Dato = {valor: number; unidad?: string; etiqueta?: string};
export type Elemento = {
  nombre: string;
  /** Clave de `figuras.ts`. */
  icono?: string;
  /** Figura propia: capas en un lienzo de 100x100. Tiene prioridad sobre `icono`. */
  figura?: Figura;
  valor?: number;
};
export type PropsEstilo = {
  titulo?: string;
  dato?: Dato;
  elementos?: Elemento[];
  /** Frases cortas para los estilos con texto. *Asteriscos* = palabra clave. */
  lineas?: string[];
  paleta?: Partial<Paleta>;
  semilla?: string;
};
/** Los tonos de las figuras; `f` es el mismo `a`, más oscuro, y se calcula solo. Cada estilo los traduce a sus propios colores. */
export type Tono = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
export type TonoBase = Exclude<Tono, 'f'>;
export type Paleta = Record<TonoBase, string> & {fondo: string; fondo2: string; tinta: string};
export type Capa = {d: string; t: Tono; /** Si existe, la capa es un trazo de ese grosor. */ s?: number};
export type Figura = {capas: Capa[]; /** Contorno de un solo trazo, de izquierda a derecha. */ linea: string};
export type Estilo = {
  id: number;
  clave: string;
  nombre: string;
  grupo: 'A' | 'B' | 'C' | 'D' | 'E';
  familia: string;
  Componente: React.FC<PropsEstilo>;
};
