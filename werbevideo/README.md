# Werbevideo Family Projekt 2027, Fassung 2 (165 s)

Ein Werbevideo über die Apps auf family-projekt.de, gebaut mit HyperFrames
(HTML + GSAP + three.js), 1920 × 1080, 30 Bilder/s, 165 Sekunden, 128 BPM, 88 Takte.
Fassung 2 nimmt die Nachträge vom 01.01.2027 auf. Der erste Entwurf (120 s) ist der
Stand `a894777` dieses Zweigs, die Fassung von Oktober 2026 (67,5 s) der Stand `c24e02b`.

## Neu bauen

```bash
node musik.mjs                       # schreibt assets/music.wav (165 s, liegt nicht im Depot)
node werkzeug/zusammenbauen.mjs      # schreibt bau/index.html: alle Skripte in EINER Seite
cd bau
npx --yes hyperframes@0.8.111 snapshot . --at 12,40,52,73,77,82,106   # Standbilder zum Ansehen
npx --yes hyperframes@0.8.111 render . --quality delivery -o ../fassung2-master.mp4
```

⚠ **Gerendert wird aus `bau/`, nicht aus diesem Ordner.** Das Werkzeug fährt die Zeitachse
nur dann richtig, wenn alle Skripte in der Seite selbst stehen. Mit ausgelagerten Dateien
(`js/…`) stand im Browser alles richtig und im Render das Falsche (gemessen: bei 5 s ein
Bild aus einer anderen Szene). `werkzeug/zusammenbauen.mjs` fügt deshalb `js/wasser.mjs`,
`js/fx.mjs`, `js/mikro.js` und `js/film.js` in eine Seite ein. `bau/` liegt nicht im Depot.

⚠ **Ein `<video>` mit `data-start` darf in keiner Hülle stecken, die selbst `data-start` hat.**
Szenen mit Videos sind deshalb nicht getaktet (`div.szene`), sichtbar geschaltet werden sie
am Ende von `js/film.js`.

Ein ganzer Render dauert hier ohne Grafikkarte rund 20 Minuten (4 Kerne, WebGL in Software).

## Was drinsteckt

Die Zeiten stehen einmal in `index.html` (`window.ZEIT`), `musik.mjs` liest dieselben Werte.

| Zeit | Szene |
|---|---|
| 0–3,75 s | Observatorium (Sage-Protokol), Fahrt ins Fernrohr: „Hinsehen.“ |
| 3,75–11,25 s | Kosmos-Bild (Sonne → Erde), Logo und Titel |
| 11,25–15 s | Werktruhe (Sage-Protokol): „Eine Truhe voll Werkzeug.“ Die zwei Werkzeug-Zeichen steigen heraus |
| 15–22,5 s | Sende-Prüfer und Auslieferungsprüfer |
| 22,5–31,9 s | Private Akte (mit Hinweis auf Meine Familienakte) |
| 31,9–37,5 s | Notizblock: Überblick, in der Mitte ein Prospekt als PDF auf dem Notizblatt, dann markiert |
| 37,5–48,75 s | **Das Mikrofon schwebt über anderen Apps** (Android): Tipp, sprechen, der Notizblock sortiert ein, der Termin steht im Kalender |
| 48,75–56,25 s | **Im Prospekt blättern, die Liste einsprechen** (Android). Dasselbe Mikrofon in Mein Rezeptbuch |
| 56,25–63,75 s | Mein Rezeptbuch |
| 63,75–71,25 s | Mein Mixarium; am Ende steigt Wasser über die Szene |
| 71,25–75 s | Perfect Skin Beauty taucht aus dem Wasser auf: nur Zeichen und Name |
| 75–78,75 s | Schwarzes Loch (Sage-Protokol) mit Gravitationslinse, die Kacheln kreisen: „Und es werden immer mehr.“ |
| 78,75–86,25 s | Sporen formen „40 PLUS“, darunter „Apps“; der Ring mit den Kacheln, Flüssigmetall |
| 86,25–90 s | Drei Pilze (Sage-Protokol), Sporen steigen auf: „Ein Netz, das wächst wie ein Mycel.“ |
| 90–105 s | Zeichen aus Sporen: Tresore, Netzwerk, Betrieb, Alltag & Lernen |
| 105–108,75 s | Schlüssel und Tür (Sage-Protokol): „Ein Schlüssel.“ „Die Tür steht offen.“ |
| 108,75–123,75 s | „Eine App. Jedes Gerät.“: Browser, Android, Windows; die elf Pro-Fassungen im Marktplatz Spezial |
| 123,75–138,75 s | Vier Ausschnitte aus den Stadt-Filmen, je ein Satz als Schrift |
| 138,75–146,25 s | Sieben von zwanzig Apps mit Leistung 100 |
| 146,25–153,75 s | Finden · Entdecken · Anbieten · Kostenlos · Ohne Konto · Offline nutzbar |
| 153,75–165 s | Ring, Logo, family-projekt.de, „Über 40 Apps“ |

