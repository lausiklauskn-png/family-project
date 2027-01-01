# Werbevideo Family Projekt 2027, Fassung 2 (187,5 s)

Ein Werbevideo über die Apps auf family-projekt.de, gebaut mit HyperFrames
(HTML + GSAP + three.js), 1920 × 1080, 30 Bilder/s, 187,5 Sekunden, 128 Schläge je Minute, 100 Takte.
Diese Fassung nimmt die Sichttests vom 01.01.2027 auf. Der erste Entwurf (120 s) ist der
Stand `a894777` dieses Zweigs, die Fassung von Oktober 2026 (67,5 s) der Stand `c24e02b`.

## Neu bauen

```bash
node werkzeug/zusammenbauen.mjs      # schreibt bau/index.html: alle Skripte in EINER Seite
cd bau
npx --yes hyperframes@0.8.111 snapshot . --at 16,41,47,66,102,150,182   # Standbilder zum Ansehen
npx --yes hyperframes@0.8.111 render . --quality delivery -o ../fassung2-master.mp4   # das Bild, stumm
cd ..
node geraeusche.mjs                  # die Geräusch-Spur: assets/geraeusche.wav
node werkzeug/ton.mjs <Musikdatei>   # Musik + Geräusche: assets/ton.wav
bash werkzeug/kodieren.sh fassung2-master.mp4 assets/ton.wav fassung2-1080p.mp4 1920 1080 5340 160 4.1
```

⚠ **Gerendert wird aus `bau/`, nicht aus diesem Ordner.** Das Werkzeug fährt die Zeitachse
nur dann richtig, wenn alle Skripte in der Seite selbst stehen. Mit ausgelagerten Dateien
(`js/…`) stand im Browser alles richtig und im Render das Falsche (gemessen: bei 5 s ein
Bild aus einer anderen Szene). `werkzeug/zusammenbauen.mjs` fügt deshalb `js/wasser.mjs`,
`js/fx.mjs`, `js/mikro.js`, `js/apps.js` und `js/film.js` in eine Seite ein. `bau/` liegt nicht im Depot.

⚠ **Ein `<video>` mit `data-start` darf in keiner Hülle stecken, die selbst `data-start` hat.**
Szenen mit Videos sind deshalb nicht getaktet (`div.szene`, `#phones`), sichtbar geschaltet
werden sie in `js/film.js` und `js/apps.js`.

Ein ganzer Render dauert hier ohne Grafikkarte 30 Minuten (gemessen am 01.01.2027: 4 Kerne, WebGL in Software).

## Bild und Ton sind getrennt

- **Das Bild ist stumm.** In `index.html` steht keine Tonspur.
- **Die Musik ist ein fertiges Stück und liegt nicht im Depot** (`extern/` steht in `.gitignore`).
  Klaus hat es am 01.01.2027 ausgesucht: erzeugt mit Higgsfield, Auftrag
  `b93ff1bb-6f20-4e01-aeed-987a49e4c90b`, 188,06 s, 128 Schläge je Minute.
  Die eigene Musik (`musik.mjs`) klingt im Film nicht mehr (Sichttest: „Geklimper“). Sie ist für einen
  Rücktausch aufgehoben: `const MUSIK = EIGENE` in `werkzeug/ton.mjs`, vorher `node musik.mjs`.
- **Die Geräusche sind eine eigene Spur** (`geraeusche.mjs`): nur Wisch- und Übergangsgeräusche,
  leise gehalten, rein synthetisch. Keine Glockentöne mehr, auch nicht zu den Stichworten.
- **`werkzeug/ton.mjs` legt beides zusammen.** Ein anderes Stück einsetzen ist eine Zeile
  (`MUSIK.datei`, oder die Datei als Argument). Die übrigen Zahlen dort beschreiben das Stück.

So liegt das Stück auf dem Film (gemessen am Stück, nicht geschätzt):

