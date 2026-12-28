# Movimientos y montajes

## Herramientas (`src/nucleo/tiempo.ts`)

| Función | Para |
|---|---|
| `rampa(x, a, b)` | ir de 0 a 1 entre dos momentos, con entrada y salida suaves |
| `rebote(frame, aReal(momento))` | entradas con golpe y rebote |
| `aPasos(frame, 12)` | cadencia de papel, plastilina, tela y stop-motion |
| `ruido(x, semilla)` | temblor, viento, llama, parpadeo |
| `azar(n, semilla)` | variar piezas sin perder la repetición exacta |

La historia de cada estilo se mide con `t` (0 a 120): los elementos se reparten el tiempo y el dato remata cerca de `t = 88`. Así la misma escena sirve para 3 o para 8 segundos.

El primer cuadro ya muestra algo reconocible, y el último deja el dato quieto para leerlo.

## Los cinco montajes (`src/montajes/Muestrario.tsx`)

| Montaje | Qué pasa | Color |
|---|---|---|
| `corte` | pantalla completa, uno tras otro | `#FBD245` |
| `diagonal` | una línea celeste cruza y revela el siguiente | `#4EC6F4` |
| `pila` | fotos con borde blanco que se amontonan giradas | `#FD6854` |
| `cuadricula` | 2x2, se cambia una celda por turno; la activa va en verde | `#8CEEA2` |
| `muro` | tarjeta central sobre todos los estilos; al final vuela a su casilla | `#C98AFF` |

```json
{"cuadros": 24, "secciones": [{"montaje": "corte", "claves": ["neon", "vhs-y-glitch"]}, {"montaje": "muro", "claves": ["rpg-16-bits"]}]}
```

`cuadros` es lo que dura cada estilo: 60 para apreciarlo, 24 para un ritmo rápido. Al final siempre hay 2 segundos de cierre con el total.

## Sin construir todavía

De la narrativa del video de referencia faltan: absorción en carpeta, portal, caja mágica, insignias, cierre con botón y subtítulos palabra por palabra. Están descritos en el prompt original del repositorio; no los ofrezcas como listos.
