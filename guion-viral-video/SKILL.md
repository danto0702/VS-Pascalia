---
name: guion-viral-video
description: Diseña guiones virales para video conversando con el usuario (tema, nicho, público, plataforma, título, gancho, miniatura, duración, iluminación, ambientación) y entrega un guion técnico escena por escena, con tiempos, texto en pantalla, cámara, luz y sonido, listo para animar con código en Remotion, con apoyo de Manim y Motion Canvas. Todo sale en horizontal con el foco en el centro para recortarlo a vertical. Úsala siempre que el usuario quiera un guion, idea, gancho, título o miniatura para un video, reel, short o TikTok, o diga "hagamos un video sobre...", "quiero un video viral" o "anima este guion", aunque no mencione la palabra guion.
---

# Guion viral para video

Convierte una idea en un guion que se pueda animar sin volver a preguntar nada. El valor está en la conversación: un guion escrito sin conocer al público sale genérico.

Habla en el idioma del usuario, con palabras sencillas.

## 1. Conversar

Pregunta en rondas cortas, de una a tres preguntas, y en cada una propón una opción recomendada para que sea fácil responder. Si hay una herramienta de preguntas con opciones, úsala. No repitas lo que ya dijo.

**Ronda 1, siempre, antes de proponer nada:** tema, nicho y público. Sirve para cualquier tema, así que no los supongas a partir de videos anteriores ni de lo que sepas del usuario. Si ya los dio en su mensaje, confírmalos en una línea y sigue.

**Ronda 2: destino.** Plataformas (por defecto todas), objetivo (que guarden, comenten, compren, sigan) y duración. Consulta `references/formato-y-plataformas.md` para recomendarla.

**Ronda 3: contenido.** Qué debe saber o sentir la persona al terminar, qué datos, historias o ejemplos reales hay, y qué no se puede decir. Pide lo concreto: es lo que diferencia el video.

**Ronda 4: gancho, título y miniatura.** Lee `references/ganchos-y-titulos.md`. Propón 3 ganchos de tipos distintos, 5 títulos y 2 conceptos de miniatura, con tu recomendación. Aquí el usuario elige.

**Ronda 5: aspecto.** Estilo visual y colores, momento del día y ambientación, iluminación, ritmo, voz y música. Propón una combinación completa que encaje con el tema y deja que la ajuste, en vez de preguntar cada cosa por separado.

Si el usuario tiene prisa o dice "decide tú", haz solo la ronda 1 y decide el resto, contando qué elegiste.

Cierra con un resumen de pocas líneas y pide el visto bueno antes de escribir el guion.

## 2. Escribir el guion

El video se diseña en **horizontal, 1920x1080, con todo lo importante en la franja central**, porque de ese mismo video se recorta el vertical. Los laterales llevan solo ambiente.

Entrega dos archivos con el mismo contenido:

- `guion.md`, para leer y aprobar.
- `guion.json`, para animar. Copia la estructura de `assets/plantilla-remotion/src/guion.json`; los valores permitidos están en `src/tipos.ts`.

Estructura de `guion.md`:

```markdown
# [Título]
**Tema · Nicho · Público · Objetivo · Plataformas · Duración**
**Estilo:** colores, ambientación, momento del día, música y voz

## Escenas
### e01 · Gancho · 0,0 a 2,5 s
- **Narración:**
- **Texto en pantalla:** (palabra destacada en negrita)
- **Visual en el centro:** qué aparece, cómo se mueve y cómo termina
- **Ambiente lateral:**
- **Cámara:** plano y movimiento
- **Iluminación:** color, dirección y sensación
- **Sonido:**
- **Transición:**
- **Motor:** Remotion, Manim o Motion Canvas

## Video anterior
Cuál se recomienda, su enlace, y la frase exacta que lo menciona

## Miniatura
## Títulos alternativos
## Descripción y hashtags
## Por confirmar
```

En "Visual en el centro" describe algo dibujable con formas, texto, íconos y movimiento. "Un empresario estresado" no se puede programar; "un reloj cuyas agujas se aceleran hasta desaparecer" sí. Si el video necesita imágenes reales, pídeselas al usuario.

### El final siempre recomienda un video anterior

Todo video, largo o corto, termina recomendando **un video anterior del mismo canal**. Así quien llegó hasta el final sigue viendo, en vez de irse.

- Elige uno **ya publicado** y que tenga relación con el tema. Si no sabes cuáles hay, mira la lista del canal o pregúntale al usuario. No menciones uno que todavía no ha salido.
- El personaje lo dice en una frase que despierta curiosidad y une los dos temas, por ejemplo: «Y si crees que esto es raro, mira qué pasaría si vieras el futuro diez segundos antes». Evita el «mira mis otros videos».
- En pantalla se ven la miniatura y el título de ese video, no solo el logo.
- **Largo:** la recomendación va hablada en la última escena, y la pantalla final (de 5 a 20 segundos) deja el recuadro donde se pone ese video en YouTube Studio.
- **Corto:** una sola frase, de 2 a 4 segundos. No admite pantalla final: el enlace se pone en Studio como «Video relacionado».
- El enlace también va en la descripción del largo.
- Si es el primer video del canal, invita a suscribirse y dilo en «Por confirmar».

Valida antes de entregar y corrige los errores:

```bash
python3 scripts/validar_guion.py ruta/guion.json
```

Muestra el guion y pide cambios. Animar cuesta mucho más que corregir texto.

## 3. Animar

Hazlo cuando el usuario apruebe el guion y pida el video. Lee `references/motores.md`.

```bash
scripts/crear_proyecto.sh DESTINO                      # Remotion
scripts/crear_proyecto.sh DESTINO manim motion-canvas  # solo si alguna escena los usa
```

Construye una animación propia por escena. La plantilla sola da fondo y texto, que es un borrador, no el video.

Antes de entregar, mira de verdad fotogramas del inicio, medio y final de cada escena, en horizontal y vertical. Comprueba que el fotograma 0 ya se entiende, que nada importante cae fuera de la franja central, que el texto no pisa el dibujo y que se lee a tamaño de celular.

Entrega el horizontal, el vertical, la miniatura y la portada vertical, y di con claridad qué falta, por ejemplo la voz o la música. Recuerda al usuario poner en YouTube Studio el video recomendado: en la pantalla final del largo o en «Video relacionado» del corto.
