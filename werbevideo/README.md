# Werbevideo Family Projekt 2027 (120 s, Entwurf)

Ein Werbevideo über die Apps auf family-projekt.de, gebaut mit HyperFrames
(HTML + GSAP + three.js), 1920 × 1080, 120 Sekunden, 128 BPM, 64 Takte.
Die Fassung von Oktober 2026 (67,5 s, „25 Apps“) ist der Stand `c24e02b` dieses Zweigs.

## Neu bauen

```bash
node musik.mjs                    # schreibt assets/music.wav (liegt nicht im Depot)
npx --yes hyperframes@0.8.111 snapshot . --at 20,47,70,88,117   # Standbilder zum Ansehen
npx --yes hyperframes@0.8.111 render . --quality delivery -o family-projekt-werbevideo-2027.mp4
```

## Was drinsteckt

| Zeit | Szene |
|---|---|
| 0–7,5 s | Kosmos-Bild (Sonne → Erde), Logo und Titel |
| 7,5–15 s | Sende-Prüfer und Auslieferungsprüfer (Bildschirmfotos mit erfundenen Angaben) |
| 15–45 s | **neu:** Private Akte (mit Hinweis auf Meine Familienakte), Notizblock, Mein Rezeptbuch im neuen Design, Mein Mixarium: je drei Telefone mit frischen Bildschirmfotos, im mittleren eine Aufnahme aus der App |
| 45–52,5 s | 41 Apps auf einem 3D-Ring, Flüssigmetall (three.js) |
| 52,5–67,5 s | Zeichen aus Sporen: Tresore, Netzwerk, Betrieb, Alltag & Lernen |
| 67,5–82,5 s | **neu:** für alle Betriebssysteme: Browser, Android, Windows; die elf Pro-Fassungen im Marktplatz Spezial |
| 82,5–97,5 s | **neu:** vier Ausschnitte aus den Stadt-Filmen mit den Figuren, ohne Sprache, je ein Thema als Schrift |
| 97,5–105 s | sieben von zwanzig Apps mit Leistung 100 |
| 105–112,5 s | Finden · Entdecken · Anbieten · Kostenlos · Ohne Konto · Offline nutzbar |
| 112,5–120 s | Logo, family-projekt.de |

Ring, Sporen und Schluss sind auf ihrer alten Zeit gebaut und werden als Abschnitte
später eingehängt (`abschnitt()` und `master.add(…)` in `index.html`, dieselbe
Verschiebung in `renderAt()` des three.js-Moduls).

## Woher die Zahlen kommen (Stand 01.01.2027)

- **41 Apps:** 39 sichtbare Einträge in `assets/config/listings.js` (41 Einträge, zwei auf
  Wartung) plus die zwei, die nur in PWA Toolpoint stehen (family-projekt.de selbst, Beutel).
  Die Liste `APPS` in `index.html` wirft einen Fehler, wenn sie nicht 41 lang ist.
- **11 × Android, 5 × Windows:** die Dateien `aktuell-android.json` und
  `aktuell-windows.json` je App unter `family-projekt.de/updates/<app>/`. Ob weitere
  Windows-Fassungen nur bei GitHub liegen, ist nicht geprüft.
- **Leistung 100:** `assets/config/spore-stand.json` vom 31.12.2026, Lighthouse 13.9.0,
  Handy; zwanzig Einträge, gemessen 23.–31.12.2026.

## Woher die Bilder kommen

- `assets/shots/akte-*`, `notiz-*`, `rezept-*`, `mix-*` und die App-Clips in `assets/clips/`:
  am 01.01.2027 im Browser von den ausgelieferten Web-Apps aufgenommen, nur mit
  Beispiel-Daten (erfundene Namen, keine echten Unterlagen).
- `assets/clips/stadt-*.mp4`: Ausschnitte aus `Datei-Organizer/app/discovery-*.mp4`.
- `assets/icons/m/`: die Zeichen der Karten aus `listings.js`; `assets/icons/pro/`: die
  Zeichen aus `assets/spezial/`.

## Eigene Zeichen

Für Company Brain, WorkFloh (nur in der Sporen-Szene), Muster Werbetechnik, SBKIM-Demo,
Jasons Tresor, Mein Tresor, KI-Schulung, Sage-Protokol und Beutel sind die Zeichen im
Video eigene SVG-Entwürfe (in `index.html`, Objekt `EM`).

Die Musik ist mit `musik.mjs` selbst erzeugt (keine fremde Aufnahme).
`vendor/` enthält GSAP 3.14.2 und three.js r160 unverändert.
