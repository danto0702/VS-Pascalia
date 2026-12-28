---
name: estilos-animacion
description: Construye con código (Remotion y Three.js) escenas de video animadas en un estilo visual concreto, a partir de un catálogo de 120 (vóxeles, papel recortado, neón, VHS, línea continua, texto cinético, grabado japonés, plastilina, manga, acuarela...), y arma muestrarios que los recorren. Úsala siempre que el usuario pida "anímalo en estilo...", "hazlo en plastilina, neón, manga, acuarela...", "qué estilos tienes", "muéstrame estilos de animación", "dale otro aspecto a esta escena" o "haz un muestrario", aunque no diga la palabra skill. No es para escribir guiones, ganchos o títulos (eso es guion-viral-video) ni para editar, cortar o subtitular un video grabado.
---

# Estilos de animación

El usuario da una idea y un estilo, y recibe un MP4. El estilo es el medio, no el tema: el catálogo dice cómo se ve y se mueve; el contenido sale siempre de la idea del usuario.

Habla en el idioma del usuario, con palabras sencillas.

## Antes de prometer un estilo

Mira `references/estado.md`. Solo los que dicen **hecho** o **revisado** se renderizan ya. Si pide uno pendiente, díselo y ofrece construirlo o usar el más parecido de los hechos. No entregues un estilo pendiente como si estuviera listo.

## Crear una escena

1. **Elegir.** Si no dijo el estilo, lee `references/catalogo.md`, propón tres que encajen con el tema (una frase cada uno) y recomienda uno.
2. **Contenido.** Con su idea, escribe un `props.json`:

   ```json
   {
     "titulo": "Corto, máximo 5 palabras",
     "dato": {"valor": 7, "unidad": "meses", "etiqueta": "de camino"},
     "elementos": [{"nombre": "Despegue", "icono": "cohete"}, {"nombre": "Órbita", "icono": "planeta"}],
     "lineas": ["¿Cuánto *tarda* llegar?", "Unos *siete* meses"],
     "semilla": "marte"
   }
   ```

   - De 1 a 3 elementos, en el orden en que pasa la historia. `dato` es el remate.
   - `lineas` lo usan el chat y el texto cinético; los asteriscos marcan la palabra clave.
   - Íconos: moneda, alcancia, casa, planta, foco, taza, carro, cohete, corazon, arbol, estrella, libro, reloj, planeta, persona. Si ninguno sirve, dibuja uno en `elementos[].figura` (formato en `references/materiales.md`); no pongas un ícono que no representa la idea.
   - **Datos:** si una cifra no la dio el usuario ni es un cálculo directo, pídele la fuente o márcala como "por confirmar". No la inventes.
3. **Proyecto.** `scripts/crear_proyecto.sh DESTINO` copia la plantilla e instala todo.
4. **Mirar antes de renderizar.** `scripts/hoja_contacto.sh DESTINO clave --props props.json` saca inicio, medio y final en una imagen. Ábrela y revisa: ¿se entiende el primer cuadro?, ¿hay textos cortados o encimados?, ¿se lee la cifra? Corrige y repite.
5. **Renderizar.** Dentro del proyecto:

   ```bash
   npx remotion render clave out/video.mp4 --props=props.json --gl=swangle --crf=20
   ```

   Cada estilo existe como `clave` (1080x1920) y `clave-h` (1920x1080), a 30 fps y 4 segundos. Con GPU usa `--gl=angle`. Si el equipo no puede descargar el navegador, agrega `--browser-executable=RUTA`.
6. **Entregar** el MP4 y decir que no lleva sonido, salvo que se haya agregado.

## Varias escenas o un `guion.json`

La composición `guion` (y `guion-h`) recibe el `guion.json` de `guion-viral-video`. A cada escena agrégale `"estilo": "clave"` y `"contenido": {...}` con los mismos campos de arriba; `estilo` en la raíz vale para las que no digan el suyo. El título y la línea salen de `texto_pantalla` y `enfasis` si no los pones. Los estilos estiran su historia a la duración de cada escena; por debajo de 2 segundos no se alcanza a leer.

```bash
npx remotion render guion out/video.mp4 --props=guion.json --gl=swangle
```

## Muestrario

`muestrario` recorre los estilos con cinco montajes (`references/movimientos.md`). Con `--props` se cambian `secciones` y `cuadros` por estilo. `seguidos` pone todos completos, uno tras otro. Si cambias un estilo, actualiza su miniatura en `public/miniaturas/`: el muro y la cuadrícula la usan.

## Construir un estilo nuevo

Lee su fila en `references/catalogo.md`, `references/materiales.md` y un estilo ya hecho de la misma familia. Después:

1. Crea `src/estilos/NNN-clave.tsx` con la interfaz `PropsEstilo` y regístralo en `src/estilos/indice.ts`.
2. Combina un movimiento principal, uno secundario y una cámara. Una imagen quieta con acercamiento no cuenta.
3. Usa `useLienzo()`: el lado corto mide 1000, `t` va de 0 a 120 para la historia y `frame` es para ciclos.
4. Todo depende del número de cuadro, porque el render no sigue el orden del tiempo. Por eso no sirven `Math.random()`, `Date.now()`, `setTimeout`, `useFrame` ni animaciones CSS; para azar, `azar(n, semilla)`.
5. No imites personajes, logos ni la obra de un artista concreto. En estilos de tradición cultural usa motivos propios y nómbralos bien.

Antes de marcarlo como hecho: `npm run tipos` sin errores, hojas de contacto en vertical y horizontal miradas, otro tema probado y el mismo cuadro igual al repetirlo. Completa su ficha en el catálogo, su miniatura y `references/estado.md`.