| Was | Zahl |
|---|---|
| Tempo | 128,0 Schläge je Minute, über die ganze Länge gleich (Schlag-Lage 0,320 s im Stück) |
| Aufbau | Abschnitte von 8 Takten (15 s), Harmoniefolge 4 Takte; leise bis 6,4 s, halber Pegel bis 21,4 s, dann voll |
| Versatz | 4,836 s: der Abschnitt mit vollem Schlag (21,414 s im Stück) liegt auf 26,25 s im Film (erste Haupt-App) |
| Damit fallen seine Abschnitte auf | 11,25 (Truhe) · 26,25 · 71,25 (Mein Rezeptbuch) · 101,25 („40 PLUS“) · 131,25 („Eine App. Jedes Gerät.“) · 146,25 · 161,25 · 176,25 (Schluss) |
| Schnitt | 4 Takte heraus (178,914 bis 186,414 s im Stück): sein Schlussakkord fällt auf 183,75 s und klingt mit Hall bis zum Filmende aus |
| Schlag gegen das Filmraster | +7 bis +11 ms (gemessen an der fertigen Mischung) |
| Fahrten | Tiefpass „unter Wasser“ (93,75 bis 101,25 s), vor der Tür (127,5 bis 131,25 s), ein Takt vor „Finden.“; Mikrofon-Geschichte 2 dB leiser; der leise Anfang des Stücks 8 dB lauter |

Am Anfang schweigt die Musik noch (sie beginnt leise bei 4,8 s, ihr Schlag bei 11,25 s): dort
tragen die Geräusche (die Kuppel, der Blick durchs Fernrohr, das Logo).

## Was drinsteckt

Die Zeiten stehen einmal in `index.html` (`window.ZEIT`), `geraeusche.mjs` rechnet dieselben Werte
aus den Takten.

| Zeit | Szene | Worte im Bild |
|---|---|---|
| 0–3,75 s | Observatorium (Sage-Protokol), die Kuppel geht auf, Fahrt ins Fernrohr | keine |
| 3,75–11,25 s | Kosmos-Bild (Sonne → Erde), Logo | „Family Projekt“ |
| 11,25–15 s | Werktruhe (Sage-Protokol), die zwei Prüfer-Zeichen steigen heraus | keine |
| 15–26,25 s | Sende-Prüfer, dann Auslieferungsprüfer: erst Zeichen und Name, dann das Fenster allein mit dem Wisch | die zwei Namen |
| 26,25–37,5 s | Private Akte | Name, „Alles an einem Ort.“, dann einzeln: Unterlagen · Fristen · Portemonnaie · Suche |
| 37,5–48,75 s | Notizblock | Name, „Kein normaler Notizblock.“, dann: Einfach sprechen · Wird sofort zum Termin · Einkauf · Prospekte |
| 48,75–60 s | **Das Mikrofon schwebt über anderen Apps** (Android): Tipp, sprechen, der Notizblock sortiert ein, der Termin steht im Kalender | „Notizblock · Android-App“, „Das schwebende Mikrofon.“ |
| 60–71,25 s | **Im Prospekt blättern, die Liste einsprechen** (Android); dasselbe Mikrofon in Mein Rezeptbuch | „Liste einsprechen.“, „Mein Rezeptbuch · Android-App“, „Dasselbe Mikrofon.“ |
| 71,25–82,5 s | Mein Rezeptbuch | Name, „Was kochen wir heute?“, dann: Rezepte · Wochenplan · Einkaufsliste · Kochen |
| 82,5–93,75 s | Mein Mixarium; am Ende steigt Wasser über die Szene | Name, „Was mixen wir heute?“, dann: Cocktails · Mengen · Mixen · Alkoholfrei |
| 93,75–97,5 s | Perfect Skin Beauty taucht aus dem Wasser auf: nur Zeichen und Name | „Perfect Skin Beauty“ |
| 97,5–101,25 s | Schwarzes Loch (Sage-Protokol) mit Gravitationslinse, die Kacheln kreisen hinein | keine |
| 101,25–108,75 s | Sporen formen „40 PLUS“, darunter „Apps“; der Ring mit den Kacheln, Flüssigmetall | „40 PLUS“, „Apps“ |
| 108,75–112,5 s | Drei Pilze (Sage-Protokol), Sporen steigen auf | keine |
| 112,5–127,5 s | Zeichen aus Sporen, vier Gruppen | Tresore · Netzwerk · Betrieb · Alltag & Lernen, darunter die Namen der Apps |
| 127,5–131,25 s | Schlüssel und Tür (Sage-Protokol) | keine |
| 131,25–146,25 s | Alle Geräte, dann die elf Pro-Fassungen | „Eine App. Jedes Gerät.“, Browser · Android 11 Apps · Windows 5 Apps; „Marktplatz Spezial: die Pro-Fassungen.“ mit Karten und drei Plaketten |
| 146,25–161,25 s | Die Agenten: fünf kleine Fenster (ein Baum, vier erfundene Städte), dann die Agenten bei der Arbeit | „Mit KI-Agenten trainierte Apps.“, „In erfundenen Städten.“, „Selbstverbessernde App.“ |
| 161,25–168,75 s | Zwanzig Zeichen mit Ring | „20 Apps mit Leistung 100“ |
| 168,75–176,25 s | Die großen Aussagen | Finden. · Entdecken. · Anbieten. · Kostenlos. · Ohne Konto. · Offline nutzbar. |
| 176,25–187,5 s | Ring, Logo | „Family Projekt“, „Über 40 Apps“, „family-projekt.de“ |

