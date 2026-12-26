#!/usr/bin/env bash
# Coloca cada tramo de voz en su segundo y baja la musica mientras habla.
# Uso: mezclar.sh CARPETA_CON_WAV SALIDA.m4a
set -euo pipefail
v="$1"; i=0; ent=(); fil=""; mez=""
for par in t01:100 t03:4950 t04:11300 t05:15700 t06:20400 t07:29700 t08:34600 t09:39700 t10:42500; do
  t=${par%%:*}; ms=${par##*:}; ent+=(-i "$v/$t.wav")
  extra=""; [ "$t" = t06 ] && extra="atempo=1.06,"
  fil+="[$i:a]${extra}aresample=44100,adelay=$ms:all=1[v$i];"; mez+="[v$i]"; i=$((i+1))
done
ffmpeg -v error -y "${ent[@]}" -i "$v/musica.wav" -filter_complex \
"${fil}${mez}amix=inputs=$i:normalize=0,highpass=f=70,apad,atrim=0:45,volume=1.6,asplit[voz][llave];
[$i:a]volume=0.75[mus];[mus][llave]sidechaincompress=threshold=0.03:ratio=5:attack=60:release=500[baja];
[voz]aformat=channel_layouts=stereo[vs];[vs][baja]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100,atrim=0:45[f]" \
 -map "[f]" -c:a aac -b:a 192k "$2"
