# Entregable diario de Ajolulu

1. Video horizontal de 10 minutos para YouTube.
2. Subtítulos.
3. Un video vertical para Reels y Shorts: un resumen propio de todo el video.
4. Título y descripción de cada uno de los dos videos.
5. Miniatura de cada uno de los dos videos.

Desde el 28 de diciembre de 2026 son 2 videos por día: 1 largo y 1 Short (antes eran 5).

Voces: siempre las actuales (Ajolulu: Puck; Tinto: Orus). El generador cambia el tono de una toma a otra: antes de animar se mide cada frase de Tinto con `voz/tono_tinto.py` y se regraban las que salgan de su tono normal. Publicación: skill `publicar-redes-n8n`, con aprobación previa.

En la descripción de todos los Shorts va siempre: «El video completo está en el canal 👆». En las otras redes: «en el canal de YouTube de Ajolulu».

## El Short es un resumen

El Short cuenta la idea central del video completo en 15 a 30 segundos. Lleva guion, voz y animación vertical propios. No se arma con fragmentos del video largo. Los fragmentos solo se hacen cuando se piden expresamente.

Modelo: `voz/guion_short.py`, `voz/musica_short.py` y `remotion/src/Resumen.tsx` en `videos/ajolulu-07-pais-cien`.

### Cómo se arma cada Short (desde el 31 de diciembre de 2026)

1. Sin intro: ni logo ni saludo.
2. Gancho en los primeros 2 segundos: una pregunta, una imagen impactante o una promesa clara.
3. De 15 a 30 segundos, sin tiempos muertos (unas 60 a 75 palabras).
4. En bucle: la última frase y la última imagen conectan con las primeras. Sin tarjeta final ni despedida.
5. Se entiende sin sonido: subtítulos grandes y un solo tema.
6. Antes de escribirlo, mirar en YouTube Studio qué Short retiene más y reutilizar ese formato con otro tema.
7. Constancia: se publica cada día, sin esperar el video perfecto.
8. Invitación al video completo (regla desde el 1 de enero de 2027): todos los Shorts invitan, con la voz y con un letrero grande, a ver el video completo en el canal. Ejemplo: «Si quieres saber más, mira el video completo en nuestro canal». Dura unos 3 segundos, va cerca del final y justo antes de la frase que cierra el bucle. No suma tiempo por encima de los 30 segundos.

Aparte de la invitación al video completo, en el Short el video recomendado va en la descripción y en «Video relacionado».

## Final de cada video

El largo termina recomendando un video anterior del canal, ya publicado y relacionado con el tema. Ajolulu o Tinto lo mencionan con una frase que dé curiosidad, y en pantalla se ven su miniatura y su título (no solo el logo). En la descripción del largo va el enlace.

En YouTube Studio se pone a mano: en el largo, en la pantalla final; en el Short, en «Video relacionado».

## Carpetas en Drive

Cada publicación tiene su carpeta y, dentro, cada video tiene la suya con todo lo necesario:

    02 - Tema (video largo)/
      1 - Video largo/        video-horizontal.mp4, miniatura, subtítulos y textos
      2 - Corto - Nombre/     video vertical, miniatura y «Texto de la publicación»

No se dejan videos sueltos en la carpeta principal.

## Miniaturas

**Regla principal: con solo ver la miniatura debe quedar muy claro de qué trata el video**, sin leer el título. Aplica al largo y al Short.

- El tema va escrito con su nombre (OJERAS, MIL MILLONES, ANTIGUA ROMA) y es lo más grande, en amarillo.
- El dibujo muestra ese mismo tema: las ojeras, la montaña de billetes, el Coliseo con la mochila. Si hace falta, una flecha lo señala.
- No sirven frases que solo dan intriga y no dicen el tema: «NO ES SUEÑO», «¿Y ESTO?», «GÁSTALO TODO», «¿ERES MAGO?».
- Hasta siete palabras. Sirve la pregunta que responde el video: «¿QUÉ SON LAS OJERAS?», «¿GASTAR MIL MILLONES EN 7 DÍAS?», «TU MOCHILA EN LA ANTIGUA ROMA».
- Prueba antes de entregar: verla en pequeño, tapar el título y preguntarse de qué trata. Si no se sabe, se rehace.

**Segunda regla: ninguna miniatura repite el patrón de las anteriores.** Vistas juntas en el canal, no deben parecer la misma plantilla.

