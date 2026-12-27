import {continueRender, delayRender} from 'remotion';
import latin from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2';

export const FUENTE = 'Sora Local';

// Fuente empaquetada: no depende de Google Fonts ni de la red al renderizar.
const espera = delayRender('Cargando fuente');
new FontFace(FUENTE, `url(${latin})`, {weight: '100 800'})
  .load()
  .then((f) => {
    document.fonts.add(f);
    // Dos fotogramas de margen: sin ellos la primera captura puede salir con otra letra.
    requestAnimationFrame(() => requestAnimationFrame(() => continueRender(espera)));
  });
