export type Camara = 'fija' | 'acercar' | 'alejar' | 'paneo-izquierda' | 'paneo-derecha' | 'golpe';
export type Transicion = 'corte' | 'fundido' | 'barrido' | 'destello';

export type Escena = {
  id: string;
  nombre: string;
  inicio: number;
  fin: number;
  narracion: string;
  texto_pantalla: string;
  enfasis?: string;
  /** Segundo de la escena en que aparece el texto, para no adelantar el desenlace. */
  texto_desde?: number;
  /** Segundo de la escena en que se retira el texto. */
  texto_hasta?: number;
  /** Segundo de la escena en que se dice cada palabra clave. Lo calcula voz/montar.py. */
  marcas?: Record<string, number>;
  visual: string;
  ambiente_lateral: string;
  camara: {movimiento: Camara; plano: string};
  iluminacion: {descripcion: string; color: string; posicion: 'arriba' | 'abajo' | 'centro' | 'izquierda' | 'derecha'};
  transicion: Transicion;
  sonido: string;
  motor: 'remotion' | 'manim' | 'motion-canvas';
  /** Archivo dentro de public/, p. ej. "e03-manim.mp4". */
  clip?: string | null;
};

export type Guion = {
  titulo: string;
  tema: string;
  nicho: string;
  publico: string;
  objetivo: string;
  plataformas: string[];
  duracion_s: number;
  fps: number;
  narracion_audio?: string | null;
  estilo: {fondo: string; fondo2: string; acento: string; texto: string; ambientacion: string};
  escenas: Escena[];
  miniatura: {texto: string; enfasis?: string; concepto: string; emocion: string};
  llamada_accion: string;
};
