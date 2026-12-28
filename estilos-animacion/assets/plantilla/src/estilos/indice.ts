import type {Estilo, PropsEstilo} from '../nucleo/tipos';
import {MundoDeVoxeles} from './001-mundo-de-voxeles';
import {GrabadoJapones} from './005-grabado-japones';
import {Rpg16Bits} from './006-rpg-16-bits';
import {PapelRecortado} from './007-papel-recortado';
import {ChatDeCelular} from './023-chat-de-celular';
import {LineaContinua} from './027-linea-continua';
import {TextoCinetico} from './028-texto-cinetico';
import {Neon} from './085-neon';
import {VhsYGlitch} from './103-vhs-y-glitch';

/** Todo estilo nuevo se registra aquí: la composición sale sola con su `clave`. */
export const ESTILOS: Estilo[] = [
  {id: 1, clave: 'mundo-de-voxeles', nombre: 'Mundo de vóxeles', grupo: 'A', familia: '3', Componente: MundoDeVoxeles},
  {id: 5, clave: 'grabado-japones', nombre: 'Grabado japonés', grupo: 'A', familia: 'V, P', Componente: GrabadoJapones},
  {id: 6, clave: 'rpg-16-bits', nombre: 'RPG de 16 bits', grupo: 'A', familia: 'X', Componente: Rpg16Bits},
  {id: 7, clave: 'papel-recortado', nombre: 'Papel recortado', grupo: 'A', familia: 'P', Componente: PapelRecortado},
  {id: 23, clave: 'chat-de-celular', nombre: 'Chat de celular', grupo: 'A', familia: 'U', Componente: ChatDeCelular},
  {id: 27, clave: 'linea-continua', nombre: 'Línea continua', grupo: 'B', familia: 'T', Componente: LineaContinua},
  {id: 28, clave: 'texto-cinetico', nombre: 'Texto cinético', grupo: 'B', familia: 'D', Componente: TextoCinetico},
  {id: 85, clave: 'neon', nombre: 'Neón', grupo: 'D', familia: 'L', Componente: Neon},
  {id: 103, clave: 'vhs-y-glitch', nombre: 'VHS y glitch', grupo: 'E', familia: 'F', Componente: VhsYGlitch},
];

/** Contenido de ejemplo. Es aritmética pura (1.000 x 365), así que no necesita fuente. */
export const EJEMPLO: PropsEstilo = {
  titulo: 'Guarda $1.000 al día',
  dato: {valor: 365000, unidad: '$', etiqueta: 'en un año'},
  elementos: [{nombre: 'Guardas', icono: 'moneda'}, {nombre: 'Juntas', icono: 'alcancia'}, {nombre: 'Crece', icono: 'planta'}],
  lineas: ['¿Y si guardas *$1.000* al día?', 'Eso no es *nada*', 'En un año son *$365.000*'],
};