Ohne Sprache; Bild, Schrift, Musik und Geräusche.

## Die Regeln aus den Sichttests vom 01.01.2027

1. **Bildszenen tragen keinen Text** (Observatorium, Truhe, Wasser, schwarzes Loch, Pilze, Schlüssel, Tür).
   Kapitelzeilen, Fußzeilen, Quellenzeilen und Fortschrittsstriche gibt es nirgends mehr.
2. **App-Szenen stehen auf der Mittelachse**, in drei Schritten (`js/apps.js`, je App 6 Takte):
   Zeichen und Name groß in der Mitte mit einem kurzen Satz · dann gehen Name und Satz, die App steht
   abgedunkelt dahinter und davor leuchten nacheinander vier Stichworte auf, immer nur eines, immer an
   derselben Stelle; das Bild dahinter wechselt mit · dann gehen alle Worte, die App wird hell und kommt
   nah heran (das Telefon läuft oben und unten aus dem Bild): freier Blick.
3. **Der freie Blick zeigt das Besondere.** Beim Notizblock: der gesprochene Satz erscheint Stück für
   Stück im Fenster „Festhalten“ und steht gleich darauf als Termin im Kalender. Private Akte: die
   Suche. Mein Rezeptbuch und Mein Mixarium: das Blättern durch die Rezepte.
4. **Die zwei Prüfer und Perfect Skin Beauty** zeigen nur Zeichen und Name; die Prüfer danach ihr
   Fenster allein, nah an der einen Stelle, mit dem Wisch.
5. **Die Mikrofon-Szenen** stehen ebenso mittig: ein Stichwort kurz vor der abgedunkelten Szene, dann
   freier Blick auf die Handlung.
6. **Große Aussagen dürfen groß sprechen**: „40 PLUS“, „Eine App. Jedes Gerät.“, der eine Satz bei den
   Agenten, „20 Apps mit Leistung 100“, „Finden. Entdecken. Anbieten.“, das Schlussbild mit der Adresse.
7. **Der Ring ist gemischt** (`werkzeug/ring-mischen.mjs`): Kacheln, die einander ähnlich sehen, stehen
   weit auseinander. Vier Paare tragen fast dasselbe Zeichen (Perfect Skin Beauty/Fashion,
   Kimseek/Such-Werkzeug, Kimboard/Pinnwand, PWA Toolpoint/SB·KIMTool·Point); sie stehen einander gegenüber.
8. **Die Hinweise zur Ehrlichkeit stehen nicht mehr im Bild**, sondern hier und in der Beschreibung des
   Videos auf der Video-Seite (siehe die nächsten zwei Abschnitte). Im Bild bleibt das Schild „Android-App“.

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
- „Wird sofort zum Termin“: auf den Satz „Termin am Freitag um 14 Uhr Zahnarzt“ antwortet die
  echte App „Termin: Zahnarzt · Fr., 8. Jan., 14:00 Uhr“ und trägt ihn in den Kalender ein.
