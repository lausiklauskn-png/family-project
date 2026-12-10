#!/bin/bash
# Gegenprobe zu tests/smoke_kopfleiste.mjs (Klaus 2026-10-06: Kopfleiste kompakt). Jeder Wächter bekommt einen Fehler,
# der ihn umwerfen MUSS — und die rote Zeile muss den Namen SEINER Zusicherung
# tragen. „Gefangen" allein ist keine Messung.
#
# Sabotiert wird der echte Baum, zurückgelegt aus einer SICHERUNG (nie per
# `git checkout --`, das fährt über ungeschriebene Arbeit). Die Sicherung
# überlebt einen Abbruch (trap).
#
#   bash tests/gegenprobe_kopfleiste.sh   NUR_FALL="REIHEN" · NUR_ANKER=1 nur die Anker für einen Fall
cd "$(dirname "$0")/.." || exit 1
export PW_CORE="${PW_CORE:-/opt/node-tools/node_modules/playwright-core/index.mjs}"

DATEIEN=(assets/app.js assets/style.css index.html)
SICH="/tmp/gp_kl.$$"; mkdir -p "$SICH"
for d in "${DATEIEN[@]}"; do mkdir -p "$SICH/$(dirname "$d")"; cp "$d" "$SICH/$d"; done
heile(){ for d in "${DATEIEN[@]}"; do cp "$SICH/$d" "$d"; done; }
auf(){ heile; rm -rf "$SICH"; }
trap auf INT TERM EXIT
LAUF="/tmp/gp_kl_lauf.$$.txt"

gruen=0; blind=0; falsch=0; tot=0

# fall <name> <datei> <alt> <neu> <muster der roten Zeile>
fall(){
  local name="$1" datei="$2" alt="$3" neu="$4" trifft="$5"
  if [ -n "$NUR_FALL" ] && [[ "$name" != *"$NUR_FALL"* ]]; then return 0; fi
  if ! ALT="$alt" python3 -c "
import io,os,sys
s=io.open('$datei',encoding='utf-8').read()
sys.exit(0 if os.environ['ALT'] in s else 1)"; then
    echo "  ⊘ TOTER ANKER: $name"; tot=$((tot+1)); return 0
  fi
  if [ -n "$NUR_ANKER" ]; then echo "  · Anker lebt: $name"; return 0; fi
  ALT="$alt" NEU="$neu" python3 -c "
import io,os
p='$datei'; s=io.open(p,encoding='utf-8').read()
io.open(p,'w',encoding='utf-8').write(s.replace(os.environ['ALT'],os.environ['NEU'],1))"
  node tests/smoke_kopfleiste.mjs > "$LAUF" 2>&1
  local code=$?
  if [ "$code" -eq 0 ]; then
    echo "  ✗ BLIND: $name — die Probe blieb grün"; blind=$((blind+1))
  elif grep -q '✗.*'"$trifft" "$LAUF"; then
    echo "  ✓ schlägt an: $name"; gruen=$((gruen+1))
  else
    echo "  ⚠ ROT AUS FALSCHEM GRUND: $name — erwartet „$trifft\", rote Zeilen:"
    grep '✗\|⊘' "$LAUF" | head -3 | sed 's/^/        /'
    falsch=$((falsch+1))
  fi
  heile
  return 0
}

echo "═══ Ausgangslage ═══"
if [ -n "$NUR_ANKER" ]; then echo "  (NUR_ANKER: keine Probe, nur die Anker)"
elif node tests/smoke_kopfleiste.mjs > "$LAUF" 2>&1; then echo "  ✓ grün"
else echo "  ✗ schon OHNE Eingriff rot — die Gegenprobe misst so nichts:"; grep '✗\|⊘' "$LAUF" | head -5; exit 1; fi

echo
echo "═══ KOPFLEISTE ═══"
# Muster ohne Umlaute (C-Locale: ein Umlaut sind zwei Bytes).
# ⚠ TAFEL-EVOLUTION (Klaus 2026-12-10): „Was ich beim Klicken auf einen Knopf
# erwarte, muss auf dem Knopf stehen." AUSWAHL und WAHL (Menue bei zwei
# Sprachen) sind ersetzt durch ZIEL, SOFORT, POPUP, STATISCH, THEMA.
fall 'ZIEL: der Sprachknopf zeigt wieder die aktuelle Sprache' assets/app.js \
  'return SPRACHEN.length > 2 ? "🌐" : sprachZiel().toUpperCase();' \
  'return SPRACHEN.length > 2 ? "🌐" : lang.toUpperCase();' \
  'zeigt das ZIEL: Deutsch aktiv'

