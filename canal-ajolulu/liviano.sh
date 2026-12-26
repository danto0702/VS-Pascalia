#!/bin/bash
# liviano.sh entrada salida : copia H.264 de menos de 7 MB en dos pasadas
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); b=$(python3 -c "print(int(6.45e6*8/$d/1000-112))"); l=$(mktemp -u)
ffmpeg -v error -y -i "$1" -c:v libx264 -preset slow -b:v ${b}k -pass 1 -passlogfile $l -an -f null /dev/null
ffmpeg -v error -y -i "$1" -c:v libx264 -preset slow -b:v ${b}k -pass 2 -passlogfile $l -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart "$2"
echo "$2 ${b}k $(stat -c %s "$2")"
