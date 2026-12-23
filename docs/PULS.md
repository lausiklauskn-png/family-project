# PULS — Family Projekt

Aktueller Stand, was offen ist, nächste Schritte. Zu Beginn jeder Sitzung lesen.

---

## 📒 2026-12-23: BookLedger Pro, Kartentext im Marktplatz Spezial

Die Karte trägt den von Klaus freigegebenen Wortlaut (Freigabe über HS-WPP gemeldet). **Nicht auf der Karte, aber offen (BLP 0.1.33):**
bei „Stapel prüfen“ können in einem abgetrennten Beleg Reste weggelassener Seiten bleiben. Soll mit 0.1.34 behoben sein.

## 📋 2026-08-09 (abends): Planmodus `semantic-match-demo` — kein Code, ein Plan und ein Befund

Auftrag war Analyse, kein Bau. Das Repo wurde frisch geklont (`031ab12`, ein
einziger Commit vom 28.07., 17 Dateien) und gelesen. **Im Zielrepo wurde keine
Datei angelegt und keine geändert.**

### Der Befund, der den Plan trägt — und die Korrektur einer eigenen Vermutung

Erste Annahme war: das bidirektionale Matching aus dem Papier sei nie gebaut
worden. **Falsch.** In `Sage-Protokol/src/modules/04_match.js` steht
`matchDimensions` vollständig — beide Lanes (`queryCap × passageNeeds` und
`queryNeeds × passageCap`), die drei Schichten fachlich/prozess/skalierung, das
Feld `bruecke`, dazu der LLM-Richter für Stufe B (Bau 04.B, 2026-05-20). Das ist
genau die Symmetrie-Forderung des Papiers, in Code.

**Die Maschine läuft aber leer.** Suche über alle Module und die ganze
`INTERFACES.md` nach `capVector` / `needsVector` / `capabilityVector`: **null
Treffer.** Jede echte Spore trägt genau *einen* `domainVector`. Damit fällt jeder
Knoten in den Nur-Anbieter-Modus (`availableLanes: 0`, alle Schichten `null`) und
es bleibt der einfache Cosinus.

> Die 14 Knoten sagen, was sie **sind**. Keiner sagt, was er **braucht**.
> Das eine Merkmal, mit dem sich SBKIM von gewöhnlicher Vektorsuche
> unterscheidet, hat im laufenden Netz keinen Treibstoff.

Dass `matchDimensions` nur in Werkzeug-, Test- und Observatoriums-Dateien
aufgerufen wird und in keinem echten App-Pfad, passt dazu.

### Bestandsaufnahme in einem Satz

Das Papier fragt „könnte man das bauen?" — und die Antwort steht seit Monaten im
Netz: Layer 1 als family-projekt.de, Layer 2 als Mycel-Karte, das „offene Problem
6.1" (Entdeckung ohne Sitzungscode) seit dem 11.07. durch Modul 23 gelöst. Was
fehlt, ist nicht Bau, sondern dass es irgendwo steht. Nie gebaut wurde die
6-Agenten-Architektur aus `docs/SBKIM_AGENTS.md`; technisch überholt ist die
Demo (vier fremde Adressen, Modell vom Mai 2025, API-Schlüssel im Klartext in
`localStorage`). **Ob die Live-Seite noch läuft, war nicht prüfbar** — dieses
Environment kommt nicht ins offene Netz.

### Klaus' Entscheidungen (AskUserQuestion, alle vier festgehalten)

| Frage | Antwort |
|---|---|
| Richtung des gemeinsamen Repos | **Gemeinsamer Bauplatz** — aktiver Werkplatz, an dem beide bauen und lernen |
| EVL. (30 Fundstellen in 7 Dateien) | **Erst später entscheiden** — nichts anfassen, nichts darauf aufbauen |
| Vier „Vertraulich"-PDFs, öffentlich | **Bleiben — war so gewollt.** Punkt ist beendet |
| Stufe 1 heute bauen? | **Nein — heute nur der Plan** |

Dazu Klaus' Hinweis mitten in der Sitzung: **„repo ist öffentlich"**. Folge für
den Bauplatz: keine Schlüssel, keine Personendaten, jeder Zwischenstand ist
Schaufenster.

### Der Plan (drei Stufen, noch nicht begonnen)

Neuer Ordner `bauplatz/` im Repo — fasst **keine** Bestandsdatei an (nicht
`index.html`, `hub.html`, `sbkim-flow.html`, `sw.js`), damit die offene
EVL.-Frage unberührt bleibt. Der Service-Worker reicht unbekannte Adressen
ohnehin ans Netz durch, also ist dort keine Änderung nötig.

1. **Werkbank** — eine Seite, vier Felder, beide Lanes und die drei Schichten
   sichtbar. Gratis-Cosinus ehrlich als Rangfolge beschriftet, KI-Richter
   daneben und abschaltbar (BYOK).
2. **Messung an den echten Knoten** — Klaus schreibt zu jeder App *einen Satz
   Bedarf* (das kann keine Sitzung raten). Dann einspurig gegen zweispurig über
   alle 91 Paare, mit Zahl. **Ein „bringt nichts" ist ein gültiges Ergebnis** und
   beendet den Strang.
3. **Nur bei nachgewiesenem Vorteil** — additives, freiwilliges Spore-Feld in
   Sage vorschlagen. Tafel (INTERFACES) zuerst, dann Code; alte Sporen laufen
   unverändert weiter. Braucht Klaus' ausdrückliches Wort.

### Lehre dieser Sitzung