- Mein Rezeptbuch hat ein Mikrofon an jeder Abteilung der Einkaufsliste. Ein eigenes
  Portemonnaie hat es nicht; das hat der Notizblock.
- „Mit KI-Agenten trainierte Apps. In erfundenen Städten.“: so steht es im Depot
  Datei-Organizer (`app/discovery.html`): der Sortier-Kern lernt an Briefen aus vier erfundenen
  Städten (raten, korrigieren, lernen). Die kleinen Filme (`assets/clips/ag-*.mp4`) stammen von dort.

**Echte Bildschirmfotos** (im Browser aufgenommen, nur erfundene Beispiel-Daten):

- `assets/shots/akte-*`, `rezept-*`, `mix-*`, die Clips `rezeptbuch.mp4`, `mixarium.mp4`: aus dem
  ersten Entwurf, von den ausgelieferten Web-Apps.
- `assets/shots/akte-1.jpg` und `assets/clips/akte.mp4`: Private Akte 0.9.86 aus dem
  Depot-Klon, dieselben Muster-Daten (`werkzeug/aufnahme/akte-muster.cjs`). Die Einrichten-Leiste
  ist nicht wegretuschiert: die Einrichtung wurde über die Oberfläche abgeschlossen, dann blendet
  die App sie selbst aus.
- `assets/shots/nb-*`: Notizblock 1.0.3 aus dem Depot-Klon. Die Beispiel-Einträge sind über die
  Sprach-Eingabe der App angelegt (`__nb.verarbeite`, derselbe Weg wie beim Sprechen).
  `nb-sprechen-0` bis `-4`: das Fenster „Festhalten“ der App, in das der Satz Stück für Stück
  eingetragen ist. `nb-prospekt*`: das Prospekt ist über „Datei aufs Blatt“ hineingelegt und mit
  den Werkzeugen der App markiert.
- **Namen in den Beispiel-Daten sind erfunden** (Max Mustermann, Erika Musterfrau, „Erika anrufen“).
  Ein Vorname, den es im Umfeld des Besitzers gibt, ist am 01.01.2027 aus allen Aufnahmen genommen.

**Nachgezeichnet, kein Foto:** die Mikrofon-Leiste über der anderen App (`js/mikro.js`). Maße,
Farben und Reihenfolge der Knöpfe stammen aus `SchwebePlugin.java`; die Antworten im Bild hat die
echte App auf genau diese Sätze gegeben. Ein Android-Gerät gab es beim Bau nicht: **am Gerät ist
nichts gemessen.**

**Erfunden:** die „andere App“ (eine Nachricht an eine erfundene Kundin), der Laden
„Mustermarkt“ mit seiner App und seinem Prospekt, alle Namen, Preise und Beträge. Echte
Prospekte kommen nicht vor.

**Perfect Skin Beauty:** das Zeichen ist die Kachel aus dem Marktplatz
(`assets/apps/perfect-skin-beauty.png`); es enthält eine gezeichnete Profil-Linie, kein Foto.

## Die Sequenzen aus Sage-Protokol

Dieselben Motive liegen kleiner im Depot Sage-Protokol. Genommen wurde je Motiv die größte
Fassung aus dem Erzeugungs-Verlauf vom 15./16.11.2026. Kleine Clips werden nicht aufgeblasen,
sondern kleiner ins Bild gesetzt.

| Datei in `assets/clips/` | Größe | im Bild |
|---|---|---|
| `sage-observatorium.mp4` | 1280 × 720 | 1664 × 936 mit weichem Rand |
| `sage-truhe.mp4` | 1112 × 834 | 1279 × 959, mittig, weicher Rand |
| `sage-loch.mp4` | 960 × 960 | 860 × 860 in der Mitte, darüber die Linse als Shader |
| `sage-pilz-asphalt.mp4`, `-hut`, `-gruppe` | je 560 × 752 | drei Hochkant-Felder nebeneinander |
| `sage-schluessel.mp4` | 1280 × 720 | in Originalgröße |
| `sage-tuer.mp4` | 1920 × 1080 | Vollbild |

## Woher die Zahlen kommen (Stand 01.01.2027)

