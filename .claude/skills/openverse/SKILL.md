---
name: openverse
description: Busca en Openverse música, efectos de sonido e imágenes con licencia abierta que permite uso comercial, y guarda autor, licencia y crédito. Úsala cuando un video necesite un sonido, música o foto real de terceros.
---

# Openverse

    python3 scripts/buscar.py audio "church bell" --n 5
    python3 scripts/buscar.py images "fireworks" --n 5 --con-credito

- Solo devuelve licencias que permiten uso comercial y edición: CC0 y dominio público. Con `--con-credito` añade CC BY, que obliga a poner el crédito en la descripción del video.
- Nunca se usan licencias con NC (no comercial), ND (sin editar) ni SA (obliga a compartir igual).
- Openverse **no verifica** las licencias. Antes de usar un archivo, abrir su página original (`pagina`), confirmar la licencia y anotarla en `creditos.md` del video.
- Términos: sin descargas masivas ni saltarse los límites de uso. Openverse se reserva el derecho de cobrar por usos comerciales de su servicio. Si se crea una app con su API, debe decir que usa Openverse y que Openverse no la respalda.
- Una licencia abierta no cubre marcas ni el derecho de imagen de las personas que aparecen.
