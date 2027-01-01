#!/bin/bash
# Standbilder zum Ansehen: baut die Seite zusammen, zieht Einzelbilder mit dem Render-Werkzeug und legt eine Übersicht an.
#   bash werkzeug/pruefen/standbilder.sh <name> <zeiten, kommagetrennt> [spalten]
# Beispiel: bash werkzeug/pruefen/standbilder.sh apps 38.8,41.0,45.8,47.6 4   → pruef/apps.png
# Braucht: node, npx (hyperframes 0.8.111), ImageMagick (convert, montage). Dauer: rund eine Sekunde je Bild, dazu der Start.
set -e
NAME=$1; ZEITEN=$2; SP=${3:-3}
W=$(cd "$(dirname "$0")/../.." && pwd); AUS=$W/pruef; TMP=$(mktemp -d)
mkdir -p "$AUS"; cd "$W" && node werkzeug/zusammenbauen.mjs >/dev/null && cd "$W/bau" && rm -rf snapshots
npx --yes hyperframes@0.8.111 snapshot . --at "$ZEITEN" 2>&1 | grep -i "error\|fail" | cut -c1-300 || true
cd snapshots
# Reihenfolge nach der Nummer im Namen. Das Werkzeug hängt selbst ein Bild vom Ende der Zeitachse an: es bleibt weg, wenn seine Zeit nicht verlangt war.
LISTE=$(python3 - "$ZEITEN" <<'PY'
import os, re, sys
soll = [float(x) for x in sys.argv[1].split(',') if x]
for f in sorted((f for f in os.listdir('.') if f.startswith('frame-')), key=lambda f: int(re.match(r'frame-(\d+)-', f).group(1))):
    t = float(re.search(r'-at-([\d.]+)s\.png', f).group(1))
    if any(abs(t - s) < 0.002 for s in soll): print(f, ('%g' % t))
PY
)
n=0; args=""
while read -r f t; do [ -z "$f" ] && continue
  convert "$f" -resize 940x -gravity NorthWest -fill yellow -undercolor '#000c' -pointsize 26 -annotate +8+6 " ${t} s " "$TMP/p_$n.png"; args="$args $TMP/p_$n.png"; n=$((n+1))
done <<< "$LISTE"
montage $args -tile "${SP}x" -geometry +3+3 -background '#202020' "$AUS/$NAME.png"; rm -rf "$TMP"
echo "$AUS/$NAME.png ($n Bilder)"
