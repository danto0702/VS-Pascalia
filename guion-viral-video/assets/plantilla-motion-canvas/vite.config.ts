import {defineConfig} from 'vite';
import * as mc from '@motion-canvas/vite-plugin';
import * as ff from '@motion-canvas/ffmpeg';

// Ambos paquetes son CommonJS: según el cargador, la función llega anidada en default.
const fn = (m: any) => (typeof m.default === 'function' ? m.default : m.default.default);
export default defineConfig({plugins: [fn(mc)(), fn(ff)()]});
