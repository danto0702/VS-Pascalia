#!/usr/bin/env bash
# Copia la plantilla de estilos e instala lo necesario.
# Uso: crear_proyecto.sh DESTINO
set -euo pipefail
[ $# -eq 1 ] || { echo "Uso: $0 DESTINO"; exit 2; }
aqui="$(cd "$(dirname "$0")/.." && pwd)"
destino="$1"
[ -e "$destino/package.json" ] && { echo "Ya hay un proyecto en $destino; no lo sobrescribo."; exit 1; }
mkdir -p "$destino"
tar -C "$aqui/assets/plantilla" --exclude=./node_modules --exclude=./out -cf - . | tar -C "$destino" -xf -
(cd "$destino" && npm ci --no-fund --no-audit --silent)
echo "Listo: $destino"