- **„40 PLUS“:** 41 Karten ohne Doppelte: `assets/config/listings.js` auf `main` (41 Einträge,
  zwei auf Wartung) plus family-projekt.de selbst und Beutel, die nur in PWA Toolpoint stehen.
  Die Liste `APPS` in `js/film.js` wirft einen Fehler, wenn sie nicht länger als 40 ist.
- **Installierbar:** nach der Messung der ersten Bausitzung sind 34 der 41 Karten gemessen
  installierbar, zwei von dort nicht messbar, fünf sind Web-Werkzeuge ohne Installation.
  **In dieser Fassung nicht nachgemessen.** Am Ring steht wie gewünscht „Apps“.
- **11 × Android, 5 × Windows:** die Dateien `aktuell-android.json` und `aktuell-windows.json`
  je App unter `family-projekt.de/updates/<app>/`.
- **„20 Apps mit Leistung 100“:** `assets/config/spore-stand.json` (geprüft 01.01.2027),
  Lighthouse 13.9.0, Handy; zwanzig Einträge, gemessen 23.12.2026 bis 01.01.2027. Welche zwanzig
  es sind, steht in `js/film.js` (`F20`).

## Eigene Zeichen, Fremdes

Für Company Brain, WorkFloh, Muster Werbetechnik, SBKIM-Demo, Jasons Tresor, Mein Tresor,
KI-Schulung, Sage-Protokol und Beutel sind die Zeichen eigene SVG-Entwürfe (`EM` in `js/film.js`).
`vendor/` enthält GSAP 3.14.2 und three.js r160 unverändert. Die Musik ist ein fertiges Stück
(siehe oben) und liegt nicht im Depot.

## Die Aufnahme-Skripte

`werkzeug/aufnahme/` (Playwright; die Klone der App-Depots über `KLON_NOTIZBLOCK` und
`KLON_AKTE` angeben):

```bash
node werkzeug/aufnahme/notizblock-bilder.mjs      # nb-start, nb-kalender-*, nb-einkauf-*, nb-geld, nb-notizen, nb-sprechen-*
node werkzeug/aufnahme/notizblock-prospekt.mjs    # Prospekt aufs Notizblatt, markieren
node werkzeug/aufnahme/private-akte.mjs daten     # danach: schluss fertig · schluss lang · foto · video
```

## Später korrigieren: was dafür da ist

Klaus hat diese Fassung am 01.01.2027 abgenommen. Für spätere Korrekturen gilt:

**Im Depot liegt alles, woraus der Film entsteht** (dieser Ordner, 63 MB): Seite, Skripte, Bilder, Clips,
Schriften, Werkzeuge. Geprüft an einem frischen Auszug (`git archive`), nicht am Arbeitsordner: die Tonspur
ist Byte für Byte dieselbe, drei Standbilder stimmen mit dem fertigen Film überein (SSIM 0,98 bis 0,99;
der Rest ist die Kompression des Films).

**Nicht im Depot, aber neu zu rechnen** (Dauer hier gemessen, 4 Kerne, ohne Grafikkarte):

| Was | Wie | Dauer |
|---|---|---|
| das Bild (Master, 530 MB, stumm) | `node werkzeug/zusammenbauen.mjs`, dann `render` in `bau/` | 30 Minuten |
| die Geräusch-Spur | `node geraeusche.mjs` | 5 Sekunden |
| die Tonspur | `node werkzeug/ton.mjs extern/musik.mp3` | 15 Sekunden |
| die drei Fassungen | `werkzeug/kodieren.sh` (siehe Abgabe) | 9 + 8 + 3 Minuten |
| **nur der Ton neu**, das Bild bleibt | Tonspur neu rechnen, dann je Fassung: `ffmpeg -i alt.mp4 -i assets/ton.wav -map 0:v:0 -c:v copy -map 1:a:0 -af volume=-1dB -c:a aac -b:a 160k -ar 48000 -ac 2 -map_metadata -1 -movflags +faststart -shortest neu.mp4` | Sekunden (ausprobiert: das Bild bleibt Byte für Byte gleich) |

