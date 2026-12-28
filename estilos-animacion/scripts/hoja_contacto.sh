#!/usr/bin/env bash
# Saca inicio, medio y final de uno o varios estilos y los une en una imagen.
# Uso: hoja_contacto.sh PROYECTO clave[,clave-h...]|todos [--t 0,60,117] [--props archivo.json] [--escala 0.4] [--sal carpeta]
set -euo pipefail
[ $# -ge 2 ] || { echo "Uso: $0 PROYECTO clave[,clave]|todos [opciones]"; exit 2; }
proyecto="$1"; shift
# Las rutas de --props se dan desde donde se llama, no desde el proyecto.
args=(); previo=""
for a in "$@"; do [ "$previo" = "--props" ] && a="$(realpath "$a")"; args+=("$a"); previo="$a"; done
cd "$proyecto"
set +e
node hoja.mjs "${args[@]}" 2>&1 | grep -v -e 'differing memory' -e 'Memory reported' -e 'inadvertently' -e 'Using the lower' -e 'three.core' -e PackFileCache
exit "${PIPESTATUS[0]}"
