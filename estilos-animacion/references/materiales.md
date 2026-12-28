# Materiales y piezas compartidas

Todo está en `src/nucleo/`. Úsalo antes de escribir algo nuevo: así los estilos comparten calidad.

## Figuras

Cada ícono se dibuja una vez en un cuadro de 100x100 y cada estilo lo traduce a su material.

```ts
{capas: [{d: 'M50 8A42 42 0 1 1 49.9 8Z', t: 'a'}, {d: 'M30 50H70', t: 'd', s: 5}], linea: 'M0 92C...'}
```

- `t` es el tono: `a` principal, `b` secundario, `c` claro, `d` oscuro, `e` acento, `f` el principal en sombra. No pongas colores en la figura.
- `s` convierte la capa en un trazo de ese grosor.
- `linea` es la misma figura de un solo trazo, de izquierda a derecha, para línea continua.
- La base se apoya cerca de y = 92.

| Para | Usa |
|---|---|
| Dibujarla con color y contorno | `<Dibujo f tam pal contorno grosor />` |
| Pasarla a pixeles, cubos, teselas o puntadas | `trama(figura, n)` devuelve un tono o `null` por celda |
| Pasar texto a pixeles o cubos | `tramaTexto(texto, fuente, alto)` |
| Recorrer, rasgar o deformar un contorno | `puntos(d, n)`, `subtrazos(d)`, `poligono(ps)` |

## Recetas

- **Papel:** contorno con `puntos` y ruido; primero una copia blanca un poco más grande (borde rasgado), encima el color, luego fibra. Sombra propia por pieza.
- **Fibra, madera y grano:** `<PatronTextura tipo="fibra|madera|grano" />` y rellena con `url(#id)`. Opacidad baja: si se nota la textura antes que la figura, sobra.
- **Neón:** tres capas del mismo trazo: resplandor ancho y desenfocado, color, y centro casi blanco y fino. Apagado es vidrio gris, no invisible.
- **Pixeles:** lienzo pequeño ampliado con `imageRendering: 'pixelated'`. Un solo tamaño de pixel en toda la escena y posiciones enteras.
- **Acuarela:** contorno irregular con ruido, dos capas transparentes y borde algo más oscuro.
- **Cubos y 3D:** `ThreeCanvas` con `InstancedMesh`; luz principal con sombra, relleno suave y contorno. Mueve la cámara en `useLayoutEffect`, no en `useFrame`.
- **Televisor:** la imagen se corta en bandas que se corren por separado; barrido, nieve por semilla y viñeta. En calma, casi sin separar colores.

## Texto

`ajustar(texto, fuente, ancho, max)` da el tamaño que cabe; úsalo en todo texto que venga de los datos. `conUnidad(valor, unidad)` escribe `$365.000`, `40%`, `2,5 horas`. Las fuentes están en `src/fuente.ts` (`F.sora`, `F.anton`, `F.serif`, `F.mano`, `F.pixel`, `F.neon`, `F.vt`, `F.mincho`, `F.fredoka`) y se instalan con npm, sin depender de internet al renderizar.