fall 'SOFORT: bei zwei Sprachen oeffnet der Knopf wieder eine Auswahl' assets/app.js \
  '      if (SPRACHEN.length <= 2) { waehleSprache(sprachZiel()); return; }' '      /* weg */' \
  'ein Tipp schaltet auf EN'

fall 'POPUP: der Knopf verspricht wieder eine Auswahl' assets/app.js \
  'if (lb && SPRACHEN.length <= 2) { lb.removeAttribute("aria-haspopup");' \
  'if (lb && SPRACHEN.length <= 2) { lb.setAttribute("aria-haspopup", "true");' \
  'kein aria-haspopup'

fall 'STATISCH: ohne JavaScript steht wieder DE im Knopf' index.html \
  'id="langBtn" title="Sprache / Language">EN</span>' 'id="langBtn" title="Sprache / Language">DE</span>' \
  'ZIEL (EN), mit und ohne JavaScript'

fall 'THEMA: der Themen-Knopf zeigt wieder das aktuelle Thema' assets/app.js \
  '    var naechstes = THEMES[(ti + 1) % THEMES.length];' '    var naechstes = THEMES[ti];' \
  'Themen-Knopf zeigt das N'

# Die Beschriftung setzt app.js bei JEDEM Laden neu (setLabel) — eine Sabotage
# an index.html kommt dort nie an und war deshalb blind. Sabotiert wird die Quelle.
fall 'RELOAD: das Wort Aktualisieren steht wieder sichtbar im Knopf' assets/app.js \
  "      pill.innerHTML = '<span class=\"rl-ic\" aria-hidden=\"true\">↻</span>';" \
  "      pill.innerHTML = '<span class=\"rl-ic\" aria-hidden=\"true\">↻</span> Aktualisieren';" \
  'zeigt nur das Zeichen'

fall 'REIHEN: ohne die Verdichtung bricht die Kopfleiste in vier Reihen' assets/style.css \
  '@media (max-width:360px){nav.top{gap:5px}nav.top a{padding:7px 8px;font-size:.86rem}}' '' \
  'ZWEI Reihen'

echo
echo "═══ DAS MENUE ☰ (Klaus 2026-11-28) ═══"
fall 'ZU: das Menue steht beim Laden offen' index.html \
  '<details class="kopf-menue" id="kopfMenue">' '<details class="kopf-menue" id="kopfMenue" open>' \
  'beim Laden zu'

fall 'MYCEL: die Mycel-Pille hat keinen Platz mehr im Menue' index.html \
  '<span class="kopf-mycel" data-sbkim-mycel-platz></span>' '' \
  'ihren Platz im Menü'

fall 'DANEBEN: ein Tipp daneben schliesst das Menue nicht' assets/app.js \
  '      if (m.open && !gehoert(e.target)) m.open = false;' '      /* weg */' \
  'Tipp daneben schlie'

fall 'EINPASSEN: der offene Teil ragt links aus dem Fenster' assets/app.js \
  '      if (!teil || !m.open) return;' '      return;' \
  'liegt ganz im Fenster'

fall 'SCHIEBT: der offene Teil schiebt die Kopfleiste' assets/style.css \
  '.kopf-menue-teil{position:absolute;' '.kopf-menue-teil{position:static;' \
  'verschiebt die Kopfleiste nicht'

fall 'NEBEN: das Menue steht nicht mehr neben dem Siegel' assets/style.css \
  '.kopf-menue{position:relative;display:inline-flex}' '.kopf-menue{position:relative;display:inline-flex;margin-top:60px}' \
  'neben dem Siegel'

echo
echo "═══ $gruen schlagen an · $blind blind · $falsch aus falschem Grund · $tot tote Anker ═══"
rm -f "$LAUF"
[ "$blind" -eq 0 ] && [ "$falsch" -eq 0 ] && [ "$tot" -eq 0 ]