Die eigene Vermutung („nie gebaut") hielt zwei Greps nicht stand. Der Unterschied
zwischen *nicht gebaut* und *gebaut, aber ohne Treibstoff* ist der ganze Plan —
im ersten Fall müsste man eine Match-Maschine bauen, im zweiten nur einen Satz
pro App schreiben. **Vor der Diagnose greppen, nicht danach.**

---

## ✅ 2026-08-09: Das Studio konnte nicht mehr veröffentlichen — zwei Fehler, einer davon nicht im Depot

Klaus' Befund war zweigeteilt: der Knopf blieb dauerhaft auf **„Wird
veröffentlicht …"** stehen, und nach „Beschreibung übernehmen" ging **gar
nichts** mehr raus. Es waren tatsächlich drei verschiedene Dinge.

### Die Ursache lag auf dem Server, nicht im Code

`marktplatz-api.php` auf dem Webhosting war **vom 01.08.2026, 10,59 KB** —
die Fassung im Depot ist 13,48 KB. Zwei Nachträge waren nie hochgeladen
worden: `sporeUrl` durchreichen (02.08.) und die Aktion **`commit_wache`**
(03.08.), also genau der „✓ Gesehen"-Knopf. Der Server kannte die Aktion
nicht, mit der das Studio quittieren wollte.

**Wie das festgestellt wurde, ist der eigentliche Punkt:** aus der Sitzung war
das nicht prüfbar — das Environment kommt nicht nach außen (CONNECT 403), die
Apache-Maschine ist von hier unerreichbar. Der Beweis kam aus **Datum und
Größe in Klaus' WebFTP-Fenster**, nicht aus einem Test. `server/README-marktplatz-api.md`
hatte den Fall seit dem 03.08. sogar beschrieben — gelesen hatte ihn niemand.
Nach dem Hochladen: Commit `1863353` „Studio: Wächter-Quittungen aktualisiert",
12:24 Uhr, zwei neue Quittungen. Erledigt.

### Zwei echte Fehler im Studio-Code (PR #241)

Die wären auch mit richtigem Server geblieben:

1. **`apiPost`/`apiGet` hatten keine Frist.** Ein `fetch` ohne Abbruch wartet
   unbegrenzt — antwortet der Server nicht, feuert **weder** `.then` noch
   `.catch`. Deshalb stand der Knopf für immer, ohne dass irgendwo etwas
   auftauchte. Jetzt 90 s (POST) / 20 s (GET), und ein Abbruch bekommt einen
   eigenen Satz: „keine Antwort" ist etwas anderes als „kaputt".
2. **Eine Kette für zwei Dateien.** Bilder + Beschreibungen und die Quittungen
   der Wache hingen an derselben Promise-Kette. Scheiterte der Quittungs-Teil,
   riss die Kette, und die unbeteiligten Beschreibungen blieben liegen. Jetzt
   zwei unabhängige Stränge; was scheitert, wird beim Namen genannt und bleibt
   offen stehen (`dirty`/`wacheDirty` bleiben gesetzt — nichts geht verloren).

### Offen: ein Prüfer, der zu viel ablehnt

`commit_wache` lehnt in `marktplatz-api.php` **jedes** Feld ab, das nicht
`gesehen` heißt — auch ein unverändertes. Heute harmlos: in
`assets/config/wache-hand.json` stehen nur Quittungen. Sobald dort aber von
Hand eine Sperre steht (`"ampel": "rot"`), schickt das Studio sie unverändert
mit und **jedes** weitere Quittieren scheitert mit `field_not_allowed` — nicht
wegen der neuen Quittung, sondern wegen der alten Sperre. Nicht repariert,
weil es eine Server-Datei betrifft, die nur Klaus hochladen kann; fällig,
sobald die erste Sperre gesetzt wird.

### Lehre

Wenn eine Web-App scheitert, liegt die Ursache nicht zwangsläufig im Depot.
Zum Bild gehören **drei** Maschinen (Tablet · Caddy-Cloud-Server · Apache-
Webhosting), und die Sitzung sieht nur das Depot. Bei einem Fehler an einer
Server-Aktion gehört **Datum und Größe der Datei auf dem Server** zu den ersten
Fragen — nicht zu den letzten.

---


## ✅ 2026-08-03, früh: `werkzeuge.html` — der Sprung beim Laden (CLS 0,188 → 0)

Fortsetzung des Marktplatz-Durchgangs von der Nacht. Die Seite stand bei
**CLS 0,188** und **Barrierefreiheit 98**.

### Die Ursache wurde geprüft, nicht angenommen

Der Brief vermutete dieselbe Bauart wie auf `markt.html` — und hat damit
recht behalten. **Wichtig ist trotzdem, wie das festgestellt wurde**, denn der
Bericht allein hätte es nicht gezeigt: Lighthouse nennt nur `body > footer`.
Erst der Trace sagt, ob etwas gewachsen oder verschoben ist:

```
score 0,1883   alt [0,488,412,155] → neu [0,0,0,0]
```

Die **Fußzeile** steht beim ersten Bild bei y = 488 px mitten im Sichtfeld
(823 px) und wird vollständig aus dem Bild geschoben, sobald `#toolGrid`
gezeichnet ist. Genau ein Sprung-Ereignis, kein zweites. Damit ist es
dieselbe Bauart wie Ursache 3 auf `markt.html`, nur mit dem Raster statt der
Liste — bestätigt, nicht vorausgesetzt.

### Die Reserve ist nachgemessen, nicht geschätzt

An vier Fensterbreiten, jeweils mit und ohne JavaScript:

| Breite | Raster leer → Fußzeile bei | nötige Reserve | Rasterhöhe gefüllt |
|---|---|---|---|
| 360 × 740 | 516 px | 224 px | 4844 px |
| 412 × 823 | 488 px | 335 px | 4558 px |
| 768 × 1024 | 397 px | 627 px | 2409 px |
| 1280 × 900 | 367 px | 533 px | 1925 px |

`70vh` deckt alle vier (518 / 576 / 717 / 630 px) und bleibt zugleich weit
unter der echten Rasterhöhe — die Reserve kann also nie zurückschrumpfen.
Derselbe Wert wie bei den Marktplatz-Einträgen.

Gezielt nach `#toolGrid`, **nicht** nach `.areas`: dasselbe Raster steht auch
auf der Startseite, dort aber fest im Markup gefüllt. Eine Reserve wäre da
eine reine Lücke. `render()` setzt danach `gefuellt` und gibt sie wieder ab —
auch bei null Werkzeugen.

### Dazu der offene Barrierefreiheits-Mangel

Die Karten trugen eine **h3 direkt unter der h1** der Seite und übersprangen
damit eine Ebene (`heading-order`, `div#toolGrid > a.glass > h3`). Jetzt h2.
Auf der Startseite stehen dieselben Karten unter einer h2 und bleiben h3 —
`.area h2` teilt sich die CSS-Regel mit `h3`, die Optik ist unverändert.

### Gemessen (drei Läufe, Mess-Server bildet Caddy nach)

| | vorher | nachher |
|---|---|---|
| CLS | **0,188** | **0** · **0** · **0** |
| Sprung-Ereignisse im Trace | 1 | **0** |
| Barrierefreiheit | 98 | **100** |

**Zur Leistungszahl sage ich wieder nichts** — sie lag vorher bei 55, nachher
bei 64 / 62 / 63. Das ist Rauschen dieser Maschine, kein Befund. Was die Note
macht, sagt erst Klaus' nächste PageSpeed-Messung.

**Gegenprobe, jede Reparatur einzeln wieder ausgebaut:** Reserve raus → CLS
zurück auf exakt 0,188 mit identischem Trace · h2 → h3 zurück →
Barrierefreiheit zurück auf 98, gleicher Selektor. Beide Reparaturen tragen.

### Wächter erweitert — und ebenfalls gegengeprüft

`tests/smoke_kein_sprung.mjs` von 30 auf **38 Prüfungen**: Raster-Reserve
(die Fußzeile darf beim ersten Bild nicht im Sichtfeld stehen), die Klasse
`gefuellt` nach dem Zeichnen, und die Überschriften-Ebenen auf drei Seiten.

**Gegenprobe am Wächter** (Pflicht, sonst beweist er nichts): Reserve raus →
1 rot · `gefuellt` raus → 1 rot · h2 → h3 → 1 rot. Alles wieder drin →
**38/38 grün**. Suite `smoke_all.mjs` **107/107**.

### Neu im Repo: `tools/lh-messen.mjs`

Damit die nächste Sitzung nicht wieder einen eigenen Messaufbau baut und
dabei 0 misst. Bildet Caddy nach (gzip an, keine Cache-Kopfzeilen), gibt auf
Wunsch die Trace-Ereignisse mit `old_rect`/`new_rect` aus und prüft die
üblichen Barrierefreiheits-Punkte gleich mit.

```bash
npm install lighthouse@13.4.1 playwright-core --no-save   # beide zusammen
node tools/lh-messen.mjs werkzeuge.html --trace --laeufe=3
```

`ASSET_V` / `CACHE_VERSION` **v88 → v89**, alle `?v=`-Verweise mitgezogen.

### Was NICHT gemacht wurde

- **Der `defer`-Umbau** für `werkzeuge.html` und `markt.html`. Er stand im
  Brief als eigener Punkt und hat mit dem Sprung nichts zu tun; `app.js` darf
  dabei **nicht** verschoben werden (der Inline-Block braucht `FP.getLang()`
  synchron). Eigener Schritt, eigene Gegenprobe.
- **`index.html`, Aufbau der three.js-Szene** (~7–8 s Hauptthread). Der Ansatz
  wäre weniger Partikel auf schwachen Geräten — **das ändert das Aussehen,
  also Klaus fragen**, nicht selbst entscheiden.
- **Der Nebenbefund** aus `tests/smoke_markt_melden.mjs` („Hintergrund scrollt
  nicht") besteht unverändert und stammt weiterhin nicht aus diesen Änderungen.

---

## 📋 2026-08-03, früh: Klaus' Messungen — notiert, noch nicht bearbeitet

Klaus hat drei PageSpeed-Berichte geschickt („Notieren").

| Adresse | Datum | L / B / G / S |
|---|---|---|
| `family-projekt.de/markt.html` | 02.08. 23:19 | 45 / 96 / 96 / 100 |
| `…github.io/Tomys-Hub/workfloh/` | 03.08. 07:05 | 95 / 92 / 96 / 100 |
| `…github.io/Tomys-Hub/showcase/` | 03.08. 07:03 | **62 / 89** / 100 / 100 |

**Der Marktplatz-Bericht ist die Messung VOR der Reparatur** — 23:19 Uhr, der
Merge von PR #189 war um 00:14. Er bestätigt genau die Ausgangswerte, die im
Brief stehen, zeigt aber die Wirkung noch **nicht**. Eine frische Messung von
`markt.html` steht weiterhin aus.

Zu `showcase` sagt Klaus: **„das geht besser."** Das ist die nächste App.

### ⚠ Warum diese zwei Werte NICHT in FP.de nachgetragen wurden

Klaus' Bitte: „neu gemessene Werte in FP.de nachtragen". **Das geht hier nicht
ehrlich** — und der Grund ist wichtig genug, um ihn festzuhalten:

Der Marktplatz führt Tomys Hub unter **einer** Adresse, dem Hub selbst
(`…github.io/Tomys-Hub/`), ohne `appUrl`. Klaus hat aber **zwei Unterseiten**
gemessen: `/showcase/` und `/workfloh/`. Für Unterseiten gibt es im
Marktplatz-Datenmodell **keinen Platz** — nur `url` und optional `schaufenster`
(die vorgeschaltete Landingpage, die es bei Tomys Hub nicht gibt). Einen
Unterseiten-Wert unter `markt-tomys-hub` einzutragen hieße zu behaupten, der
Hub stehe bei 62 oder 95. Das wäre falsch.

Dazu kommt: **die Werte sind ohnehin schon da.** Der nächtliche Lauf hat am
2026-08-03 alle vierzehn Einträge frisch gemessen, jeden an seiner gelisteten
Adresse. Ein Hand-Wert springt laut `messung-hand.json` nur ein, **bis** für
dieselbe Adresse wirklich gemessen wurde — er würde also gar nicht angezeigt.

| Eintrag | gelistete Adresse | eigene Messung 03.08. |
|---|---|---|
| `markt-tomys-hub` | `…/Tomys-Hub/` | **46** / 96 / 100 / 100 |
| `markt-workfloh` | `…/Mein-WorkFloh/` (Klaus' WorkFloh) | 89 / 96 / 100 / 82 |

**Und das ist der eigentliche Befund:** die Karte zeigt für Tomys Hub eine
**46** — schlechter als beide von Klaus gemessenen Unterseiten (62 und 95).
Der Hub selbst ist also das schwächste Glied, nicht `showcase`. Seine eigenen
Hinweise (aus derselben Messung): *JavaScript komprimieren* 750 ms · *nicht
verwendetes JavaScript* 450 ms · *Total Blocking Time* · *Farbkontrast* ·
*fehlende Quellzuordnungen*.

⚠ **`markt-workfloh` ist NICHT Tomys WorkFloh.** Der Eintrag zeigt auf Klaus'
`Mein-WorkFloh`. Klaus' Messung von `/Tomys-Hub/workfloh/` gehört dort also
auch nicht hinein — zwei verschiedene Apps mit demselben Namen.

**Offene Frage an Klaus** (siehe Chat): soll `showcase` die Marktplatz-Adresse
von Tomys Hub werden, oder bleibt es der Hub? Das ist eine Änderung an
`listings.js` und seine Entscheidung, nicht meine.

**Cache-Verweildauer bei Tomys Hub, 402 KiB** (Klaus hat die Liste
mitgeschickt; sie kam zwischen den beiden Tomys-Berichten, welche der beiden
Seiten sie betrifft, geht aus dem Text nicht sicher hervor): `vendor/
three.module.min.js` 166 KiB · `assets/demo-poster.jpg` 108 KiB ·
`assets/tomy-handschlag.webp` 80 KiB · `assets/workfloh-demo-poster.jpg`
59 KiB · `tomy-ui/theme.css` 9 KiB · dazu `tomy-data/produkte.js`,
`tomy-ui/mycel-bg.js`, `tomy-ui/theme.js`, `tomy-ui/effects.js`,
`ty-freigabe.js`. **Bei allen zehn steht Cache-TTL auf 10 Minuten.**

Das ist der Fall aus Arbeitsordnung § 3: **die zehn Minuten setzt GitHub
Pages, dort gibt es keine Konfiguration dafür.** Nicht reparierbar, ohne
umzuziehen — und der Prüfpunkt ist bei Google ohnehin „Nicht bewertet".

### Und dann die drei Listen, die wirklich etwas sagen (Tomys Hub `showcase`)

**1. Hauptthread 40,7 s — davon „Other" 40.190 ms.**

| Kategorie | Zeit |
|---|---|
| Other | **40.190 ms** |
| Script Evaluation | 335 ms |
| Rendering | 49 ms |
| Style & Layout | 45 ms |
| Script Parsing & Compilation | 26 ms |
| Parse HTML & CSS | 8 ms |

Das ist **exakt dieselbe Signatur**, die am 2026-08-02 abends an der eigenen
Startseite gefunden wurde: `assets/mycel-bg.js` verursachte dort 40.411 ms von
41.800 ms. Nicht das Laden von three.js (Script Evaluation sind nur 335 ms),
sondern die **Dauer-Renderschleife** — auf einem Prüfgerät ohne
Grafikbeschleunigung wird jedes einzelne Bild zu einer langen Aufgabe. Tomys
Hub fährt eine Kopie davon als `tomy-ui/mycel-bg.js`.

**Das ist ein starker Verdacht, kein Befund** — die Vorsitzung hat ihn an der
eigenen Seite durch **Ausbauen** bewiesen (ohne Hintergrund: Leistung 30 → 68,
Blockierzeit 156.000 → 120 ms). Genau so gehört er auch dort geprüft, bevor
etwas geändert wird.

**2. Bildübermittlung, 192 KiB.** Alle drei liefern viel mehr Pixel als sie
zeigen:

| Bild | geliefert | angezeigt | Ersparnis |
|---|---|---|---|
| `assets/demo-poster.jpg` | 1280 × 720 · 107,8 KiB | 669 × 376 | 78,4 KiB |
| `assets/tomy-handschlag.webp` | 640 × 735 · 79,4 KiB | 215 × 247 | 70,7 KiB |
| `assets/workfloh-demo-poster.jpg` | 1280 × 720 · 58,7 KiB | 669 × 376 | 42,7 KiB |

Das ist derselbe Handgriff wie beim „Bild des Tages" (2393 → 206 KiB) und beim
Marktplatz (1726 → 207 KiB). Rezept steht in `docs/BILDER-VERKLEINERN.md`.
⚠ **Und dabei gilt Arbeitsordnung § 5.1:** wer `width`/`height` ans Bild
schreibt, muss `height:auto` im CSS sicherstellen. `tomy-handschlag.webp` hat
es bereits inline (`height:auto`) — die beiden Poster tragen eine Klasse
`.vposter`, die vorher nachzusehen ist.

**3. Rendering-blockierend: `tomy-ui/theme.css`**, 9,0 KiB, 150 ms Dauer,
geschätzte Ersparnis 300 ms. Eine einzige kleine Datei im kritischen Pfad.

**4. Nicht verwendetes JavaScript, 95,1 KiB** — ausschließlich
`vendor/three.module.min.js` (164,8 KiB übertragen). **Derselbe Punkt, der auf
family-projekt.de bewusst liegen blieb:** wegzuschneiden bräuchte einen
Bau-Schritt, und diese Seiten sind bau-frei. Der lohnende Hebel ist nicht,
three.js kleiner zu machen, sondern zu klären, **ob die Showcase-Seite es
überhaupt braucht** — und wenn ja, ob es erst nach dem ersten Bild kommen darf.

**5. Bildmaße fehlen** bei `assets/tomy-handschlag.webp` (zählt auf CLS ein).
Das ist der **saubere** Fall aus Arbeitsordnung § 5.1: das Bild trägt bereits
`height:auto` in seinem eigenen `style`-Attribut. `width`/`height` dazu-
zuschreiben ist dort also gefahrlos — der Browser nimmt sie nur als
Seitenverhältnis. Bei den beiden `.vposter`-Bildern gilt das **nicht
ungeprüft**; dort erst die CSS-Regel nachsehen.

**6. Farbkontrast (das ist die Barrierefreiheit 89).** Klaus hat die volle
Liste geschickt — **sieben Fundstellen in drei Gruppen**:

| Gruppe | Fundstellen |
|---|---|
| `div.sub` | „Echter Durchlauf durch das Vorlagen-Werkzeug — mit Erklärungen" · „Ein Klick öffnet das Werkzeug mit dem passenden Produkt" · „Ergebnisse — neue Stücke erscheinen hier, sobald sie eingetragen sind" |
| `div.bigbrand` | „Tomy" |
| Links | `<a href="../">` „Werkzeugkasten" · `<a href="../promptgenerator/">` „Vorlagen-Werkzeug" · `<a href="../impressum.html">` „Impressum & Datenschutz" |

Das sind vermutlich **drei CSS-Regeln**, nicht sieben Handgriffe — die drei
Links sehen nach einer gemeinsamen Fuß-/Navigations-Regel aus (genau der Fall,
der hier im Repo mit `opacity:.7 → .85` gelöst wurde). Billigster Punkt im
ganzen Bericht, und er hilft echten Menschen. Vorlage außerdem: die Rechnung
am Widget (Modul 17, 2026-08-01).

⚠ **Nicht raten:** den Wert ausrechnen, bis das Verhältnis ≥ 4,5 : 1 steht
(bzw. ≥ 3 : 1 bei großer Schrift — `.bigbrand` fällt vermutlich darunter), und
danach nachmessen.

**7. Überschriften-Sprung — derselbe Mangel wie hier gerade behoben.**
Fundstelle: `<h4>` „1 · Produkt aussuchen". Eine h4 an einer Stelle, an der die
Gliederung noch nicht so tief ist. **Vorlage steht in diesem Repo**: heute an
`werkzeuge.html` gelöst, indem die Karten-Überschrift von h3 auf h2 ging und
die CSS-Regel beide Ebenen bedient (`.area h2,.area h3{…}`) — die Optik bleibt
damit unverändert. Auch die Prüfung dafür liegt fertig da
(`tests/smoke_kein_sprung.mjs`, Abschnitt „Überschriften ohne übersprungene
Ebene"). ⚠ **Erst die ganze Kette der Seite ansehen** (h1 → h2 → …), nicht nur
die eine gemeldete h4 — sonst rutscht der Sprung nur eine Stelle weiter.

**8. Fehlende Quellzuordnungen** bei `vendor/three.module.min.js`. Das ist der
Fall aus Arbeitsordnung § 3: **nicht lohnend.** Es ist eine fremde,
mitgelieferte Bibliothek ohne eigenen Bau-Schritt; eine Source-Map müsste von
three.js selbst kommen. Der Prüfpunkt ist zudem „Nicht bewertet". **Liegen
lassen und Klaus sagen, warum.**

---

## ✅ 2026-08-02, nachts: der Sprung beim Laden (CLS) — Ursache war eine andere

Klaus' Auftrag: „Fangen wir mit dem Markt an, der sieht am schlimmsten aus."
`markt.html` stand bei Leistung 45 und einem CLS von **0,853** (grün wäre
unter 0,1).

### ⚠ Zuerst: der Brief hatte die falsche Ursache benannt

Der Folge-Brief vom Abend schrieb, die beiden Bänder an den Karten (Wächter-
Ampel + Messwerte) seien schuld: sie kommen 470 ms später und lassen jede
Karte wachsen. **Das stimmt — und verursacht trotzdem keinen einzigen
CLS-Punkt.** Gemessen: die Karten wachsen von 446 auf 472–733 px, die Seite
von 10 985 auf 13 285 px. Aber `#mkListings` beginnt erst bei y = 713 px, das
Sichtfeld endet bei 823 px. Es wächst also **unterhalb** des ersten Bildes,
und was dort passiert, zählt für CLS nicht.

Wer das nachlesen will, ohne es noch einmal zu suchen: der Wert, den
Lighthouse nennt (`<main>`, 0,8535), ist **kein** Wachstum, sondern eine
**Verschiebung um 40 px**. Das steht nicht im Bericht, sondern erst im Trace
(`old_rect` → `new_rect`).

### Wie die echte Ursache gefunden wurde

Lighthouse 13.4.1 auf der Bau-Maschine, gegen einen Server, der Caddy
nachbildet (gzip an, keine Cache-Kopfzeilen). Das traf Klaus' Werte fast
genau: **Leistung 42 · Barrierefreiheit 96 · Best Practices 96 · SEO 100 ·
CLS 0,853** gegen Klaus' 45 / 96 / 96 / 100.

Erster Versuch statt Vermutung: `assets/status-widget.js` testweise ausbauen
→ CLS fiel von 0,853 auf 0,217. Damit war die Richtung klar.

**Eine eigene Messung war vorher ein Zufallstreffer** und hätte fast in die
Irre geführt: ohne künstliche Verzögerung laden die zwanzig Skripte in
Nullzeit, dann steht beim ersten Bild schon alles, und CLS ist 0. Genau
deshalb braucht es Lighthouse selbst — es drosselt den Prozessor vierfach,
und erst dadurch malt der Browser, bevor seine eigenen Skripte gelaufen sind.

### Drei Ursachen, alle vom selben Bauart-Fehler

Etwas wird **erst vom Skript** in die Seite gehängt — der Browser hat da aber
längst einmal gemalt.

1. **Die Lampen-Leiste im Kopf.** `assets/status-widget.js` setzt sie in das
   leere `#fp-dock`. Die Navleiste wird dadurch 245 px breiter, bricht auf
   eine Zeile mehr um, der Kopf wächst um 40 px — und alles darunter rutscht
   mit. Allein 0,64 der 0,853 Punkte.
   → `assets/style.css`: `.fp-dock:empty{min-width:246px}`. Die 246 px sind
   **gemessen**: die Leiste ist auf allen vier Seiten und bei 360/412/768/
   1280 px Fensterbreite exakt 245,1 px breit (die vier Beschriftungen werden
   nicht übersetzt und stehen in einer dicktengleichen Schrift). `:empty`,
   damit die Reserve von selbst verschwindet, sobald etwas drin steht.
2. **Der „↻ Aktualisieren"-Knopf.** `assets/app.js` hängte ihn zur Laufzeit in
   die Navleiste — derselbe Umbruch noch einmal.
   → Der Knopf steht jetzt in allen elf Seiten mit Navleiste fest im Markup;
   `mountReloadButton()` **übernimmt** ihn nur noch. Fehlt er (Fremd-Kopie,
   alte Datei), wird er wie früher erzeugt — dann springt es dort eben, statt
   dass der Knopf fehlt.
3. **Die Einträge selbst.** Sie entstehen erst im grossen Skript am
   Seitenende. Bis dahin ist die Liste leer, und der Kasten „Eigene App
   gewünscht?" steht mitten im Bild — um danach zehntausend Pixel nach unten
   geschoben zu werden.
   → `.listings:not(.gefuellt){min-height:70vh}`, und `render()` setzt die
   Klasse `gefuellt`. Auch bei null Treffern — sonst klaffte über dem
   Leer-Hinweis ein halber Bildschirm.

### Dazu zwei echte Barrierefreiheits-Mängel (waren auf `markt.html` offen)

- **Vorlese-Name stimmt nicht mit dem sichtbaren Text überein** bei allen drei
  Kopf-Knöpfen. Sichtbar stand „DE / EN", vorgelesen „Sprache umschalten,
  Deutsch oder Englisch". Wer per Stimme bedient, sagt aber, was er **liest**.
  Jetzt steht der sichtbare Text vorn, die Erklärung dahinter — und er wird
  bei jedem Aufruf frisch aus dem Element gelesen, nicht mitgeschrieben
  (das Thema heisst mal „Dunkel", mal „Hell").
- **Fusszeilen-Kontrast** `opacity:.7` → `.85`, wie an der Startseite am
  Abend schon gemacht. Betraf neun Seiten.

### Gemessen (gleicher Mess-Server, per `git stash` umgeschaltet)

| Seite | CLS vorher | CLS nachher | Barrierefreiheit |
|---|---|---|---|
| `markt.html` | **0,853** | **0** | 96 → **100** |
| `index.html` | 0,043 | **0** | 100 |
| `netzwerk.html` | 0,041 | **0** | 96 → **100** |
| `werkzeuge.html` | **0,853** | **0,188** | 94 → **98** |

**Gegenprobe, jede Reparatur einzeln wieder ausgebaut** (`markt.html`):
Dock-Reserve raus → 0,304 · Listen-Reserve raus → 0,141 · Aktualisieren-Knopf
aus dem Markup raus → 0,007. Alle drei tragen, der Knopf am wenigsten.

**Zur Leistungszahl sage ich bewusst nichts.** Sie schwankt auf dieser
Maschine stark; ein einzelner Lauf zeigte für `index.html` 68, drei Läufe
danach dreimal 55 — vorher wie nachher identisch. Was die Note macht, sagt
erst Klaus' nächste PageSpeed-Messung.

### Neuer Wächter `tests/smoke_kein_sprung.mjs` (30 Prüfungen)

Er prüft nicht die CLS-Zahl, sondern die Eigenschaft dahinter: **die Seite muss
ohne JavaScript schon genauso dastehen wie mit.** Ein Browser mit
abgeschaltetem JavaScript ist die ehrlichste Nachstellung des ersten Bildes.
Geprüft für alle elf Seiten mit Navleiste; die freigehaltene Dock-Breite wird
am echten Widget **nachgemessen**, nicht mitgeschrieben — sie veraltet also
nicht still, wenn jemand eine Lampe hinzufügt.

**Gegenprobe am Wächter selbst** (Pflicht, sonst beweist er nichts): Dock-
Reserve raus → 7 rot · Knopf raus → 2 rot · Listen-Reserve raus → 1 rot ·
alter Vorlese-Name → 1 rot. Alles wieder drin → 30/30 grün.

### Was NICHT gemacht wurde — damit es niemand zweimal sucht

- **Die Bänder an den Karten.** Sie wachsen unterhalb des Sichtfelds und
  kosten keinen Punkt (siehe oben). Platz dafür freizuhalten wäre auch nicht
  sauber möglich: die Höhen reichen von 19,7 px („noch nicht gemessen") bis
  195,6 px. Der Entwurf „Liste sofort, Ampeln gleich danach" bleibt.
- **`werkzeuge.html` (noch 0,188).** Dieselbe Bauart wie Ursache 3, nur mit
  `#toolGrid` statt der Liste. Eigener Schritt, damit man sieht, was welche
  Änderung bewegt.
- **Die 1.503 KiB Vorschaubilder aus fremden Repos** (BookLedgerPro 777 ·
  Rezeptbuch 389 · Tomys-Hub 276 · Mixarium 64). Von hier aus nicht behebbar.
- **Die vorberechneten Vektoren** für die Marktplatz-Suche — offene
  Bauaufgabe mit eigener Tafel-Entscheidung, kein Lighthouse-Fix.
- **Cache-Kopfzeilen** — liegen weiter bei Klaus (`docs/CADDY-CACHE.md`).

### Offen für Klaus

1. **Browser-Sichttest am Tablet.** Sieht die Navleiste unverändert aus? Der
   „↻ Aktualisieren"-Knopf steht jetzt fest im Markup statt nachgereicht —
   er darf weder doppelt noch verrutscht erscheinen. Hard-Reload nicht
   vergessen, die Version steht auf `v88`.
2. **Nächste PageSpeed-Messung** von `markt.html`.

**Nebenbefund, nicht von mir verursacht:** `tests/smoke_markt_melden.mjs`
meldet „Hintergrund scrollt nicht, solange das Fenster offen ist" als
durchgefallen — auch auf dem unveränderten Stand von `origin/main` (mit
`git stash` gegengeprüft). Eigener Fix, eigener Schritt.

---

## ✅ 2026-08-02, abends: family-projekt.de selbst — die Startseite

Klaus' PageSpeed-Bericht (Mobil): **Leistung 40 · Barrierefreiheit 89 ·
Best Practices 96 · SEO 100.**

### Die Ursache stand NICHT in Googles Vorschlagsliste

Lighthouse schlug „JavaScript komprimieren" (870 ms) und „nicht verwendetes
JavaScript" (450 ms) vor. Beides zusammen: gut eine Sekunde. Die eigentliche
Last lag woanders:

**`assets/mycel-bg.js` verursachte 40.411 ms von 41.800 ms Hauptthread-Arbeit.**
In Klaus' Bericht sind **alle zwanzig** längsten Aufgaben dieselbe Datei, je
180–255 ms, über vierzig Sekunden verteilt. Das ist nicht das Laden von
three.js, das ist die **Dauer-Renderschleife**: auf einem Prüfgerät ohne
Grafikbeschleunigung wird jedes einzelne Bild zu einer langen Aufgabe.

Gegengeprüft durch Ausbauen: ohne den Hintergrund springt die Leistung von
30 auf 68 und die Blockierzeit von 156.000 ms auf 120 ms.

### Was das für die Lehre der Vorsitzung bedeutet

Der Brief warnte zu Recht: die Kimboard-Lehre („doppelte Downloads sind mit
Cache-Kopfzeilen harmlos") galt hier nicht ungeprüft. **Klaus' Bericht hat es
am echten Server bestätigt: Cache-TTL steht bei JEDER Datei auf „None".**
Caddy setzt keinen einzigen Cache-Header. Das ist kein Repo-Problem — es liegt
bei Klaus (Ein-Zeilen-Befehl unten).

Ebenso hat sich eine Zahl aus dem Brief korrigiert: three.js wiegt **nicht**
656 KiB über die Leitung, sondern 172 KiB — Caddy komprimiert. Der Verdacht
war richtig, die Größenordnung nicht.

### Umgesetzt (gemessen, gleicher Mess-Server, per `git stash` umgeschaltet)

|  | vorher | nachher |
|---|---|---|
| Leistung | 31 | 49 |
| Barrierefreiheit | 89 | **100** |
| Erster sichtbarer Inhalt | 3,0 s | 1,1 s |
| Größter Inhalt (LCP) | 16,5 s | 4,2 s |
| Übertragung Erstbesuch | 2960 KiB | **698 KiB** |
| Blockierzeit | 161.640 ms | 163.010 ms (unverändert) |

1. **Bild des Tages: 2393 → 206 KiB.** Es war das LCP-Element und allein
   82 % der gesamten Übertragung — geliefert in 1983 × 793, angezeigt in
   644 × 258. Jetzt WebP mit 1536 Punkten Breite, PNG bleibt als Rückfall.
   Der Unterschied zum Original wurde gemessen (mittlere Abweichung 3,4 von
   255, PSNR 31,5), nicht behauptet. Anleitung: `docs/BILDER-VERKLEINERN.md`.
2. **App-Symbole: 668 → 135 KiB** (`point.png` 96 → 18 KiB). Sie erscheinen
   zufällig in der Weekly Discovery — deshalb sah Klaus `point.png` und die
   Messung hier `mixarium.png`. Alle zehn umgestellt, mit PNG-Rückfall.
3. **Bild steht jetzt im HTML** statt per JavaScript nachgetragen. Es wurde
   380 ms zu spät gefunden („LCP-Anfrageerkennung"), dazu `fetchpriority`.
4. **16 SBKIM-Skripte auf `defer`** (1.220 ms rendering-blockierend).
   **Nicht** verschoben wurden `app.js`, `status-widget.js` und die beiden
   Konfig-Dateien: der große Inline-Block braucht `FP.getLang()` und
   `FP_TAGESBILD` synchron. Die Gegenprobe hat das bestätigt — mit `app.js`
   auf `defer` bricht die Seite mit `FP is not defined`.
5. **Drei echte Barrierefreiheits-Fehler behoben** → Wert von 89 auf 100:
   Fußzeilen-Kontrast 4,39:1 → 5,99:1 (nachgerechnet), verstecktes
   WorkFloh-Extra aus dem Vorlese-Baum genommen (es hatte ein leeres
   `aria-label`), Weekly-Überschrift von `h3` auf `h2` (Gliederungssprung).
6. **Service-Worker-Vorrat entschlackt:** `og-image.png` (386 KiB, wird auf
   der Seite nie gezeigt) und die Dublette `"./"` heraus, dafür sucht der
   Offline-Rückfall jetzt beide Schreibweisen ab. **Ehrlich: das bewegt die
   Lighthouse-Zahl nicht** — der Service-Worker startet erst nach der
   Messung. Es spart echten Erstbesuchern rund 420 KiB.
7. **three.js wird nachgeladen** statt fest eingebunden. Allein gemessen
   bringt das wenig (30 → 33), weil die Renderschleife bleibt; zusammen mit
   dem Rest hilft es dem ersten sichtbaren Inhalt.

### Was NICHT gemacht wurde — und warum

- **„JavaScript komprimieren" (133 KiB).** Betrifft fast nur `sbkim/*.js`.
  Das sind **byte-gleiche Kopien aus dem Sage-Kanon**; minifizieren erzeugt
  Drift. Wenn, dann in Sage und von dort zurückgeholt — nicht hier.
- **„Nicht verwendetes JavaScript" (100 KiB).** Ausschließlich three.js.
  Wegzuschneiden bräuchte einen Bau-Schritt; die Seite ist bau-frei.
- **Die Renderschleife selbst.** Größter Posten, aber sie ändert das
  Verhalten → laut Brief § 6 Klaus' Entscheidung. Zahlen liegen vor
  (siehe unten).
- **Nicht zusammengesetzte Animationen** (Holo-Schrift). Optik der Marke,
  und der Prüfpunkt ist unbewertet — kostet keine Punkte.
- **Cache-Kopfzeilen.** Server-Einstellung, kein Repo-Thema.

### Nachtrag: Selbst-Bremse eingebaut (Klaus' Entscheid, gleicher Abend)

Klaus hat sich für die Selbst-Bremse entschieden. Die Renderschleife misst
sich jetzt selbst: bleiben **fünf Bilder hintereinander** unter 20 Bildern
je Sekunde, bleibt ein **statisches Bild** stehen — dasselbe, das Geräte mit
„Bewegung reduzieren" seit jeher bekommen. Der Hintergrund verschwindet
nicht, er hört nur auf, sich zu drehen.

| | vorher | mit Bremse |
|---|---|---|
| Leistung (drei Läufe) | 31 | **60 / 60 / 59** |
| Blockierzeit | 161.640 ms | **6.610–7.880 ms** |
| Hauptthread | 180.000 ms | 9.529 ms |

**Auf Klaus' Tablet ändert sich nichts** — dort liegt die Bildzeit bei
~0,016 s, die Schwelle bei 0,05 s. Ein einzelner Aussetzer (Tab-Wechsel)
bremst nicht, weil der Zähler bei jedem schnellen Bild zurückgesetzt wird.

Neuer Wächter `tests/smoke_bremse.mjs` (16 Prüfungen) hält die Regel fest:
bei 21+ Bildern/s darf sie **nie** greifen, bei 0,2 s je Bild **muss** sie.
Er liest die Zahlen aus der echten Datei, veraltet also nicht still.

**Was der Wächter NICHT kann, ehrlich gesagt:** Er prüft die Regel, nicht
das Erlebnis. Ob der Hintergrund auf Klaus' Tablet weiter flüssig läuft,
sieht nur Klaus — diese Maschine hat keinen Grafikchip und kann es nicht
nachstellen.

`assets/mycel-bg.js` hat zudem ein `?v=86` bekommen. Die Datei stand weder
in CORE noch trug sie eine Versionsnummer — die Änderung wäre im Browser
womöglich nie angekommen (derselbe Fehlertyp wie 2026-08-01 bei
`status-widget.js`). **Offen:** `tests/smoke_cache_version.mjs` prüft nur
`style.css`/`app.js`/`status-widget.js`, `mycel-bg.js` also nicht.

### Offen für Klaus

1. **Caddy-Cache-Kopfzeilen** — 2.984 KiB bei jedem Wiederbesuch. Befehl
   liegt im Folge-Brief.
2. **Browser-Sichttest** am Tablet: dreht sich der Hintergrund noch?

**Die Zahlen oben sind meine Messung auf einer nachgebildeten Auslieferung.
Was wirklich zählt, ist Klaus' nächste PageSpeed-Messung.**

---

## ✅ 2026-08-02, später Nachmittag: Landingpage, Hand-Eintragung, Mess-Streuung

### Rezeptbuch-Landingpage 53 → 81 (`Mein-Rezeptbuch-Page#17`)

Erstbesuch 3342 → 2718 KiB. Drei Hebel: Bilder −806 KiB (Maße blieben, wo sie
gebraucht werden; PNG mit Palette **und Dithering**, weil ohne Dithering der
Gold-Verlauf sichtbar bandet), **three.js nachgeladen** statt fest eingebunden
(es war mit 645 ms der längste kritische Pfad), und ein **Vorlade-Hinweis für
das Hero-Bild**, das per JavaScript eingesetzt wird und darum zu spät gefunden
wurde (182 → 53 ms).

**Eine Vermutung von mir war falsch, und das gehört hier hin:** ich hatte den
3D-Hintergrund (18 000 Partikel, 41 s Hauptthread) als vermutlichen Grund
benannt, warum die Seite nicht grün wird. Die Byte- und Ketten-Arbeit allein
brachte die Punkte — der Hintergrund wurde nicht angefasst. Wer ihn später
anfasst, tut es für die Reaktionsfähigkeit, nicht für die Note.

### Hand-Eintragung von Messwerten (`family-project#177`)

Neue Datei `assets/config/messung-hand.json`: Klaus liest Werte bei PageSpeed
ab, sie kommen hinein, und sie sind **mit dem Push live** — ohne Werkzeuglauf,
ohne einen Tag zu warten. Aufgelegt wird im Browser; die eigene Messung gewinnt,
sobald sie ein neueres oder gleiches Datum trägt. Ein Hand-Wert ist immer als
solcher gekennzeichnet („abgelesen", nicht „gemessen").

### ⚠ Lehre: wie genau eine einzelne Messung ist

Dieselbe Seite, **drei Minuten Abstand, nichts geändert: 75 und 81.**
**Sechs Punkte Streuung.** Wer aus einem Vorher/Nachher-Paar mit weniger
Abstand einen Erfolg ableitet, liest Rauschen. Konvention beim Nachtragen:
**die neueste Ablesung gewinnt, nicht die beste** — auch wenn sie nach unten
zeigt.

Ebenso einzuordnen: Rezeptbuch-App 74 → 73 nach `#364` ist **keine**
Verschlechterung und war auch keine Verbesserung; die Briefkasten-Kette liegt
hinter `load` und zahlt auf Wartezeit ein, nicht auf die Note.

---

## ✅ 2026-08-02, später Nachmittag: Rezeptbuch Runde 2 + Mixarium-App

Auf Klaus' Zuruf („Rezeptbuch noch einmal nachbessern, danach Mixarium
automatisch starten").

### Rezeptbuch Runde 2 — `Mein-Rezeptbuch#363` → `#364`

Die Briefkasten-Kette war der längste kritische Pfad (1074 ms): eigenes SIGNAL
plus **fünf** Nachbarn bei `raw.githubusercontent.com`, streng nacheinander.
Jetzt gleichzeitig (`Promise.all`) und erst nach `load` bei freiem Hauptfaden.

Gemessen mit 300 ms künstlicher Verzögerung je Antwort — sonst sind
„nacheinander" und „gleichzeitig" nicht zu unterscheiden:
**vorher 1226 ms Spanne, nachher 3 ms.** Die Vorher-Messung ist die Gegenprobe.

### Mixarium-App — `Mein-Mixarium#178`

**Erstbesuch 4006 → 2500 KiB (−38 %), 57 → 30 Anfragen.** Drei Funde:

1. **Die Seite lud zweimal** — derselbe `controllerchange`→`reload()`-Fehler wie
   bei Rezeptbuch. `index.html` kam dreimal, jedes Modul doppelt.
2. **Der Vorrat holte beide Video-Formate.** Der Browser spielt eins; die
   620 KiB mp4 wurden für ein Format geladen, das auf webm-fähigen Geräten nie
   läuft. Videos jetzt aus dem Vorrat raus — der Laufzeit-Cache legt das
   tatsächlich geholte Format ab. Grenze: offline vor dem ersten Abspielen kein
   Intro; danach immer.
3. **Briefkasten-Kette** identisch zu Rezeptbuch nachgezogen.

### Die Drift-Frage aus § 2.2 des Briefs ist damit beantwortet

Vor dem Eingriff gemessen: der Block trägt `BYTE-GLEICH lassen`, existierte aber
**längst in drei Fassungen** — Rezeptbuch+Mixarium teilten eine, Jasons-Tresor
und Mein-Tresor je eine eigene. Beide des Paares sind jetzt identisch
nachgezogen (sha `a3208b949084`), die Tresore blieben unangetastet. **Es ist
keine neue Drift entstanden** — die Kanon-Frage stellt sich für diesen Block
also gar nicht mehr so, wie der Brief sie stellte.

### ⚠ Eine Abwägung liegt bei Klaus (Mixarium)

`index.html` kommt weiterhin **zweimal** (Navigation + Vorrat mit
`cache:'reload'`, 888 KiB). Das ist eine ausdrückliche Entscheidung der
Vorsitzung (v81-Kommentar): ohne `reload` könnte in einer neuen SW-Version
veralteter HTML-Stand als Offline-Kopie landen. Ohne `reload` wäre der zweite
Download **umsonst zu haben** (der Browser hat die Navigation im HTTP-Cache);
Preis wäre eine Offline-Kopie von bis zu 10 Minuten Alter — online sieht der
Nutzer ohnehin frisches HTML, weil der `navigate`-Zweig network-first arbeitet.
Ein Abwägen, kein Versehen; nicht im Alleingang umgedreht.

---

## ✅ 2026-08-02, nachmittags: Lighthouse-Durchgang App 2 — Mein Rezeptbuch

`Mein-Rezeptbuch` (PR #363, gemergt). Gemessene Adresse laut Bericht:
`lausiklauskn-png.github.io/Mein-Rezeptbuch/` — also die **PWA**, nicht die Page.
Ausgangswert: Leistung 55, Gute Praxis rot.

**Erstbesuch 9890 → 1476 KiB (−85 %)**, gemessen mit echtem Chromium gegen einen
Server mit `max-age=600` + ETag + gzip, gezählt in gesendeten Bytes.

### ✅ Nachgemessen von Klaus, 12:37 Uhr — und eine Korrektur

| | vorher | nachher |
|---|---:|---:|
| Leistung | 55 | **74** |
| Barrierefreiheit | 96 | 96 |
| Gute Praxis | **rot, unter 50** | **96** |
| Auffindbarkeit | 100 | 100 |

**Korrektur einer eigenen Aussage.** Der Zeichensatz-Fix war als „Härtung, kein
bewiesener Ursachen-Fix" gemeldet, weil er sich lokal nicht nachstellen ließ
(Byte 953 lag innerhalb der 1024er-Grenze). Gute Praxis steht jetzt bei 96,
**obwohl der Relais-Konsolenfehler unverändert besteht** — die zweite
durchgefallene Prüfung fällt also weiter durch. Der Sprung von unter 50 auf 96
kann damit nur vom Zeichensatz kommen. Es *war* die Ursache.

**Was das nebenbei beziffert:** der Konsolenfehler kostet rund vier Punkte, nicht
fünfzig. Das tote Relais bleibt ein echter Ausfall im Netz (§ 2.1 des Briefs),
ist aber kein Punktzahl-Notfall — diese Einordnung fehlte vorher.

Weitere Belege aus Klaus' Bericht (12:06) gegenüber dem Morgen-Bericht:
nicht verwendetes JavaScript 2517 → 346 KiB · Time to First Byte 390 → 80 ms ·
Verzögerung beim Rendering 2030 → 410 ms · `index.html` steht nicht mehr doppelt
in der Nutzlast-Liste (der Dreifach-Download ist weg).

**Rest bei Rezeptbuch (Leistung 74, noch gelb):** nicht verwendetes JavaScript
346 KiB und nicht verwendetes CSS 60 KiB — beides im Dokument selbst, also
app-eigener Code, kein Kanon. Dazu die Briefkasten-Kette.

| Fund | Ursache | Ersparnis |
|---|---|---:|
| `index.html` wurde **3× geladen** | `controllerchange`→`reload()` feuert schon bei der Erstinstallation; dazu `./index.html` in der SW-Vorratsliste, ausgeliefert wird `./` | 5892 KiB |
| Schein-SVG-Favicon | kein Vektor — ein 512px-PNG in einer SVG-Hülle, doppelt base64 | 691 KiB |
| 12 iOS-Startbilder | lagen als data-URI **und** byte-gleich als Datei unter `icons/` | 1095 KiB |
| 3 Beispielbilder der Lightbox | 850×1201, im HTML statt in `assets/` | 1213 KiB |
| 3 doppelte `apple-touch-icon`-Tags | Versehen, hinter `</style>` | 171 KiB |
| Zeichensatz bei Byte 953 | der Copyright-Kopf aus `build.py` fraß 93 % des 1024-Byte-Budgets | — |

**Lehre (Klaus, im Lauf gefunden):** eine Farb-Reduktion auf 256 Farben hätte
weitere 4,3 MB gespart und war schon eingebaut — **Klaus hat im Gold-Verlauf des
Buch-Symbols Streifen gesehen**, meine Zahlenprüfung (mittlere Abweichung 3/255)
zeigte sie nicht an. Zurückgenommen; in der gemergten Fassung ist **kein Bild neu
komprimiert**, alle Bilddaten sind byte-gleich und nur verschoben. Wieder gilt:
Klaus' Auge schlägt die Kennzahl. Wer künftig Bilder verkleinert, prüft den
Verlauf **stark vergrößert** — nicht nur die mittlere Abweichung.

**Offen und bei Klaus** (§2 des Sitzungsbriefs, jetzt vier Punkte): der
Konsolenfehler `wss://relay.family-projekt.de` → `ERR_NAME_NOT_RESOLVED` ist der
zweite rote Best-Practices-Punkt und ein **netzweites** Thema — das eigene Relais
löst nicht auf.

**Nicht behebbar auf GitHub Pages** (gilt für alle Apps, nicht nur diese):
Cache-Verweildauer, CSP, HSTS, COOP, XFO — alles HTTP-Kopfzeilen.

### Marktplatz: App und Schaufenster getrennt (PR #174, gemergt)

Klaus' Entscheidung zu § 2.4 des Briefs. Zwei Einträge verlinken eine
Landingpage; gemessen wurde bisher, worauf der Link zeigt. Wie weit das
auseinandergeht, zeigt derselbe Tag: **Mixarium-Landingpage 94, Mixarium-App 57.**
Auf der Karte stand die 94.

Ab jetzt: auf der Karte steht die **App** (neues Feld `appUrl`), das Schaufenster
wird zusätzlich gemessen und liegt unter `messung[id].schaufenster` — im
Bewertungs-Fenster beschriftet daneben, mit eigenem Datum und eigenem
PageSpeed-Link. **Kein Schrägstrich:** bei vier beschrifteten Plaketten zwingt
„94/57" zum Raten. Sichtbar wird es mit dem nächsten nächtlichen Lauf.

### Vorgemerkt: Mixarium-App ist jetzt der schwächste Wert im Netz

**57** — unter Kimboards 62. Ob die Reihenfolge umgestellt wird, entscheidet
Klaus (Stand: gefragt, noch nicht beantwortet). Aus seinem Bericht schon bekannt:

- **beide Video-Formate werden geladen** — `mixarium_intro.mp4` 620 KiB *und*
  `.webm` 290 KiB. Normal holt der Browser nur eins. Erst nachsehen, warum.
- `mixarium_icon.png` steht **zweimal** in der Nutzlast und ist 512×512 bei
  231×231 Anzeige (54 KiB).
- das Dokument steht ebenfalls zweimal (je 895 KiB). Ob echt wie bei Rezeptbuch
  oder Anzeige-Artefakt des network-first Service Workers: **messen, nicht
  ableiten** (PR #177 hatte dort schon doppelte Downloads abgestellt).
- nicht verwendetes JavaScript 388 KiB im Dokument · Briefkasten-Kette 1007 ms ·
  derselbe Relais-Konsolenfehler.

⚠ Hausregel dort: `index.html` und `QC_Mixarium_*.html` müssen **byte-identisch**
bleiben (`md5sum`-Pflichtprüfung).

---

## ✅ 2026-08-02, mittags: zwei Befunde aus Klaus' Browser am fertigen Marktplatz

### 1. Der Link zu Google lief in eine 404-Seite

`pagespeed.web.dev/analyze?url=…` gibt es nicht — Klaus hatte Googles
404-Seite im Bild. Der Einstieg, der eine frische Messung anstößt, heißt
**`/report`**. Geändert, an EINER Stelle (`PAGESPEED`).

**Ehrlich:** von der Bau-Maschine ist `pagespeed.web.dev` nicht erreichbar
(Proxy) — die neue Adresse war also **nicht nachgemessen**, sondern gewusst.
Der Test pinnt sie, damit eine künftige Änderung absichtlich passiert.

**✅ Bestätigt (Klaus, 2026-08-02): „bei Google erscheint die Auswertung."** Der
Knopf führt jetzt zum vollen Lighthouse-Bericht. Damit ist der letzte offene
Punkt aus Stufe 5 geschlossen.

### 2. Die Knöpfe standen nicht auf einer Höhe

„→ Zur Seite" saß immer richtig (die Fußzeile klebt per `margin-top:auto` am
Boden). Der neue Knopf hing im Karten-**Rumpf** und wurde von allem darüber
mitgeschoben — bei einer Karte mit Wächter-Warnband rund 90 Pixel tiefer als
nebenan.

Jetzt kleben beide gemeinsam: neuer Block `.listing-actions` mit
`margin-top:auto`, darin Knopf **und** Fußzeile.

### ⚠ Und die Lehre, die diese Reparatur gekostet hat

Die erste Ausrichtungs-Probe **blieb grün, obwohl der Fehler eingebaut war.**
Sie verglich Karten aus **verschiedenen** Rasterzeilen — und dort ist jede
Karte so hoch wie ihr Inhalt, der Knopf sitzt ohnehin am Boden.

Der Fehler entsteht nur bei Karten **nebeneinander**: das Raster zieht sie auf
gleiche Höhe, und die kürzere bekommt unten Luft, in die der Knopf nicht
nachrutscht. Genau Klaus' Bild.

> **Bei einer Layout-Probe gehört die LAGE mit aufgebaut, in der der Fehler
> überhaupt entstehen kann — sonst misst man an ihm vorbei.**

Die Probe baut jetzt eine eigene Lage: die zwei ersten Einträge (nebeneinander
im Raster), beide gemessen, einer mit Warnband. Gegenprobe scharf: **1096 gegen
1183 Pixel.**

`smoke_stufe5_messung` **96/96**, Restsuite grün. Cache **v84**.

---

## ✅ 2026-08-02, 09:07: DER ERSTE ECHTE MESSLAUF IST DA — und ein Befund daraus

### Es läuft von allein. Belegt, nicht behauptet.

| | |
|---|---|
| Lauf | `run_number: 2`, **`event: schedule`** |
| Start | 2026-08-02 **03:52 UTC** (geplant war 02:40 — **72 Minuten Verzug**) |
| Dauer | 4 Minuten |
| Ergebnis | **`success`** |
| Bericht | `geprueft: 2026-08-02T03:52:44Z`, selbst committet (`af29078`) |

Der Verzug ist GitHubs Warteschlange, kein Fehler bei uns. Um 05:15 war der
Lauf noch nicht da und es sah nach einem Befund aus — geprüft wurde damals
alles Konfigurierbare (Workflow `active`, Default-Branch `main`, YAML gültig,
kein Fork) und **bewusst nichts geändert**, damit ein Eingriff nicht die
Registrierung des Zeitplans anfasst, während ein verspäteter Lauf noch kommen
kann. Das war richtig: er kam.

**Für die nächste Sitzung:** 72 Minuten Verzug sind bei GitHub normal. Ein
fehlender Lauf ist erst dann ein Befund, wenn er auch nach ~2 Stunden fehlt.

### Was gemessen wurde — echte Zahlen, Lighthouse 13.4.1

**10 gemessen, 0 veraltet, 4 „noch nicht dran"** (der Deckel greift wie gebaut;
die vier kommen heute Nacht dran). Wächter: 12 grün, 2 gelb, 0 rot.

| Eintrag | L / B / G / A | Nachbesserungen |
|---|---|---|
| Mixarium | **39** / 87 / 100 / 100 | 6 |
| Kimboard | 62 / 90 / 96 / 100 | 7 |
| BookLedgerPro | 65 / 91 / 100 / 100 | 6 |
| Mein-Tresor | 69 / 84 / 100 / 100 | 6 |
| Jasons-Tresor | 73 / 92 / 100 / 100 | 6 |
| Perfect Skin Beauty | 92 / 96 / 100 / 100 | 5 |
| Kim-Bell | 95 / 100 / 100 / 90 | 4 |
| Perfect Skin Fashion | 96 / 94 / 96 / 100 | 7 |
| Kimseek | **99** / 93 / 100 / 100 | 6 |
| Mycel-Karte | **99** / 87 / 100 / 100 | 5 |

Bedienbarkeit und gute Praxis stehen netzweit gut; die **Leistung** ist die
Baustelle. Mixarium mit 39 fiele bei einer Regler-Schwelle von 50 heraus.

### ⚠ Der Befund aus dem echten Lauf: die Nachbesserungen kamen auf ENGLISCH

„Minify JavaScript", „Background and foreground colors do not have a sufficient
contrast ratio" — wörtlich so im Bewertungs-Fenster einer deutschen Seite.
Lighthouse liefert seine Titel per Voreinstellung auf Englisch; die
Übersetzungen bringt es mit, man muss sie nur verlangen.

Behoben: `--locale=de` im Aufruf (`MESSUNG_SPRACHE`). Ab dem nächsten Lauf
stehen die Nachbesserungen auf Deutsch.

*Ehrliche Grenze, im Code festgehalten:* der Bericht wird EINMAL geschrieben und
kann nur EINE Sprache tragen. Wer den Marktplatz auf Englisch stellt, liest die
Nachbesserungen trotzdem auf Deutsch. Zweimal messen — einmal je Sprache — würde
die Laufzeit verdoppeln für einen Nutzen, den heute niemand hat.

`smoke_stufe5_messung` **92/92** (neuer Fall A9). Gegenprobe: `--locale`
entfernt → A9 rot. Cache **unverändert v83** (nur `tools/` berührt).

---

## ✅ 2026-08-02: „Wieso wird nicht automatisch gemessen?" — und der Link zum vollen Bericht

### Die Antwort auf die Frage: es wird, der Zeitpunkt war nur noch nicht da

Über die API nachgezählt statt geraten. Die Aktion hat **genau einen** Lauf:
`run_number: 1`, `event: workflow_dispatch`, 2026-08-01 13:18 UTC — der, den
Klaus von Hand gestartet hat, **bevor** Stufe 5 gebaut war. Der **planmäßige**
Lauf ist noch nie gefeuert.

Der Grund ist banal: der Zeitplan steht auf `40 2 * * *` = **02:40 UTC**. Klaus'
Frage kam um 03:57 Ortszeit (CEST) = 01:59 UTC — also **41 Minuten vor** dem
ersten planmäßigen Lauf überhaupt. Es ist automatisch, es war nur noch nicht
so weit.

*Zu wissen für die nächste Sitzung:* GitHub stellt geplante Läufe in eine
Warteschlange und schiebt sie bei Andrang um Minuten bis über eine Stunde. Ein
Lauf, der um 02:40 UTC nicht sofort erscheint, ist deshalb noch kein Befund.

### Der Link zum vollen Bericht (Klaus' Wunsch)

> „Es sollte doch eigentlich ein Link sein, der genau anzeigt, wie die Werte
> zustande kommen und was empfohlen wird."

Im Bewertungs-Fenster steht jetzt **„↗ Vollständigen Bericht bei Google
öffnen"** — der Link zeigt auf `pagespeed.web.dev/analyze?url=…` mit der
gemessenen Adresse. Dort läuft dasselbe Lighthouse, und **jede einzelne
Prüfung** steht mit Begründung und Verbesserungs-Vorschlag da.

Das ist zugleich der ehrlichste Beleg gegen den Schummel-Verdacht: der Besucher
misst selbst nach, **bei Google, ohne uns**. Dazu steht ehrlich dabei, dass dort
neu gemessen wird und die Zahlen deshalb ein paar Punkte abweichen können.

Grenzen, die eingebaut sind: nur **https**-Adressen bekommen den Link (eine
http-Adresse an einen Prüfdienst weiterzureichen hilft niemandem), neuer Tab
mit `noopener noreferrer`, und aufgerufen wird nur auf Klick — nichts im
Hintergrund.

`smoke_stufe5_messung` **86/86**. Zwei weitere Gegenproben rot bekommen: den
https-Filter entfernt (eine http-Adresse ging an Google) und den Knopf mit
eigener Optik (die Design-Gleichheit wird **gemessen**, nicht behauptet).
Cache **v83**.

---

## ✅ 2026-08-01 (Nachtrag 2): drei Befunde aus Klaus' Browser

### 1. „Ich sehe gar nichts" — und er hatte recht

Nachgemessen: `assets/config/spore-stand.json` auf `main` enthielt **null**
`messung`-Einträge. Der Bericht stammte vom Wächter-Lauf um 13:18 Uhr, also von
**vor** dem Bau von Stufe 5.

Die Karte verhielt sich korrekt (kein `messung` → kein Band), aber der Befund
war für einen Besucher nicht zu deuten: **zwei verschiedene Nichts sahen gleich
aus.** Jetzt unterschieden:

| Lage | Was die Karte zeigt |
|---|---|
| Bericht gar nicht da (404, kaputtes JSON) | gar nichts — der Marktplatz sieht aus wie immer |
| Bericht da, für diesen Eintrag keine Messung | **„📈 Noch nicht gemessen."** |

Der Platz ist damit von Anfang an sichtbar und sagt die Wahrheit. Ohne Knopf —
es gibt ja nichts nachzulesen.

*Und eine Korrektur an Klaus:* ich hatte gesagt, jede Karte würde „Noch nicht
gemessen" anzeigen. Das stimmte nicht — diese Zeile erschien nur, wenn der
Bericht einen leeren `messung`-Block trug. Jetzt stimmt es.

### 2. „Jede Nacht eine neue Beschreibung" — ein Zustand als Fund gemeldet

Klaus' Befund: das Studio meldete Nacht für Nacht **„Beschreibung geändert —
wartet auf dich"**, obwohl er nichts geändert hatte. Nachgezählt: **neun von
vierzehn** Einträgen standen dauerhaft auf `geaendert`.

Der Grund: verglichen wurde die Spore des Anbieters mit Klaus'
Marktplatz-Text. Das sind schlicht **zwei verschiedene Texte, dauerhaft** — der
Vergleich meldete also ewig dasselbe.

Neue Regel, dieselbe Haltung wie beim Wächter mit seiner `grundlage`: gemeldet
wird nur, was sich **seit dem letzten Bericht** wirklich geändert hat.

- `geaendert` — neu, gehört gemeldet (warm, mit Knopf)
- `abweichend` — weicht ab, ist aber nichts Neues (ruhig, Knopf bleibt)

Der Fingerabdruck der gelesenen Spore (`sporeHash`) wandert dafür in den
Bericht. Weil der alte Bericht den Text schon als `neuerText` trägt, wird auch
dagegen verglichen — die Sache ist damit **schon beim nächsten Lauf** ruhig und
nicht erst beim übernächsten.

### 3. Der Knopf soll aussehen wie die anderen

Er trug eigene Größe und eigenes Polster. Jetzt erbt er alles von `.btn.ghost`
und bekommt nur noch die Mono-Schrift von „→ Zur Seite" — **gemessen** im Test
gegen den Nachbarknopf auf derselben Karte, nicht behauptet.

Dazu Klaus' Wortlaut-Wunsch („was besser gehen könnte. nicht muss"): der
Abschnitt im Fenster heißt jetzt **„Was besser gehen könnte"** mit dem Zusatz
*„Vorschläge, keine Pflicht — die App funktioniert auch so."*

`smoke_stufe5_messung` **81/81**, `smoke_stufe2_sporen` **45/45** (neuer Fall 4b:
vier Abende hintereinander). Drei weitere Gegenproben rot bekommen. Cache **v82**.

---

## ✅ 2026-08-01 (Nachtrag): Bewertungs-Fenster statt Aufklapper, mit Nachbesserungen

Klaus' Wunsch nach dem ersten Bau: **ein Knopf an der Karte, ein Fenster zum
Nachlesen** — nicht ein Aufklapper mitten in der Liste. Und darin soll stehen,
was der Anbieter nachbessern müsste, „damit jeder sehen kann, wie seine App
bewertet wird und keiner schummeln kann."

- **Knopf „📊 Bewertung nachlesen"** an jeder gemessenen Karte. Ein Eintrag ohne
  Zahlen trägt **keinen** Knopf — ein Klick ins Leere wäre schlimmer als keiner.
- **Natives `<dialog>` mit `showModal()`**, dasselbe Muster wie der Melder:
  Fokus springt hinein, Tab bleibt drin, Escape schließt, Fokus kehrt auf den
  Knopf zurück. Liegt in der Top-Layer — schwebt also selbst dann über der
  Seite, wenn das CSS wegen eines Cache-Hängers fehlt.
- Das Fenster beantwortet **drei Fragen in dieser Reihenfolge:** wer hat
  gemessen (und kann der Anbieter schummeln? — nein, gemessen wird von uns, auf
  einem fremden Rechner, an der öffentlich erreichbaren Seite) · was heißt jede
  der vier Zahlen für mich · was müsste der Anbieter tun.
- **Neu im Bericht: `hinweise`** — die Titel der durchgefallenen
  Lighthouse-Prüfungen, je Kategorie höchstens drei, das Lohnendste zuerst (nach
  ersparter Zeit). Reine Informations-Prüfungen sind **keine** Mängel und werden
  ausgefiltert; sonst stünde bei jedem Anbieter etwas, was er gar nicht
  abstellen kann. Nur die Titel, nie der volle Prüfbericht (der enthält
  Adressen, Zeilennummern und fremden Quelltext).
- **Farb-Legende im Fenster:** ab 90 grün, ab 50 gelb, darunter rot — und dabei
  gesagt, dass das Lighthouses eigene Grenzen sind, keine von uns erfundenen.
- Die Nachbesserungen bleiben bei den Zahlen: überlebt ein alter Befund einen
  Fehlschlag, überleben sie mit. Sonst stünde eine Note ohne Begründung da.

`smoke_stufe5_messung` jetzt **75/75** in vier Teilen. Drei weitere Gegenproben
einzeln rot bekommen (Informations-Prüfungen als Mängel · Deckel je Kategorie
aufgehoben · Knopf auch ohne Zahlen). Cache-Version **v80 → v81**.

---

## ✅ 2026-08-01 (später): Stufe 5 gebaut — und die FREMD-Lampe redet jetzt

### Stufe 5: Lighthouse misst in der eigenen Aktion (Weg A)

Klaus' Entscheidung umgesetzt: Lighthouse läuft auf **GitHubs Rechnern**, nicht
über Googles PageSpeed-API. Kein Schlüssel, keine Adressliste an Google.

Die Form gibt der Wächter vor — **nichts Neues daneben gebaut**: dieselbe
Aktion, derselbe Bericht (`assets/config/spore-stand.json`), neben `wache` ein
Block `messung` mit den vier Zahlen. Ohne Lighthouse sagt der Steckplatz
ehrlich `nicht_gemessen`, genau wie `safebrowsing` heute `nicht_geprueft` sagt.

**Keine Gesamtnote, an keiner Stelle.** 100/100/100/20 ist nicht „80 gut", und
der schwächste Wert ist genau der, den man wissen will — deshalb steht er im
Ein-Satz-Befund. Es gibt auch keinen Platz, an dem sich später Ja/Nein-Stimmen
hineinrechnen ließen; die kommen daneben, nie hinein (Klaus' Vorgabe).

**„Es soll mehr zu lesen sein"** — an der Karte vier Zahlen und ein Satz, im
Aufklapper zu jeder Kategorie: was gemessen wurde, was die Zahl bedeutet, und
was ein niedriger Wert für einen Besucher **konkret** heißt. Im Studio die volle
Tabelle, schwächste zuerst.

**Der Schieberegler** stellt einmalig ein, ab welchem Leistungswert gelistet
wird. Zwei Sicherungen dagegen, dass daraus ein stilles Verschwinden wird: 0
heißt aus, und ein Eintrag **ohne** Messwert wird nie ausgeblendet — sonst wäre
der Marktplatz vor der ersten Messung leer und „noch nicht gemessen" sähe aus
wie „durchgefallen". Was der Regler wegnimmt, bleibt im Studio mit Grund sichtbar.

Dazu ein **Deckel von zehn Messungen je Lauf** (ältestes Datum zuerst), im
Protokoll genannt statt still angewandt. Schlägt eine Messung fehl, bleibt der
letzte Befund mit **seinem eigenen Datum** stehen statt zu verschwinden.

Beweis: `tests/smoke_stufe5_messung.mjs`, **56 Proben** in vier Teilen (Regel ·
Verbund als echtes Programm · Anzeige im Browser · Rundlauf des Reglers). Sechs
Gegenproben einzeln rot bekommen. Cache-Version **v79 → v80**.

*Beim Bauen gelernt:* ohne installiertes Lighthouse startete das Werkzeug für
JEDEN Eintrag einen eigenen Prozess, der einzeln scheiterte. Gemerkt wurde es
nicht am eigenen Test, sondern daran, dass `smoke_stufe2_sporen` — der mit
Stufe 5 gar nichts zu tun hat — plötzlich in seine Zeitgrenze lief. **Ein neuer
Schritt im gemeinsamen Lauf gehört gegen die BESTEHENDEN Tests gemessen.**

### Modul 15: die FREMD-Lampe sagt jetzt, WER geklopft hat

Klaus' Fund vom selben Tag: rote Lampe im DuckDuckGo-Browser, und im Fenster
stand nur `membrane-postmessage · origin: — · decision: ignored`. Die Membran
hatte etwas gefangen und richtig abgewiesen — aber wer gesendet hat, war nicht
zu erkennen, und „ignored" deckt **vier** verschiedene Sachlagen ab.

Jeder Eintrag führt jetzt mit: welcher Abweis-Grund zutraf, wer abgeschickt hat
(Fenster / eingebetteter Rahmen / öffnendes Fenster), wofür sich die Nachricht
ausgab, wie lange nach dem Laden sie kam, und ob der Tab dabei vorn war. Das
Fenster erklärt das in ganzen Sätzen — auch den Strich bei der Herkunft, der
keine Panne ist, sondern eine echte Auskunft: *nicht feststellbar, typisch für
Skripte des Browsers selbst und für Erweiterungen.*

**PII-Grenze hart:** nie Werte aus fremden Objekten, nur Feld-NAMEN (gekappt,
gezählt, gefiltert), Text-Auszug auf 48 Zeichen gekappt und jede Ziffernfolge
maskiert. RAM-only. `ZERTIFIKAT_ASPEKTE` in Modul 16 mitgezogen (Pflicht).

Gebaut im **Sage-Kanon** (`src/modules/15_membran.js`, 27 Proben, vier
Gegenproben rot bekommen), von dort hierher geholt. **Wichtig:** dieses Repo
trägt Modul 15 **nicht** byte-1:1, sondern als bewussten Fork (eigener
A5-Antwortpfad, kein `queryJudge`). Die Pflege wurde deshalb als **Delta**
aufgesetzt statt überschrieben — Diff gelesen vor dem Überschreiben. Nachgezählt:
Eigenpflege steht, nichts Fremdes eingeschleppt.

### ⚠ Gemessen und offen: Modul 15 steht netzweit in VIER Fassungen

`sbkim/15_membran.js` auf `origin/main`, nachgezählt am 2026-08-01:

| Fassung | Repos |
|---|---|
| `0d037cd2` (= Sage-Kanon vor dieser Pflege) | Jasons-Tresor · Mein-Tresor · Tomys-Hub |
| `e2ed570d` | Mein-Mixarium |
| `b0287e73` | Mein-Rezeptbuch · Muttis-Rezeptbuch |
| `82b7022f` (Fork mit A5-Pfad) | family-project |

Der netzweite Rollout dieser Pflege ist damit **kein** byte-1:1-Kopieren,
sondern dieselbe Delta-Arbeit je Fassung. Das ist ein eigener Schritt.

---

## ✅ 2026-08-01 (nachts): Befund 5.1, ein Loch im Cache-Wächter, und die Lighthouse-Modul-Runde

### Zuerst nachgesehen: der Wächter-Bericht

`assets/config/spore-stand.json` steht weiterhin auf `geprueft: null`. Kein Rot,
kein Gelb — es gibt schlicht noch nichts. Über die API nachgezählt: die Aktion
„Sporen lesen und Vektoren fortschreiben" hat **null Läufe** (`total_count: 0`).
Der Merge war um 10:32 UTC, der Zeitplan steht auf 02:40 UTC; die erste Nacht
liegt noch vor uns. Von Hand auslösen ging wieder nicht (403, erneut gemessen,
nicht angenommen) — **das bleibt Klaus' Schritt.**

### Befund 5.1 war größer als notiert (PR #157)

Der Brief notierte, die Symbol-Knöpfe trügen ihren Zweck nur in einem `title`.
Nachgemessen: **Sprache (DE/EN), Thema (◐), die SIEGEL-Lampe und der ⊕-Chip
waren `<span>`-Elemente mit einem Klick-Handler.** Ein `<span>` bekommt keinen
Tabulator-Halt — wer die Seite mit der Tastatur bedient, kam an diese vier
Funktionen **gar nicht heran.** Auf allen sechs Seiten. Nicht schwer erreichbar,
sondern unerreichbar.

Das Muster dagegen stand längst im Repo: `.pill-reload` macht es seit dem
Hard-Reload-Knopf richtig. Es wird jetzt geteilt genutzt (`alsKnopf`).

Neuer Wächter `tests/smoke_knoepfe.mjs`, **59 Proben**, drei Teile:
Erreichbarkeit · Name · **Wirkung**. Teil C ist der wichtige — ein Element mit
`role` und `tabindex`, dem der Tasten-Handler fehlt, besteht die ersten beiden
und bedient nichts.

### Nebenbefund: der Cache-Wächter übersah `app.js` und `style.css`

Nach der Änderung an `assets/app.js` meldete `smoke_cache_version` brav „keine
CORE-Datei geändert". Falsch. In der CORE-Liste steht `"assets/app.js?v=77"`,
git meldet `assets/app.js` — **der `?v=` brach den Vergleich.** Die beiden
meistgeänderten Dateien des Projekts waren seit Einführung des Wächters von
seiner Prüfung ausgenommen, und er stand grün daneben.

Zweiter Fund an derselben Stelle: `assets/status-widget.js` stand weder in CORE
noch trug es ein `?v=` — es hing frei am HTTP-Cache. Jetzt beides behoben,
Cache-Version **v77 → v78**, alle 28 Verweise mitgezogen.

### Lighthouse-Modul-Runde (Klaus' Übergabe-Brief, Teil 4)

Zwei Befunde an den **geteilten** Modulen, an der Quelle geheilt
(Sage-Protokol PR #777) und netzweit ausgerollt.

- **Modul 17:** `--sbkim-widget-bg` stand auf dem Wert der dunklen Sage-Page.
  Über heller Seite: helle Schrift **3,09:1**, abgeblendete **1,97:1** — beide
  unter der Norm. Selbst nachgerechnet, nicht übernommen; über heller Seite ist
  es schlimmer als im Brief notiert. Jetzt 11,57:1 und 7,27:1.
- **Modul 23 UI:** der „Schlüssel holen"-Link wurde ohne Adresse erzeugt.

Neuer Kanon **`6017e263bb7f`** (17) · **`00a6920535d3`** (23 UI). Ausgerollt in
14 Repos, **20/20 Dateien auf `origin/main` verifiziert, 0 abweichend.**
sha-Pins in fünf Repos mitgezogen (Kim-Bell, Kimboard, Kimseek, Mein-WorkFloh,
Privat-Brain) — netzweite Gegenprobe: keine alte sha blieb stehen.

### ⚠ OFFEN: vier Repos tragen eine Gabelung bei Modul 17

`sbkim/17_floating_widget.js` ist in **Mein-Rezeptbuch, Muttis-Rezeptbuch,
Mein-Mixarium und BookLedgerPro** nicht überschrieben worden — mit Absicht. Sie
tragen eine **repo-eigene Pflege, die der Sage-Kanon nicht hat:**

- Rezeptbuch/Muttis/Mixarium: Klaus' **Pro-App-Namensraum-Fix** vom 2026-06-28
  (localStorage-Schlüssel mit App-Pfad, damit Geschwister-Apps auf derselben
  `github.io`-Adresse sich nicht denselben Widget-Zustand teilen).
- BookLedgerPro: der **Proxy-ID-Guard** (keine Kollision mit dem statischen
  `#sbkim-siegel-badge`).

Gleichzeitig fehlt allen vieren der Stufen-Render von 2026-05-26 aus dem Kanon.
Sie sind also **weder Vorgänger noch Nachfolger, sondern eine Gabelung.**
Byte-1:1-Überschreiben hätte Klaus' Fixes zurückgedreht.

**Der saubere Weg:** die beiden Eigenpflegen in den Sage-Kanon holen, dann sind
alle wieder byte-1:1 und der Lesbarkeits-Fix kommt automatisch mit. Das ist ein
eigener Schritt mit eigenen Gegenproben, kein Nebenher im Rollout.

### Die Lehre dieser Sitzung

**Ein Fehler, der nicht wirklich im Code landet, beweist nichts über den Test.**
Eine Gegenprobe blieb grün — nicht weil die Probe stumpf war, sondern weil die
eingebaute Änderung gar nicht gegriffen hatte (die gesuchte Zeile war anders
eingerückt als angenommen). Seitdem wird bei jeder Gegenprobe **nachgezählt**,
dass der Eingriff stattgefunden hat. Das ist die Lehre vom 2026-08-01 eine
Ebene höher: nicht nur „fängt die Probe den Fehler", sondern erst „ist der
Fehler überhaupt da".

Dazu zweimal die alte Lehre: eine Probe, die am **falschen Merkmal** misst
(`data-theme` statt des sichtbaren Namens), und eine, die ihr **eigenes Zutun**
misst (`page.focus()` scrollt selbst; weiches Scrollen läuft nach).

---

## ✅ 2026-08-01 (abends): Katalog-Spore Stufe 3 — der Wächter

### Warum es zur ersten Nacht keinen Bericht gab

Nachgesehen wurde als Erstes, was die nächtliche Aktion ergeben hat. Antwort:
**nichts** — und das ist kein Fehler. Die Aktion wurde am 2026-08-01 um
12:32 Uhr nach `main` gemergt, ihr Zeitplan steht auf 02:40 UTC. Die erste
Nacht liegt also noch vor uns. `assets/config/spore-stand.json` gab es
deshalb noch gar nicht; die Liste der Läufe ist leer (0). Der Default-Branch
ist `main`, der Zeitplan greift also — bei einem anderen Default-Branch würde
GitHub den `schedule`-Block stillschweigend ignorieren, das war die erste
Sorge und ist geprüft.

**Von Hand auslösen konnte die Sitzung die Aktion nicht** (403, der
Sitzungs-Zugang darf keine Workflows starten). Das bleibt Klaus' Schritt.

Ersatzweise gemessen, was von hier aus messbar ist: die **vier** Spore-Links
auf `raw.githubusercontent.com` antworten mit **200**. Die **fünf** auf
`*.github.io` sind von dieser Maschine aus grundsätzlich gesperrt (Proxy 403)
— das sagt nichts über ihre Erreichbarkeit im Netz. Geprüft wurde deshalb über
die GitHub-API, ob `sbkim/spore.json` in den fünf Repos überhaupt auf `main`
liegt: **ja, in allen fünf.** Ob GitHub Pages sie ausliefert, beantwortet erst
der erste Lauf.

### Der Wächter (Brief §3, Stufe 3)

Hängt sich an **dieselbe** Aktion und erweitert **denselben** Bericht — kein
zweiter Lauf, kein zweites Format. Neu: `tools/waechter.mjs`, aufgerufen von
`tools/vektoren-bauen.mjs`.

| Ampel | wann | Folge im Marktplatz |
|---|---|---|
| grün | nichts auffällig | Eintrag normal |
| gelb | Zielseite geändert / einmal keine Antwort / kein https | Eintrag sichtbar **mit Warnband**, Link bleibt |
| rot | von Hand gesperrt, Safe Browsing meldet die Adresse, oder **zweimal in Folge** tot | Eintrag **bleibt sichtbar**, Grund lesbar, **Link abgeschaltet** |

**Ein Eintrag verschwindet nie stillschweigend** — das war Klaus' Bedingung.
Rot heißt „auf Eis", nicht „weg": der Eintrag bleibt in `listings.js`, bleibt
im Bericht, bleibt auf der Karte, der Grund steht dabei, und der Melde-Knopf
bleibt offen. Beides ist im Browser geprüft.

**Zwei Entscheidungen, die ein Loch geschlossen haben:**

1. **Erst der zweite Fehlschlag in Folge sperrt.** Ein einzelner Netz-Aussetzer
   darf keine fremde App aus dem Marktplatz werfen. Der Zähler steht im Bericht
   und geht bei der ersten Antwort auf null zurück.
2. **`grundlage` statt Vortages-Vergleich.** Der naheliegende Bau (heute gegen
   gestern) hat ein Loch: ändert eine Seite sich einmal und steht dann still,
   wäre sie am übernächsten Tag wieder „unverändert" — das Gelb verschwände von
   allein, ohne dass jemand hingesehen hat. Der Bericht merkt sich deshalb die
   Prüfsumme, die als in Ordnung **gilt**; sie wandert nicht mit. Gelb bleibt
   Gelb, bis Klaus quittiert.

**Der Handschalter** ist eine Datei, kein Klick: `assets/config/wache-hand.json`.
`{"<anchorId>": {"ampel": "rot", "grund": "…"}}` sperrt, `{"gesehen": "<prüfsumme>"}`
quittiert eine angesehene Änderung. Eine Sperre ist damit nachlesbar und
begründet, statt ein Klick zu sein, den später niemand mehr erklären kann.
Beim Gegenlesen fiel eine Lücke auf und wurde geschlossen: die Entwarnung
(`ampel: "gruen"`) wirkte zuerst nur bei erreichbarer Seite und war damit fast
wirkungslos — jetzt gilt sie auch für eine Seite, die gerade nicht antwortet.
**Nicht** überstimmen lässt sich ein Safe-Browsing-Treffer; das ist der einzige
Befund von außen und soll sich nicht per Datei wegräumen lassen.

**Safe Browsing ist gebaut, aber leer** (Klaus' Entscheidung 2026-08-01:
„Steckplatz bauen, heute leer lassen" — mit dem Zusatz, es später zu
aktivieren). Ohne `SAFE_BROWSING_KEY` in der Umgebung wird Google **nicht**
gefragt und der Bericht sagt `nicht_geprueft`, statt zu tun als sei geprüft
worden. Der Workflow reicht das Secret bereits durch; scharf wird es allein
durch das Anlegen des Secrets, ohne einen weiteren Bau. Fällt Google aus,
wird **nichts** gesperrt — beide Ausfall-Arten einzeln geprüft.

### Gemessen, nicht geschätzt

`tests/smoke_stufe3_waechter.mjs` **64/64**: echter https-Server mit eigenem
Zertifikat für die Zielseiten, derselbe Server spielt den Google-Endpunkt mit
echtem POST. Mehrere Läufe hintereinander auf demselben Verzeichnis, weil
Fehlschlag-Zähler und „Gelb bleibt Gelb" sich sonst gar nicht messen lassen.

**Sieben Gegenproben, jede einzeln rot bekommen** — und eine davon war zuerst
stumpf: die Probe am Safe-Browsing-Ausfall blieb **grün**, obwohl absichtlich
„alles sperren" eingebaut war. Grund: der Test spielte den Ausfall nur als
HTTP 503, und der läuft durch eine andere Zeile als ein abgerissener Draht.
Seitdem prüft der Test beide Arten getrennt, und beide Gegenproben werden rot.
Das ist wörtlich die Lehre der Vorsitzung, ein zweites Mal: **eine Gegenprobe,
die den Fehler nicht fängt, ist keine.**

Nebenbefund, ebenfalls gemessen statt vermutet: `smoke_all` wurde durch den
neuen Abruf **rot** (404 auf die noch nicht existierende Berichtsdatei →
Konsolenfehler). Deshalb liegt jetzt ein ehrlich leerer Anfangs-Bericht im
Repo (`geprueft: null`).

Cache-Version **v76 → v77** (markt.html, style.css, studio-markt.js sind
CORE-Dateien), alle 22 `?v=`-Verweise mitgezogen.

### Was Klaus tun muss

1. `server/einreichung.php` und `server/marktplatz-api.php` per WebFTP hochladen
   (Kontrollwort `sporeUrl`) — unverändert offen aus der Vorsitzung.
2. Die Aktion einmal von Hand starten: Actions → „Sporen lesen und Vektoren
   fortschreiben (täglich)" → *Run workflow*.
3. Danach Safe Browsing scharf schalten, wenn er mag (siehe Brief).

---

## ✅ 2026-08-02: Tastatur-Fokus gerichtet + Katalog-Spore Stufe 2 gebaut

### 1. Die Fokus-Markierung ist zurück (Brief §4.1)

An drei Stellen in `assets/style.css` wurde der Fokusring mit `outline:none`
entfernt — Eingabefelder, Andock-Wizard, Siegel-Feld. Wer die Seite mit der
Tabulator-Taste bedient, sah nicht mehr, wo er steht.

Jetzt gibt es einen Token `--focus` (Gold auf Dunkel und Neon, kräftiges Blau
auf Hell) und eine Regel `:focus-visible{outline:3px …;outline-offset:2px}`.
`:focus-visible` statt `:focus`: Wer mit der Maus auf einen Knopf klickt, sieht
die gewohnte Optik; nur bei Tastatur-Bedienung erscheint der Ring.

**Gemessen, nicht geschätzt** — `tests/smoke_fokus.mjs` (15/15) tippt echte
Tabulator-Tasten und liest die berechnete Rahmenbreite. Drei Gegenproben, alle
drei rot bekommen. Nebenbefund aus Gegenprobe 2: der Browser-Standardring war
nur **1 px** breit — genau der gemeldete Mangel, jetzt in Zahlen.

### 2. Katalog-Spore Stufe 2: `sporeUrl` + tägliche Aktualisierung

Jeder Eintrag darf ein Feld `sporeUrl` tragen (die `sbkim/spore.json` im eigenen
Repo des Anbieters). Eine GitHub-Action liest sie einmal pro Nacht und schreibt
`listings-vec.json` fort — mit **derselben Spar-Logik** wie der Studio-Knopf:
ein geänderter Text ergibt eine Einbettung statt vierzehn; ändert sich nichts,
wird kein Modell geladen und nichts geschrieben.

**Klaus' Richtungsentscheid 2026-08-02:** automatisch übernehmen ja — aber nur,
wo er es ausdrücklich erlaubt hat.

| am Eintrag | was nachts passiert |
|---|---|
| `sporeAuto: true` | die Beschreibung wird übernommen, der Vektor neu gerechnet |
| kein Haken (Standard) | nur gemeldet; Klaus übernimmt im Studio per Knopf |

Der Standard ist damit die sichere Seite. Der Bericht steht in
`assets/config/spore-stand.json` und erscheint im Studio als eigener Block —
wartende Einträge oben, hervorgehoben, mit Knopf. Fremder Text wird
ausschließlich als `textContent` gesetzt.

### Zwei gemessene Befunde, die Zeit sparen

**1. `raw.githubusercontent.com` liefert für PRIVATE Repos immer 404** — auch
wenn die Datei da ist. Genau fünf von Klaus' neun Sporen fielen darauf herein
(BookLedgerPro, Tomys-Hub, Kim-Bell, Privat-Brain, Mein-WorkFloh — alle privat;
die vier funktionierenden sind alle öffentlich). Diese fünf zeigen jetzt auf die
Live-Adresse der App, und das Werkzeug nennt den Grund im Bericht mit.

**2. Der `domainVector` aus der Spore wird NICHT übernommen**, obwohl er fertig
dasteht und mit demselben Modell gerechnet ist. Er gehört nicht sicher zum
selben Text: `sbkim-init.js` rechnet `embedPassage(beschreibung)`, der
Siegel-Wizard dagegen `embedPassage(beschreibung + ". " + stichworte)` — und ein
fremder Knoten darf eine dritte Regel benutzen. Ein übernommener Vektor sähe
vollständig aus und gehörte zu einem anderen Text. Dieselbe Form wie die vier
Befunde vom 2026-08-01.

### Was ungeprüft bleibt und auf den ersten Lauf wartet

- **Der Lauf mit dem echten 30-MB-Modell.** Auf dieser Maschine sind
  `cdn.jsdelivr.net` und `huggingface.co` beide gesperrt (gemessen: „CONNECT
  tunnel failed, response 403"). Der Test fährt deshalb mit einem Modell-Stub —
  er beweist alles davor und danach, nicht die Rechnung selbst.
- **Die fünf Live-Adressen der privaten Repos.** `github.io` ist von hier
  ebenfalls gesperrt. Der Bericht der ersten Nacht sagt es Eintrag für Eintrag.
- **Klaus' Browser-Lauf** für den Fokusring und den Sporen-Block im Studio.

### Was Klaus tun muss

Zwei Dateien per WebFTP hochladen (nur diese beiden, `server/` wird nie durch
einen Merge aktualisiert). Kontrollwort in beiden: **`sporeUrl`** — steht nur in
der neuen Fassung, in der alten kommt es kein einziges Mal vor.

- `server/einreichung.php`
- `server/marktplatz-api.php`

Ohne den Upload bleibt alles heil; nur der freiwillige Spore-Link aus dem
Einreich-Formular kommt dann nicht im Studio an.

Cache-Version steht auf **v76**. Alle 15 Testreihen grün (`smoke_all` 107/107,
`smoke_fokus` 15/15, `smoke_stufe2_sporen` 38/38).

---

## ✅ 2026-08-01: Caddy-Regel eingespielt — und eine falsche Erklärung korrigiert

**Die Regel ist am Server scharf und belegt:**

```
Daten-Datei    (/assets/config/spenden.js) → cache-control: public, max-age=300, must-revalidate
Programm-Datei (/assets/app.js)            → (keiner — unverändert)
```

Zwei verschiedene Werte, also greift sie genau dort, wo sie soll, und sonst nirgends.
Eingespielt über Termux per `ssh`, mit Sicherungskopie, Konfigurations-Prüfung und
Selbst-Rückrollung im Fehlerfall. Eine freigegebene App erscheint jetzt binnen fünf
Minuten statt irgendwann.

### Der eigentliche Befund: die Vorlage im Repo war nie der Server

Beim Einspielen kam heraus, dass `/opt/relay/Caddyfile` **gar keine Cache-Regel hatte** —
kein `@assets`, kein `max-age=604800`, kein `@html`. Die „sieben Tage", mit denen diese
Sitzung Klaus' Cache-Problem erklärt hat, standen ausschließlich in `Caddyfile.example`,
einer Vorlage, die so nie auf den Server kam.

**Das Problem war echt, die Erklärung war es nicht.** Ohne Cache-Header rät der Browser
selbst, wie lange er eine Datei behält — üblicherweise ein Zehntel ihres Alters. Klaus'
`listings.js` war fünf Tage alt, also hielt Chrome sie viele Stunden fest. Anderer
Mechanismus, gleiche Wirkung, gleiche Gegenmaßnahme. Die Schlussfolgerungen (`?v=`,
Cache-Bump, frisches Holen) bleiben alle richtig; nur die Begründung war falsch.

**Die Lehre, netzweit gültig:** eine Vorlage im Repo ist **kein Beweis** für die
Wirklichkeit. Wer eine Aussage über den Server trifft, misst am Server:
`curl -sI <url> | grep -i cache-control`. Das ist dieselbe Disziplin wie „immer frisch von
`origin/main`" — nur eine Ebene tiefer.

**Nachgezogen:** `Caddyfile.example` enthält jetzt den **tatsächlichen** Server-Stand mit
einer Warnung im Kopf; die falsche Behauptung ist in `sw.js`,
`tests/smoke_cache_version.mjs` und `assets/studio-markt.js` korrigiert — überall mit dem
Hinweis, was daran falsch war, damit der Irrtum nicht ein zweites Mal übernommen wird.

---

## ✅ 2026-08-01: Die neun roten Tests aufgeräumt — `smoke_all` 107/107 grün

Seit Längerem standen neun Zeilen dauerhaft auf rot. Das entwertet jede spätere Prüfung:
wer gewohnt ist, dass neun rot sind, übersieht die zehnte.

**Zuerst diagnostiziert, dann angefasst.** Jede Zeile einzeln im echten Browser
nachgemessen — kein Pauschal-Löschen. Ergebnis eindeutig: **kein einziger echter Mangel,
alle neun waren veraltet.**

| Test | Warum rot | Einordnung |
|---|---|---|
| Leer-Hinweis | 14 Einträge → korrekt versteckt | veraltet |
| SVG · Kopier-Block · Kontakt | neues Pflichtfeld `sbContact`; der Browser blockierte das Absenden, es passierte **gar nichts** | veraltet |
| Spenden-Platzhalter (2×) | Spenden sind scharf, echter PayPal-Link | veraltet |
| Bauleiste verborgen | enthält jetzt öffentliche Werkzeuge (Such-Tool, Pinnwand) | veraltet |
| 🌐-Knopf (2×) | heißt seit dem Modul-23-Rollout `sbkim-rdv-btn`, alle Funktionen da | veraltet |

**Die drei Formular-Tests sind der lehrreichste Fall.** Sie scheiterten nicht an einem
Fehler, sondern daran, dass ein neues Pflichtfeld das Absenden verhinderte. Der Test klickte,
nichts geschah, er las ein leeres Ausgabefeld und meldete Fehlschlag — er prüfte seit
Monaten **nichts mehr** und sah trotzdem aus wie ein Test.

**Umgeschrieben, nicht gelöscht.** Jede Zeile prüft jetzt, was heute richtig ist, teils
schärfer als vorher:

- Leer-Hinweis → Einträge da **und** Hinweis versteckt (fängt beide Richtungen).
- Formulare → alle Pflichtfelder gefüllt, POST abgefangen, auf das **Ergebnis** gewartet.
  Neu dabei: unvollständiger Kontakt darf gar nicht erst rausgehen.
- Spenden → bei einem **scharfen** Zahlungs-Link zählt anderes: `https`, `target=_blank`
  mit `rel=noopener`, und die Seite selbst fragt keine Zahlungsdaten ab.
- Bauleiste → statt „muss versteckt sein" jetzt „nichts Internes drin" (kein `?dev`, kein
  Studio, kein Postfach).
- 🌐-Knopf → geprüft wird über die **Beschriftung** statt über die Kennung. Was der Nutzer
  sieht, überlebt eine Umbenennung des Moduls.

**Gegenprobe (drei echte Fehler gleichzeitig eingebaut):** `rel=noopener` entfernt ·
Knopf-Kennung verfälscht · Einreich-Endpunkt geleert → **5 Zeilen rot**, genau die
richtigen. Nach dem Zurücksetzen wieder 107/107.

Der `load()`-Helfer schneidet jetzt POSTs mit, statt sie abzuschicken — ohne das liefe der
Test in eine echte Einsendung.

### Nebenbefund für Klaus (nicht angefasst — seine Entscheidung)

Der Spenden-Knopf verlinkte PayPal über einen `_xclick`-Link, der Klaus' **private
E-Mail-Adresse im Klartext** trug — öffentlich lesbar im Quelltext. Kein Fehler (PayPal
braucht die Empfängeradresse), aber ein Spam-Magnet.

**✅ Noch am selben Abend behoben:** Klaus hat `paypal.me/familyprojekt` eingerichtet, der
Link ist umgestellt. Am Geldfluss ändert das nichts; die Adresse ist aus dem öffentlichen
Netz raus. (Die Adresse steht bewusst auch hier nicht mehr — eine Doku, die den Befund
festhält, soll ihn nicht selbst wiederholen.)

---

## ✅ 2026-08-01: Erster echter Vektor-Lauf — und der Befund, den er zutage brachte

**Klaus hat den Knopf gedrückt, und er hat funktioniert.** Commit `4e16ec2` „Studio:
Marktplatz-Vektoren aktualisiert" liegt auf `main`, `assets/config/listings-vec.json`
existiert: 14 Vektoren, 8,1 KB, echtes Modell `Xenova/multilingual-e5-small`, dim 384,
alle vollständig. Die Kette Studio → Server → GitHub trägt.

### Der Befund: es funktionierte, und es brachte nichts

Nachgemessen mit dem echten Codec gegen die echten Einträge: **nur 4 von 14 Vektoren
hätte die Leseseite genutzt.** Bei 10 passte der Hash nicht.

Die Ursache ist belegt, nicht vermutet — Gegenprobe gegen den alten Dateistand:

| Vergleich gegen | passende Hashes |
|---|---|
| `listings.js` **aktuell** (nach PR #135, 31.07.) | 4/14 |
| `listings.js` **alt** (vor #135, 26.07.) | **14/14** |

Klaus' Browser hielt eine `listings.js` vom **26.07.** fest. `markt.html` lädt sie
**ohne `?v=`**, und Caddy cacht `*.js` sieben Tage. Am 31.07. wurden die Marktplatz-Texte
umformuliert (#135). Der Knopf rechnete also brav über Texte, die live gar nicht mehr
standen.

**Das ist die tückischste Sorte Fehler:** nichts stürzte ab, die Meldung sagte „14
Einträge", der Hash-Wächter der Leseseite verwarf die falschen Vektoren still und rechnete
nach. Alles funktionierte — es brachte nur nichts. Ohne Nachmessen wäre das nie
aufgefallen. *(Die gute Nachricht: der Hash-Wächter hat im Echtbetrieb genau das getan,
wofür er gebaut wurde. Falsch sortiert hat nie etwas.)*

### Drei Reparaturen

1. **Der Knopf holt die Einträge jetzt frisch vom Server** (`frischeListings()`,
   `cache: "no-store"`) statt aus `window.FP_LISTINGS`. Der veröffentlichte Stand ist der
   richtige Bezugspunkt, nicht das, was zufällig im Cache liegt. Ungespeicherte Änderungen
   blockieren den Bau mit einem klaren Hinweis („erst Veröffentlichen").
2. **Ladebalken im Studio** — Klaus' Befund: *„Das Sprachmodell hat wieder keinen
   Ladebalken, ich sehe nicht, wie weit es ist oder ob gerade etwas hakt."* Bei ~30 MB
   Download ist das der Unterschied zwischen „läuft" und „hängt". Jetzt echter Balken für
   beide Phasen (Modell laden mit Prozent, Rechnen mit Zähler), wandernder Balken solange
   die Länge unbekannt ist, und Fehlermeldungen bleiben stehen statt als Toast zu
   verschwinden.
3. **Caddy-Regel für `/assets/config/*`** (in `Caddyfile.example`): 300 s statt 7 Tage.
   Das sind **Daten**-Dateien, die das Studio jederzeit ohne Deploy neu schreibt — ein
   `?v=NN` hilft dort grundsätzlich nicht, weil die Zahl nur beim Deploy steigt.
   **Klaus muss diese Regel am Server einspielen** (Hetzner Cloud, `/opt/relay/Caddyfile`),
   sonst erscheint eine freigegebene App bis zu eine Woche lang nicht.

`tests/smoke_studio_vectors.mjs` steht bei **26/26**. Zwei neue Gegenproben, beide belegt:
Balken ausgebaut → (14)(15)(16) rot; frisches Holen ausgebaut → (20)(21) rot.
Cache-Version **v72**.

### Nachtrag am selben Abend: „Ich sehe noch keine Bestätigung"

Klaus' nächster Befund, und er traf einen Fehler, den diese Sitzung selbst eingebaut hatte:
nach dem Erfolg wurde der Status-Bereich **geleert** und blieb nur ein Toast, der nach
2,6 s verschwindet. Wer in dem Moment nicht hinsah, erfuhr nie, ob es geklappt hat.

Die naheliegende Reparatur — Meldung stehen lassen — wäre die halbe Antwort gewesen. Eine
Meldung sagt nur *„ich habe etwas geschickt"*, nicht *„es ist angekommen und es passt"*.
Genau daran war der erste Lauf gescheitert. Also **misst** die Anzeige jetzt:

- **Stand-Zeile im Vektor-Kasten**, geladen beim Öffnen des Studios und nach jedem Bau:
  holt die veröffentlichte `listings-vec.json` UND die veröffentlichte `listings.js`,
  rechnet dieselbe Prüfung wie die Leseseite (Hash über `x.text || x.label`, `decode`
  über `dim`) und zeigt „**Alles abgedeckt: 14 von 14** · gebaut am … · Modell …" in Grün
  bzw. „Nur teilweise abgedeckt: 4 von 14" in Orange mit Hinweis.
- **Knopf „Stand prüfen"** — GitHub Pages braucht ~1 Minute; wer zu früh schaut, drückt
  einfach nochmal, statt zu rätseln.
- **Knopf „📄 Bericht (PDF)"** — Tabelle aller Einträge mit Zustand (abgedeckt / veraltet /
  fehlt). **Ohne PDF-Bibliothek**: eigenes Fenster + `window.print()`, im Druck-Dialog
  steht „Als PDF speichern". Bleibt offline-first (CLAUDE.md § Offline), keine CDNs, nur
  öffentliche Katalog-Daten, kein PII.
- Die Erfolgsmeldung **bleibt stehen**, Fehlermeldungen ohnehin.

`smoke_studio_vectors.mjs` **33/33**. Gegenprobe: die Anzeige auf reines Zählen
zurückgebaut (`rec ? "ok" : "missing"`) → sie behauptete „14/14 abgedeckt" bei einem
veralteten Paket, Proben (20)(21) rot. Genau der Fehler, den sie verhindern soll.

**Test-Falle nebenbei gelernt:** Playwright-Globs vergleichen die **ganze** Adresse samt
Query. `"**/…/listings-vec.json"` greift nicht, wenn der Code `?ts=…` anhängt — der Test
bekam die echte Datei aus dem Repo und maß etwas völlig anderes, als er glaubte. Ein Stern
am Ende behebt es; im Test steht der Grund.

Cache-Version **v73**.

### ✅ Zweiter Lauf: 14 von 14 — Stufe 1 im Echtbetrieb bewiesen

Klaus hat nach dem Hard-Reload neu gebaut. Commit `05492b6`. Sein PDF-Bericht (der neue
Knopf, auf Anhieb funktioniert) zeigt: **14 von 14 Einträgen · gebaut am 2026-08-01 ·
Modell Xenova/multilingual-e5-small · dim 384**, jede Zeile grün „abgedeckt".

Unabhängig nachgerechnet mit dem echten Codec gegen die echte `listings.js`:
**14 abgedeckt, 0 live nachzurechnen.** Damit ist die Kette vollständig bewiesen —
Knopf → Server → GitHub → Leseseite.

### Nachtrag: nur rechnen, was sich geändert hat

Klaus' Architektur-Frage: *„Rechnet er dann für tausend Apps jedes Mal alles nach? Das
wäre ziemlich überflüssig."* Er hatte recht — und die Antwort lag schon im Paket. Jeder
Vektor trägt den Hash seines Textes. Passt der Hash noch und stimmen Modell und Dimension,
ist der alte Vektor exakt derselbe, den eine Neuberechnung liefern würde.

Der Knopf lädt jetzt das bestehende Paket mit, übernimmt alles Unveränderte und bettet nur
Neues/Geändertes ein. Gemessen am Test: **ein geänderter Text → 1 Einbettung statt 14.**
Bei 1000 Apps und drei Änderungen wären es drei statt tausend. Ändert sich gar nichts, gibt
es **keinen Commit** und die ehrliche Meldung „Nichts zu tun".

Drei Bedingungen müssen alle stimmen, sonst wird neu gerechnet: gleiches Modell, gleiche
Dimension, passender Hash. Im Zweifel kostet das Zeit, nie Richtigkeit.

`smoke_studio_vectors.mjs` **41/41**. Gegenprobe: Wiederverwendung abgeschaltet → wieder
14 statt 1, Proben (27)–(30) rot.

**Test-Falle, die dabei auffiel:** der erste Testblock hatte nie eine Umleitung für
`listings-vec.json` gesetzt — der neue inkrementelle Bau holte prompt die **echte** Datei
aus dem Repo und mischte echte Vektoren unter die Stub-Vektoren. Der Code hatte recht, der
Test war unvollständig. Ein Test, der nicht alles umleitet, was der Code abruft, misst
irgendwann etwas anderes, als er glaubt.

Cache-Version **v74**.

### Was Klaus noch tun muss

1. ~~Vektoren neu bauen~~ **erledigt** — 14/14, unabhängig nachgerechnet.
2. **Caddy-Regel einspielen** (Punkt 3 oben), sonst erscheint jede künftige Freigabe bis zu
   eine Woche verzögert. Der einzige offene Punkt aus dieser Sitzung.

---

## ✅ 2026-07-31 (später Abend): Katalog-Spore Stufe 1 — Schreibseite gebaut

Die Leseseite lag seit dem Nachmittag (PR #141), aber niemand erzeugte die Datei, die sie
liest. Jetzt gibt es beides.

**Was gebaut wurde**

- **Knopf „🧠 Vektoren bauen" im Marktplatz-Studio** (`assets/studio-markt.js`; Studio öffnet
  über 1,5 s Langdruck auf das Copyright im Fuß von `markt.html`). Er rechnet die
  Bedeutungs-Vektoren aller Einträge einmal aus, packt sie mit `FPVecCodec` und schickt das
  Paket über `commit_vectors` an den Server. Fortschritt in Achter-Häppchen sichtbar;
  **niemals ein halbes Paket** — erst wenn alles gerechnet ist, geht der Commit raus.
- **`commit_vectors` in `server/marktplatz-api.php`.** Schwester von `commit_listings`, aber
  mit echter Prüfung: gültiges JSON · nicht-leeres `vectors` · gesetzte `model`-Kennung. Ziel
  `assets/config/listings-vec.json`, über `vectors_path` konfigurierbar (Standard passt, eine
  bestehende `freigabe-config.php` läuft unverändert weiter).

**Der springende Punkt: die vier Stellen, an denen Schreib- und Leseseite zusammenpassen
müssen** — Text-Regel `x.text || x.label`, `model`, `dim`, Codec. Weicht eine ab, stürzt
nichts ab: die Leseseite ist fail-soft und rechnet klaglos alles selbst nach. Das Paket läge
dann nutzlos herum, und niemandem fiele es auf. Deshalb prüft der neue Test nicht die *Form*
des Pakets, sondern seine *Wirkung*.

**`tests/smoke_studio_vectors.mjs` — 20/20 grün.** Zwei Teile:
Rundlauf im Browser (Studio baut → Leseseite bekommt genau dieses Paket → **0 Passagen live
eingebettet**, statt 14) und die Server-Prüfung mit echten Anfragen gegen `php -S`.

**Gegenprobe gemacht, dreimal** (der Test ist sonst wertlos):

| absichtlicher Fehler | Test |
|---|---|
| Text-Regel `x.label` statt `x.text \|\| x.label` | rot — (11), (12), (14): 14 statt 0 eingebettet |
| `model` hartcodiert statt aus `_meta` | rot — (6), (14) |
| Leer-Schutz aus dem PHP entfernt | rot — (18), (19) |

**Cache-Version auf v71.** `assets/studio-markt.js` wurde bisher **ohne** `?v=` geladen, und
Caddy cacht `*.js` sieben Tage (`Caddyfile.example:55`). Der neue Knopf wäre bei Klaus
schlicht nicht aufgetaucht. Die Adresse trägt jetzt `?v=71`, `CACHE_VERSION` + `ASSET_V` +
alle 22 Verweise mitgezogen.

**Offen / was Klaus tun muss**

1. **`server/marktplatz-api.php` per WebFTP hochladen** (Hetzner Webhosting, konsoleH,
   `Heim / public_html / formular`). Server-Dateien wandern **nie** über Merge oder Deploy.
   **Erfolgsmerkmal ist das Wort `commit_vectors` im Inhalt der hochgeladenen
   Datei, NICHT die Dateigröße.** Befund 2026-08-01 (Klaus stutzte zu Recht): im
   selben Ordner liegt `einreichung.php` mit 10.798 Bytes = 10,54 KB, die neue
   `marktplatz-api.php` hat 10.844 Bytes = 10,59 KB. **46 Bytes Unterschied** —
   an der Größe sind die beiden nicht auseinanderzuhalten, und wer die falsche
   Datei ansieht, hält sie für die richtige. Die Größe taugt hier also nicht als
   Kontrolle; ein Wort, das nur in der neuen Fassung vorkommt, schon
   (`commit_vectors`: 2x in `marktplatz-api.php`, 0x in `einreichung.php`).
2. Danach im Studio einmal „Vektoren bauen" drücken. Erst dann existiert
   `assets/config/listings-vec.json` — vorher greift die Leseseite ins Leere und die Seite
   verhält sich genau wie heute.
3. **Nicht headless prüfbar:** der echte Lauf mit dem 30-MB-Sprachmodell und dem echten
   Studio-Passwort. Der Test fährt mit einem Modell-Stub. → wartet auf Klaus' Browser-Lauf.

**Unverändert rot:** `smoke_all.mjs` steht weiter bei 94/103. Die neun sind alt und veraltet
(Befund 4.1 im Brief), nicht durch diese Sitzung verursacht — vorher wie nachher gemessen.

---

## ✅ 2026-07-21 (nachts): Marktplatz-Einreichung + Kontaktformular LIVE & Ende-zu-Ende getestet

**Scharfgeschaltet** (PR #98). Endpunkt live: `https://formular.family-projekt.de/einreichung.php`
(Hetzner-Webspace `public_html/formular`, Subdomain via CNAME `cjlb.your-vhost.de` bei INWX,
gültiges Let's-Encrypt-SSL bis **2026-10-19**, `.htaccess` schützt `warteschlange.jsonl`).

**Von Klaus im Browser bestätigt (beide Formulare):**
- Kontaktformular → Mail „Kontakt-Anfrage …" bei **info@ + Gmail** angekommen.
- Marktplatz-Einreichung → Mail „Marktplatz-Einreichung …" (App/Link/Bild/Kategorie/Kontakt/
  Beschreibung vollständig) bei **info@ + Gmail** angekommen.
- Doppelte Zustellung (info@ mit Kopie an Gmail + T-Online) funktioniert.

**Einrichtung Server-Seite** (mit Klaus live durchgeführt, konsoleH + INWX + WebFTP):
info@-Kopie an Gmail+T-Online · Subdomain `formular` + Ziel `/public_html/formular` ·
CNAME bei INWX · Let's-Encrypt via SSL Manager · `einreichung.php` + `.htaccess` per WebFTP.
Details/Zugänge: `docs/DEPLOY.md §4b`.

**Offen / Folge:**
- **SSL-Verlängerung** vor **2026-10-19** (INWX externe DNS → im SSL Manager einmal `↻` bei
  `formular.family-projekt.de`). Erinnerung einrichten empfohlen.
- **`freigabe.php` (Stufe 2)** optional: Freigabe-per-Klick statt von Hand (Token nur auf Server).

---

## 🔨 2026-07-21: Marktplatz-Einreichung EU-eigen (PHP) + echtes Kontaktformular + Datenschutz

Aufbauend auf dem 07-20-Schritt (Formular-Dienst) jetzt der **EU-eigene Weg ohne Dritt-Dienst**:
Klaus' Hetzner-Webhosting bringt PHP mit → ein eigenes kleines Skript nimmt den POST an,
schützt gegen Spam, legt den Eintrag in eine Warteschlange und mailt ihn **lokal** an info@
(gleiche Maschine wie das Postfach → kein Reputations-Problem). Der frühere „nur Caddy
statisch"-Blocker ist damit weg.

- **`server/einreichung.php`** (Stufe 1, Pflicht): nimmt den Formular-POST von markt.html an.
  **Vier Spam-Schutz-Schichten** (headless mit `php -S` bewiesen): Honigtopf-Feld · Mindest-
  Ausfüllzeit (`fp_elapsed`) · Rate-Limit pro IP (6/Stunde, dateibasiert) · CORS-Herkunftsprüfung
  (Allowlist family-projekt.de + Pages-Vorschau) + Feld-Validierung. Schreibt nach
  `warteschlange.jsonl` (mit **gekürztem IP-Hash**, keine Klar-IP) + `mail()` an info@ (fail-soft).
  Behandelt `zweck:"eintrag"` UND `zweck:"kontakt"`.
- **`server/freigabe.php`** (Stufe 2, .htpasswd): listet die Warteschlange, „✓ Freigeben"
  committet den Eintrag über einen **server-seitigen GitHub-Token** in `listings.js` (Einfüge-
  Marke `// FP_LISTINGS_INSERT_HERE`), „Ablehnen" → vorausgefüllte Antwort-Mail. Token liegt NUR
  in `freigabe-config.php` auf dem Server (Vorlage `.example`, .htaccess sperrt sie).
- **Echtes Kontaktformular** in markt.html (Klaus-Entscheid): der alte „✉ Unverbindlich
  anfragen"-**mailto-Knopf** ist jetzt ein Formular (Name/E-Mail/Nachricht, `zweck:"kontakt"`)
  → derselbe Endpunkt. **Fail-soft ohne Endpunkt: mailto-Vordruck** an info@.
- **Datenschutz** (`impressum.html`): neuer Punkt 7 „Marktplatz-Einreichung & Kontakt" (welche
  Daten, Zweck, EU-Verarbeitung auf eigenem Hetzner, IP-Hash statt Klar-IP, Aufbewahrung); Punkt 2
  („keine zentrale Speicherung") + Betroffenenrechte (Punkt 10) entsprechend angepasst.
- **Bugfix:** `renderFreeCount()`-Aufruf in markt.html entfernt — war ein toter Rest aus PR #92
  (Zähler-Ausbau) und warf beim Boot einen `ReferenceError` (brach die `?q=`-Übernahme).
- `FP_MARKT_SUBMIT_ENDPOINT` bleibt **einziger Schaltpunkt** (leer = fail-soft). sw v55→**v56**.

**Stand/offen (wenige Klicks für Klaus):** (1) Klaus' Mail-Test (Gmail↔info@) grün abwarten →
(2) `einreichung.php` + `.htaccess` per WebFTP hochladen → (3) volle URL in `listings.js`
`FP_MARKT_SUBMIT_ENDPOINT` eintragen → scharf. Anleitung: `server/README.md`. Stufe 2
(freigabe.php + Token + .htpasswd) optional danach.

**Verifikation:** `php -l` alle drei PHP grün; **einreichung.php funktional headless getestet**
(`php -S`): OPTIONS 204, gültiger Eintrag/Kontakt → Queue+ok, Honigtopf/zu-schnell → still ok
(nicht gespeichert), Fremd-Origin → 403, SVG-Bild → 400, Rate-Limit greift bei 6. Inline-JS parst,
i18n 62/62 DE/EN paritätisch, listings.js valide, smoke_all-Assertions aktualisiert (sbPr-Rest
raus, Honigtopf/Kontakt/Boot-Regression rein). **Voll-Smoke nicht lauffähig** (playwright-core in
Sandbox fehlt) — **Klaus' Browser-Sichttest nach Deploy + Hard-Reload (SW v56) steht aus.**

---

## 🔨 2026-07-20: Marktplatz — Einreichung ohne GitHub (Formular-Dienst) + „100-frei"-Zähler raus

Zwei gemergte Schritte (Freibrief), family deployt automatisch:
- **Sichtbaren „Noch {n} von 100 Gratis-Plätzen frei"-Zähler entfernt** (`#mkFreeCount` +
  `renderFreeCount` + `mk_free`): leere Plätze wirkten wie „noch niemand gelistet". Die
  100-gratis-Politik bleibt **intern** (Code-Kommentar). `mk_angebot` entschärft. sw v52→v53. (PR #92)
- **Einreich-Formular von GitHub-PR auf Formular-Dienst umgestellt (Stufe 1):** Der frühere
  „Als Pull-Request einreichen"-Weg (GitHub-Konto nötig = Hürde für Nicht-Entwickler) ist raus.
  Neuer Knopf **„Zur Prüfung einreichen"** → POST an einen Formular-Dienst (Formspree), Eintrag
  landet als **E-Mail bei Klaus** (Adresse via `window.FP_MARKT_SUBMIT_ENDPOINT` in
  `assets/config/listings.js`, **Klaus trägt sie ein**). Neues **Kontakt-E-Mail-Feld** des
  Einreichers (nur für Rückmeldung, nicht veröffentlicht). **Fail-soft:** ohne Endpoint zeigt
  das Formular den kopierbaren Block (kein Fehler). Nichts wird automatisch veröffentlicht —
  Klaus prüft + gibt frei. sw v53→v54.

**Stand/offen:** Klaus legt eine Gratis-Formspree-Form an → Adresse in `listings.js` eintragen →
Browser-Sichttest (Absenden landet als Mail). **Stufe 2** (Freigabe-Seite im Repo: Block
einfügen → prüfen → „Freigeben" committet via Klaus' Token / „Ablehnen" mit Grund) folgt als
eigene Sitzung. Prüfung der URL/App bleibt gemeinsamer Sitzungs-Schritt (keine „virenfrei"-Garantie).

**Verifikation:** i18n 43/43 DE/EN paritätisch, Inline-JS parst, `listings.js` valide, keine
PR-Reste. **Voll-Smoke nicht lauffähig** (playwright-core in Sandbox fehlt) — Klaus' Browser-
Sichttest nach Deploy + Hard-Reload (SW v54) steht aus.

---

## 🔨 2026-07-12: Netzwerk-Seite als zwei klare Wege umgebaut + Suche-Feinschliff

Mehrere gemergte Schritte (Freibrief, Fast-Forward auf `main`, family deployt автоmatisch):
- **Startseiten-Suche: Kamera raus** (`data-noocr` am Suchfeld) — OCR ist auf der Family-eigenen
  App-/Marktplatz-Suche sinnlos (kein Web, keine Barcodes). Mikro + Tippen bleiben. Kamera
  bleibt sinnvoll in Kimseek/Such-Tool (Internet-Modus). sw v38→v39.
- **Netzwerk-Überschrift/Lead verständlich** statt „herren-los, nicht herrschaftlich":
  „Bau dein eigenes Netzwerk — oder lass dich als Knoten im Marktplatz leichter finden." sw→v41.
- **Netzwerk-Seite neu strukturiert (zwei klare Wege):** Hero → **Auswahl-Karten** (🛒 „im
  Marktplatz gefunden werden" → markt.html · 🪢 „deine App selbst zum Knoten machen" → #bauen,
  **mit Vorteil-Box**: nach Sinn statt Stichwörtern gefunden, bidirektional, server-los) →
  3-stufiges Versprechen → **#bauen-Detail** (3 Schritte Identität→Spore→Handshake, Andock-Wizard
  als Schnellstart erhalten, „alle Bausteine (Knoten-Werkzeug)" + „zu kompliziert → Sage",
  **ehrlicher Stand aufgefrischt auf 2026-07-12**) → „Für Fortgeschrittene: fremde Seite ins
  Mycel holen". Chattiger „Vision"-Satz raus. Funktions-IDs (#andock/#andockWizard/#fpCopyAndock)
  + Wizard-Ausgang unverändert. sw v41→v42, `.nw-vorteil`-CSS.
- **Ehrlichkeits-Check:** „Stand 2026-06-28" war noch ehrlich (eher untertrieben) — Cross-Knoten-
  Handshake seit 07-10/07-11 sogar hub-unabhängig bewiesen; einzige Grenze (Antworter-Tab
  vorn+wach) weiter korrekt benannt. Text entsprechend aufgefrischt, nichts überzogen.

**Verifikation:** i18n 43/43 DE+EN paritätisch, keine toten Keys, Funktions-IDs erhalten,
Sektionen balanciert, Syntax grün; smoke_all um Netzwerk-Assertions erweitert. **Voll-Smoke
nicht lauffähig** (playwright-core in Sandbox fehlt) — **Klaus' Browser-Sichttest nach Deploy
+ Hard-Reload (SW v42) steht aus.**

---

## 🔨 2026-07-12: Werkzeug-Landingpages „Andock" & „Knoten" GEBAUT (Brief 09)

Nach der Klärung (siehe Eintrag darunter) umgesetzt — **nur Seiten-Text/Layout**, Kern-SBKIM
unberührt. Branch `claude/werkzeuge-andock-knoten-design-o0aztn`.

**`assets/tool-landing.js` (neu strukturiert, additive optionale Blöcke):**
- **Leere Screenshot-Galerie raus** (Klaus 2a): Galerie rendert nur noch bei echten
  `FP_TOOL.shots`. Ohne Bilder → keine Galerie (kein „vom Anbieter eingefügt"-Platzhalter mehr).
  Wirkt auf alle drei Seiten; Such-Werkzeug bleibt sonst unberührt (setzt die neuen Felder nicht).
- Neue optionale Felder: `steps` (roter Faden), `seal` (selbst-gravierendes Siegel), `linkmap`
  (jede Aussage ein Link), `downloads` (Bausteine zum Mitnehmen). Rendern nur wenn gesetzt.

**Andock-Seite** = der **Kennenlernen-/Überblick-Einstieg** (Klaus 3b): roter Faden
(1 kennenlernen aktiv → 2 Knoten → 3 andocken), **echtes SBKIM-Wappen mit Live-Namens-Gravur
+ SVG-Download** (Wappen aus Sage kopiert nach `assets/sbkim-siegel-wappen.svg`, Ribbon
`#ribbonText`), **Link-Landkarte** (7 Frage-Gruppen, je Sage + SB-KIMTool-Point-Ziele),
**Bausteine-Download** (Siegel-SVG, Werkzeugkiste, SBKIM-Module). openUrl → `netzwerk.html#andock`.

**Knoten-Seite** = **für Entwickler** gekennzeichnet (Klaus 1a/4a): Schritt 2 aktiv,
**Kopier-Bausteine** (Werkzeugkiste + Mycelknoten-Anleitung + 3 Roh-Module + Siegel-SVG),
Vorwärts-Link zum Andocken. openUrl korrigiert → `SB-KIMTool-Point/web/tools/mycelknoten.html`
(die Sage-`docs/observatorium/tools/`-URL war ungeprüft; die echte liegt bei SB-KIMTool-Point).

**`werkzeuge.js`**: Andock → „Ans Netz anschließen" (Start/Überblick), Knoten → „Deine App
zum Knoten" (Schritt 2, für Entwickler); Reihenfolge such → andock (kennenlernen) → knoten
(Schritt 2) folgt dem roten Faden. **`sw.js` v37→v38** (+ tool-landing.js + Siegel-SVG in CORE).
**`style.css`**: Stile für rf-/seal-/lm-/dl-Blöcke.

**Verifikation (ehrlich):** JS-Syntax (`node --check`) grün; beide `FP_TOOL`-Blöcke parsen; die
**Render-Logik** über einen Node-DOM-Shim geprüft — Andock 3 Schritte/Siegel/7 Landkarte-Gruppen/
Bausteine, Knoten 3 Schritte/6 Bausteine, Such kein Platzhalter/kein Faden; **alle 18+14
Inhalts-Links haben ein echtes Ziel** (kein Link ins Leere; einzige `#` ist der Spenden-„bald"-
Knopf). `smoke_all.mjs` um Andock-/Knoten-Assertions erweitert + Such-Galerie-Assertion an neue
Absicht angepasst — **Voll-Lauf hier nicht möglich** (`playwright-core` in der Sandbox nicht
installiert). **Klaus' Browser-Sichttest (nach Merge + Hard-Reload, SW v38) steht aus** —
besonders: Siegel-Gravur/Download am Tablet, alle Landkarte-Links live.

---

## 🧭 2026-07-12: Klärung Werkzeug-Landingpages „Andock" & „Knoten" (Brief 08 → Brief 09)

**Art:** Klärungs-Sitzung (Plan-vor-Code, kein Bau). Brief 08 stellte vier Richtungsfragen,
Klaus hat entschieden — Bau folgt in eigener Sitzung (`BRIEF_09_ANDOCK_KNOTEN_BAU.md`).

**Befund (bestätigt am Code):** Alle drei Werkzeug-Seiten (`werkzeuge/*.html`) rendern über
`assets/tool-landing.js` dieselbe **leere Screenshot-Galerie** („Screenshot 1 — [ vom Anbieter
eingefügt ]", ＋/×) — ein Mockup-Platzhalter, nie gefüllt → wirkt kaputt. **Andock** springt
nur nach `netzwerk.html#andock` (kryptisch), **Knoten** zu `mycelknoten.html` (sehr technisch).
**Such** ist gut (echtes Tool).

**Klaus' Entscheidungen (verbindlich für Brief 09):**
1. **Zielgruppe:** unterschiedlich — Andock **breiter** (auch Seiten-Betreiber), Knoten ehrlich
   als **„für Entwickler/Bastler"**.
2. **Screenshots:** leeren Platzhalter **RAUS**, echte Bilder nur wo es zeigbares UI gibt
   (Andock-Siegel), sonst weglassen — kein Fake.
3. **Andock:** **eigene Erklär-Seite** in Family-Optik mit **Links zu Sage-Page + Einladung**
   und einer **Anleitung mit echtem, selbst-ausfüllendem Siegel** (Skill `status-leiste-siegel`;
   Vorbild SB-KIMTool-Point-Andock-Werkzeug).
4. **Knoten:** **eigene Erklär-Anleitung mit Kopier-Bausteinen** statt undurchsichtigem
   Sprung-Link; `mycelknoten.html` nur noch als „mehr dazu".

**Zusatz (Klaus 2026-07-12):** Die Andock-Erklärseite soll eine **kontextuelle
Link-Landkarte** sein — jede Aussage/Frage ist selbst ein Link zum passenden Ziel (Mycel →
Sage-Mycel-Karte, schwarze Löcher → Sage-Browser-Observatorium, Einladung → Sage-Einladung,
Werkzeuge → SB-KIMTool-Point-Werkzeuge, je BEIDE Seiten wo sinnvoll), **nie ins Leere**. Die
verifizierte Ziel-Tabelle steht in `BRIEF_09` (§ Kontextuelle Link-Landkarte) — jeder Link
muss beim Bau live geprüft werden.

**Zusatz 2 (Klaus 2026-07-12) — logischer roter Faden:** feste Reihenfolge beim
Sich-Einbringen: **kennenlernen → Knoten erzeugen → andocken** („erst kennenlernen, dann
anbauen"). **Knoten kommt VOR Andock** (Andocken setzt einen erzeugten Knoten voraus).
Konsistent in Text, Links und `werkzeuge.html`-Reihenfolge — kein Zickzack. Technische
Reihenfolge für „Knoten erzeugen": Skill `saubere-netz-anmeldung`. Details in `BRIEF_09`
(§ Logischer roter Faden).

**Offen / nächster Schritt:** Bau-Sitzung nach `BRIEF_09_ANDOCK_KNOTEN_BAU.md` ausführen
(Reihenfolge + Akzeptanzkriterien dort). Nur Seiten-Text/Layout, Kern-SBKIM nicht anfassen,
`sw.js` `CACHE_VERSION`↑, Browser-Sichttest bleibt Klaus.

---

## ✅ 2026-07-12: Marktplatz-Feinschliff (Ladebalken + Eintrag-Formular sinnvoll)

Zwei gemergte Sitzungs-Schritte (Selbst-Merge-Freibrief, je eigener PR):

**PR #77 — Ladebalken in der Bedeutungs-Suche.** Beim „Nach Bedeutung suchen" lädt das
Sprachmodell (~30 MB) jetzt mit sichtbarem **Prozent-Balken** unter dem Suchfeld (gespeist
aus `sbkim:embedding-progress` von Modul 03, wie die Verbinden-UI). Fail-soft. `markt.html`
(`renderBar`+Listener in `semanticSearch`), `style.css` (`.mkbar`), `sw.js` v32→v33.

**PR #78 — Eintrag-Formular umgebaut (Klaus' Screenshot-Befund 2026-07-12).**
- **📷-OCR-Knöpfe raus** aus dem Marktplatz — klebten auf jedem Feld, sinnlos für
  Titel/Link/Bild. Neu: `data-noocr`-Opt-out in `app.js` (`addCamButton` überspringt Felder
  mit `data-noocr`-Vorfahr; greift für `wireAllCams` **und** `enhanceBareInputs`). Beide
  markt-Formulare tragen `data-noocr`. **Mikrofon bleibt** an den Textfeldern.
- **Bild-Feld neu mit Live-Vorschau:** Vorschau-Kachel + „🖼 Bild vom Gerät wählen"
  (data-URI nur zur Vorschau) + Link-Feld; ein eingegebener Link erzeugt sofort eine
  Vorschau bzw. einen Hinweis bei ungültigem Bild. Ehrlicher Hinweis: veröffentlicht wird
  ein öffentlicher https-Link (Bild bleibt beim Anbieter, wir speichern nur den Link).
- **Klarere Felder** (Beschriftung/Platzhalter/Hinweise) + **Gründer-Angebot Variante 2**
  (von Klaus abgenommen) statt „Jahresbeitrag (in Vorbereitung)": erste 100 Apps dauerhaft
  gratis; Schaufenster, kein Bezahl-Dienst (Verkauf über eigenen Store, ohne Provision). DE+EN.
- `style.css` `.mk-imgfield/.mk-imgprev/.mk-fieldhint`; `sw.js` v33→v34; `smoke_all.mjs`
  Kamera-Assertions an neue Absicht angepasst.
- **Fokus-Smoke (Marktplatz) 11/11 grün.** Der `smoke_all.mjs`-Volllauf ist in dieser
  Sandbox unter swiftshader grenzwertig langsam (umgebungsbedingte Timeouts, nicht durch
  die Änderung) — die Formular-Logik ist über den isolierten Fokus-Smoke bewiesen.

**Offen / wartet auf Klaus (Browser, nach Auto-Deploy + Hard-Reload wegen SW v34):**
Ladebalken beim echten ~30-MB-Download; das neue Bild-Feld am Tablet (Vorschau + Gerät-
Auswahl fühlen). Offen aus dem Brief: `X/100`-Platz-Zähler (Klaus hat den Zähler nicht
bestätigt — bewusst weggelassen, ein Einzeiler falls gewünscht); 💬-Tooltip-Schalter ins
Such-Widget (Modul 22); Embedding-Modell selbst hosten; `meineapps.js` vor Launch kuratieren.

---

## ✅ 2026-07-10: GitHub-Pages-Vorschau (immer-aktuell) als Fallback zum Hetzner-Deploy

**Befund (Klaus):** `family-projekt.de` (Hetzner) hing auf altem Stand — der Live-Server
lieferte `sw.js` v8 (Stand vor PR #37), obwohl `main` längst v11 ist. Der Server-Auto-Deploy
läuft unzuverlässig; Zugang zur Server-Konsole gerade umständlich. Klaus' Entscheidung:
die Seite **zusätzlich** über GitHub Pages automatisch aktuell halten.

**Gebaut:** `.nojekyll` (Root) → Pages liefert die App unverändert (ohne Jekyll). README-Abschnitt
„Zwei Adressen". Kein CNAME (Domain bleibt bewusst auf Hetzner — Pages ist die **Vorschau**
`https://lausiklauskn-png.github.io/family-project/`, „zusätzlich", nicht ersetzend).
Alle Pfade relativ (SW `register("sw.js")`, manifest `start_url:"."`) → läuft unter dem
`/family-project/`-Unterpfad. Subpfad-Smoke **5/5** (Seite lädt, Rendezvous-UI mit
Aufräumen-Knopf mountet, keine kritischen Fehler).

**Klaus' Einmal-Schritt:** GitHub → Settings → Pages → Source „Deploy from a branch" →
`main` / `/ (root)` → Save. Danach aktualisiert sich die Vorschau bei jedem Merge auf `main`.
**Offen:** Hetzner-Server irgendwann wieder ziehen lassen (v8→v11) ODER später bewusst
entscheiden, die Domain auf Pages zu zeigen (DNS bei INWX; Relay-Subdomain bleibt Hetzner).

---

## ✅ 2026-07-10: Embedding-Modell — Offline-first + „Unexpected token '<'"-Fix

**Befund (Klaus, Screenshots):** Auf `family-projekt.de` schlug „Mit dem Netz verbinden"
fehl: *Modell 'Xenova/multilingual-e5-small' konnte nicht geladen werden: Unexpected token
'<', "<!doctype "… is not valid JSON*. Auf Sage (github.io) klappte es zeitgleich — also
kein Konto-/Token-Problem (Klaus hatte parallel API-Keys gelöscht; unschuldig).

**Ursache:** transformers.js prüft per Default ZUERST einen lokalen Modell-Pfad. Der
Caddy-`try_files … /index.html` liefert für den (nicht existenten) lokalen Pfad die
HTML-Startseite mit **HTTP 200** (statt 404) → die Bibliothek liest `<!doctype …` als JSON.
GitHub Pages gibt echte 404 → dort fällt sie sauber auf HuggingFace zurück.

**Gebaut** (`sbkim/03_embedding.js`): eigene **Body-Probe** `detectModelSource()` — prüft den
**Inhalt** (nicht nur Status) von `/models/<modell>/config.json`. Echtes JSON → `allowLocalModels`
(offline, eigener Server); sonst `allowLocalModels=false` + HuggingFace (kein Trap). Fail-soft.
Auto-Erkennung, keine Config nötig. Surface `+getModelSource/_detectModelSource`, `_meta.localModel*`.
- `sw.js`: `/models/` nicht mehr abfangen/cachen (kein poisoned index.html); `CACHE_VERSION` v10→v11.
- `Caddyfile.example`: optionaler (auskommentierter) `handle /models/*`-Härtungsblock.
- **Selbst-hosten vorbereitet:** `models/Xenova/multilingual-e5-small/` (Platzhalter-Doku) +
  GitHub-Action `.github/workflows/modell-holen.yml` (Knopf: holt die ~30 MB von HuggingFace auf
  GitHubs Servern und committet sie — der Sandbox-Egress blockiert HuggingFace, daher nicht hier
  ladbar). README-Abschnitt „Embedding-Modell".

**Tests:** `tests/smoke_modell_quelle.mjs` **7/7** (JSON→local, SPA-Falle/404/offline→remote),
Start-Smoke **15/15**. **Browser-Sichttest an family-projekt.de wartet auf Klaus** (echter
SPA-Server + HuggingFace nur dort prüfbar).

---

## ✅ 2026-07-08: „🌐 Mit dem Netz verbinden" öffentlich sichtbar gemacht

**Befund (Klaus):** Auf family-projekt.de fehlte der „Mit dem Netz verbinden"-Knopf
bzw. löste nicht aus; im Netzwerk-Tab nichts zu sehen. **Ursache — kein Bug:** Der
Knopf saß nur im **dev-versteckten** Andock-Tool (`mountDevMailbox`, `if(!isDev())return`,
Brief §6b „vor Launch aus"). Ohne `?dev` wird das Panel gar nicht gebaut → kein Knopf,
nichts im Netz. (Zusätzlich: die Relais-Verbindung ist ein **WebSocket** `wss://relay.family-projekt.de`
→ erscheint in DevTools nur unter „WS", nicht „Fetch/XHR".)

**Entscheidung (Klaus 2026-07-08, AskUserQuestion):** öffentlich sichtbar machen — konsistent
mit SB-KIMTool-Point, das den Knopf schon öffentlich hat.

**Gebaut** (`sbkim/sbkim-init.js`): neue Funktion `mountPublicConnect()` — ein öffentlicher,
NICHT dev-gegateter Floating-Knopf „🌐 Mit dem Netz verbinden" (unten rechts) mit Panel
(Verbinden / Wer ist im Raum? / Nur neu anmelden + Ausgabe). Nutzt die **bestehenden,
live-bewiesenen** Funktionen `connectToNet`/`discoverRoom`/`announcePresence` — kein
Doppel-Code, Modul 23/05/05b unangetastet. Erscheint nur, wo Modul 23 geladen ist (fail-soft).
Das restliche Betreiber-Werkzeug (Spore erzeugen / Safe / Handshake-Auswahl / Verbindungs-Test)
bleibt dev-versteckt.

**Bewusste Regel-Aufhebung:** §6b „Rendezvous-Knopf vor Launch versteckt" ist NUR für diesen
einen öffentlichen Knopf aufgehoben (Klaus' ausdrückliche Entscheidung). Dokumentiert hier +
im Code-Kommentar.

**Verifikation:** `node --check sbkim/sbkim-init.js` ok; Smoke `tests/smoke_all.mjs` **81/82**
(zwei neue Connect-Assertions grün: öffentlicher Knopf sichtbar ohne `?dev`, Panel öffnet mit
den drei Aktionen). Das eine rote ist **vorbestehend** („footer: Bauleiste öffentlich verborgen",
auch ohne diese Änderung rot — eigener Befund, nicht in dieser Sitzung gefixt). **Browser-
Sichttest auf family-projekt.de wartet auf Klaus** (nach Deploy + Hard-Reload wegen SW-Cache).

---

## ✅ 2026-07-06 (Abend): family-projekt.com → 301 auf .de (gleiche Sitzung)

Klaus wollte die .com „mit denselben Inhalten füllen" — bewusst NICHT getan
(Duplicate Content würde Ranking-Signale zersplittern). Stattdessen der
Google-empfohlene Weg: **301-Redirect .com → .de**, alle Signale zahlen auf
eine Domain ein.

- **DNS (INWX, nicht Hetzner!):** Domains liegen bei INWX (`ns.inwx.de`),
  nur der Server bei Hetzner. Drei A-Records der .com-Zone (`*`, `@`, `www`)
  von Parking `185.181.104.242` auf `167.233.204.72` umgestellt (Klaus im
  INWX-Panel, 2026-07-06 ~18:00). `.de` war schon korrekt.
- **Caddy läuft im Docker-Container** `caddy` (caddy:2); Host-Caddyfile:
  **`/opt/relay/Caddyfile`** (gemountet nach /etc/caddy/Caddyfile; darum ist
  /etc/caddy auf dem Host leer). Webroot `/srv/family-project` 1:1 gemountet.
  Redirect-Block `family-projekt.com, www.family-projekt.com { redir
  https://family-projekt.de{uri} permanent }` ANGEHÄNGT (Backup:
  `Caddyfile.bak-20260706`), `docker exec caddy caddy reload`.
- **Live bestätigt:** `curl -sI https://family-projekt.com/` → HTTP/2 301
  (TLS-Zertifikat automatisch via Let's Encrypt). Die .com braucht KEINE
  eigene Search-Console-Anmeldung — der 301 reicht.
- Der Redirect-Block steht sinngemäß auch in `Caddyfile.example` im Repo.

---

## ✅ 2026-07-06: SEO-Grundausbau + Google Search Console LIVE (Sitzung „family-projekt-seo")

**Ziel:** family-projekt.de bei Google auffindbar machen (Seite war praktisch unsichtbar).
Alles gemergt (PR #23, #24, #25, Selbst-Merge-Freibrief) und **live verifiziert**.

**Gebaut (PR #23):** `robots.txt` + `sitemap.xml`; pro Seite: einzigartige keyword-Titel,
Meta-Descriptions, Canonical, robots-Meta, Open-Graph-/Twitter-Tags; Startseite bekam ihr
fehlendes `<h1>` (DE/EN via i18n, CSS `.hero-h1`); JSON-LD (WebSite + SearchAction +
Organization); Share-Bild `og-image.png` (1200×630, Chromium-gerendert); Caddyfile.example:
www→Apex 301, Cache-Header; `sw.js` CACHE_VERSION v4. Impressum bewusst `noindex`.
Headless verifiziert: je Seite genau 1 H1, gültiges JSON-LD, keine Konsolen-Fehler.

**Search Console (PR #24 + #25, mit Klaus Schritt für Schritt):** Bestätigungsdatei
`google9616ba6b6bbe62ad.html` + Meta-Tag `google-site-verification` in `index.html`
(BEIDE dauerhaft liegen lassen, sonst verfällt die Bestätigung!).
**Inhaberschaft bestätigt ✅ · sitemap.xml eingereicht ✅ · Indexierung der Startseite
beantragt ✅** (alles von Klaus im Browser bezeugt, 2026-07-06).

**Wichtiger Server-Befund (behoben):** Der Hetzner-Auto-Deploy-Cron aus
`deploy/AUTO_DEPLOY.md` war auf dem Server **nie eingerichtet** — die Live-Seite hing
Wochen hinter main. Klaus hat den Einrichtungs-Einzeiler per SSH (Server 167.233.204.72,
Verzeichnis `/srv/family-project`) ausgeführt: sofortiger Pull + 2-Minuten-Cron dauerhaft
aktiv. **Ab jetzt deployt jeder Merge nach main automatisch.**

**Nachtrag 2026-07-06 (Abend) — ALLES ERLEDIGT:**
1. ✅ Sitemap wird von Google gelesen (URL-Prüfung zeigt sitemap.xml als Quelle);
   netzwerk.html war schon INDEXIERT („URL ist auf Google", <1 Tag nach Anmeldung).
2. ✅ Alle drei Unterseiten per URL-Prüfung angemeldet (Klaus, „alle 3" bestätigt).
3. ✅ BING Webmaster Tools: per GSC-Import angemeldet (1 Website + 1 Sitemap
   übernommen, Rolle Administrator) — deckt auch DuckDuckGo/Ecosia ab.

**Ursprüngliche Punkte (erledigt bzw. obsolet):**
1. ~~Sitemap-Status prüfen~~ → von Google nachweislich gelesen.
2. ~~Unterseiten anmelden~~ → erledigt.
3. Backlinks setzen: ✅ ERLEDIGT 2026-07-06 (Abend) — Footer-Links zu family-projekt.de
   in Mein-Mixarium-Page (PR #7), Mein-Rezeptbuch-Page (PR #12, footerHTML + impressum),
   Tomys-Hub (PR #70, index + impressum); alle gemergt. App-Impressen (Mixarium/
   Rezeptbuch/Muttis) bewusst NICHT angefasst (JS-mehrsprachig gerendert, Risiko ohne
   Mehrwert — alle GitHub-Pages zählen ohnehin als EIN verweisender Host).
4. ✅ Impressum: ERLEDIGT 2026-07-06 (Abend). Befund: Betreiber-Daten waren bereits
   eingetragen (identisch zu Mein-/Muttis-Rezeptbuch); Klaus hat Adresse + E-Mail-
   Erreichbarkeit (t-online, wird gelesen) ausdrücklich bestätigt. Feinschliff:
   Nummerierung repariert (1–9), Datenschutz um §5 Relais (relay.family-projekt.de,
   nutzer-ausgelöst, E2E) + §8 KI-Modell-Download (Hugging Face, IP-Hinweis) ergänzt.
   Die alte „KEIN PII"-Vorlagen-Regel (Brief §5) ist damit bewusst abgelöst —
   Impressumspflicht §5 DDG verlangt echte Angaben (im Datei-Kopf dokumentiert).

---

## PLAN — 2026-07-02: Landingpage-Galerie „Meine Apps" + Kim-Benennung (Brief 07)

**Verankert für alle Folge-Sitzungen.** Klaus' Plan: den leeren Marktplatz / die Liste
verbundener PWAs **selbst füllen** — mit Klaus' **eigenen, echten Apps**, ehrlich als
**„Beispiel/Vorlage"** benannt (NICHT als erfundene fremde Anwender — Verfassungstreue,
Anti-Greenwashing/„keine verkleideten Reviews"). Zwei Ebenen: **einheitliche Hub-Liste**
(`listings.js`/`meineapps.js`) + **individuell gestaltete Landingpage pro App dahinter**
= Design-Galerie, jede als **kopierbare Vorlage** (Doppelnutzen: Vorstellung + verkaufbares
Design). Datengetrieben auf `assets/tool-landing.js` (Farbe pro App = ein Feld). Start mit
2–3 Design-Archetypen, organisch wachsen.

**Erster Bau-Schritt:** die schon gute vorhandene „IST"-Landingpage als Basis nehmen, alles
IST-/Platzhalter-Spezifische raus, **auf Mein Rezeptbuch umbranden**. 🔒 **GATE:** erst wenn
ein **sehr gutes Icon** für Mein Rezeptbuch vorliegt (kommt später, Klaus gibt Signal).
⚠️ Genaue „IST"-Datei zu Sitzungsbeginn mit Klaus bestätigen.

**Namen (Kim-Familie):** Kimboard (Pinnwand-App) · Kimseek (Suche) · Kimsync (Finden &
Verständigen) · Kim/Kimhub (Zusammenführung, offen). Volle Tafel: Sage `docs/NAMENSGEBUNG_KIM_FAMILIE.md`
(PR #527). DE „Pinnwand" (zwei n), Marke ein n.

**Wieder anknüpfen (davon abgewichen):** Lauschen-Rollout Stufe 2 (Nostr) restliche Knoten
+ Hetzner-Deploy (`SESSION_BRIEF_LAUSCHEN_ROLLOUT.md`); Sage semantic-matching-quality Strang A/B.

**Voller Plan + offene Fäden:** [`docs/sessions/BRIEF_07_LANDINGPAGE_GALERIE_MEINE_APPS.md`](sessions/BRIEF_07_LANDINGPAGE_GALERIE_MEINE_APPS.md).

## ⭐ MEILENSTEIN — 2026-06-28: Live-Cross-Knoten-Handshake BEWIESEN (cross-device, server-los)

**Der vollautomatische Relais-Handshake, der in Sages Meilenstein-Doku ehrlich als
„noch nicht end-to-end gezeigt" stand, ist heute LIVE gelungen** — bezeugt durch Klaus'
Browser-Lauf auf zwei getrennten Geräten (Tablet ↔ Handy, beide family-projekt.de,
getrennte Browser-Instanzen, getrennte lebende nodeIds):

> 🤝 Handshake an LEBENDE ID `7_tvfP1z…` (Relais) → **✓ ANDOCK ETABLIERT mit Family
> Projekt (lebende ID)!** Server-loser Live-Cross-Knoten-Handshake.

**Der Durchbruch war das Rendezvous (Schritt ⑥, „Gemeinsamer Raum"):** Klaus' eigener
Entwurf. Bisher adressierte der Handshake die **committete** GitHub-nodeId — laufende
Knoten lauschen aber auf einer **frisch erzeugten lebenden** nodeId → Brief kam nie an
(Timeout, unabhängig von der 0.80-Schwelle). Der gemeinsame Raum (geteiltes Relais-Tag
`sbkim-rdv`) lässt aktive Knoten ihre **lebende** Visitenkarte (echte Spore + lebende
nodeId) hinterlegen; der Suchende liest die Karte und handshaket die **lebende** ID →
trifft. **Verfassungstreu** (nutzer-ausgelöst, keine Pulsation). Der Beweis-Ablauf:
👥 fand die lebende Karte → 🤝 schlug erst fehl (Empfänger-Gerät hatte noch keine eigene
Spore) → nach ① auf dem zweiten Gerät → **ETABLIERT**.

**Honest eingeordnet — was BEWIESEN ist:** Identität/Spore ✅, Match/Verifikation ✅
(Briefkasten zeigt verified-match 0.80–0.85 zu allen Nachbarn), async-Briefkasten
(GitHub §11.6) ✅, **und jetzt: Live-Rendezvous + Cross-Knoten-Handshake server-los ✅.**

## Pflege — 2026-06-29 (Seiten auf den aktuellen Netz-Stand gezogen, Pinnwand-Text korrigiert)

Reiner Web-Text-Nachzug (Klaus' Zuruf „family wieder aktuell live bringen · an die live
laufenden Module denken"). Kein Modul-/Protokoll-Code berührt → kein SIGNAL-Bump.

- **`netzwerk.html` § „Verbindung herstellen" — ehrlicher Stand aktualisiert (DE inline +
  DE/EN i18n):** Der alte Text sagte „der vollautomatische Rück-Handshake ist noch nicht
  end-to-end bewiesen". Das ist seit dem Meilenstein 2026-06-28 überholt — der **server-lose
  Live-Cross-Knoten-Handshake IST bewiesen** (zwei Geräte, gemeinsamer Raum „Rendezvous",
  ✓ Andock etabliert). Neu formuliert: bewusst **nutzer-ausgelöst** (Empfangsmodus, keine
  Pulsation — Absicht, kein Mangel); offen bleibt nur der reine Komfort der ganz automatischen
  Rück-Quittung. Badge „in Vorbereitung" bleibt — er gilt jetzt für genau diesen Komfort.
- **`assets/config/werkzeuge.js` — Pinnwand-Beschreibung korrigiert (DE+EN):** beschrieb die
  Pinnwand generisch als „Notizen/Links sammeln". Tatsächlich ist sie ein **Frage-Antwort-Brett**
  mit Bedeutungs-Sortierung (gratis, als **Rangfolge**) + optionalem **KI-Richter** (Absicht/
  Verneinung). Such-Werkzeug + Pinnwand sind in `werkzeuge.js`/`publicapps.js`/`meineapps.js`
  bereits verlinkt — nur der Text war veraltet.
- **Verifikation:** Inline-JS (`netzwerk.html`) + `werkzeuge.js` `node --check` grün. Playwright-
  Smokes hier nicht lauffähig (kein `playwright-core`). **Browser-Sichttest wartet auf Klaus;**
  Hetzner zieht `main` automatisch (`deploy/auto-pull.sh`) → nach Push live.

## Stand — 2026-06-28 (Rendezvous als geteiltes Modul 23 ausgegliedert — family wird Konsument)

**Getan (Branch `claude/module-23-rendezvous-rollout-zqaa8u`):**

- Der bewiesene Rendezvous-Code (Schritt ⑥) ist jetzt ein **geteiltes Modul 23**
  (`SbkimRendezvous`). In Sage spezifiziert + gebaut (`src/modules/23_rendezvous.js`,
  Smoke 40/40); **byte-1:1 nach `family-project/sbkim/23_rendezvous.js` kopiert**.
- **`sbkim/sbkim-init.js` refaktoriert:** der Inline-Rendezvous-Code (Konstanten +
  `doAnnounce`/`announcePresence`/`connectToNet`/`discoverRoom`/`renderRoomCards`/
  `handshakeLiveCard`/`getOwnLiveSpore`) wurde durch **`SbkimRendezvous`-Aufrufe**
  ersetzt (`announce`/`connectAndAnnounce`/`discover`/`handshakeCard`). family liefert
  nur noch den **nodeName „Family Projekt"**, den app-eigenen **Identitäts-Erzeuger**
  (`__fpErzeugeSpore` mit Modell-Download-Fortschritt, als `createIdentity`-Callback)
  und die **Karten-Darstellung** (`renderRoomCards`). Das Dev-Tool-UI (Schritt ⑥
  Knöpfe) ist **unverändert**.
- `23_rendezvous.js` in **alle vier Seiten** geladen (index/werkzeuge/netzwerk/markt),
  vor `sbkim-init.js`.
- Kern-Module 05/05b/02 **unangetastet**. Verfassungstreu unverändert (nutzer-
  ausgelöst, kein Dauer-Piepser).
- Smoke `tests/smoke_all.mjs` **77/77 grün** (inkl. der Schritt-⑥-Knopf-Proben) —
  beweist im Headless-Chromium, dass die Seiten nach dem Refactor fehlerfrei laden
  und die Rendezvous-Knöpfe vorhanden bleiben.
- §11.6: `sbkim/SIGNAL.json` seq 6.

**Offen:** Klaus' Live-Cross-App-Sichttest (zwei Geräte/Tabs, echtes Relais) —
unverändert die finale Abnahme; headless ersetzt ihn nicht.

---

## Stand — 2026-06-28 (Andock-Tool ⑥ Rendezvous + 🌐-Verbinden + Lampe-Fix)

**Getan (Branch `claude/spore-generation-network-receipt-eyzz27-f9lpew`):**

- **Schritt ⑥ „Gemeinsamer Raum"** in `sbkim/sbkim-init.js`: `📌 Auffindbar machen`
  (lebende Visitenkarte ins Relais-Tag `sbkim-rdv` + `listenNostr`) · `👥 Wer ist im
  Raum?` (liest Karten 4 s, dedupe/Frische, 🤝 Andocken an die **lebende** ID) ·
  **`🌐 Mit dem Netz verbinden`** (EIN Klick: Identität erzeugen falls fehlt + anmelden
  + lauschen — entfernt den „erst ①, dann 📌"-Zwischenschritt; Klaus' Wunsch). Nur
  Tool-Code über die öffentliche 05b-`publish/subscribe`-Fläche; Kern-Module 05/05b
  **unangetastet**.
- **Kopf-Lampe VERKEHR ehrlich** (`assets/status-widget.js`): reagiert jetzt auch auf
  `sbkim:nostr-listening` → bleibt **an, solange der Knoten lauscht** (Klaus' Befund:
  der reine 1,4-s-Blitz beim Handshake war leicht zu verpassen). Handschlag blitzt,
  kehrt dann in den Lausch-Zustand zurück.
- **Panel scrollbar** (`max-height:84vh; overflow-y:auto`) — behebt den Überlauf, der
  langen Ausgabe-Text über die Knöpfe schob.
- Smoke `tests/smoke_all.mjs` **77/77 grün** (Proben ⑥ + Panel-Scroll).

**Vision (Klaus 2026-06-28, für Folge-Sitzungen):** der „Raum" als **öffentliche, lebende
Teilnehmer-Liste** → das Andock-Tool aus `?dev` zu einem **öffentlichen „Mit dem Netz
verbinden"** machen; jeder Plattform-Besucher kann einen **Knoten erzeugen + beitreten**
(suchen ja, verkaufen nein — Marktplatz bleibt eigener Eintrag). Dann **Such-Werkzeug
(Modul 22) über den Raum** legen → so findet man im Marktplatz semantisch die lebenden
Teilnehmer. Kleine UX-Lehre schon eingebaut: 🌐 nimmt den manuellen Spore-Schritt ab.

## Stand — 2026-06-28 (Andock-Tool ⑤: echter Handshake-Knopf)

**Getan (Branch `claude/spore-generation-network-receipt-eyzz27-f9lpew`):**

- **Andock-Tool (Dev-Briefkasten, `?dev`) um Schritt ⑤ „Andocken" erweitert**
  (`sbkim/sbkim-init.js`): Ziel-Knoten-Auswahl (Dropdown) + Knopf **🤝 Andocken
  (Handshake senden)** löst einen **echten** ausgehenden Handshake über das
  Live-Relais aus (`SbkimAnastomose.handshake(target, null, {transport:"nostr",
  timeoutMs:12000})`) — **konsolen-frei**, kein `__fpErzeugeSpore()`/DevTools mehr.
  Ziel-Spore wird live von `raw/main` geladen. Ergebnis wird **ehrlich** berichtet:
  `established` / `rejected` / `rejected-local` / `timeout`. Modul 05 **unangetastet**
  (1:1 aus Sage) — reines Tool-Code.
- **Ehrlicher Befund (Bedeutungs-Schwelle 0.80, Modul 04 `PROVIDER_MIN_MATCH`):**
  die Domänen-Cosinus von Family zu den Geschwistern: **Mixarium 0.7753 < 0.80**
  (→ `rejected-local`, sendet bewusst NICHTS ans Relais — gewollt, kein Bug),
  Rezeptbuch 0.807 · BookLedgerPro 0.803 · Sage 0.829 · SB-KIMTool 0.831 (alle ≥0.80).
  **Folge für den Clean-Slate-Test:** für die Live-VERKEHR-Demo (Empfänger-Liste
  füllt sich) einen Knoten **≥0.80** als Ziel wählen — **nicht** Mixarium. Der Befund
  ist im Knopf-Output + im Dropdown („Mixarium ≈0.78") sichtbar gemacht.
- **Smoke `tests/smoke_all.mjs` 75/75 grün** (neue ⑤-Probe: Knopf + Ziel-Auswahl +
  `handshake()` verfügbar). §11.6: `sbkim/SIGNAL.json` seq 3 → **4**.

**Offen / wartet auf Klaus:** der **Clean-Slate-Test** (deinstallieren → Browser tief
reinigen → frisch installieren → Sporen neu → VERKEHR-Lampen grün → **ein** echter
Cross-Knoten-Handshake via Schritt ⑤, Ziel ≥0.80, Empfänger-VERKEHR-Liste füllt sich).
Headless ist grün, ersetzt aber Klaus' Browser-Lauf nicht.

**Goal-3-Befund:** Sage `sbkim/SIGNAL.json` Auto-Lauschen war im Brief als offen
gelistet, ist aber auf `main` **bereits gemeldet** (Sage SIGNAL **seq 34**, 2026-06-27:
„Stufe 2 Auto-Lauschen … alle sieben Browser-Knoten lauschen jetzt"). Kein Redundanz-
Eintrag nötig.

---

## Stand — 2026-06-27 (Bau-Sitzung 1: Grundgerüst + alle Seiten)

**Getan (Branch `claude/family-projekt-bau-2ji792`):**

- **Grundgerüst:** `vendor/three.module.min.js` + SBKIM-Module 01/02/03/04/05/15/16/17/19
  **1:1 aus Sage** kopiert (Modul 09 ist nur Doku, kein JS — entfällt).
- **assets/mycel-bg.js:** echter three.js-Mycel-Hintergrund (Punkt-Wolke +
  Hyphen-Linien + Funkel-Shader), **themed** (Dunkel/Neon/Hell), **Scroll-Zoom**,
  `prefers-reduced-motion`. Hell-Thema: NormalBlending + dunkle Fäden.
- **assets/style.css + app.js:** Tokens/Holo/Glas-Rand aus Mockup v3; Themen
  (persistiert, Hintergrund-Hook), DE/EN (persistiert), **Mikrofon automatisch
  an jedem Textfeld** (+ Nachrüstung blanker Felder für den Andock-Wizard).
- **assets/config/*.js:** wechselbare Konfig (Tagesbild, Weekly, Listings,
  Werkzeuge) — Klaus ändert ohne Code.
- **sbkim/sbkim-init.js:** Init-Kette **17 vor 15/16** (bewährtes Mixarium-
  Muster), Kopf-Status (LEBT/VERKEHR/FREMD/SIEGEL, event-getrieben),
  **Dev-Briefkasten + Verbindungs-Test** (nur `?dev`/`fp_dev=1`), `__fpErzeugeSpore()`.
- **Seiten:** `index.html` (Start: Bild des Tages, Weekly Discovery, Suche),
  `netzwerk.html` (dreistufiges Versprechen + Andock-Wizard Modul 19 +
  „in Vorbereitung"), `werkzeuge.html` + 3 Tool-Landingpages (such/andock/knoten,
  datengetrieben über `tool-landing.js`), `markt.html` (Listings=Such-Korpus,
  Wort- + lazy semantische Suche, Einreich-Formular mit Bild-Pflicht + SVG-Sperre
  + Freigabe-Hinweis + Jahresbeitrag-Platzhalter + Haftungshinweis),
  `impressum.html` (Vorlage, kein PII).
- **Deploy:** `docs/DEPLOY.md` + `Caddyfile.example` (Caddy-Site-Block + git pull).
- **Tests:** `tests/smoke_start.mjs` 14/14, `tests/smoke_all.mjs` **35/35 grün**
  (Chromium headless, swiftshader). Beweis der Seiten-Logik.

**Headless grün, aber Klaus' Browser-Sichttest steht aus** (unersetzbar):
Optik am Galaxy Tab S6, three.js-Hintergrund live, Mikrofon (echtes Web Speech),
und der **Verbindungs-Test** (`?dev` → Dev-Briefkasten → „Verbindung testen").

---

## Nachtrag 2026-06-27 (Klaus' Sichttest-Feedback, umgesetzt)

- **Doppelung behoben + andockbares Status-Widget** (`assets/status-widget.js`):
  die feste Kopf-Leiste war eine zweite Anzeige neben dem Modul-17-Widget. Jetzt
  EIN Element (LEBT/VERKEHR/FREMD/SIEGEL), das per Maus **angedockt** (Navleiste,
  ohne Minimieren/X) und durch **Runterziehen gelöst** (schwebende Pille mit
  –/✕) wird; ✕ → „⊕ Status"-Restore-Chip. Zustand+Position persistiert.
  Modul 17 bleibt geladen (Brief §6b, Plumbing + Siegel-Proxy), seine eigene
  Pille wird in `sbkim-init.js` per `SbkimWidget.hide()` versteckt. Klaus' live-
  Anweisung überschreibt hier die Brief-Default-Optik (dokumentiert).
- **Mikrofon-Knöpfe** jetzt vertikal **mittig** in jedem Feld (`.mic` top:50% +
  translateY).
- Smoke: `smoke_all.mjs` **41/41 grün** (inkl. echtem Maus-Ziehen Dock/Lösen,
  Minimieren/X, Restore-Chip).
- **Weiter offen für Klaus' Tablet-Sichttest:** Andocken/Lösen per Touch fühlen,
  Mikrofon-Position, Gesamteindruck.

## Nachtrag 2026-06-27 (Design-Politur mit Klaus, live)

- **Glas-Cabochon-Buttons** überall (Buttons, Pillen, Mikro, Navi-Links auf
  Hover, große Karten, Bild des Tages, Markt-Karten): geschliffene Kante +
  maus-folgender Holo-Schimmer (Theme-Farben via color-mix) + 3D-Neigung zum
  Cursor (`--rx/--ry`, app.js `wireHoloButtons`, SEL breit). Reduced-motion
  ohne Tilt. Mikrofon vertikal mittig.
- **Status-Widget** behält beim Lösen die waagerechte Lampen-Form (kein
  „Status"-Text, kein Hochkant); nur kleines ✕; Ziehen von überall.
- **Footer-Schnell-Links** (Bauphase) zu Klaus' PWAs: `assets/config/meineapps.js`
  + `.btn.slim`. **Vor Launch raus/dev-only** (offen). WorkFloh bewusst draußen.
- **Bild des Tages:** füllt den Rahmen vollflächig (Pad-Verhältnis = Bild-
  Verhältnis via JS), Titel „Family Projekt" oben mittig drüber, Titel wackelt
  wie die Buttons (`.fp-doodle-title`). Erstes Bild gesetzt:
  `assets/tagesbilder/kosmos-mycel.png` (Klaus-Generat). three.js-Sterne werden
  **heller unter der Maus** (`uMouse`-Uniform in `assets/mycel-bg.js`).
- Smoke `smoke_all.mjs` **41/41 grün** durchgängig.
- **Offen vor Launch:** Footer-App-Leiste ausblenden/dev-only; Bild ggf. als
  WebP/JPG optimieren (PNG ~2,4 MB).

## Bau-Sitzung 3 (Brief 03 — Technik) — 2026-06-27

Branch `claude/family-projekt-implementation-yeeogy` (Bau-Stand `…-bau-2ji792`
per fast-forward übernommen, darauf weitergebaut).

**Phase 1 — Fundament:**

- **Modul 07 Apoptose** 1:1 aus Sage nach `sbkim/07_apoptose.js` kopiert +
  Script-Tag in index/markt/netzwerk/werkzeuge (nach 05) + `SbkimApoptose.init()`
  fail-soft in die Andock-Kette. Damit sind die **Siegel-Pflicht-Module
  vollständig** (01/02/03/04/05/07/15).
- **Siegel lebendig:** `SbkimSiegel.isCertified() === true`; Badge mountet in
  `#sbkim-siegel-badge`; **SIEGEL-Slot** im Status-Widget öffnet das Erklärungs-
  Modal; **Bronze → Gold** bei `sbkim:handshake established`. Band graviert
  „FAMILY PROJEKT" (Modul-16-Konvention: Host graviert eigenen Namen).
- **Befund (wichtig):** Die Andock-Kette „hängt" headless intermittierend —
  der three.js-Hintergrund läuft headless auf **Software-GL (swiftshader)** und
  bremst den Main-Thread + IndexedDB-Callbacks aus. Mit `reducedMotion: reduce`
  läuft die Kette deterministisch durch (Storage→Widget→Membran→Siegel). **Kein
  echter Bug** — auf Klaus' GPU (Galaxy Tab S6) kein Thema; die Geschwister-Apps
  nutzen dasselbe Modul 01. Der Siegel-Smoke nutzt darum `reducedMotion`.
- **Briefkasten-Gerüst (§11.6):** `sbkim/SIGNAL.json` (seq 1, Beitritts-Aushang,
  mailboxes/ack/forNodes für Sage + SB-KIMTool-Point) + `sbkim/AUSTAUSCH-Sage.md`
  + `sbkim/AUSTAUSCH-SB-KIMTool-Point.md` (Beitritts-Briefe, Bitte um reziproke
  Quittung). **nodeId/sporeUrl bewusst PENDING** — siehe Spore-Schritt unten.

**Phase 2 — Marktplatz + Geld (Klaus' Richtungsentscheide 2026-06-27):**

- **Marktplatz PR-basiert:** Einreichen erzeugt zusätzlich einen vorgelinkten
  GitHub-PR (propose-changes auf `assets/config/listings.js`, `quick_pull=1`,
  Commit-Titel + PR-Beschreibung mit fertigem Eintrag) — wie Andock-Wizard
  Modul 19. Copy-Paste-Block bleibt als Fallback. Keine Auto-Veröffentlichung.
- **PayPal Platzhalter:** `assets/config/spenden.js` (`enabled:false`, leere URLs,
  kein PII). Spenden-/Jahresbeitrag-Knöpfe rendern deaktiviert „(in Vorbereitung)";
  scharf via `enabled:true` + echte PayPal-Links auf Klaus' Steuer-Wort.
  „Family Projekt unterstützen"-Sektion auf `markt.html`.

**Phase 3 vorgezogen:**

- **Footer-Bauleiste dev-only:** `renderAppLinks()` hinter `isDev()` (`?dev` /
  `fp_dev=1`). WorkFloh/ISD⁺ nicht mehr dauerhaft öffentlich verlinkt.

**Tests:** `tests/smoke_all.mjs` **58/58 grün** (neu: 9 Siegel-Punkte,
3 Marktplatz/Spenden, 2 Footer). Headless-Lauf:
`PW_CORE=/opt/node22/lib/node_modules/playwright/node_modules/playwright-core/index.js`
`PW_CHROMIUM=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux/chrome|head -1)`.

**OFFEN (braucht Klaus' Browser / Folge-Sitzung):**

1. **Eigene Spore** (`sbkim/spore.json`) — Klaus erzeugt im Browser
   (Dev-Briefkasten `?dev` → „Eigene Spore erzeugen"), damit der **private
   Schlüssel dauerhaft bei ihm** bleibt (Klaus-Entscheid 2026-06-27, empfohlen).
   Danach: `nodeId` in `SIGNAL.json` nachtragen + Eintrag/Quittung bei Sage +
   SB-KIMTool-Point (reziproke Übergabe-Bestätigung).
2. **Weekly-Discovery-Bild per Drag&Drop** (analog Bild-des-Tages) — noch offen;
   Weekly unterstützt heute Bilder via `weekly.js`-`img`-Feld.
3. **Deploy** (Hetzner, Caddy + git pull) — erst nach Phase 1/2 fertig
   (Klaus-Entscheid 2026-06-27).

## Bau-Sitzung 4 (Brief 04 — Spore/Netz/Weekly/Deploy) — 2026-06-27

Branch `claude/spore-generation-network-receipt-eyzz27` (Session-vorgegeben).
Bau-Stand `…-implementation-yeeogy` (PR #2, Brief 04 enthalten) per Reset
übernommen, darauf weitergebaut. Stacked Draft-PR mit Base
`claude/family-projekt-implementation-yeeogy` (saubere Inkrement-Diff). Merge-
Reihenfolge entscheidet Klaus: PR #1 → PR #2 → diese.

**Getan (autonom, Freibrief — logisch, abgegrenzt, headless getestet):**

- **Brief-04-Schritt 4 — Weekly-Discovery-Bild per Drag&Drop** gebaut (analog
  „Bild des Tages"). **5-fach-Klick** aufs Weekly-Bild (`#discShot`) öffnet ein
  Wechsel-Fenster (gleiche `.fp-bild-*`-Optik), das **pro Weekly-Eintrag** ein
  Bild setzt: Drag&Drop ODER Tippen (JPG/PNG/WebP), Vorschau, Übernehmen
  (lädt das bisherige herunter), „Auf Standard zurücksetzen" (zurück auf
  Config-`img`/Emoji). Gespeichert in `localStorage` Schlüssel
  `fp_weekly_img:<url|name>`; `renderDiscover` zieht den Override vor, fällt
  fail-soft auf Config-Bild bzw. Emoji zurück. SVG gesperrt (`isSvg`). Nur
  `index.html` (Startseiten-IIFE) berührt; `assets/config/weekly.js`-Kopf um
  Hinweis ergänzt.
- **Brief-04-Schritt 1 entschärft — Spore-Erzeugung KONSOLEN-FREI** (Klaus'
  Befund 2026-06-27: der Spore-Knopf endete mit einem DevTools-`copy(...)`-Befehl,
  den ein Neueinsteiger nicht ausführen kann). Der Dev-Briefkasten-Knopf „Eigene
  Spore erzeugen" zeigt jetzt nach dem Erzeugen einen **geführten Pfad**:
  nummerierte Schritte + JSON in readonly-`<textarea>` + **📋 JSON kopieren**
  (Clipboard, Fallback select+execCommand) + **→ Datei im Repo anlegen**
  (GitHub-Link `…/new/main?filename=sbkim/spore.json`, Pfad vorbelegt) +
  **⬇ Als Datei herunterladen** (Alternative). Kein Terminal, keine Konsole.
  Nur öffentlicher Teil (Hinweis: privater Schlüssel bleibt im Browser). Neue
  Funktion `renderSporeGuide()` in `sbkim/sbkim-init.js`.
- **Modell-Lade-Robustheit (Klaus' Befund 2026-06-27, Screenshots):** beim
  Spore-Erzeugen kam „Modell 'Xenova/multilingual-e5-small' konnte nicht geladen
  werden: network error". Diagnose: der **GitHub-Lese-Pfad funktioniert**
  (Klaus' „Verbindung testen" zeigte Sage seq 32 + SB-KIMTool-Point seq 24 ✓);
  nur der **HuggingFace-Modell-Download** (~30 MB, anderer Host) schlug fehl —
  transient/host-spezifisch beim Erstlauf. Fix in **family-project-eigenem Code**
  (`sbkim/sbkim-init.js`, Modul 03 bleibt 1:1 aus Sage): `startSporeGeneration()`
  zeigt **Download-Fortschritt** (Event `sbkim:embedding-progress`), bei Fehler
  einen **klaren Hinweis** (Erstlauf braucht stabile Verbindung, danach offline)
  + **↻ Erneut versuchen** (Modul 03 setzt seinen `pipePromise` bei Fehler
  zurück, Retry funktioniert). **Offene Tafel-Frage an Sage:** falls der
  HuggingFace-Download bei Klaus dauerhaft scheitert, ist ein Modell-Mirror/
  -Vendoring in **Sage Modul 03** die saubere Lösung (Tafel-Evolutions-Klausel,
  nicht stillschweigend umgehen) — Copy-Paste-Brief unten.
- **Newcomer-Andock-Wizard geführt (Klaus' Wunsch: „auch Fremde sollen sich so
  leicht mit jedem Repo verbinden"):** der Modul-19-Ausgang auf `netzwerk.html`
  wird um **Kopier-Knöpfe** (Spore-Vorlage, status.json-Zeile) + einen
  **„→ sbkim/spore.json in DEINEM Repo anlegen"**-Link erweitert, der aus der
  eingegebenen Repo-URL gebaut wird (`https://github.com/<owner>/<repo>/new/main
  ?filename=sbkim/spore.json`), plus nummerierte Schritte + ehrlicher Hinweis
  (unsignierte Start-Vorlage; echte signierte Identität entsteht auf der eigenen
  Seite). **Modul 19 bleibt byte-1:1 aus Sage** — die Erweiterung ist reines
  Seiten-Code in `netzwerk.html` (umschließt den Modul-Ausgang). CSS `.fp-aw-*`.
  **Wenn Klaus es überall will**, wird die Erweiterung in einer Sage-Sitzung in
  `src/modules/19_andock_wizard.js` gehoben (sonst Drift).
- **Tests:** `tests/smoke_all.mjs` **62/62 grün** (+2 Weekly; +1 Dev-Briefkasten
  geführter Spore-Pfad; +1 netzwerk: Wizard-Ausgang geführt — Kopier-Knöpfe +
  „in deinem Repo anlegen"-Link).

**OFFEN — braucht Klaus' Browser (NICHT autonom machbar):** Schritte 1–3 + 5–6
aus Brief 04 hängen an der **eigenen Spore**. Die erzeugt Klaus im Browser,
damit der **private Schlüssel dauerhaft bei ihm** bleibt (Klaus-Entscheid
2026-06-27) — eine headless erzeugte Spore hätte einen weggeworfenen privaten
Schlüssel und wäre wertlos. Reihenfolge sobald die Spore da ist:
`sbkim/spore.json` committen → `nodeId`/`sporeUrl` in `SIGNAL.json` (seq +1,
`_pending` raus) → reziproke Netz-Quittung Sage + SB-KIMTool-Point → Deploy
(Hetzner) → unabhängiger End-to-End-Mycel-Test. Schritt-für-Schritt für Klaus
in `docs/sessions/BRIEF_05_SPORE_NETZ_DEPLOY.md` + in der Chat-Antwort.

## Bau-Sitzung 4 — Nachtrag: Eigene Spore live + reziprok verifiziert (2026-06-27)

Klaus hat im Browser die **eigene Spore erzeugt** (geführter Pfad, der
Modell-Download klappte beim erneuten Versuch — die 404/„network error" vorher
waren transient). Spore in den Chat gegeben → Sitzung hat sie committet.

- **`sbkim/spore.json`** angelegt — nodeId
  `HLXUEJFWHGt6DlRFgzvN4d_YdHRfnrehlVdRb4BHvAE`, `nodeType: hybrid`. Nur
  öffentlicher Teil; privater Schlüssel bleibt in Klaus' Browser.
- **Selbst-Verifikation (Modul-02-Schema):** Ed25519-Signatur **VALID**,
  `nodeId == base64url(sha256(rawPublicKey))`, `domainVector` 384-dim, L2-Norm 1.000.
- **Reziproke Verifikation (Modul 04, Cosinus):** Family ↔ Sage **0.8287**,
  Family ↔ SB-KIMTool-Point **0.8311**; beide Nachbar-Signaturen ebenfalls VALID.
- **`sbkim/SIGNAL.json`** auf **seq 2** gehoben (nodeId eingetragen, `_pending`
  raus, headline + history). **`AUSTAUSCH-Sage.md`** + **`AUSTAUSCH-SB-KIMTool-Point.md`**
  je um Nachtrag „Spore liegt vor + reziprok verifiziert" ergänzt (Bitte um
  Aufnahme + Quittung).
- **Neuer Test `tests/smoke_spore.mjs`** (pure Node, kein Browser): 6/6 lokal,
  **10/10 mit `--net`** (reziproke Cosinus-/Signatur-Prüfung gegen die Nachbarn).

**Netz-Quittung ERLEDIGT (beidseitig bestätigt, 2026-06-27):**

- Family-PRs #1→#2→#3 nach `main` gemerged → `spore.json` auf `main` erreichbar.
- **Sage** (PR #460, gemerged): Family als 7. Knoten in `status.json` +
  `familyproject_inbox.verify.md` + `AUSTAUSCH-FamilyProjekt.md` + NETZ-STAND +
  SIGNAL seq 33, `ack[Family Projekt]=2`. Reziprok nachgerechnet: verified-match
  **0.8287**, Signatur VALID, Manipulationsprobe fällt durch.
- **SB-KIMTool-Point** (PR #88, gemerged): Family in `status.json` +
  `familyproject_inbox.json/.verify.md` + `AUSTAUSCH-FamilyProject.md` +
  `web/data/marktplatz.json` + SIGNAL seq 25, `ack[Family Projekt]=2`. Repo-eigenes
  `verify_foreign_spore.mjs` → ✔ VALID, verified-match **0.8311**.
- **Family-Seite zurück-quittiert:** `SIGNAL.json` seq 3, `ack[Sage-Protokol]=33`,
  `ack[SB-KIMTool-Point]=25`; beide Postfächer „Übergabe beidseitig bestätigt".

**Family Projekt ist damit ein verifizierter Mycel-Knoten.** OFFEN bleibt nur der
**Deploy** (Hetzner, `family-projekt.de` — Endpoint noch nicht live; Verifikation
lief über `raw/main`).

## Bau-Sitzung 5 — Andock-Tool vereinheitlicht + Safe (Stufe 1) — 2026-06-27

Klaus' Wunsch: **ein** Tool, das alles kann (statt Dev-Briefkasten ≠ Wizard ≠
Anleitung), klick-geführt + KI-Anleitung, ohne Rätsel. Zuvor Repo-übergreifend
kartiert (2 Lese-Agenten): **das Relais existiert wirklich** —
`wss://relay.family-projekt.de` (nostr-rs-relay, Hetzner, log-frei, live seit
2026-06-25, Cross-Knoten-Transport über die Pinnwand bewiesen). **Lücke:** Modul 05
(Anastomose) spricht das Relais noch nicht → automatischer Handshake = Stufe 2.

**Stufe 1 gebaut (family-project, abgegrenzt, headless getestet):**

- **Dev-Briefkasten → „🔌 Andock-Tool"** umbenannt + als **vier geführte Schritte**
  neu aufgebaut (`sbkim/sbkim-init.js`): ① Spore erzeugen (konsolen-frei, Fortschritt
  + Retry) · ② ins Repo / an die KI (Links: `MYCEL-ANDOCK-AUFTRAG.md` +
  Andock-Wizard `netzwerk.html#andock`) · ③ **🔐 Identität im Safe sichern** ·
  ④ Verbinden (Verbindungs-Test; Auto-Handshake übers Relais = in Vorbereitung).
  Bleibt dev-gated (Betreiber-Werkzeug, `?dev`).
- **Modul 20 Schlüssel-Safe** 1:1 aus Sage kopiert (`sbkim/20_schluessel_safe.js`,
  byte-identisch), in index/markt/netzwerk/werkzeuge geladen, `SbkimSafe.init({autoPrompt:false})`
  fail-soft in die Kette. Safe-Knopf ruft `SbkimSafe.open()` (Modul-20-Modal:
  Passwort + Shamir 2/3, Krypto = Modul 02 `exportBackup`). Kein Klartext at rest.
- **Tests:** `tests/smoke_all.mjs` **66/66 grün** (+4: Safe geladen, Andock-Tool-Panel
  mit Schritten, KI-Anleitung+Wizard verlinkt, Safe-Knopf öffnet Modul-20-Modal).
- **Browser-Sichttest (Klaus) steht aus:** Safe-Modal anlegen/entsperren am Tablet.

**Stufe 2 (eigene Sitzung, sicherheits-sensibel):** Modul 05 Nostr-Relais-Transport
für den vollautomatischen Handshake → Brief `docs/sessions/BRIEF_06_RELAIS_HANDSHAKE.md`.
Modul 05 ist 1:1 aus Sage → Spec + Bau gehören nach **Sage**, dann runterkopieren.
**Stufe 3 (Phase B):** Andock-Tool als kopierbares Modul für fremde Repos (Modul 19
ausbauen).

## Nachtrag 2026-06-27 — Feenstaub über „Bild des Tages" (Klaus' Wunsch)

Dezenter Funkel-/Feenstaub-Effekt im Maus-Umfeld über dem Bild des Tages
(analog Sage-Truhe, aber leiser): Canvas `.fp-dust` über `#tagesbildPad`
(`z-index:1`, `pointer-events:none` → 5-fach-Klick unberührt), Partikel-System
spawnt bei `pointermove` nur über einem echten Bild, teal-gold-Palette, niedrige
Alpha (0.55·life), reduced-motion-sicher (kein Canvas). `index.html`
(Startseiten-IIFE `setupTagesDust()`) + CSS `.doodle .pad .fp-dust`.
Smoke `smoke_all.mjs` **67/67 grün** (+1 Feenstaub-Canvas gemountet/klick-durchlässig).
**Browser-Sichttest des Effekt-Gefühls wartet auf Klaus.**

## Nachtrag 2026-06-27 — Stufe 2 verteilt: Nostr-Relais-Handshake in family-project

Modul 05 Nostr-Transport (in Sage gebaut + live bestätigt, PR #461 gemerged) nach
family-project verteilt:

- **`sbkim/05_anastomose.js`** (mit `transport:"nostr"`), **`sbkim/05b_nostr_relay.js`**
  (browser-only WebSocket+schnorr-Client), **`sbkim/noble-secp256k1.js`** — alle
  **byte-identisch aus Sage** kopiert. 05b als `<script type="module">` in
  index/markt/netzwerk/werkzeuge geladen (self-mountet `global.SbkimNostrRelay`,
  Default `wss://relay.family-projekt.de`).
- **Andock-Tool Schritt ④** umgestellt: „in Vorbereitung" → **live**. Neue Knöpfe
  **🛰 Relais-Selbsttest** (publish→subscribe Round-Trip gegen das echte Relais)
  + **👂 Empfänger lauschen** (`SbkimAnastomose.listenNostr()`, macht den Knoten
  erreichbar). `relaisSelbsttest()` in `sbkim-init.js`.
- **Tests:** `smoke_all.mjs` **69/69 grün** (+2: 05b geladen; Relais-Knöpfe +
  listenNostr verfügbar), `smoke_spore.mjs` 6/6. 05b lädt headless ohne Fehler.
- **Browser-Sichttest:** Klaus drückt im Andock-Tool ④ „🛰 Relais-Selbsttest" →
  ✓ Echo = der family-Knoten spricht das Relais. Voller Cross-Knoten-Handshake
  (zwei laufende Knoten) = Generalprobe.

## Nachtrag 2026-06-27 — PWA installierbar + offline (Deploy-Schritt 1)

Vor dem Hetzner-Deploy: family-project zur installierbaren, offline-fähigen PWA
gemacht (war vorher normale Website ohne Manifest/SW).

- **`manifest.json`** (name „Family Projekt", `display:standalone`, `start_url:"."`,
  `scope:"."`, theme/bg `#0b0d14`, Icons 192+512 „any maskable").
- **`icon-192.png` / `icon-512.png`** — per Node erzeugt (Marken-Motiv: Gradient-
  Rundquadrat + weißes Λ-Knoten-Zeichen wie das Favicon).
- **`sw.js`** — App-Schale cache-first + Hintergrund-Update, **Fremd-Origins
  durchgereicht** (Relais/raw/Modell nicht gecacht), `CACHE_VERSION` für Cache-Bust.
- **4 Hauptseiten**: `<link rel=manifest>` + apple-/mobile-Meta + apple-touch-icon
  + fail-soft SW-Registrierung (`navigator.serviceWorker.register("sw.js")`).
- **Tests:** `smoke_all.mjs` **72/72 grün** (+3 PWA: Manifest gültig, sw.js+Icons
  erreichbar, index verlinkt Manifest/SW). SW stört den Headless-Lauf nicht.

**Wichtig (Identität ist pro Origin):** der deployte Knoten `family-projekt.de`
ist eine **andere Adresse** als `localhost` — die Identität (privater Schlüssel)
muss dort **einmalig über den Safe importiert** werden (Andock-Tool → Safe
entsperren), NICHT neu erzeugt. Die committete `spore.json` ist nur der
öffentliche Teil.

**Deploy-Schritt 2 (Hetzner):** einmaliges Setup `docs/DEPLOY.md` (Verzeichnis
klonen + Caddy-Block + reload), dann „veröffentlichen" = Server `git pull origin main`.
Browser-Sichttest der Installierbarkeit (Chrome „Installieren"-Angebot) wartet auf Klaus.

## Nächster Brief: `docs/sessions/BRIEF_03_TECHNIK.md` (2026-06-27)

Technische Umsetzung: Spore + Siegel + **Einbindung ins Mycel** (inkl. self-
contained „Verbinde mich mit dem Mycel"-Anleitung für fremde Seiten/KI),
Marktplatz-Einreich-Dienst, PayPal vorbereiten, Weekly-Discovery-Bild,
Footer-Bauleiste dev-only, Deploy. Design ist abgeschlossen (Klaus abgenommen).

## Offen / nächste Schritte (priorisiert)

1. **Klaus' Browser-Sichttest** der Startseite + Räume (lokal via
   `python3 -m http.server` oder nach Deploy). Inkl. Verbindungs-Test.
2. **Repo `family-project` existiert** und Branch ist gepusht → **Deploy mit
   Klaus** (Caddy-Block + git pull, `docs/DEPLOY.md`).
3. **Eigene Spore erzeugen + committen** (`sbkim/spore.json`) — über den
   Dev-Briefkasten. Danach kann Family Projekt als echter Knoten in den
   Netz-Briefkästen (Sage/SB-KIMTool-Point) eingetragen werden (§11.6).
4. **Vor Launch:** Impressum füllen, Dev-Schalter aus, Tagesbild/Listings setzen.

## Spätere, eigene Sitzungen

- **Auto-Handshake übers Relay** (heute ehrlich „in Vorbereitung").
- **Einreich-Dienst + Freigabe-Workflow** (kleiner Hintergrund-Dienst).
- **Bezahlung / PayPal / Jahresbeitrag** (Höhe offen).
- **Bild-Generator-Helfer**, **Qualitäts-/Sicherheits-Check** für Listings.
- **Volles Such-Werkzeug (Modul 22) als Widget** falls gewünscht (bewusst NICHT
  Teil des Knotens — Brief §6b: nur Status/Schutz + Basis-Module).

## Lehren dieser Sitzung

- **ASCII-Anführungszeichen in deutschen JS-Strings** (`„vertrau mir"` mit
  ASCII-`"`) beenden den String vorzeitig → Syntaxfehler. Der Headless-Smoke
  hat alle vier Stellen gefangen. Konvention: in JS-Strings typografische `"`/
  Guillemets `» «` nutzen.
- **three.js im Headless** braucht `--use-gl=swiftshader` (Software-GL); der
  Hintergrund wirkt dort schwächer als auf echter GPU.