Ohne Sprache; Bild, Schrift und Musik.

## Die Nachträge vom 01.01.2027 und wo sie stehen

1. **„40 PLUS“** am Ring, darunter „Apps“; im Schlussbild „Über 40 Apps“. Die Zahl 41 steht nirgends im Bild.
2. **Notizblock, das schwebende Mikrofon:** eigene Geschichte in drei Teilen (`js/mikro.js`).
3. **Mein Rezeptbuch:** dasselbe Mikrofon, sichtbar verbunden (ein Faden vom Notizblock-Zettel zur Einkaufsliste).
4. **Sequenzen aus Sage-Protokol:** Observatorium, Werktruhe, schwarzes Loch, Pilze, Schlüssel und Tür.
5. **Effekte, selbst programmiert** (`js/wasser.mjs`, `js/fx.mjs`): Wasser mit Lichtbrechung und
   Kaustik, aufsteigende Glasblasen mit den App-Zeichen, Gravitationslinse, Sporen, die sich zu
   „40 PLUS“ und zu den Zeichen formen, Flüssigmetall.
6. **Perfect Skin Beauty** als App: nur Zeichen und Name, kein Foto.
7. Der alte Name des Notizblocks kommt nicht vor (die Liste `APPS` wirft sonst einen Fehler).
   Die Private Akte zeigt keine Einrichten-Leiste mehr (siehe unten).
8. Länge 165 s, Musik 88 Takte.

## Was echt ist, was nachgezeichnet ist, was erfunden ist

**Gemessen am 01.01.2027 an den Depots und den veröffentlichten Fassungen:**

- Notizblock: Android 1.0.3 und Windows 1.0.3 sind veröffentlicht
  (`family-projekt.de/updates/notizblock/aktuell-android.json`); Mein Rezeptbuch Android 0.60.0.
- **Das Mikrofon über anderen Apps gibt es nur in der Android-App** (`SchwebePlugin.java` im
  Depot Notizblock). Es ist ab Werk aus, braucht die Erlaubnis „Über anderen Apps anzeigen“
  und hört erst nach einem Tipp zu. Im Film steht „Android-App“ daneben.
- Der Notizblock hat keinen eigenen Prospekt-Knopf. Es gibt zwei Wege, die der Film zeigt:
  ein Prospekt als PDF aufs Notizblatt legen und markieren (geht auch im Browser), und vom
  Einkaufszettel aus die App des Ladens öffnen, das Mikrofon bleibt darüber (Android).
- Mein Rezeptbuch hat einen Prospekt-Knopf bei bekannten Ketten und ein Mikrofon an jeder
  Abteilung der Einkaufsliste. Ein eigenes Portemonnaie hat es nicht; das Portemonnaie mit
  Mikrofon hat der Notizblock (im Film im Überblick zu sehen).

**Echte Bildschirmfotos** (im Browser aufgenommen, nur erfundene Beispiel-Daten):

- `assets/shots/akte-*`, `rezept-*`, `mix-*`, die Clips `rezeptbuch.mp4`, `mixarium.mp4`: aus dem
  ersten Entwurf, von den ausgelieferten Web-Apps.
- `assets/shots/akte-1.jpg` und `assets/clips/akte.mp4`: **neu**, Private Akte 0.9.86 aus dem
  Depot-Klon, dieselben Muster-Daten (`werkzeug/aufnahme/akte-muster.cjs`). Die Einrichten-Leiste
  („Backup · Spracherkennung · KI-Schlüssel“) ist nicht wegretuschiert: die Einrichtung wurde
  über die Oberfläche abgeschlossen, dann blendet die App sie selbst aus („✓ Alles bereit“).
  Dafür hat die App ein Backup geschrieben; den Ordner-Dialog des Systems ersetzt im Skript ein
  Prüf-Ordner im Browser-Speicher. „KI-Schlüssel“ und „Auto-Backup“ sind per langem Druck auf
  „brauche ich nicht“ gestellt, so wie die App es vorsieht.