Die fertigen Dateien selbst liegen als Teile auf der Video-Seite (`videos/<kennung>/teil-NN.bin`; hintereinander
gehängt ergeben sie die Datei, die Prüfsumme steht in `videos.json`).

**Ausgangsstücke, die nicht hier liegen:**

- **Die Musik:** Higgsfield, Auftrag `b93ff1bb-6f20-4e01-aeed-987a49e4c90b`, Datei
  `hf_20270101_143417_b93ff1bb-6f20-4e01-aeed-987a49e4c90b.mp3`, 3 022 559 Bytes, SHA-256
  `9a3c5f3e4e1c21f368443eaad37c91899eb1385c3debdd3bec9ba390b06eb617`. Sie gehört nach `extern/musik.mp3`.
  Die Abruf-Adresse steht absichtlich nicht hier (dieses Depot ist öffentlich, und sie trägt die Kennung des
  Kontos); das Stück liegt im Higgsfield-Konto unter dem Auftrag.
- **Die App-Depots für neue Bildschirmfotos:** Notizblock (Stand `5fbb015`, 1.0.3) und Private Akte
  (`41a431b`, 0.9.86), aufgenommen mit `werkzeug/aufnahme/`.
  ⚠ **Die Notizblock-Bilder hängen am Datum der Aufnahme.** „Termin am Freitag“ ergab am 01.01.2027
  „Fr., 8. Jan.“, und genau das steht auch in der gezeichneten Mikrofon-Leiste (`js/mikro.js`). Wer später
  neu aufnimmt, bekommt ein anderes Datum und muss die Leiste anpassen oder die Uhr des Browsers im Skript
  festsetzen.
- **Die Agenten-Filme:** Depot Datei-Organizer (Stand `b28a012`), `app/discovery-*.mp4`; die geschnittenen
  Stücke liegen hier als `assets/clips/ag-*.mp4`.
- **Die Sage-Clips:** aus dem Erzeugungs-Verlauf von Sage-Protokol (15./16.11.2026); die verwendeten Fassungen
  liegen hier als `assets/clips/sage-*.mp4`.
- **`rezept-*`, `mix-*`, `akte-2` bis `akte-6` und die Clips `rezeptbuch.mp4`, `mixarium.mp4`:** aus dem ersten
  Entwurf, von den ausgelieferten Web-Apps. Die Dateien liegen hier; ein Aufnahme-Skript dafür gibt es in
  diesem Ordner nicht.

**Werkzeuge zum Prüfen** (`werkzeug/pruefen/`, Ausgabe nach `pruef/`, das nicht im Depot liegt):

```bash
bash werkzeug/pruefen/standbilder.sh apps 38.8,41.0,45.8,47.6 4       # Standbilder als Übersicht
bash werkzeug/pruefen/master-pruefen.sh fassung2-master.mp4           # Maße, schwarze und dunkle Strecken, Übersichten alle 2 s
python3 werkzeug/pruefen/wisch-messen.py film.mp4 mit.wav ohne.wav    # Scanner-Balken gegen Scanner-Ton an der fertigen Datei
python3 werkzeug/pruefen/musik-messen.py extern/musik.mp3             # ein Musikstück ausmessen, bevor es eingesetzt wird
```

Gebaut mit HyperFrames 0.8.111, Node 22, ffmpeg 6.1.1, GSAP 3.14.2, three.js r160.

## Abgabe (01.01.2027, zweiter Schnitt)

`werkzeug/kodieren.sh` kodiert den gerenderten Master (1920 × 1080, 5 625 Bilder, stumm, 530 MB) in drei
Fassungen: H.264 High, yuv420p, 30 Bilder/s, zwei Durchgänge, `+faststart`, AAC 48 kHz Stereo. Der Ton
kommt aus `assets/ton.wav` (−15,0 LUFS), um 1 dB leiser.

