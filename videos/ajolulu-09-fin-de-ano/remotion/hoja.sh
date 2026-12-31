#!/usr/bin/env bash
# Hoja de revision: hoja.sh SALIDA.jpg "escena:porcentaje ..."   (porcentaje 0-100 de la escena)
set -e; d=$(mktemp -d); t=$(python3 - "$2" <<'P'
import json,sys
d=json.load(open('src/tiempos.json'));e=[x['inicio'] for x in d['escenas'].values()]+[d['fin'],d['fin']+8]
print(','.join(f"{e[int(n)-1]+(e[int(n)]-e[int(n)-1])*float(p)/100:.2f}" for n,p in (x.split(':') for x in sys.argv[1].split())))
P
); node fotogramas.mjs Largo ${3:-0.34} "$t" "$d" >/dev/null 2>&1; ffmpeg -v error -y -pattern_type glob -i "$d/*.jpeg" -vf "tile=${4:-3}x$(( ($(ls "$d" | wc -l) + ${4:-3} - 1) / ${4:-3} )):padding=6" -frames:v 1 -q:v 3 "$1"; rm -rf "$d"