- La pose y la expresión de Ajolulu son distintas a las de las últimas cinco miniaturas, y no se usa la misma imagen del ajolote. La de manos en la cara y boca abierta (`milo-07`) queda descansando: ya salió en los cinco primeros videos largos.
- Cambian también al menos tres de estas cosas frente a la anterior: lado y tamaño del personaje, encuadre (primer plano, cuerpo entero, de espaldas), fondo (escena del tema en vez de rayos de luz), lugar y forma del texto, colores, y quién protagoniza.
- Ajolulu no tiene que salir siempre: puede protagonizar Tinto, otro personaje o el objeto del tema.
- El largo y el Short del mismo día tampoco comparten diseño.
- Se conserva lo que identifica al canal: la letra y el tema en grande.
- Prueba antes de entregar: poner la nueva junto a las últimas cinco. Si parece de la misma plantilla, se rehace. Después se anota abajo.

| Video | Pose | Diseño |
|---|---|---|
| Enfermedad X | milo-07 | Ajolulu a la izquierda, texto a la derecha, rayos |
| Futuro 10 segundos | milo-07 | Ajolulu a la izquierda, texto a la derecha, rayos |
| Ojeras | milo-07 | Primer plano a la izquierda, texto a la derecha, rayos, flecha |
| Mil millones | milo-07 | Primer plano a la izquierda, texto a la derecha, rayos, billetes |
| Antigua Roma | milo-07 | Ajolulu a la izquierda, texto arriba, calle de Roma |

Rediseños del 29 de diciembre (ya puestos en YouTube y en Drive; reemplazan a los de arriba):

| Video | Pose | Diseño |
|---|---|---|
| Antigua Roma | sin Ajolulu | De noche, soldado en primer plano a la derecha, encendedor y mochila, texto abajo |
| Mil millones | milo-09 | Ajolulu pequeño sobre una montaña de billetes, texto en columna a la izquierda, cielo azul |
| Futuro 10 segundos | milo-06 | Celular enorme a la izquierda, letrero en el centro, Ajolulu a la derecha, fondo naranja |
| Enfermedad X | milo-10 | X gigante al centro con Ajolulu serio delante, fondo claro |
| País con 100 personas | sin Ajolulu (solo su silueta en la bandera) | Isla vista desde arriba llena de gente, bandera roja gigante al centro, mar turquesa, texto a los dos lados |
| País con 100 personas (Short) | sin Ajolulu | Silla amarilla vacía y fila de candidatos detrás, fondo coral, texto arriba |
| Acertijo Cicada 3301 | sin Ajolulu | De noche, negro y verde: taza de espaldas con linterna y cartel con una cigarra que brilla, texto arriba |
| Acertijo Cicada 3301 (Short) | sin Ajolulu | Lupa gigante sobre la imagen negra con una cigarra, fondo amarillo, texto arriba |
| Fin de año | milo-05 | Hoja de calendario enorme que se despega, con la pregunta escrita en ella y el 31 encerrado; Ajolulu pequeño corriendo abajo a la derecha, cielo morado con fuegos |
| Fin de año (Short) | sin Ajolulu | Un 10 gigante en una tarjeta blanca, fondo rojo, texto arriba y abajo |
| El número más grande | milo-02 | Fila de nueves de colores que se aleja en perspectiva desde la izquierda; Ajolulu camina al centro, fondo verde, texto arriba |
| El número más grande (Short) | sin Ajolulu | Taza de Tinto enorme y seria con una ficha +1, papel cuadriculado celeste, texto arriba |

Cada video lleva la suya, en su carpeta: `miniatura-horizontal.jpg` (1920x1080) o `miniatura.jpg` (1080x1920), de menos de 2 MB. En las verticales, todo lo importante va entre los pixeles 250 y 1670 de alto; en la horizontal, la esquina inferior derecha queda libre. Modelos: `Miniatura.tsx` y `MiniCorto.tsx` (resumen) en `videos/ajolulu-04-ojeras`, `ajolulu-05-mil-millones` y `ajolulu-06-roma`, carpeta `remotion/src/`.

## Horario diario (hora de Colombia)

Son 2 videos por día: 1 horizontal y 1 vertical.

- 11:00 a. m. Video largo
- 1:00 p. m. Short

En YouTube se suben antes, en privado y con su hora programada. El flujo «Ajolulu – Publicar en redes» recibe la hora en el dato opcional «Fecha de publicación», por ejemplo `2026-12-27T11:00:00-05:00`. Sin ese dato, el video se queda en privado.

## Sonidos reales

Los efectos grabados (campanas, multitud, fuegos artificiales) salen de earshot, que permite uso comercial. Se guardan en `voz/sonidos/` de cada video y se mezclan suaves, por debajo de la voz. Ejemplo: función `real` en `videos/ajolulu-09-fin-de-ano/voz/musica.py`.
