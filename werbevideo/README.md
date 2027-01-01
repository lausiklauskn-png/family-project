# Werbevideo Family Projekt 2027 (152 s, Entwurf)

Ein Werbevideo über die Apps auf family-projekt.de, gebaut mit HyperFrames
(HTML + GSAP + three.js), 1920 × 1080, 151,875 Sekunden, 128 BPM, 81 Takte.
Die Fassung von Oktober 2026 (67,5 s, „25 Apps“) ist der Stand `c24e02b` dieses Zweigs.

## Neu bauen

```bash
node musik.mjs                    # schreibt assets/music.wav (liegt nicht im Depot)
npx --yes hyperframes@0.8.111 snapshot . --at 20,36,60,99.3,117   # Standbilder zum Ansehen
npx --yes hyperframes@0.8.111 render . --quality delivery -o family-projekt-werbevideo-2027.mp4
```

Ohne Grafikkarte dauert der Durchlauf rund eine Viertelstunde.

## Was drinsteckt

| Zeit | Szene |
|---|---|
| 0–7,5 s | Kosmos-Bild (Sonne → Erde), Logo und Titel |
| 7,5–15 s | Sende-Prüfer und Auslieferungsprüfer (Bildschirmfotos mit erfundenen Angaben) |
| 15–24,4 s | Private Akte, mit Hinweis auf Meine Familienakte |
| 24,4–39,4 s | Notizblock in drei Teilen: Überblick · Prospekt als PDF auf dem Notizblatt, markiert · das Mikrofon über anderen Apps (Android) |
| 39,4–50,6 s | Mein Rezeptbuch: neues Design · Einkaufsliste mit demselben Mikrofon über dem Prospekt (Android) |
| 50,6–58,1 s | Mein Mixarium, dahinter Wasser mit Blasen (Shader) |
| 58,1–65,6 s | „40 PLUS“: die Karten auf einem 3D-Ring, Flüssigmetall (three.js) |
| 65,6–69,4 s | Perfect Skin Beauty: nur Zeichen und Name |
| 69,4–84,4 s | Zeichen aus Sporen: Tresore, Netzwerk, Betrieb, Alltag & Lernen |
| 84,4–99,4 s | Für alle Betriebssysteme: Browser, Android, Windows; die elf Pro-Fassungen im Marktplatz Spezial |
| 98,6–100,5 s | Übergang: ein schwarzes Loch (Shader) |
| 99,4–114,4 s | Sage-Protokol: Observatorium, schwarzes Loch, Werktruhe mit Schlüssel, Mycel |
| 114,4–129,4 s | Stadt-Filme mit den Figuren |
| 129,4–136,9 s | sieben von zwanzig Apps mit Leistung 100 |
| 136,9–144,4 s | Finden · Entdecken · Anbieten · Kostenlos · Ohne Konto · Offline nutzbar |
| 144,4–151,9 s | Logo, family-projekt.de |

Ring, Sporen, Betriebssysteme und Schluss sind auf ihrer alten Zeit gebaut und werden als
Abschnitte später eingehängt (`abschnitt()` und `master.add(…)` in `index.html`; dieselbe
Verschiebung steht in `renderAt()` des three.js-Moduls).

## Woher die Zahlen kommen (Stand 01.01.2027)

- **„40 PLUS“:** 41 sichtbare Karten in beiden Märkten ohne Doppelte (39 auf family-projekt.de,
  dazu family-projekt.de selbst und Beutel in PWA Toolpoint). Die Liste `APPS` wirft einen
  Fehler, wenn sie nicht 41 lang ist. Gemessen installierbar (Manifest und Service-Worker)
  sind 34, dazu Perfect Skin Beauty (vom Besitzer bestätigt) und PWA Toolpoint (im Quelltext);
  fünf Karten sind es nicht (Perfect Skin Fashion, Sage-Protokol, SBKIM-Demo, Sende-Prüfer,
  KI-Schulung). Deshalb steht am Ring „Apps und Werkzeuge“.
- **11 × Android, 5 × Windows:** `aktuell-android.json` und `aktuell-windows.json` je App unter
  `family-projekt.de/updates/<app>/`. Ob weitere Windows-Fassungen nur bei GitHub liegen, ist
  nicht geprüft.
- **Leistung 100:** `assets/config/spore-stand.json` vom 31.12.2026, Lighthouse 13.9.0, Handy;
  zwanzig Einträge, gemessen 23.–31.12.2026.