- `assets/shots/nb-*`: Notizblock 1.0.3 aus dem Depot-Klon. Die Beispiel-Einträge sind über die
  Sprach-Eingabe der App angelegt (`__nb.verarbeite`, derselbe Weg wie beim Sprechen).
  `nb-prospekt*`: das Prospekt ist über „Datei aufs Blatt“ hineingelegt und mit den Werkzeugen
  der App markiert (Textmarker gelb und grün, Stift rot).

**Nachgezeichnet, kein Foto:** die Mikrofon-Leiste über der anderen App (`js/mikro.js`). Maße,
Farben und Reihenfolge der Knöpfe stammen aus `SchwebePlugin.java`; die Antworten im Bild
(„Termin: Zahnarzt · Fr., 8. Jan., 14:00 Uhr“, „+ 2 Netze Mandarinen · Mustermarkt, + Kaffee ·
Mustermarkt“) hat die echte App auf genau diese Sätze gegeben. Ein Android-Gerät gab es beim
Bau nicht: **am Gerät ist nichts gemessen.** Im Film steht „Leiste nachgezeichnet nach der
Android-App 1.0.3“.

**Erfunden:** die „andere App“ (eine Nachricht an eine erfundene Kundin), der Laden
„Mustermarkt“ mit seiner App und seinem Prospekt, alle Namen, Preise und Beträge. Echte
Prospekte kommen nicht vor.

**Perfect Skin Beauty:** das Zeichen ist die Kachel aus dem Marktplatz
(`assets/apps/perfect-skin-beauty.png`); es enthält eine gezeichnete Profil-Linie, kein Foto.
„Als App installierbar · läuft ohne Internet“ steht nach dem Test des Besitzers im Bild, hier
nicht nachgemessen.

## Die Sequenzen aus Sage-Protokol

Dieselben Motive liegen kleiner im Depot Sage-Protokol (`assets/video/`,
`assets/discovery/licht/`, `docs/einladung/vendor/video/`). Genommen wurde je Motiv die größte
Fassung aus dem Erzeugungs-Verlauf vom 15./16.11.2026 (73 fertige Videos gesichtet und an
Standbildern zugeordnet). Kleine Clips werden nicht aufgeblasen, sondern kleiner ins Bild gesetzt.

| Datei in `assets/clips/` | Größe | im Bild |
|---|---|---|
| `sage-observatorium.mp4` | 1280 × 720 | 1440 × 810 mit weichem Rand |
| `sage-truhe.mp4` | 1112 × 834 | rechts, in Originalgröße, weicher Rand |
| `sage-loch.mp4` | 960 × 960 | 860 × 860 in der Mitte, darüber die Linse als Shader |
| `sage-pilz-asphalt.mp4`, `-hut`, `-gruppe` | je 560 × 752 | drei Hochkant-Felder nebeneinander |
| `sage-schluessel.mp4` | 1280 × 720 | in Originalgröße |
| `sage-tuer.mp4` | 1920 × 1080 | Vollbild |

Die Stadt-Clips (`stadt-*.mp4`, 1280 × 720) stammen aus dem ersten Entwurf und stehen in
1600 × 900 im Bild.

## Woher die Zahlen kommen (Stand 01.01.2027)

- **„40 PLUS“:** 41 Karten ohne Doppelte: `assets/config/listings.js` auf `main` (41 Einträge,
  zwei auf Wartung) plus family-projekt.de selbst und Beutel, die nur in PWA Toolpoint stehen.
  Die Liste `APPS` in `js/film.js` wirft einen Fehler, wenn sie nicht länger als 40 ist.
- **Installierbar:** nach der Messung der ersten Bausitzung (Zweig
  `claude/werbevideo-2027-entwurf`, `werbevideo/quellen/installierbar/`) sind 34 der 41 Karten
  gemessen installierbar, zwei von dort nicht messbar, fünf sind Web-Werkzeuge ohne
  Installation. **In dieser Fassung nicht nachgemessen.** Am Ring steht wie gewünscht „Apps“.
- **11 × Android, 5 × Windows:** die Dateien `aktuell-android.json` und `aktuell-windows.json`
  je App unter `family-projekt.de/updates/<app>/`.
- **Leistung 100:** `assets/config/spore-stand.json` (geprüft 01.01.2027), Lighthouse 13.9.0,
  Handy; zwanzig Einträge, gemessen 23.12.2026 bis 01.01.2027.

## Eigene Zeichen, Musik, Fremdes

