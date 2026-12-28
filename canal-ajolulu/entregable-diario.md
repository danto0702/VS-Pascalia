# Entregable diario de Ajolulu

1. Video horizontal de 10 minutos para YouTube.
2. Subtítulos.
3. Cuatro videos verticales para Reels y Shorts: un resumen y tres cortes del horizontal.
4. Título y descripción de cada uno de los cinco videos.
5. Miniatura de cada uno de los cinco videos.

Voces: siempre las actuales (Ajolulu: Puck; Tinto: Orus). Publicación: skill `publicar-redes-n8n`, con aprobación previa.

En la descripción de todos los Shorts va siempre: «El video completo está en el canal 👆». En las otras redes: «en el canal de YouTube de Ajolulu».

## Carpetas en Drive

Cada publicación tiene su carpeta y, dentro, cada video tiene la suya con todo lo necesario:

    02 - Tema (video largo)/
      1 - Video largo/        video-horizontal.mp4, miniatura, subtítulos y textos
      2 - Corto 1 - Nombre/   video vertical, miniatura y «Texto de la publicación»
      3 - Corto 2 - Nombre/
      4 - Corto 3 - Nombre/
      5 - Corto 4 - Nombre/

No se dejan videos sueltos en la carpeta principal.

## Miniaturas

Cada video lleva la suya, en su carpeta: `miniatura-horizontal.jpg` (1920x1080) o `miniatura.jpg` (1080x1920), de menos de 2 MB. La miniatura debe mostrar con claridad de qué trata el video: el tema va escrito, es la palabra más grande, y el dibujo lo muestra (si hace falta, con una flecha). Hasta seis palabras con gancho, sin copiar el título completo. En las verticales, todo lo importante va entre los pixeles 250 y 1670 de alto. Modelo: `Miniatura.tsx` y `MiniCorto.tsx` (resumen) en `videos/ajolulu-04-ojeras/remotion/src/`.

## Horario diario (hora de Colombia)

Son 5 videos por día: 1 horizontal y 4 verticales.

- 11:00 a. m. Video largo
- 1:00 p. m. Resumen
- 4:00 p. m. Corte 1
- 6:00 p. m. Corte 2
- 8:00 p. m. Corte 3

En YouTube se suben antes, en privado y con su hora programada. El flujo «Ajolulu – Publicar en redes» recibe la hora en el dato opcional «Fecha de publicación», por ejemplo `2026-12-27T11:00:00-05:00`. Sin ese dato, el video se queda en privado.