| Kennung auf der Video-Seite | Bild | Datenrate (Bild + Ton) | Größe | Lautheit · Spitze | SSIM gegen den Master |
|---|---|---|---|---|---|
| `werbevideo-2027-fassung2` | 1920 × 1080, Level 4.1 | 5,36 + 0,16 = 5,53 Mbit/s | 129,6 MB, dazu Vorschaufilm 11,9 MB | −16,1 LUFS · −1,4 dBFS | 0,987 im Mittel, schwächste Sekunde 0,970 |
| `werbevideo-2027-fassung2-720p` | 1280 × 720, Level 3.1 | 2,38 + 0,13 = 2,52 Mbit/s | 59,0 MB | −16,1 LUFS · −1,1 dBFS | 0,979 · 0,953 |
| `werbevideo-2027-fassung2-480p` | 854 × 480, Level 3.0 | 0,90 + 0,10 = 1,01 Mbit/s | 23,7 MB | −15,9 LUFS · −0,7 dBFS | 0,960 · 0,909 |

Die drei Einträge sind auf der Video-Seite eine Familie (eine Karte, Wahl der Qualität); sie wurden mit
`--ersetzen` unter denselben Kennungen abgelegt (Family-Projekt.de-Video #44). Der Master liegt nicht im Depot.

**Wisch und Wischton, gemessen an der fertigen 1080p-Datei** (Bild für Bild, Ton aus der Tonspur der Datei):

| | Balken im Bild | Ton |
|---|---|---|
| Sende-Prüfer | zu sehen 17,83 bis 19,07 s (Bilder 535 bis 572), am schnellsten bei 18,4 bis 18,5 s | beginnt 17,816 s, über der Hälfte seiner Spitze 18,04 bis 18,79 s, am lautesten 18,32 s, unter 5 % ab 19,13 s |
| Auslieferungsprüfer | zu sehen 23,47 bis 24,70 s (Bilder 704 bis 741), am schnellsten bei 24,05 s | beginnt 23,441 s, über der Hälfte 23,69 bis 24,38 s, am lautesten 24,05 s, unter 5 % ab 24,78 s |

Der Ton beginnt mit dem Balken (höchstens ein halbes Bild davor) und endet mit ihm; danach klingt nur der
Hall. An der 720p- und der 480p-Datei gemessen: dieselben Zeiten. Die Tonspur der Datei liegt gegen die Mischung um 0,0 ms verschoben (Übereinstimmung 0,998). Der
Scanner-Ton ist herausgerechnet als Unterschied zweier Mischungen, mit und ohne Scanner
(`OHNE_SCAN=1 node geraeusche.mjs`); außerhalb der zwei Wische sind die beiden Mischungen gleich.

## Geprüft und nicht geprüft

**Geprüft:**

- Der fertige Master an Standbildern alle zwei Sekunden, dazu die Nahtstellen der umgebauten Szenen.
  Schwarz ist nur das Einblenden am Anfang (0,1 s); dunkel sind außerdem der Schnitt ins Fernrohr
  (0,2 s), der Schlüssel vor dunklem Grund (0,9 s, das Bild ist da) und das Ausblenden am Ende.
- Jede der drei Fassungen: Format mit `ffprobe`, `moov` vor `mdat`, 5 625 Bilder, 187,5 s, Lautheit,
  keine stille Strecke, SSIM gegen den Master.
- Die Musik gegen das Filmraster (Schlag +7 bis +11 ms), der Schnitt im Stück (kein Knacken: der Sprung
  dort ist kleiner als an anderen Abschnittsanfängen), der Ausklang bis zum Filmende.
- Wisch und Wischton an der fertigen Datei (Tabelle oben).
- `node tests/smoke_syntax.mjs` in diesem Depot; im Video-Depot `node tests/smoke.mjs` (557 grün · 0 ROT).
- Der Rücktausch zur eigenen Musik: `const MUSIK = EIGENE` in `werkzeug/ton.mjs`, vorher `node musik.mjs`
  (einmal durchgespielt, die Datei entsteht).

**Nicht geprüft:**

- Der Film in Bewegung, am Handy und am Tablet, und mit dem Ohr. Hier gibt es Standbilder und Messungen.
- Das schwebende Mikrofon am Android-Gerät (siehe oben: nachgezeichnet).
- Die Installierbarkeit aller 41 Karten (Messung der ersten Bausitzung, nicht wiederholt).
- Die Tablet-Ansicht quer für den freien Blick: nicht gebaut; die Telefon-Ansicht kommt stattdessen nah heran.