Für Company Brain, WorkFloh, Muster Werbetechnik, SBKIM-Demo, Jasons Tresor, Mein Tresor,
KI-Schulung, Sage-Protokol und Beutel sind die Zeichen eigene SVG-Entwürfe (`EM` in `js/film.js`).
Die Musik ist mit `musik.mjs` selbst erzeugt (keine fremde Aufnahme).
`vendor/` enthält GSAP 3.14.2 und three.js r160 unverändert.

## Die Aufnahme-Skripte

`werkzeug/aufnahme/` (Playwright; die Klone der App-Depots über `KLON_NOTIZBLOCK` und
`KLON_AKTE` angeben):

```bash
node werkzeug/aufnahme/notizblock-bilder.mjs      # nb-start, nb-kalender-*, nb-einkauf-*, nb-geld, nb-notizen
node werkzeug/aufnahme/notizblock-prospekt.mjs    # Prospekt aufs Notizblatt, markieren
node werkzeug/aufnahme/private-akte.mjs daten     # danach: schluss fertig · schluss lang · foto · video
```

## Abgabe (01.01.2027)

`werkzeug/kodieren.sh` kodiert den gerenderten Master (1920 × 1080, 525 MB) in drei Fassungen:
H.264 High, yuv420p, 30 Bilder/s, zwei Durchgänge, `+faststart`, AAC 48 kHz Stereo. Der Ton kommt
aus `assets/music.wav`, um 1 dB leiser (−16,3 LUFS, Spitze unter 0 dBFS).

| Kennung auf der Video-Seite | Bild | Video | Größe | SSIM gegen den Master |
|---|---|---|---|---|
| `werbevideo-2027-fassung2` | 1920 × 1080, Level 4.1 | 3,7 Mbit/s | 79,4 MB, dazu Vorschaufilm 11,7 MB | 0,982 im Mittel, schwächste Sekunde 0,961 |
| `werbevideo-2027-fassung2-720p` | 1280 × 720, Level 3.1 | 1,9 Mbit/s | 41,6 MB | 0,981 · 0,960 |
| `werbevideo-2027-fassung2-480p` | 854 × 480, Level 3.0 | 0,6 Mbit/s | 14,8 MB | 0,967 · 0,919 |

Zusammen 147,8 MB; das Budget auf der Video-Seite waren 150 MB. **Die Bitraten liegen deshalb
unter den Richtwerten** (5 bis 6 · 2,5 · 1 Mbit/s). Zu sehen ist das an den Szenen mit vielen
Sporen und am Wasser: sie sind etwas weicher als der Master. Der Master liegt nicht im Depot;
er lässt sich in rund 20 Minuten neu rendern.

## Geprüft und nicht geprüft

**Geprüft:**

- Der fertige Film an Standbildern alle zwei Sekunden und an jeder Nahtstelle. Helligkeit und
  Bilddetail sind über alle Bilder gemessen (zehn Messpunkte je Sekunde). Dunkel sind nur das
  Einblenden am Anfang (0,2 s), ein Zehntel beim Schnitt ins Fernrohr und das Ausblenden am Ende; die längste Strecke mit wenig Bild
  ist das Licht der offenen Tür (rund eine Sekunde).
- Funde aus dem ersten ganzen Durchlauf, die behoben sind: ein schwarzes Rechteck um das
  Schlüssel-Video, leere Momente an vier Nahtstellen, eine Quellenzeile, die einen Schritt der
  Mikrofon-Szene überlappte.
- Ton bis zum Ende, keine stille Strecke.
- Jede Fassung: Format mit `ffprobe`, `moov` vor `mdat`, 4 950 Bilder, 165,0 s.
- `node tests/smoke_syntax.mjs` im Depot (die neuen Skripte laufen mit).
- Die Video-Seite liefert die drei Einträge aus (Family-Projekt.de-Video #33, gemergt): jeder Teil
  mit der richtigen Größe, erster und letzter Teil und der Vorschaufilm mit stimmender Prüfsumme.
  Adresse: `lausiklauskn-png.github.io/Family-Projekt.de-Video/abspielen.html?id=werbevideo-2027-fassung2`
  (ebenso `-720p` und `-480p`).

**Nicht geprüft:**

- Der Film in Bewegung, am Handy und am Tablet. Hier gibt es nur Standbilder und Messungen.
- Das schwebende Mikrofon am Android-Gerät (siehe oben: nachgezeichnet).
- „Als App installierbar · läuft ohne Internet“ bei Perfect Skin Beauty.
- Die Installierbarkeit aller 41 Karten (Messung der ersten Bausitzung, nicht wiederholt).