## Woher die Bilder kommen

- `assets/shots/akte-*`, `notiz-*`, `rezept-*`, `mix-*` und die App-Clips in `assets/clips/`:
  am 01.01.2027 im Browser von den ausgelieferten Web-Apps aufgenommen, nur mit
  Beispiel-Daten (erfundene Namen, selbst erzeugte Muster-Unterlagen, ein erfundenes Prospekt
  „Muster-Markt“).
- `assets/shots/mik-*`: **kein Foto.** Das Mikrofon über anderen Apps gibt es nur in den
  Android-Apps; es ist nach Maßen und Farben aus `Notizblock/paket/android/java/SchwebePlugin.java`
  und `Mein-Rezeptbuch/paket/android/LadenAppPlugin.java.vorlage` nachgebaut. Im Film steht
  „Android-App · Nachbau nach der App · erfundenes Prospekt“.
- `assets/clips/stadt-*.mp4`: Ausschnitte aus `Datei-Organizer/app/discovery-*.mp4` (1280×720).
- `assets/clips/sage-*.mp4`: Ausschnitte der Sage-Sequenzen in der größeren Fassung aus dem
  Erzeugungs-Verlauf (1280×720, die Truhe 1112×834 auf 16:9 beschnitten); dieselben Motive
  liegen kleiner in `Sage-Protokol/assets/video/`.
- `assets/icons/m/`: die Zeichen der Karten aus `listings.js`; `assets/icons/pro/`: die Zeichen
  aus `assets/spezial/`.

## Eigene Zeichen und Effekte

Für Company Brain, WorkFloh (nur in der Sporen-Szene), Muster Werbetechnik, SBKIM-Demo,
Jasons Tresor, Mein Tresor, KI-Schulung, Sage-Protokol und Beutel sind die Zeichen im
Video eigene SVG-Entwürfe (in `index.html`, Objekt `EM`).

Wasser mit Blasen und das schwarze Loch sind zwei Vollbild-Shader im three.js-Modul
(`vollbild()`), ohne fremde Bilder.

Die Musik ist mit `musik.mjs` selbst erzeugt (keine fremde Aufnahme).
`vendor/` enthält GSAP 3.14.2 und three.js r160 unverändert.

## Stand bei der Übergabe (01.01.2027)

**Fertig und am Standbild geprüft** (Standbilder mitten in der Szene, noch kein ganzer Durchlauf
dieser 152-s-Fassung): Zeitachse 151,875 s · Musik 81 Takte · „40 PLUS“ am Ring · Perfect Skin
Beauty · Wasser mit Blasen · schwarzes Loch als Übergang · Sage-Szene mit vier Ausschnitten ·
Notizblock in drei Teilen · Rezeptbuch-Einkaufsliste mit Mikrofon und Lupe.

**Nicht gemacht:** ein ganzer Render der 152-s-Fassung (der letzte ganze Render ist der
120-s-Zwischenstand, 11 bis 12 Minuten mit den voreingestellten Workern, ohne Grafikkarte) ·
die drei Auflösungen · Ansehen in Bewegung und Anhören der Musik · die Idee „Sporen formen
die Zahl“ (nicht begonnen).

**Bekannte Schwächen:** Private Akte zeigt oben die Hinweise „Backup“, „Spracherkennung“,
„KI-Schlüssel“ · die Notizblock-Fotos `notiz-1` bis `notiz-5` und der Clip sind Fassung 1.0.2,
die Prospekt-Fotos 1.0.3 · das Mikrofon über anderen Apps ist ein Nachbau, kein Foto.

**Rohmaterial in `quellen/`:** die Playwright-Skripte der Aufnahmen (`aufnahme-*`; sie legen die
Beispiel-Daten über die Oberfläche der ausgelieferten Web-Apps an, Adresse
`lausiklauskn-png.github.io/<App>/`, Fenster 390×844 bei Faktor 2; im Film auf 680 breit
verkleinert), der Nachbau des Mikrofons mit dem erfundenen Prospekt (`mikrofon/`), alle
geschnittenen Sage-Ausschnitte samt drei Alternativen (`sage-auswahl/`) und die Messung der
Installierbarkeit (`installierbar/`). Die Skripte schreiben in feste Ordner einer früheren
Sitzung; die Pfade am Kopf anpassen.
