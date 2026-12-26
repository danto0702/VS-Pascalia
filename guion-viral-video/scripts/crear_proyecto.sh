#!/usr/bin/env bash
# Crea el proyecto de video e instala los motores.
# Uso: crear_proyecto.sh DESTINO [manim] [motion-canvas]     (Remotion va siempre)
set -euo pipefail
[ $# -ge 1 ] || { echo "Uso: $0 DESTINO [manim] [motion-canvas]"; exit 2; }
aqui="$(cd "$(dirname "$0")/.." && pwd)"
destino="$1"; shift
[ -e "$destino/remotion" ] && { echo "Ya existe $destino/remotion; no lo sobrescribo."; exit 1; }
mkdir -p "$destino"; destino="$(cd "$destino" && pwd)"

cp -r "$aqui/assets/plantilla-remotion" "$destino/remotion"
mkdir -p "$destino/remotion/public"
(cd "$destino/remotion"
 npm i --no-fund --no-audit --silent remotion @remotion/cli @remotion/transitions @remotion/media-utils @remotion/captions react react-dom @fontsource-variable/sora
 npm i -D --no-fund --no-audit --silent typescript @types/react)
echo "Remotion listo: $destino/remotion"

for motor in "$@"; do case "$motor" in
  manim)
    if ! pkg-config --exists pangocairo 2>/dev/null && command -v apt-get >/dev/null && [ "$(id -u)" = 0 ]; then
      apt-get update -qq || true
      apt-get install -y -qq libcairo2-dev libpango1.0-dev pkg-config build-essential >/dev/null
    fi
    cp -r "$aqui/assets/plantilla-manim" "$destino/manim"
    (cd "$destino/manim"
     if command -v uv >/dev/null; then uv venv -q .venv && uv pip install -q --python .venv/bin/python manim
     else python3 -m venv .venv && .venv/bin/pip install -q manim; fi) 2>&1 | grep -v -e SyntaxWarning -e re.match || true
    "$destino/manim/.venv/bin/manim" --version ;;
  motion-canvas)
    cp -r "$aqui/assets/plantilla-motion-canvas" "$destino/motion-canvas"
    (cd "$destino/motion-canvas"
     npm i --no-fund --no-audit --silent @motion-canvas/core @motion-canvas/2d
     npm i -D --no-fund --no-audit --silent @motion-canvas/ui @motion-canvas/vite-plugin @motion-canvas/ffmpeg vite@5 typescript)
    echo "Motion Canvas listo: $destino/motion-canvas" ;;
  *) echo "Motor desconocido: $motor"; exit 2 ;;
esac; done
