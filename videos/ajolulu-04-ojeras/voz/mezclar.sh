#!/usr/bin/env bash
# Une voz y musica, bajando la musica mientras se habla. Uso: mezclar.sh CARPETA SALIDA.m4a
set -euo pipefail
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1/musica.wav")  # incluye la pantalla final
ffmpeg -v error -y -i "$1/voz.wav" -i "$1/musica.wav" -filter_complex \
"[0:a]highpass=f=70,loudnorm=I=-16:TP=-2,aresample=44100,apad=whole_dur=$d,asplit[voz][llave];
[1:a]volume=0.75[mus];[mus][llave]sidechaincompress=threshold=0.03:ratio=5:attack=60:release=500[baja];
[voz]aformat=channel_layouts=stereo[vs];[vs][baja]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100,atrim=0:$d[f]" \
 -map "[f]" -c:a aac -b:a 192k "$2"
