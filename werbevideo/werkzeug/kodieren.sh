#!/bin/bash
# Kodiert den gerenderten Film in eine Fassung für die Ablage.
#   kodieren.sh <master.mp4> <ton.wav> <ziel.mp4> <breite> <hoehe> <video-kbit> <ton-kbit> <level> [preset]
# H.264 High, yuv420p, 30 Bilder/s, zwei Durchgänge, +faststart, AAC.
# Der Ton kommt aus der WAV-Datei (nicht aus dem Render) und wird um 1 dB leiser gestellt,
# damit die Spitzen nach dem AAC-Kodieren unter 0 dBFS bleiben.
set -e
M=$1; T=$2; Z=$3; B=$4; H=$5; VK=$6; AK=$7; LV=$8; PRE=${9:-slower}
LOG=$(mktemp -d)/x264
X="ref=4:bframes=3:keyint=150:min-keyint=30:aq-mode=3:rc-lookahead=60"
GEM="-map 0:v:0 -vf scale=${B}:${H}:flags=lanczos,format=yuv420p -r 30 -c:v libx264 -profile:v high -level:v ${LV} -preset ${PRE} -x264-params ${X} -b:v ${VK}k -maxrate $((VK * 5 / 2))k -bufsize $((VK * 5))k -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -passlogfile ${LOG}"
ffmpeg -v error -y -i "$M" $GEM -pass 1 -an -f null /dev/null
ffmpeg -v error -y -i "$M" -i "$T" $GEM -pass 2 -map 1:a:0 -af volume=-1dB -c:a aac -b:a ${AK}k -ar 48000 -ac 2 -map_metadata -1 -movflags +faststart -shortest "$Z"
ls -l "$Z" | awk '{print $5, $9}'
