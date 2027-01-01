#!/bin/bash
# Den gerenderten Film prüfen: Maße, Tonspur (der Master ist stumm), schwarze Strecken, dunkle Strecken, Übersichten alle 2 s.
#   bash werkzeug/pruefen/master-pruefen.sh <film.mp4> [name]     → pruef/<name>-0.png … (je 24 Bilder, 48 s)
# Achtung: die Zeit in den Übersichten kann um bis zu eine Sekunde neben dem Bild liegen (ffmpeg wählt das nächste Bild zum Raster).
set -e
M=$1; NAME=${2:-master}; W=$(cd "$(dirname "$0")/../.." && pwd); P=$W/pruef; mkdir -p "$P"
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt:format=duration,size -of default=nw=1 "$M" | tr '\n' ' '; echo
echo "Tonspuren: $(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$M" | wc -l)"
echo "--- schwarze Strecken"
ffmpeg -hide_banner -nostats -i "$M" -vf "blackdetect=d=0.1:pix_th=0.08" -an -f null - 2>&1 | grep blackdetect | sed 's/.*black_start/black_start/' | head -20
echo "--- dunkle Strecken (mittlere Helligkeit unter 26, zehn Messpunkte je Sekunde)"
ffmpeg -v error -y -i "$M" -vf "fps=10,scale=480:270,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=$P/$NAME-helligkeit.txt" -an -f null -
python3 - "$P/$NAME-helligkeit.txt" <<'PY'
import sys, re
t=[]; y=[]
for z in open(sys.argv[1]):
    m=re.search(r'pts_time:([\d.]+)',z)
    if m: t.append(float(m.group(1)))
    m=re.search(r'YAVG=([\d.]+)',z)
    if m: y.append(float(m.group(1)))
a=None; aus=[]
for i,(tt,v) in enumerate(zip(t,y)):
    d=v<26
    if d and a is None: a=tt
    if (not d or i==len(t)-1) and a is not None: aus.append('%.1f–%.1f'%(a, tt if not d else tt+0.1)); a=None
print(', '.join(aus) if aus else 'keine', '· Messpunkte', len(y))
PY
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$M"); N=$(python3 -c "import math; print(math.ceil($D/48))")
for teil in $(seq 0 $((N-1))); do ab=$((teil*48))
  ffmpeg -v error -y -ss $ab -t 48 -i "$M" -vf "fps=0.5,scale=640:-1,drawtext=text='%{eif\:t+$ab\:d} s':x=6:y=6:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x4" -frames:v 1 "$P/$NAME-$teil.png" 2>/dev/null || true
done
ls "$P"/$NAME-*.png
