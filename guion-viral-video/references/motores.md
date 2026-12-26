# Elegir motor y producir

Remotion es la base y monta el video final. Los otros dos solo hacen clips para escenas concretas.

| Necesidad | Motor |
|---|---|
| Texto animado, íconos, interfaces, montaje, audio | Remotion |
| Ecuaciones, gráficas de funciones, geometría | Manim |
| Diagramas que se transforman paso a paso, código animado | Motion Canvas |

Ante la duda, Remotion. Cada motor extra añade una pieza que revisar.

## Remotion
En `remotion/`:
1. Copia el guion a `src/guion.json`.
2. En `src/escenas.tsx` haz un componente por escena, registrado con su `id`. Quita el reloj de ejemplo. Todo lo importante va dentro de `<Centro>`, en la parte alta; el texto en pantalla lo pone la plantilla abajo.
3. Anima siempre con `useCurrentFrame()`, `interpolate` y `spring`. Las animaciones CSS, `setTimeout` y `Math.random()` fallan al renderizar por fotogramas.
4. Comprueba tipos con `npx tsc -p .`.
5. Revisa fotogramas sueltos antes del render completo: `npx remotion still Revision out/r1.png --frame=60 --scale=0.5`. `Revision` marca en rojo lo que se pierde en vertical.
6. Renderiza: `npm run horizontal`, `npm run vertical`, `npm run miniatura`, `npm run portada`.

Composiciones: `Horizontal`, `Vertical`, `Revision`, `Miniatura`, `PortadaVertical`.

Voz: pon el audio en `public/` y su nombre en `narracion_audio`. Ajusta después los tiempos de las escenas a la voz real.

## Manim
En `manim/`: `.venv/bin/manim render --progress_bar none escena.py Prueba`.
El cuadro mide 14,2 x 8 unidades y la franja central solo 4,5 de ancho. Usa `Text`; `MathTex` necesita LaTeX instalado. Indica `font="..."` para que coincida con el resto.

## Motion Canvas
En `motion-canvas/`: agrega la escena en `src/scenes/`, regístrala en `src/project.ts` y corre `npm run render`. Deja `output/project.mp4`. Los avisos de red al arrancar son del editor y no afectan. El render sin pantalla necesita Playwright con Chromium; sin él, usa `npm run editor` y el botón de render.

## Llevar un clip a Remotion
Copia el MP4 a `remotion/public/` y ponlo en el campo `clip` de la escena. Debe durar al menos lo que la escena, y usar el mismo fondo y los mismos fps. Deja el dibujo entre y=130 y y=600 px (en Manim, por encima de y=-0,5; en Motion Canvas, por encima de y=60): debajo va el texto en pantalla y, si no, se pisan.

## Licencia
Manim y Motion Canvas son de uso libre (MIT). Remotion es gratis para personas y empresas pequeñas; las más grandes necesitan licencia de pago. Si el usuario es una empresa, dile que revise remotion.dev/license.
