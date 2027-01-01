**🔬 Regel: Forschung nur in Kimhub (Klaus 2026-10-31):** jeder Forschungseintrag (Sitzungs-Befunde, Messungen, Stunden-Auswertungen, Forschungsnotizen) kommt nach Kimhub `forschung/messungen/`; in diesem Repo werden keine Forschungseinträge geführt und keine Forschungsdateien angelegt. Öffentliche Forschungsaufgaben stehen in Sage-Protokol. **Benannte Ausnahme:** `forschung/` hier ist die Messstation des Marktplatzes (die nächtliche Aktion `vektoren-taeglich.yml` schreibt Messreihe, Journal und Tabelle; `tools/detailseiten.mjs`, `tools/lib/fremdmarkt.mjs` und rund zehn Proben lesen sie) und bleibt deshalb in Betrieb; ein Abbild (Stand `478f5ee`) liegt in Kimhub `forschung/family-project/`. Neue Forschungsnotizen kommen nicht hierher.

# Family Projekt — Sitzungs-Anker

**Kurz-Verfassung.** Ausführliches steht netzweit in **Sage-Protokol**; hier steht nur,
was eine Sitzung wissen muss, **bevor** sie hier etwas anfasst.

## Was dieses Repo ist

Die öffentliche Website `family-projekt.de` — Startseite plus drei Räume
(**Netzwerk · Werkzeuge · Marktplatz**), echter three.js-Mycel-Hintergrund, drei Themen,
DE/EN. Zugleich SBKIM-Knoten (DB-Schublade `familyprojekt`).

**Läuft NICHT auf GitHub Pages**, sondern auf Klaus' Hetzner-Server über Caddy im
Docker. Das ändert alles, was mit Auslieferung zu tun hat.

## Prüfen

Dieses Repo hat **keine `package.json`**. Die Proben werden aufgerufen:

```bash
node tests/smoke_all.mjs       # die Seiten im echten Browser (110 Prüfungen)
node tests/smoke_*.mjs         # ⚠ die ÜBRIGEN Proben — smoke_all ruft sie NICHT auf
bash tests/gegenprobe_*.sh     # jede Gegenprobe baut Fehler ein, die auffallen MÜSSEN
```

⚠ **`smoke_all.mjs` ist NICHT „die Prüfung".** Es lädt die Seiten und fasst die
anderen `tests/smoke_*.mjs` **nicht an**. Gemessen am 2026-09-16: dadurch stand
`smoke_cache_version.mjs` rot, ohne dass es jemandem auffiel — `ASSET_V` war auf
**110** stehengeblieben, während die `CACHE_VERSION` bei **v115** war. *Eine
Probe, die im Sammellauf nicht mitläuft, ist eine Probe, die niemand fährt.*

## Was hier leicht kaputtgeht

- **Ein statisch ausliefernder Server gibt JEDE Datei als Klartext heraus** — auch
  `.php`, wenn kein PHP-Handler läuft. Unter `server/` liegen `einreichung.php`,
  `freigabe.php` und die Konfig-Vorlage; die **echten** Geheimnisse (GitHub-Token)
  liegen auf dem Hetzner-**Webhosting** (Apache), nicht hier. Eine `.htaccess` wirkt
  **nur** bei Apache — Caddy ignoriert sie kommentarlos.
- **Drei Maschinen auseinanderhalten:** Tablet/Termux (`pkg`) · Hetzner Cloud-Server
  mit Caddy im Docker (`apt`, Prompt `root@ubuntu…`) · Hetzner Webhosting mit PHP.
  Wer einen Befehl gibt, sagt **immer dazu, wo er hingehört**.
- **Cache-Bump:** `CACHE_VERSION` in `sw.js` (`family-projekt-vNNN`).
- **Der Gerätename** wird vom app-eigenen Glue ins Verbinden-Panel gehängt — hier `sbkim/sbkim-init.js`, **nie** in eine byte-kopierte Panel-Datei. Regel: [NETZWEIT § 2](https://github.com/lausiklauskn-png/Sage-Protokol/blob/main/docs/NETZWEIT.md).

## 🛠 WARTUNG — eine App unsichtbar schalten und wieder zurück (Klaus 2026-09-18)

> *„Angenommen, ein Kunde bittet mich darum, seine App vorläufig unsichtbar zu
> schalten … damit er an der App arbeiten kann und keine weiteren negativen
> Bewertungen kommen oder Messungen … auch durch einen einfachen Klick und auch
> wieder anzuschalten."*

Im Studio steht an jeder Zeile **🛠 Wartung**, und wenn sie läuft, **✅ Wartung
beenden**. Ein Klick hin, ein Klick zurück, **kein Grund-Feld**. Öffentlich wird
es wie jede Schaltung erst mit „Veröffentlichen".

⚠ **SIE IST KEINE AMPEL, und darf deshalb in BEIDE Richtungen.** Die Ampel ist
ein **Urteil** des Marktplatzes über eine App und geht aus dem Browser nur nach
oben („ein Fehlgriff beim Lösen ist still"). Die Wartung ist eine **Bitte** ihres
Anbieters, und sie kann **nur wegnehmen, nie freigeben**: wer sie ausschaltet,
stellt genau den Zustand her, den die Ampel ohnehin vorgibt.

⚠ **DIE SPERRE GEHT VOR.** Ein rot geschalteter Eintrag wird **nicht**
unsichtbar — sonst wäre „erst sperren, dann Wartung" der Weg, eine Sperre
spurlos verschwinden zu lassen.

### Vier Stellen, und jede hat ihren eigenen Grund

| | was sie tut |
|---|---|
| `tools/waechter.mjs` | **sieht während der Wartung gar nicht nach** |
| `tools/statische-listen.mjs` | lässt die Karte aus der gebauten Seite weg |
| `markt.html` | lässt sie **sofort** weg, ohne auf die Nacht zu warten |
| `assets/studio-markt.js` | der Knopf, der schaltet (de/en) |

⚠ **OHNE DIE ERSTE WÄRE ALLES ÜBRIGE AN SEINEM ZWECK VORBEIGEBAUT**, und zwar
schlimmer als wirkungslos: wer seine App zum Arbeiten offline nimmt, antwortet
nicht, und der nächtliche Lauf sperrt sie nach **zwei** Nächten auf ROT
(`nicht_erreichbar`) — die Sperre geht der Wartung vor, also bekäme der Kunde
statt Unsichtbarkeit eine öffentliche Sperre. Während der Wartung bleibt der
Befund von vorher stehen, die Fehlschläge werden **eingefroren statt gezählt**,
und der Grund heißt `in_wartung`.

⚠ **DER UNTERSCHIED ZUR HAND-FREIGABE IST DER ZÄHLER**, und daran hängt die
Schärfe der Probe: bei `hand_freigegeben` läuft er im Stillen weiter (2), in der
Wartung steht er still (0). Wäre die Wartung nur eine zweite Art Freigabe, sähe
man es an genau dieser Zahl.

### ⚠ Zwei Quellen für dieselbe Frage — und nur eine wurde gefragt

**Der teuerste Befund dieses Baus, und gefunden hat ihn die Browser-Probe.**
`inWartung()` in `markt.html` las die **Wartung** aus der Arbeitskopie
(`wache-hand.json`) und die **Ampel** nur aus dem nächtlichen Bericht
(`spore-stand.json`). Eine frisch im Studio gesetzte Sperre steht dort aber noch
gar nicht — dorthin trägt sie erst der nächtliche Lauf. Damit war „erst sperren,
dann Wartung" genau der Weg, eine Sperre spurlos verschwinden zu lassen, gegen
den der Riegel gebaut ist.

**Im Quelltext stand der Riegel da und sah richtig aus.** Eine Textsuche hätte
ihn bestätigt. Gemessen wird er jetzt im echten Browser — beide Quellen, beide
Richtungen.

### ⚠ Und der Anker, der den Anfang eines anderen trifft — zum vierten Mal

Der Studio-Wächter „sie schaltet in BEIDE Richtungen" suchte
`delete neu.wartung` **ohne Semikolon** — und traf damit auch
`delete neu.wartungSeit`, das eine Zeile weiter steht. Er blieb grün, als die
Aus-Richtung ausgebaut war. *Ein Name, der der Anfang eines anderen ist, wird
mitgefangen*; die Falle steht netzweit dreimal aufgeschrieben.

### ⚠ Und eine Sabotage, die den Riegel nicht erreicht, misst nichts

Der Gegenprobe-Fall „die Sperre geht der Wartung nicht mehr vor" hängte zuerst
`|| handAmpel === "rot"` an die Wartungs-Bedingung — **wirkungslos**, weil der
rot-Zweig **darüber** steht und den Fall längst gefangen hat. *Die Reihenfolge
IST der Riegel*, also dreht die Sabotage sie um.

### Geprüft

```bash
node tests/smoke_wartung.mjs              # echter Browser: verschwindet und kommt zurück
node tests/smoke_stufe3_waechter.mjs      # der nächtliche Lauf, Fall 7c
node tests/smoke_statische_listen.mjs     # das Bau-Werkzeug, vier Lagen
node tests/smoke_studio_markt.mjs         # der Knopf im Studio
bash tests/gegenprobe_wartung.sh          # 14 Fälle über alle vier Stellen
```

⚠ **BENANNTE GRENZE:** `smoke_studio_markt.mjs` ist eine **Struktur**-Probe, sie
liest den Quelltext. Ob ein Klick im Studio wirklich schaltet, ist damit **nicht**
gemessen — gemessen ist die Wirkung dort, wo sie zählt: im Marktplatz, im echten
Browser.

⚠ **BENANNTE GRENZE:** statisch wirkt die Wartung erst nach dem nächsten
nächtlichen Lauf (02:40 UTC), weil `tools/statische-listen.mjs` nur
`spore-stand.json` liest. Im Browser wirkt sie **sofort**. Das Aufblitzen einer
Karte für den Bruchteil einer Sekunde ist der Preis; ein zweiter Leseweg im
Bau-Werkzeug wäre eine zweite Quelle für dieselbe Frage — und genau die hat oben
den Riegel gebrochen.

## ⏱ DIE MESSUNG STAND SIEBEN TAGE — und die Reihenfolge war nicht schuld (Klaus 2026-09-18)

Klaus: *„Ich sehe, dass im Family Project die letzten vier nicht gemessen
wurden, schon mehrere Tage. Und genauso in PWA Toolpoint. … Die Reihenfolge der
Messung sollte festgeregelt werden, sonst werden die ja nie gemessen."*

**Der Befund stimmte, die vermutete Ursache nicht.** Nachgerechnet an den echten
Daten standen die vier nie gemessenen Einträge auf den **Plätzen 1 bis 4** — sie
wären sofort drangekommen. `reihenfolge()` sortiert seit jeher nach ältestem
Messdatum, nie Gemessene mit `""` ganz vorn.

**Gestorben ist der nächtliche LAUF.** Sechs Nächte in Folge (Läufe 44–49,
12.–17.09.), jedes Mal mit `Cannot find package 'playwright'` — **nach** der
Messung (*„12 gemessen, 2 veraltet"*) und **vor** dem Commit. Die Arbeit war
jede Nacht getan und jede Nacht weg. Das letzte Messdatum aller vierzehn
Einträge war deshalb der **11.09.**

### Die Ursache: zwei `npm install --no-save` hintereinander

Dieses Repo hat **keine `package.json`**. Ein nicht gespeichertes Paket gilt beim
nächsten `npm install` deshalb als überzählig und wird **entfernt**. Der Schritt
„Lighthouse bereitstellen" räumte also jede Nacht `playwright` weg.

**Gemessen am 2026-09-18, nicht vermutet:**

| | `node_modules` danach |
|---|---|
| `npm install A --no-save` ; `npm install B --no-save` | **nur B** |
| `npm install A B --no-save` | **A und B** |

⚠ **UND PWA TOOLPOINT STAND DAMIT STILL MIT.** Es misst nicht selbst, sondern
liest `family-project/forschung/messreihe.json`. **Eine Ursache, zwei
Symptome** — genau wie Klaus es an beiden Seiten gesehen hat.

### ⚠ Ein Lauf, der mittendrin stirbt, wirft weg, was er schon getan hat

Das ist die Lehre über den Einzelfall hinaus, und sie steht in Kimhubs
Verfassung an anderer Stelle schon: die Messung lief durch, die Zahlen lagen
vor, und weil ein **späterer** Schritt starb, kam der Commit nie dran.

Deshalb steht jetzt **vor** der Arbeit ein Schritt „Werkzeuge nachzählen", der
mit einer Meldung abbricht, die den Grund nennt, statt mit einem Stacktrace
nach getaner Arbeit. *Was die Arbeit voraussetzt, wird geprüft, bevor gearbeitet
wird.*

⚠ **Lighthouse darf weiter fehlen** (Stufe 5, Weg A) — dann wird nicht gemessen
und der Bericht sagt ehrlich „nicht gemessen". Der Rückfall hinter `||` holt in
dem Fall wenigstens `playwright`: ohne das stünde die ganze nächtliche Arbeit
still, nicht nur die Messung.

### ⚠ Ein Wächter auf die Reihenfolge allein wäre sechs Nächte grün gewesen

`tests/smoke_messreihenfolge.mjs` misst deshalb **beides**: die Sortierung (die
stimmte) und die Voraussetzung dafür, dass sie überhaupt je angewandt wird (die
fehlte). Dazu die Zusicherung, um die Klaus gebeten hat, an den **echten**
Daten: *jeder nie gemessene Eintrag kommt im nächsten Lauf dran.*

Und ein Gegenprobe-Fall stellt **genau Klaus' vermutete Ursache** nach — ein
Deckel, der für die Alten reicht, aber nicht für alle Neuen. Er schlägt an:
*„jeder NIE gemessene Eintrag kommt im nächsten Lauf dran → markt-pwa-toolpoint"*.

```bash
node tests/smoke_messreihenfolge.mjs        # 10 grün · 0 rot
bash tests/gegenprobe_messreihenfolge.sh    # 6 schlagen an · 0 blind · 0 tote Anker
```


## 🔎 DIE MESS-LISTE WIRD GEFUNDEN, NICHT GEPFLEGT (2026-09-21)

Der Befund kam aus dem SEO-Plan für PWA Toolpoint: **dieser Marktplatz misst
nicht selbst.** Er *holt* seine Zahlen aus `forschung/messreihe.json`. Steht ein
Eintrag dort nicht, gibt `juengsteMessung()` nichts zurück, und seine
Detailseite bleibt leer — also genau die dünne Seite, gegen die der ganze Plan
gebaut ist.

**Nachgezählt am 2026-09-21, nicht geschätzt:** von 29 Einträgen bei PWA
Toolpoint hatte **einer** keine Messreihe (`eigen-kim-hub-company`). Die anderen
28 tragen dieselbe Kennung wie ein Eintrag hier im Marktplatz oder in
`forschung/messziele.json` und werden dadurch längst gemessen.

⚠ **HEUTE EIN EINZELFALL, MORGEN DIE REGEL.** Jeder fremde Eintrag, den Klaus
bei PWA Toolpoint freigibt, steht **nur** dort. Eine von Hand gepflegte
Mess-Liste macht dabei denselben Fehler wie ein vergessener Eintrag — nur
dauerhaft, und niemand merkt es, weil eine gepflegte Liste immer vollständig
*aussieht*. Dieselbe Lehre wie beim Kanon-Verteiler in Sage, wo genau das am
2026-09-14 BookLedgerPro aus einem Rollout hat fallen lassen.

`tools/lib/fremdmarkt.mjs` liest deshalb die Liste des fremden Marktes und hängt
die Einträge, die **niemand** misst, an `--messen` an.

### ⚠ Die Netz-Adresse ist die ausgelieferte SEITE, nicht das Depot

Mein erster Anlauf nahm `raw.githubusercontent.com/…/PWA-Toolpoint/main/…` und
bekam **HTTP 404**. Kein Tippfehler: das Depot steht auf **privat** (über die
GitHub-API nachgesehen, `"private": true`), und `raw` gibt einem privaten Depot
ohne Token genau diese 404. Zum Vergleich in derselben Messung: family-projects
eigene `messreihe.json` über `raw` antwortet mit **200**.

Die Seite wird trotzdem ausgeliefert — dieselbe Lage, die in Kimhubs Verfassung
unter *„PRIVAT STELLEN IST EIN HALBER SCHRITT"* steht. **Der Plan hatte es
vorgegeben** (*„gelesen aus der öffentlich ausgelieferten `listings.js`"*), und
ich bin daran vorbeigebaut. Genommen wird jetzt `pwa-toolpoint.de`.

⚠ **BENANNTE GRENZE:** aus dem Behälter einer Sitzung ist diese Adresse **nicht**
erreichbar (der Ausgangs-Proxy sperrt sie, gemessen HTTP 000). Der Netz-Weg ist
deshalb nur an einem **gestellten Server** gemessen — die Mechanik, nicht die
Adresse. Ob sie im GitHub-Lauf antwortet, sagt erst der erste nächtliche Lauf;
tut sie es nicht, steht „Liste nicht erreichbar" im Protokoll, statt dass etwas
still fehlt.

### Drei Riegel, und jeder hat seinen eigenen Schaden

| | |
|---|---|
| **Nichts wird überstimmt** | eine Kennung, die in `messziele.json` steht, wird übersprungen — **auch mit `aktiv: false`**. Dort hängen Entscheidungen mit Begründung dran (*„steht seit 2026-09-13 selbst im Marktplatz und wird dort gemessen"*). Ein gefundenes Ziel, das eine davon still wieder anschaltet, wäre der leiseste Weg, eine Entscheidung zurückzunehmen |
| **Nichts wird doppelt gemessen** | der eigene Marktplatz zählt mit in die Menge „misst schon jemand". Ohne diese Hälfte liefe dieselbe Adresse zweimal je Nacht durch die Messung, und die Reihe bekäme für denselben Tag zwei Punkte aus zwei Wegen |
| **Fail-soft, ausnahmslos** | kommt der fremde Markt nicht herein, wird das **gesagt** und mit den eigenen Zielen weitergemessen. Es wird nie geworfen. Der Grund steht eine Überschrift weiter oben: dieser Lauf ist im September sechs Nächte hintereinander gestorben, und die Arbeit war jedes Mal weg |

⚠ **UND DAS FINDEN ALLEIN NÜTZT NICHTS.** Ein Ziel, das zwar in der Liste steht,
aber hinter dem Deckel liegt, wird trotzdem nie gemessen. Es trägt, weil
`reihenfolge()` nie Gemessene ganz vorn einsortiert — **gemessen an genau diesem
Fall:** beim ersten Lauf stand `Kim Hub Company` auf Platz 1.

### ⚠ Ein Wächter war blind, und gefunden hat ihn nur das Nachstellen von Hand

*„Der Lauf fragt die fremden Märkte überhaupt"* suchte `PWA Toolpoint` im
Protokoll — und traf ein **Mess-Ziel**, das zufällig so heißt
(`Auslieferungsprüfer (PWA Toolpoint)`). Er wäre grün geblieben, während gar
nichts gefragt wurde. Der Gegenprobe-Lauf hat es **nicht** gemeldet: der Fall
fiel über den Zähler daneben und galt damit als gefangen.

> *„Gefangen" allein ist keine Messung.* Die Zahl sagt, ob die Probe rot wird —
> nicht, ob die rote Zeile den Namen ihrer Zusicherung trägt. Gemessen wird
> jetzt die **Meldung dieses Blocks**, die kein Ziel-Name tragen kann.

### Geprüft

```bash
node tests/smoke_fremdmarkt.mjs           # 27 grün · 0 rot
bash tests/gegenprobe_fremdmarkt.sh       # 16 schlagen an · 0 blind · 0 tote Anker
node tools/forschung.mjs --messen         # FORSCHUNG_MAX=0 macht daraus einen Trockenlauf
```

Vier Fälle zusätzlich **von Hand** nachgestellt und die roten Zeilen gelesen;
einer davon hat den blinden Wächter oben ans Licht gebracht.

✅ **DIE FÜNF ROTEN SIND WEG — und KEINE war aus dem richtigen Grund rot
(2026-09-22).** Hier stand: *„FÜNF PROBEN DIESES DEPOTS SIND ROT, UND KEINE
DAVON GEHÖRT DIESER ARBEIT … Eingereiht, nicht nebenbei repariert."*

**Die Autorschaft stimmte, die Einordnung nicht.** Vier waren in Minuten zu
reparieren, und eine hat nie gemessen:

| Probe | vorher | jetzt | was wirklich los war |
|---|---|---|---|
| `smoke_all` | 121/122 | **125/125** | eine **Zahl** statt einer Zusicherung (#323) |
| `smoke_start` | 13/15 | **15/15** | Proxy-Wortlaut fehlte im Filter · die three.js-Zusicherung war nicht nachgezogen, als der Hintergrund am Grafikchip hängen gelernt hat |
| `smoke_markt_vecpack` | 6/3 | **10/0** | Maßstab zählte **Einträge** (18), gemessen wurden **gezeichnete Karten** (17) |
| `smoke_stufe5_messung` | 152/1 | **153/0** | **zwei Quellen** fürs Messband, gesperrt wurde nur eine |
| `smoke_wortkarte` | **Absturz** | **6/0** | las `PW_CHROME`, die 21 Nachbarn lesen `PW_CHROMIUM`, **ohne Rückfall** |

⚠ **DIE WARTUNG VOM 2026-09-18 HAT DREI WÄCHTER AUF EINMAL UMGEWORFEN**, weil
alle drei Einträge gegen Karten zählten. *Eine Zahl in einer Prüfung ist kein
Vertrag* — und es war nicht einmal eine festgenagelte, sondern eine gerechnete
aus der falschen Quelle.

⚠ **UND `smoke_wortkarte` IST NIE GELAUFEN.** Sie starb nach der **ersten**
Zeile an einem Startfehler; die rote Zeile trug den Namen des Absturzes, und
fünf Zusicherungen dahinter maßen nichts. *Ein Name, der fast der Name des
Nachbarn ist.* Ein fehlender Browser wird seitdem **gemeldet statt geworfen**:
⊘ nicht lauffähig ist nicht grün, aber auch kein Befund über den Code.

> **Der Satz, der hier stand, war die eigentliche Falle.** Er hat eine
> **Beobachtung** („fünf sind rot, keine von uns") stillschweigend in eine
> **Entscheidung** verwandelt („eingereiht"), und niemand hat nachgesehen.
> Genau die Sorte, die niemand nachprüft — in der Datei, die mit *„eine
> Prüfung, die dir recht gibt, ist der Ort, an dem du am genauesten hinsehen
> musst"* beginnt.

⚠ **`smoke_wortkarte` war OHNE `node_modules` grün und MIT rot** — der Auszug
ohne Pakete meldete „4 grün, 0 rot, 1 nicht lauffähig". Das war richtig
beobachtet und hat in die falsche Richtung gewiesen: es sah nach Umgebung aus
und war ein fehlender Rückfall im Browser-Pfad.

**Gemessen am 2026-09-22: 40 Proben, KEINE rot.** Gegenproben:
`gegenprobe_markt_liste.sh` 4/0/0/0 · `gegenprobe_dauerrote.sh` 7/0/0/0.

⚠ **UND DIE AUFRÄUM-FALLE EINER GEGENPROBE ÜBERLEBT KEINEN NEUSTART DES
BEHÄLTERS.** Am selben Tag startete er mitten im Lauf neu, und
`smoke_stufe5_messung.mjs` lag danach **sabotiert** im Arbeitsbaum. Ein
`git add -A` hätte sie mitgenommen. Der einzige Schutz, der das trägt, ist die
Reihenfolge: **vor dem Lauf festschreiben** — dann steht sie in `git status`
und ist in einem Griff zurückzuholen, ohne eigene Arbeit mitzunehmen.

## 🔘 DIE KNÖPFE EINER KARTE SIND EINE FAMILIE (Klaus 2026-09-22)

Klaus mit Bild: *„Die Button in Family Project Einzelheiten und zur Seite so
fett sein. Bei Einzelheiten steht der Pfeil unten unter dem Wort und bei zur
[Seite] links. Macht bitte einheitlich die Höhe. Maximal so hoch wie Bewertung
nachlesen. Genauso den Meldebutton auch nicht so eine bombenfunktionösen,
riesigen Button machen."* Und gleich danach: *„Und Einzelheiten steht auch
nicht in der Mitte vom Button. Vielleicht musst du auch den Pfeil gar nicht
mit reinmachen."*

**Gemessen über fünf Breiten, nicht geschätzt:**

| Breite | „Bewertung nachlesen" | „Einzelheiten →" | „→ Zur Seite" |
|---|---|---|---|
| 380 px | 44 px, 1 Zeile | **65 px, 2 Zeilen** | 60 px, 2 Zeilen |
| 412 px | 44 px | **65 px** | 60 px |
| 900 px | 44 px | **65 px** | 60 px |
| 1280 px | 44 px | **65 px** | 60 px |
| 560 px | 44 px | 46 px, 1 Zeile | 44 px, 1 Zeile |

⚠ **VIER VON FÜNF BREITEN BRACHEN UM, und die fünfte ist der Grund für die
eigene Probe.** Bei 560 px steht die Karte einspaltig und breit — dort war
auch vorher alles einzeilig. **Ein Wächter, der nur eine Breite misst, hätte
den Befund nie gemacht**; dieselbe Falle hat in PWA Toolpoint am 2026-09-11
einen Wächter bei 1280 px blind gelassen. Ein **Selbst-Riegel** besteht
deshalb darauf, dass mindestens eine gemessene Breite eine schmale Karte
ergibt.

### Drei Knöpfe, die gleich aussehen sollen, brauchen EINE Regel

Vorher stand die Schrift an **zwei** Stellen (`.listing .ext` und
`.listing .mk-ms-btn`) und „Einzelheiten" an **gar keiner** — es erbte `.btn`
mit `.96rem` und `13px 22px` und war damit als einziges anders. Genau das misst
`smoke_stufe5_messung` seit dem 2026-08-01 (C2d/C2e: gleiche Schrift, gleiches
Polster, gleiche Rundung) — nur eben an zwei von drei Knöpfen.

| | vorher | nachher |
|---|---|---|
| Höhe (alle drei) | 44 · 65 · 60 px | **37 · 37 · 37 px** |
| Umbruch | 2 Zeilen | **1 Zeile, über alle Breiten** |
| Ausrichtung | links | **mittig** |
| Melde-Knopf | 68 × 44 px | **52 × 44 px** |
| Pfeil | „Einzelheiten →" · „→ Zur Seite" | **keiner** |

### ⚠ Die Höhe des Melde-Knopfes kann NICHT unter 44 — und das hat eine Probe gesagt

Mein erster Anlauf setzte ihn auf 52 × **37**, damit alle vier gleich hoch
sind. `smoke_markt_melden` wurde prompt rot: *„Klickfläche mindestens 44×44
(52×37)"*. Der Wächter steht dort seit langem und hat recht — **ein Knopf, den
ein Finger nicht sicher trifft, ist kein kleinerer Knopf, sondern ein
schlechterer.** Kleiner geworden ist er deshalb in der **Breite**: 68 → 52 px,
ein Viertel schmaler, dazu leichterer Schatten und kleinere Schrift. Das
Dreieck wird dadurch spitzer statt wuchtiger.

⚠ **Der `clip-path` ist neu gerechnet, nicht gequetscht.** Sein eigener
Kommentar verlangt es: *„Maße fest 68×44, weil path() in absoluten Pixeln
rechnet. Wer die Größe ändert, MUSS den Pfad neu rechnen."* Die Rechnung steht
jetzt daneben — Ecken, Längen, Einheitsvektoren.

### ⚠ Vier eigene Fehler, alle in der MESSUNG — keiner im Code

Das ist der Befund dieses Durchgangs, und er gehört so aufgeschrieben: **der
Code stand nach dem ersten Bau; viermal falsch war die Prüfung.** Gefunden hat
sie kein Nachdenken, sondern die Gegenprobe und das Lesen der roten Zeilen.

| Was | warum es nichts (oder das Falsche) maß |
|---|---|
| `white-space:nowrap` | **am Bestand nicht messbar.** Mit dem kleineren Polster passt „Einzelheiten" ohnehin in jede Karte — nimmt man den Riegel heraus, ändert sich nichts. *Ein Riegel, den keine Probe von seinem Fehlen unterscheiden kann, ist eine Behauptung.* Gemessen wird er jetzt an einer **gestellten Lage**: ein langer Text muss einzeilig bleiben |
| „der Knopf ragt aus der Karte" | **kann mit `flex-wrap` nie eintreten** — die Reihe bricht um, statt überzustehen. Mein Fall-Name log |
| „ohne `flex-wrap` ragt es hinaus" | **blind, und der Grund ist der eigentliche Fund:** `.btn` trägt `overflow:hidden`, also darf ein Flex-Kind unter seine Textbreite schrumpfen (`min-width:auto` = 0). Der Knopf ragt **nicht** hinaus, sein Text wird **still abgeschnitten** — die schlimmere Sorte, weil man sie nicht sieht. Gemessen wird jetzt `scrollWidth > clientWidth` |
| „alle Knöpfe sind gleich hoch" | **strukturell blind gegen eine Polster-Änderung:** seit die drei in EINER Regel stehen, wachsen sie gemeinsam, und „gleich hoch" bleibt wahr. Daneben steht jetzt ein **Nagel** (höchstens 40 px), ausdrücklich als Nagel benannt — 37 ist der Stand, 43 wäre das alte Polster |

⚠ **UND EIN WÄCHTER MASS `undefined`.** „… nicht mehr so breit wie früher"
las `m.melde.w`, und meine Mess-Funktion gab keine Breite zurück.
`undefined <= 56` ist `false`, also wurde er rot statt still durchzugehen —
diesmal hat die Richtung gestimmt.

⚠ **UND DAS DEUTSCHE ANFÜHRUNGSZEICHEN HAT ZUM VIERTEN MAL EINEN STRING
BEENDET.** `"… „Einzelheiten""` in einer JS-Zeichenkette → `SyntaxError`. Die
Falle steht in PWA Toolpoints Verfassung dreimal; `node --check` meldet sie in
Sekunden.

### Ein Wächter, der einen Fund gemacht hat, den ich übersehen hatte

Die Probe sucht den Pfeil im **ganzen** `markt.html` — und fand ihn zweimal
weiter: der Erklärtext im Bewertungs-Fenster nennt den Knopf beim Namen
(*„Der Knopf »→ Zur Seite« führt auf ein Schaufenster …"*), und ein Kommentar
zitierte ihn ebenso. **Und die englische Fassung war schon vorher falsch** —
sie sprach von *„Visit site"*, während der Knopf *„Open site"* heißt. Beides
nachgezogen.

### Geprüft

```bash
node tests/smoke_kartenknoepfe.mjs          # echter Browser, fünf Breiten
bash tests/gegenprobe_kartenknoepfe.sh      # sabotiert in einer SICHERUNG, nicht per git checkout
```

Zuletzt gemessen (2026-09-22): **83 grün · 0 ROT** · Gegenprobe **10 schlagen
an · 0 blind · 0 aus falschem Grund · 0 tote Anker**, jeder Fall von Hand
nachgestellt und die rote Zeile gelesen. `smoke_markt_melden` wieder **33 grün**,
`smoke_stufe5_messung`, `smoke_statische_listen`, `smoke_sitemap` unverändert.

⚠ **Die Zahlen davor bleiben daneben stehen, weil sie die Funde gemacht
haben:** derselbe Durchgang meldete zuerst **7 schlagen an · 1 blind · 2 aus
falschem Grund**, dann **9 · 1 · 0**, dann **9 · 0 · 1**. Nur die letzte zu
nennen hieße, die Befunde durch ihre Reparatur zu ersetzen.

⚠ **BENANNTE GRENZE:** bei 900 px Fensterbreite ist eine Karte nur 276 px
breit, und dort passen drei Knöpfe rechnerisch nicht in eine Reihe — der
Melde-Knopf rutscht in eine zweite. Jeder Knopf bleibt dabei einzeilig und
gleich hoch. Die Alternative wäre eine Schrift unter 10 px, und die kann
niemand lesen.

⚠ **Cache-Bump v126 → v127**, an **78** Stellen, `ASSET_V` mitgezogen.

## 🎨 DIE DETAILSEITE HATTE KEIN POLSTER UND KEINE FARBE (Klaus 2026-09-22)

Klaus nach dem Sichttest: *„Der Link dahin führt zum Container, wo die Schrift
linksbündig im Container auf Null ist. Das ist viel zu nah am Rand."* Und:
*„die Messung, das sind die Werte nicht farbig gestaltet, so wie bei der
ersten Seite. Also unter 85 gelb oder wie auch immer und die anderen grün."*

**Gemessen, nicht geschätzt:** die Überschrift stand **1 px** vom Kastenrand,
und alle vier Messwerte trugen dieselbe graue Farbe — gut und schwach sahen
gleich aus.

| | vorher | nachher |
|---|---|---|
| Inhalt vom Kastenrand | **1 px** | **23 px** (17 px am Handy) |
| Messwerte | grau, alle gleich | **gelb / grün je Stufe**, mit Symbol |
| Verlaufs-Zahlen | grau | **gefärbt**, nur die Ziffer |

### ⚠ Die Ursache stand NICHT in der Vorlage

`assets/style.css` trägt `section{padding:32px 0}` — oben und unten 32,
seitlich **null**. Auf der Startseite ist das richtig: dort stecken die
Abschnitte in `.wrap` und holen ihre seitliche Luft von dort. Die Detailseite
legt sie aber in `.glass`-Kästen, und **ein Kasten mit Rand braucht eigenes
Polster**. Ein Wächter auf die Vorlage allein hätte den Befund nie gemacht;
gemessen wird deshalb im Browser, was ein Leser **sieht**.

### Die Mess-Stufen sind Lighthouses eigene, und sie stehen an zwei Stellen

`messStufe()` (Node, `tools/statische-listen.mjs`) und `msStufe()` (Browser,
`markt.html`) — ab **90** gut, ab **50** mittel. Klaus' „85 oder wie auch
immer" ist eine ungefähre Angabe; genommen wird die Zahl, die im ganzen
Marktplatz gilt.

⚠ **BENANNTE DOPPELUNG.** Den Browser-Weg auf eine geteilte Datei umzubauen
kostete einen weiteren Netz-Abruf auf genau der Seite, an der die Ladezeit
gemessen wird. Bewacht wird deshalb die **Zusicherung statt der Zeile**: die
Probe rechnet beide Fassungen Stufe für Stufe gegeneinander und fällt um,
sobald eine sich bewegt.

### ⚠ `Number(null)` IST 0, NICHT NaN — zum vierten Mal in diesem Netz

Der erste Aufruf von `messStufe(null)` gab **„schwach"** zurück: eine rote
Pille für eine Messung, die es gar nicht gibt. „Nichts" wird jetzt
**ausdrücklich abgewiesen, bevor `Number` es deutet**. Dieselbe Familie wie
`a ?? b` bei `null`, `${X:-vorgabe}` bei leerem X und `toggle(n, undefined)`.
Beide Richtungen bewacht: `0` ist eine echte Messung, `null` ist keine.

### ⚠ Und ich habe die Farben ABGESCHRIEBEN statt geteilt

Mein erster Anlauf kopierte die sechs Hex-Werte aus `assets/style.css` in die
Vorlage — und **zwei davon falsch** (`#e8c15a` statt `#e8c14a`, `#ef8377`
statt `#ff7a6b`). Das ist die Drift selbst, an ihrem Entstehungstag. Sie
stehen jetzt **einmal** als Variablen (`--ms-gut` · `--ms-mittel` ·
`--ms-schwach`), und beide Seiten lesen sie.

### ⚠ ZUM FÜNFTEN MAL: das deutsche Anführungszeichen beendet den String

`"… „Wort""` → `SyntaxError`. Die Falle steht in PWA Toolpoints Verfassung
**dreimal**, und sie ist mir hier trotzdem zweimal passiert. *Eine Regel, an
die man sich erinnern muss, ist keine.*

**`tests/smoke_syntax.mjs`** fährt seitdem `node --check` über **jede** `.js`
und `.mjs` des Depots — gefunden, nicht gepflegt. Gemessen: **88 Dateien**.
Und der Schaden ist nie nur die rote Zeile: eine Datei, die sich nicht laden
lässt, ist **nicht lauffähig**, die rote Zeile trägt den Namen des
Ladefehlers, und alle Wächter dahinter messen nichts.

### ⚠ Drei Gegenprobe-Fälle trafen daneben — zwei davon am Umlaut

`grep '✗.*traegt jede Zahl'` findet „trägt jede Zahl" **nicht**. Zweimal
dasselbe (`traegt`, `laesst`). Der dritte war ein **zu schwacher Wächter**:
`--ms-gut` steht in `style.css` zweimal (Grundwert und Thema), also fand der
Regex nach dem Umbenennen die zweite Stelle noch und blieb grün — gefallen ist
ein Farb-Wächter daneben. Sabotiert wird jetzt die Stelle, an der die
Zusicherung wirklich hängt.

### Geprüft

```bash
node tests/smoke_detail_gestalt.mjs        # echter Browser, drei Themen
node tests/smoke_syntax.mjs                # node --check über 88 Dateien
bash tests/gegenprobe_detail_gestalt.sh    # sabotiert in einer SICHERUNG
```

Zuletzt gemessen (2026-09-22): **26 grün · 89 grün · 0 ROT** · Gegenprobe
**7 schlagen an · 0 blind · 0 aus falschem Grund · 0 tote Anker**. Davor:
**4 · 0 · 3 · 0** — die drei danebengegangenen Fälle oben.

⚠ **NOCH NICHT GEBAUT:** Klaus' vierter Befund — *„Die Textgestaltung ist eher
SEO-mäßig. Also nicht umschrieben … ein bisschen schöner gestalteter Text"* und
*„in die Beschreibung sollte eventuell noch rein, für wen diese App etwas
ist"*. Das ist ein **Inhalts**-Auftrag über 17 Einträge und braucht sein Wort,
kein geratenes Wort. Der Weg dorthin steht im Abschlussbrief.

⚠ **Cache-Bump v127 → v128.**

## ✍ DER TEXT AUF DER DETAILSEITE — kurz, stichwortartig, für Endnutzer (Klaus 2026-09-22)

Klaus: *„Die Textgestaltung ist eher SEO-mäßig. Also nicht umschrieben."* ·
*„Der Text soll sehr kurz sein. Nur wenige Sätze. Er soll einfach nur neugierig
machen, einfach nur kleine Werbung sein, auf die Landingpage zu klicken."* ·
*„vielleicht stichwortartig machen. Das lässt sich viel leichter lesen als
lange Sätze."* · *„Eine besondere Funktion soll hervorgehoben werden."*

**Wer die Zielgruppe ist, hat er dabei festgelegt:** *„für Endnutzer … weniger
für Bastler oder für Programmierer. Also Endnutzer, die sich auch mit KI
beschäftigen."* Und: *„jede App, die man anklickt, soll einen Nutzen haben …
oder zumindest sollte man den Nutzen sofort erkennen."*

### ⚠ `text` BLEIBT UNBERÜHRT — das ist der Kern der Lösung

`text` ist der **Such-Korpus**: aus ihm werden die Bedeutungs-Vektoren
gerechnet, und er trägt die Stichwörter, an denen der Marktplatz gefunden
wird. **Wer ihn durch Werbetext ersetzt, ändert unbemerkt, WAS gefunden
wird.** Zwei neue Felder stehen daneben:

| Feld | wo | was |
|---|---|---|
| `text` | **Karte** im Marktplatz | Stichwörter, klemmt auf drei Zeilen |
| `vorstellung` | **Detailseite** | Liste von Stichpunkten, kurz |
| `besonders` | **Detailseite** | die EINE hervorgehobene Funktion |

**Fail-soft in drei Stufen:** eine Liste wird zu Stichpunkten, ein String zu
einem Absatz, und fehlt beides, steht wieder `text` da. Kein Eintrag steht je
leer.

⚠ **GENAU EINE Hervorhebung.** Zwei heben nichts mehr hervor — bewacht.

⚠ **KEINE GEDANKENSTRICHE ALS SATZ-TRENNER** (Klaus: *„keine Trennzeichen oder
Bindestriche"*). **Wort-Bindestriche bleiben** — „KI-Labor" ohne wäre kein
Deutsch mehr. Das ist eine benannte Abweichung von seinem Wortlaut, keine
Nachlässigkeit.

### ⚠ Der erste Bau war still wirkungslos — die Positivliste beschneidet

Die Felder standen in `listings.js`, das Werkzeug las sie, und auf der Seite
stand **trotzdem der alte Text**. Kein Fehler, keine rote Zeile.
`markteintraege()` baut ein neues Objekt aus einer **Positivliste**, und was
sie nicht kennt, fällt weg.

> Die Falle steht seit dem 2026-09-18 in dieser Datei: *„Wer ein Feld ergänzt,
> sieht nach, WO die Datei unterwegs beschnitten wird. Eine Liste, die nur
> bekannte Felder durchlässt, ist richtig — aber sie kennt nur, was jemand ihr
> beigebracht hat."* Vier Tage später ist sie wieder zugeschnappt.

### ⚠ Zwei eigene Wächter waren dabei rot aus dem falschen Grund

`det-besonders` steht auch im **`<style>`-Block** der Vorlage. Mein erster
Anlauf zählte ihn mit und meldete „zwei Hervorhebungen" bzw. „eine leere
Hervorhebung", wo der Code tadellos war. *Ein Wächter, der im Stil- oder
Erklär-Block fündig wird, misst nichts.* Gezählt wird jetzt nur im Rumpf.

Und `punkte` gab es schon — das sind die **Messpunkte** des Verlaufs.
`node --check` hat es in Sekunden gemeldet; der Syntax-Wächter vom selben Tag
hat sich sofort bezahlt gemacht.

### Der Selbst-Riegel, der beide Lagen offenhält

Heute trägt **ein** Eintrag die neuen Felder, sechzehn nicht. Ohne beide Lagen
misst weder der Stichpunkt-Wächter noch der Rückfall etwas — der Riegel meldet
es, sobald eine der beiden verschwindet, statt still grün zu bleiben.

### Geprüft

```bash
node tests/smoke_detail_gestalt.mjs        # 35 grün · 0 ROT
bash tests/gegenprobe_detail_gestalt.sh    # 10 schlagen an · 0 blind · 0 tote Anker
```

✅ **AUSGEROLLT AM 2026-09-22 — 18 von 18.** Hier stand: *„ES IST EIN MUSTER,
KEIN ROLLOUT. Nur Mein Mixarium hat die Felder — die übrigen sechzehn warten
auf Klaus' Wort zum Ton."* Der Satz war richtig, solange das Wort fehlte.
Klaus: *„Die Beschreibung im Mixarium ist sehr gut, können wir so lassen.
Übertrage das bitte auf die anderen."*

⚠ **Es waren SIEBZEHN, nicht sechzehn.** 18 Einträge minus den einen, der die
Felder schon trug. Die Zahl stand hier und in zwei Chat-Antworten falsch, bis
sie einmal gezählt wurde.

**Die Verbindungen untereinander stehen jetzt drin, wo sie belegt sind** —
Klaus hat ausdrücklich danach gefragt:

| App | die Verbindung | Beleg |
|---|---|---|
| **WorkFloh** | ein fertiger Auftrag geht an BookLedgerPro | `Mein-WorkFloh/CLAUDE.md` |
| **Kim-Bell** | die Vorarbeit für den Verbinden-Knopf aller anderen Apps, läuft trotzdem allein | `Kim-Bell/CLAUDE.md` |
| **Auslieferungsprüfer** | eingebaut in PWA Toolpoints App-Seiten als „Prüf es selbst" | `PWA-Toolpoint/tools/detailseiten.mjs` |
| **Mycel-Karte** | macht sichtbar, wie die Apps einander finden | |

⚠ **DIE BEGRIFFE, WEIL KLAUS UNSICHER WAR.** **SBKIM** ist das **Protokoll**
(Semantisches Bidirektionales KI-Matching), **Sage-Protokol** das **Repo**, in
dem es entsteht, **Mycel** das Netz daraus. Ein „Wahrheitsprotokoll" kommt in
keiner Verfassung vor. In den Texten steht es **erklärt statt abgekürzt**.

⚠ **ZWEI NAMEN AUS DEM AUFTRAG STEHEN NICHT IM MARKTPLATZ:** Muttis Rezeptbuch
und Sage-Protokol haben hier keine Karte. Es wird kein Eintrag erfunden.

⚠ **BENANNTE ABWEICHUNGEN VOM WORTLAUT:** Wort-Bindestriche bleiben („KI-Labor"
ohne wäre kein Deutsch); bei der KI-Schulung steht in `besonders` eine
Einschränkung mit drin, weil wer überfliegt nur diese fette Zeile liest.

### ⚠ Und der Selbst-Riegel ist dabei rot geworden — genau wie gebaut

Er hieß *„… und mindestens eine faellt auf den alten Text zurueck"* und meldete
**„0 Stueck"**. Der Kommentar von einem Tag zuvor sagte es voraus: *„heute
trägt genau einer sie; morgen alle — dann meldet der Riegel, dass der Rückfall
nicht mehr messbar ist, statt still grün zu bleiben."*

**Die Abhilfe ist nicht, ihn zu schwächen, sondern das Messen zu verlegen:**
das echte Werkzeug läuft jetzt in einer **Wegwerf-Kopie** über einen Eintrag,
dem `vorstellung` und `besonders` genommen wurden. Damit trägt der Rückfall
auch, wenn morgen ein **fremder** Eintrag ohne die Felder dazukommt.
Tafel-Evolutions-Klausel: ersetzt, nicht stillschweigend getauscht.

⚠ Dabei fehlte `sw.js` in der Kopie — das Werkzeug liest daraus die
Cache-Fassung, starb mit ENOENT, und die rote Zeile trug den Namen eines
**Lesefehlers** statt den einer Zusicherung.

⚠ **UND DER CACHE-WÄCHTER HAT `ASSET_V` GEFANGEN** — sie wäre auf 129
stehengeblieben, während `CACHE_VERSION` auf 130 ging. Genau die Falle vom
2026-09-16. **78 Stellen** mitgezogen.

Gemessen: `smoke_detail_gestalt` **35 grün · 0 ROT** (drei mehr als vorher,
weil die gestellte Lage ihre eigene Vorbedingung mitmisst) · voller Lauf
**40 Proben, keine rot**.

⚠ **Cache-Bump v128 → v129, dann v129 → v130.**

## 🔎 ZWEI NEUE KARTEN — und die Kennung, die 27 Messpunkte gerettet hat (Klaus 2026-09-22)

Klaus: *„Und von Multisrezept.sage-Protokoll wieder anlegen."* Hier stand bis
dahin: *„ZWEI NAMEN AUS DEM AUFTRAG STEHEN NICHT IM MARKTPLATZ: Muttis
Rezeptbuch und Sage-Protokol haben hier keine Karte. Es wird kein Eintrag
erfunden."* Der Satz war richtig, **solange niemand ihn angelegt hatte**.

### ⚠ DIE KENNUNG IST DIE IDENTITÄT DER MESSREIHE, nicht ein Namensschema

Alle 18 Bestands-Einträge heißen `markt-…`. Die beiden Neuen heißen
**`eigen-sage`** und **`eigen-muttis-rezeptbuch`** — mit Absicht, und der
Grund steht in **zwei** Dateien, die dasselbe sagen:

| | |
|---|---|
| `forschung/messziele.json`, `_felder.id` | *„Bleibt stabil, auch wenn sich der Name ändert — sonst reißt der Verlauf ab."* |
| `assets/config/listings.js` | `anchorId` ist die Kennung, die stabil bleibt, wenn sich der Titel ändert |

**Beide Adressen wurden längst gemessen**, nur unter der Forschungs-Kennung:
`eigen-sage` trug **13** Handy-Punkte seit dem 06.08., `eigen-muttis-rezeptbuch`
**14**. Ein `markt-`-Präfix hätte zwei frische, leere Reihen begonnen.

⚠ **DER PRÄZEDENZFALL ZEIGT, WAS DAS KOSTET — er ist nachgerechnet, nicht
vermutet.** `eigen-toolpoint-pruefer` ist am 13.09. in den Marktplatz gezogen
und hat dabei das Präfix gewechselt:

| | Punkte | Zeitraum |
|---|---|---|
| `eigen-toolpoint-pruefer` (alt) | 3 | 22.08. bis **08.09.**, steht seitdem still |
| `markt-auslieferungspruefer` (neu) | **2** | ab **19.09.** |

Seine Detailseite zeigt heute **zwei** Zeilen Verlauf statt fünf. Genau die
dünne Seite, gegen die der ganze SEO-Plan gebaut ist — verursacht nicht von
einer fehlenden Messung, sondern von einem umbenannten Schlüssel.

⚠ **UND DAS DOPPELTE MESSEN IST DER PREIS, DER DAFÜR ZU ZAHLEN WAR.** Ein
Marktplatz-Eintrag wird vom nächtlichen Markt-Lauf gemessen, ein
Forschungs-Ziel vom `--messen`-Lauf. Dieselbe Adresse stünde zweimal je Nacht
in der Messung, und die Reihe bekäme **zwei Punkte für denselben Tag aus zwei
Wegen**. Beide Ziele stehen deshalb auf `aktiv: false`, mit dem Grund
danebengeschrieben — und weil `bekannteKennungen()` auch die **abgeschalteten**
Ziele mitliest, findet der Fremdmarkt-Weg sie ebenfalls nicht ein zweites Mal.

⚠ **GEMESSEN, NICHT GEHOFFT:** nach dem Bau trägt `apps/eigen-sage/` **14**
Tabellenzeilen (13 Punkte plus Kopf), `apps/eigen-muttis-rezeptbuch/` **15**.

### ⚠ Und alle 18 Bestands-Texte kommen ohne Gedankenstrich aus

Klaus' Regel vom 22.09. (*„keine Trennzeichen oder Bindestriche"*, Wort-Binde­
striche bleiben) hat **keinen Wächter**, und trotzdem hielten sich alle
achtzehn daran. Mein erster Muttis-Text nicht. Gezählt statt geglaubt: `1`
Treffer, meiner. Nachgezogen.

## 🔍 DER PRÜF-ES-SELBST-KNOPF FÜHRT HIER ÜBER EINE DOMAIN-GRENZE (Klaus 2026-09-22)

Klaus: *„den Prüfer-Selbst-Knopf kannst du mit einfügen … macht genau wie
PWA-Toolpoint."* Übernommen aus `PWA-Toolpoint/tools/detailseiten.mjs`.

⚠ **KLAUS' VERMUTUNG DANEBEN STIMMTE NICHT, und das gehört hingeschrieben
statt stillschweigend richtiggestellt.** Er sagte: *„Damit werden sie auf die
Lighthouse-Seite verlinkt, glaube ich."* Er hat selbst „glaube ich" gesagt —
und der Knopf tut etwas anderes: er öffnet den **Auslieferungsprüfer** mit der
Adresse der App im Feld. Lighthouse kommt darin nicht vor.

⚠ **UND ER IST NICHT DERSELBE KNOPF WIE DRÜBEN.** PWA Toolpoint hat den
Prüfer bei sich liegen und verlinkt relativ; **dieses Depot hat ihn nicht**
(gemessen: keine Datei `auslieferungspruefer.html`, der Marktplatz-Eintrag
zeigt auf `pwa-toolpoint.de`). Daraus folgen drei Zusicherungen, die es in der
Vorlage gar nicht geben kann:

| | |
|---|---|
| **der Wechsel wird gesagt** | *„Der Prüfer liegt auf pwa-toolpoint.de, du verlässt dabei also diese Seite."* Einen Domain-Wechsel hinter einem Knopf zu verstecken verbietet der Ton dieses Depots |
| **`noopener`, nicht `nofollow ugc`** | `relFuer(e.eigen)` beantwortet die Frage nach dem **Anbieter des Eintrags** und ist hier die falsche Quelle — der Prüfer ist Klaus' eigenes Werkzeug |
| **die Adresse steht EINMAL** | als `PRUEFER` im Werkzeug, und ein Wächter hält sie gegen die Karte `markt-auslieferungspruefer`. Driften die beiden, führte der Knopf woandershin als der Eintrag, und niemand sähe es |

Unverändert übernommen: **vorbelegt, nicht abgerufen** (`?adresse=`, gedrückt
wird von Hand — ein Abruf beim Laden wäre eine Eigenanfrage ins offene Netz)
und die **benannte Grenze** (er liest den Quelltext, nicht den laufenden
Verkehr).

⚠ **ROT HEISST AUCH HIER KEIN KNOPF**, und der Wächter misst genau das:
*wer keinen hat, hat eine ausgesetzte Adresse.* Ein Wächter „alle 19 haben
ihn" wäre an dem Tag rot, an dem Klaus einen Eintrag sperrt — ohne dass eine
Zusicherung gefallen wäre. Dieselbe Falle wie am 2026-09-18, als eine Zahl in
einer Prüfung die Veröffentlichung stillgelegt hat.

## 🎯 DER VEKTOR-STUB MASS RAUSCHEN, NICHT RÄNGE — drei Schichten (2026-09-22)

**Der teuerste Befund dieses Durchgangs, und gefunden hat ihn keine
Überlegung, sondern zwei neue Einträge.** `smoke_markt_vecpack` wurde rot:
„Reihenfolge identisch zur Live-Berechnung", und **ein** Eintrag stand anders.

Im Stub der Probe stand seit jeher:

```js
const winkel = ((String(t).length % 40) / 40) * Math.PI * 0.5;
```

mit dem Satz daneben: *„Dadurch ist die Reihenfolge eindeutig."* **Der Satz
war falsch, und zwar dreifach.**

| | was wirklich geschah |
|---|---|
| **1 · nur 40 Vektoren** | `% 40` lässt vierzig verschiedene zu. Gemessen an den 20 Einträgen: **16 belegte Eimer, drei Kollisionen** — Mein Rezeptbuch ⟷ Jasons Tresor (beide 246 Zeichen) · Tomys Hub ⟷ PWA Toolpoint ⟷ Kim Hub Company · Mein Mixarium ⟷ Kimseek |
| **2 · der Kosinus faltet** | `cos(q−a) = cos(q+a)`. Zwei Einträge symmetrisch um den Anfrage-Winkel tragen dieselbe Zahl auf **zwölf Nachkommastellen** — gemessen: Muttis Rezeptbuch (Eimer 2) ⟷ Private Brain (Eimer 14), beide `0.972369920398` |
| **3 · meine erste Reparatur machte es schlimmer** | ein Streuwert über 1.000.003 Eimer nahm die Gleichstände weg und setzte **beliebig dichte** Winkel an ihre Stelle. Der Gleichstands-Riegel wurde grün, die Reihenfolge blieb falsch |

⚠ **DIE ZUSICHERUNG MASS ETWAS ANDERES, ALS IHR NAME SAGT.** Bei einem
Gleichstand entscheidet die **Stabilität der Sortierung**, und die ist zwischen
dem Live-Weg (ein Stapel) und dem Paket-Weg (teils aus dem Paket, teils live)
nicht dieselbe. **Siebzehn Einträge lang war sie grün, weil kein Gleichstand
ins Gewicht fiel** — grün aus dem falschen Grund, und niemand konnte es sehen.

⚠ **UND SCHICHT 3 IST DIE LEHRREICHSTE:** der alte Kommentar sprach von
*„KLAREN Abständen"* und hatte damit vollkommen recht. Seine **Rechnung**
hielt es nur nicht ein. Meine erste Reparatur hat die richtige Absicht des
Kommentars gelesen und trotzdem gegen sie gebaut — weil ich *„eindeutig"*
repariert habe und *„klar getrennt"* dabei verloren ging. **Das Paket ist
int8-quantisiert** (Schrittweite rund 1/127 ≈ 0,008); wo zwei Zahlen enger
beieinanderliegen, kippt der Rang am Runden.

### Was jetzt gilt — und warum es von selbst trägt

- **Die Anfrage ist die Achse** (`v = e0`). Damit **ist** die Punktzahl `v[0]`,
  und der Kosinus kann nicht mehr falten.
- **Der Platz kommt aus dem RANG** des Textes unter allen Marktplatz-Texten:
  kollisionsfrei durch Bauart, nicht durch Glück. Kein Streuwert, kein Modulo,
  keine Wahrscheinlichkeit.
- **Gleichmäßig über 1,0 bis 0,2** — bei 20 Einträgen rund **0,038** je
  Schritt, das **Fünffache** der Quantisierungs-Schrittweite.
- ⚠ **Und der Selbst-Riegel MISST den Abstand, statt ihn zu behaupten:**
  `min > 2/127`. Wächst die Liste, schrumpft der Abstand — dann meldet der
  Riegel es, **bevor** die Ränge wieder kippen. Genau der Wächter, der
  siebzehn Einträge lang gefehlt hat.

⚠ **DIE GRENZE `2/127` IST EINE WAHL, KEINE MESSUNG**, und sie steht mit ihrer
Rechnung im Code. Wie genau die Quantisierung wirklich ist, misst
`smoke_vec_codec.mjs` an **echten** Vektoren; hier geht es nur darum, dass die
Probe Ränge misst und nicht Rauschen.

⚠ **UND DER GEGENPROBE-FALL IST DER BELEG, dass die Reparatur eine ist:**
`VEC: der alte Stub mit % 40 und gefaltetem Kosinus kommt zurueck` dreht ihn
wortgleich zurück, und der Abstands-Riegel fällt.

### ⚠ ZUM SECHSTEN MAL: das deutsche Anführungszeichen beendet den String

`echo "═══ PRUEFKNOPF: „Pruef es selbst" …"` in der Gegenprobe —
`syntax error near unexpected token '('`. Die Falle steht in dieser Datei
**fünfmal**, eine Überschrift weiter oben sogar unter genau diesem Namen, und
sie ist mir beim Schreiben des Abschnitts über sie selbst passiert.
`bash -n` meldet sie in Sekunden.

## 🌀 ICH HABE EINEN WETTLAUF REPARIERT UND DABEI EINEN WÄCHTER BLIND GEMACHT (2026-09-22)

`smoke_hintergrund` wurde rot: *„unmittelbar nach dem Sprung haengt er
zurueck (0.000) — bei direkt gesetzter Position waere hier null."*

### ⚠ Mein erster Schluss stand auf EINEM Lauf, und er war falsch

Ich habe die Probe auf `origin/main` gefahren, **30 grün · 0 rot** gesehen und
geschrieben: *„also meine Änderung."* Abwechselnd gemessen sieht es anders aus:

| | rot |
|---|---|
| mein Zweig | 3 von 3 |
| **`origin/main`** | **1 von 2** |

**Der Wettlauf war auf beiden Ständen.** Zwei Karten mehr im Marktplatz haben
seine Wahrscheinlichkeit gehoben, ihn nicht erfunden. *Ein Lauf ist keine
Messung* — die Regel steht netzweit, und ich habe sie an einem einzigen grünen
Lauf gebrochen.

### Die Ursache stand im Kommentar der Probe, eine Zeile über der roten Zeile

*„Hier dauert ein Bild rund 200 ms, also holt er in einem einzigen Schritt
schon zwei Drittel auf."* Gemessen wurde nach `p.mouse.move(…)` in einem
**zweiten** Aufruf — dazwischen läuft mindestens ein Bild. Wird eines länger
(schwerere Seite, beschäftigte Maschine), holt es **alles** auf.

**Gemessen statt geschlossen**, dieselbe Maschine: Zeitkonstante **0,16 s**,
Sprung **2,018**, und der Rest fällt exponentiell.

| nach | Bildzeit | Rest |
|---|---|---|
| ohne Bild | — | **2,018** |
| 1 Bild | 0,8 ms | 6,6e-2 |
| 2 Bilder | 564 ms | 1,9e-3 |
| 3 Bilder | 504 ms | 8,3e-5 |
| 4 Bilder | 486 ms | 4,0e-6 |

Die Schwelle war `> 0.01`. Ab dem zweiten Bild ist sie gerissen — **ohne dass
etwas fehlte**.

### ⚠ UND MEINE ERSTE REPARATUR HAT DEN WÄCHTER BLIND GEMACHT

Ich habe den Sprung in die Seite verlegt und in **einer** JavaScript-Aufgabe
gemessen: dann kann kein Bild dazwischenlaufen, die gezeigte Lage muss
stehenbleiben. Deterministisch, ohne Schwelle — und **für den Fehler blind,
gegen den der Wächter gebaut ist.**

Gegenprobe-Fall 10 sabotiert die **Schleife** (`uMouse.copy(zielMaus)` statt
`lerp`). Der Zuhörer ist dabei tadellos; in einer Aufgabe ohne Bild sieht man
gar nichts. **Von Hand nachgestellt: mit `copy` meldete die Probe 32 grün ·
0 rot.**

> **Gefunden hat es nicht das Nachdenken, sondern das Nachstellen.** Ich hatte
> mir schon zurechtgelegt, warum die neue Fassung stärker sei.

### Was jetzt gilt — und warum es ohne Schwelle auskommt

**Zwei Wege zu demselben Schaden, zwei Wächter:**

| | wird gemessen |
|---|---|
| **der Zuhörer** setzt die Lage mit | in **einer** Aufgabe: `scheinBewegt === 0`. Kein Bild dazwischen, kein Rundungsfenster |
| **die Schleife** springt mit | nach zwei Bildern: `d > 0`, **strikt**, keine Schwelle |

⚠ **DIE NULL IST DER GANZE TRICK.** Mit `lerp` fällt der Rest exponentiell und
wird **nie exakt null** (gemessen bis 4,0e-6). Mit `copy` ist er **exakt null**,
auf jedem Bild und auf jeder Maschine. Eine Schwelle misst die Bildrate, die
Null misst die Zusicherung.

⚠ **UND DER SELBST-RIEGEL DANEBEN:** *„die Schleife hat den Rest wirklich
verkleinert"*. Ohne ihn wäre `d > 0` auch dann grün, wenn die Schleife gar
nicht mehr liefe.

⚠ **BENANNTE GRENZE:** wäre ein Bild so lang, dass `dt/tau > ~36` wird, rundete
`lerp` in float64 auf das Ziel, und Nachlauf wäre numerisch dasselbe wie
Mitspringen. Gemessen liegt `dt/tau` hier bei rund **3**.

**Beide Richtungen nachgestellt**, jede mit ihrem Namen in der roten Zeile:
Schleife mitspringend → 33/1 · Zuhörer setzt direkt → 29/5 · unverändert →
**34 grün · 0 rot**. Der neue Fall **10b** steht in
`tests/gegenprobe_hintergrund.sh`; bis dahin gab es für den Zuhörer-Weg
**keinen**.

## ⚠ `Pr.f` TRIFFT `Prüf` NICHT — der Punkt ist ein BYTE (2026-09-22)

Die Gegenprobe meldete zwei meiner neuen Fälle als **„rot aus falschem
Grund"**. Von Hand nachgestellt: der Wächter feuerte tadellos, mit seinem
eigenen Namen in der roten Zeile. Falsch war **mein grep-Muster**.

```
LANG=   LC_ALL=            ← leer, also C-Locale
grep '✗.*der Pr.f-Knopf ist ein <a href>'   → 0 Treffer
grep '✗.*Knopf ist ein <a href>'            → 1 Treffer
```

**`.` trifft im C-Locale ein BYTE, und `ü` sind zwei** (`\xc3\xbc`). `Pr.f`
kann `Prüf` deshalb nie treffen.

⚠ **DAS IST DIE DRITTE SPIELART DERSELBEN FALLE**, und die ersten zwei stehen
eine Überschrift weiter oben: am 2026-09-22 trafen `traegt` und `laesst`
daneben, weil die rote Zeile „trägt" und „lässt" trug. Damals war die Abhilfe
*„schreib den Umlaut"* — ich habe stattdessen versucht, ihn mit `.` zu
**umgehen**, und bin in eine andere Tür derselben Falle gelaufen.

**Was jetzt gilt: im Muster steht kein Umlaut.** Nicht der echte (der geht,
solange die Datei UTF-8 ist), nicht `.` als Ersatz — sondern ein Stück der
Zusicherung **ohne** Umlaut, das trotzdem eindeutig ist (`Knopf ist ein
<a href>`, `fers steht dabei`).

### ⚠ Und ein Fall war ein toter Anker, den ich selbst gebaut hatte

Mein mehrzeiliger Anker trug **wörtliche `\n`** statt Zeilenumbrüchen — die
Falle steht netzweit seit dem 2026-08-24 („`\n` ist ein wörtliches
Backslash-N"). Der Fall ist seitdem kein Anker-Problem mehr, sondern eine
**benannte Grenze**: heute steht kein Eintrag auf ROT, es gibt also gar keine
Seite ohne Adresse, und eine Sabotage daran änderte nichts Messbares. *Ein
Fall, der nichts messen kann, sähe wie Deckung aus.* Der Wächter bleibt und
trägt an dem Tag, an dem Klaus einen Eintrag sperrt.

### ⚠ Und ein Fall war blind, weil die Sabotage ZU stark war

`SCHRITT = 0.0` macht alle Vektoren gleich — und über lauter gleichen Zahlen
sortiert auch der Studio-Weg stabil, also blieb er grün. `0.002` bricht die
Reihenfolge wirklich. *Eine Sabotage muss treffen, was der Wächter misst;
„gar nichts mehr" ist kein Treffer.*

## 📉 DIE KARTE WUSSTE NICHT, WAS DIE DETAILSEITE LÄNGST HATTE (Klaus 2026-09-22)

Klaus: *„Auf der Hauptseite steht Sage Protokoll und andere Apps noch als noch
nicht gemessen. Wenn ich aber auf Einzelheiten gehe, kann ich sehen, dass die
letzten Werte, die gemessen wurden, drinstehen. Also ziehe diese bitte mit auf
die Hauptseite. Prüfe das bitte bei allen."*

**Sein Befund stimmte, und die Ursache ist eine Reihenfolge.** Zwei Quellen für
dieselbe Frage — und die Karte las die, in der noch nichts stand:

| | liest |
|---|---|
| die **Karte** (`markt.html`, zur Laufzeit) | `assets/config/spore-stand.json` |
| die **Detailseite** (`tools/detailseiten.mjs`) | `forschung/messreihe.json` |

Die Reihe ist die **Quelle**, `spore-stand` ein daraus abgeleiteter Tagesbericht.
Im nächtlichen Lauf entsteht die Reihe in Schritt 2 (`forschung --messen`), die
Karten werden in Schritt 3 gebaut (`statische-listen`) — und der liest den
Bericht. Ein Eintrag, dessen Reihe erst in Schritt 2 dazukommt, steht in
Schritt 3 leer da, **obwohl seine Zahlen vorliegen**.

`tools/messung-nachziehen.mjs` steht seitdem **zwischen** 2 und 3.

⚠ **ES FÜLLT NUR, WAS LEER IST — und das ist die ganze Abgrenzung.**
`spore-stand` trägt eine Politik: ein **besserer** Wert gilt sofort, ein
**schlechterer** erst nach dreimaligem Messen hintereinander
(`SCHLECHTER_NOETIG`, Klaus 2026-08-06: *„nach drei Messungen ist OK"*). Wer
hier überschriebe, entschiede dieselbe Frage ein zweites Mal an einer anderen
Stelle. Wo noch gar nichts steht, gibt es nichts zu entscheiden.

### ⚠ „Prüfe das bei allen" — es waren ZWEI, und drei andere sind kein Befund

Nachgezählt über alle 19 sichtbaren Einträge:

| | Kennung | warum |
|---|---|---|
| **2 wirklich leer** | `eigen-sage` · `eigen-muttis-rezeptbuch` | 13 und 14 Handy-Punkte in der Reihe, nichts auf der Karte — **nachgezogen** |
| **3 älter als ihre Reihe** | `markt-privat-brain` · `markt-pwa-toolpoint` · `markt-kim-hub-company` | jede mit `zurueckgehalten: {zahl: 1, noetig: 3}` und einer **schlechteren** frischen Leistung (98→84 · 86→82 · 83→76). **Das ist die Haltefrist bei der Arbeit, kein Befund** |

⚠ **UND ICH HATTE DIE RICHTUNG DER HALTEFRIST ZUERST UMGEKEHRT
HINGESCHRIEBEN** („ein schlechterer gilt sofort"). Nach der falschen Lesart
sähen genau diese drei wie ein zweiter Fehler aus — und wer sie „nachzieht",
nimmt Klaus' Entscheidung vom 2026-08-06 zurück, ohne dass es irgendwo steht.
Richtiggestellt im Kopf des Werkzeugs und hier, statt still getauscht.

⚠ **DER WÄCHTER MISST DIE ÜBEREINSTIMMUNG, NICHT EINE ZAHL.** „19 Karten haben
eine Messung" wäre an dem Tag rot, an dem Klaus einen Eintrag schaltet. Gemessen
wird: *jede sichtbare Karte kennt ihre Messung, **wenn** die Reihe eine trägt* —
und daneben, dass eine ältere Karte ihren **Grund** (`zurueckgehalten`)
mitbringt. Dazu der Selbst-Riegel, dass es überhaupt Einträge und Reihen gibt:
ohne ihn wären beide Zeilen bei null trivial wahr.

### ⚠ Vier Fallen beim Bau, und keine im Code

| Was | |
|---|---|
| `leseConfig()` **ohne Dateinamen** | `ERR_INVALID_ARG_TYPE: The "path" argument must be of type string` — die Funktion nimmt einen Namen (`leseConfig("listings.js")`), und der Aufruf ohne ihn stirbt an `path.join(…, undefined)` |
| `{ lage: "ohne_spore" }` sieht erfunden aus | ist es nicht: **wortgleich** die Zeile, mit der `tools/vektoren-bauen.mjs` (Z. 339/373) einen Eintrag ohne Spore anlegt. Beide neuen Karten haben keine `sporeUrl` — der nächtliche Lauf schriebe genau dasselbe |
| **kein Datum aus der Uhr** | `gemessen` kommt aus dem Punkt der Reihe. Eine Zahl ohne ihr Datum wäre eine Behauptung, und eine mit dem heutigen Datum eine falsche |
| **nur Handy-Punkte** | die Karte zeigt die Handy-Zahl; zwei Geräte in einer Spalte wären zwei Fragen in einer Antwort |

⚠ **BENANNTE GRENZE:** das **Schaufenster** (`<id>--schaufenster`) wird nicht
nachgezogen — es hat in `spore-stand` seine eigene Politik samt
`zurueckgehalten`, und ein Schaufenster ohne Haupt-Messung gibt es nicht.

⚠ **BENANNTE GRENZE:** für „eine ältere Karte trägt ihren Grund mit" steht
**kein** Gegenprobe-Fall. Der Wächter misst den echten Bestand, und die drei
Fälle darin entstehen im nächtlichen Messlauf, nicht in diesem Werkzeug. Eine
Sabotage müsste den Bestand ändern — und dann misst sie den Bestand statt der
Zusicherung.

### Geprüft

```bash
node tools/messung-nachziehen.mjs --pruefen    # sagt nur, was anstünde
node tests/smoke_messung_nachziehen.mjs        # 20 grün · 0 ROT
bash tests/gegenprobe_messung_nachziehen.sh    # 11 schlagen an · 0 blind · 0 tote Anker
```

Vier Fälle von Hand nachgestellt und die roten Zeilen gelesen — jede trägt den
Namen ihrer Zusicherung. **Kein Cache-Bump nötig:** `markt.html` holt den
Bericht zur Laufzeit (`fetch` mit `no-store`), die statische Liste trägt kein
Messband. Gemessen: `class="mw` kommt in `markt.html` **null** Mal vor.

## 🎬 ANGEGLICHEN AN PWA TOOLPOINT, MIT ERKLÄRVIDEO UND WEG ZUR APP (Klaus 2026-09-28)

Auftrag aus `Workfloh-PDF-Page/docs/BRIEF_marktplaetze.md`: *„jede App aus PWA
Toolpoint soll auch auf family-projekt.de zu sehen sein"*, Workfloh PDF samt
Erklärvideo, jeder Markt in seinem eigenen Design. Klaus' Wahl: Alis
**„Mitnehmen, auch auf Wartung"**, Video **„Detailseite + Hinweis an Karte"**.

**Zehn Einträge dazu:** SBKIM-Demo · SB·KIMTool·Point · Such-Werkzeug ·
Pinnwand · Muster Werbetechnik · Company Brain · Küchenzettel · Alis Moderaum ·
Alis Warenwirtschaft · Workfloh PDF. Nicht dazu: family-projekt.de (das ist
dieser Markt) und die KI-Schulung von drüben (hier steht die eigene Fassung).

⚠ **DIE KENNUNGEN SIND DIE DER FORSCHUNGS-ZIELE (`eigen-…`)**, nicht `markt-…`:
sie sind die Identität der Messreihe. Die neun Ziele in
`forschung/messziele.json` stehen deshalb auf `aktiv: false`, mit Grund —
sonst liefe dieselbe Adresse zweimal je Nacht durch die Messung.
`tools/messung-nachziehen.mjs` hat sieben Karten sofort aus der Reihe gefüllt.
Workfloh PDF hatte keine Reihe und heißt in beiden Märkten `eigen-workflow-pdf`.

⚠ **ALIS STEHT AUF WARTUNG, und zwar an ZWEI Stellen:** `wache-hand.json`
(wirkt im Browser sofort) **und** vorab im Bericht `spore-stand.json` mit
`grund: "in_wartung"` — genau das, was der nächtliche Wächter für einen neuen
Eintrag in Wartung schreibt. Ohne die zweite stünden die zwei Karten bis zur
Nacht im gebauten HTML und hätten eine Detailseite.

**Das Video** steht auf der Detailseite (`#video`, `preload="none"`, hochkant
über `<source media>`, Adressen auf der Webseite der App — nie kopiert, nie im
Vorrat). Die Karte trägt nur eine Textzeile **„🎬 Erklärvideo"**, keinen vierten
Knopf: die Knöpfe einer Karte sind eine Familie. Beide Fassungen der Karte
(`marktHtml()` und `card()` in markt.html) tragen sie.

**Zur App:** steht eine Vorschau-Seite davor (`appUrl` ≠ `url`), trägt die
**Detailseite** einen zweiten Knopf „Zur App" — auch für Mein Rezeptbuch, Mein
Mixarium und Tomys Hub. Die Karte bleibt bei „Einzelheiten · Zur Seite".
`markteintraege()` reicht dafür `appUrl` und `video` durch (Positivliste!).

⚠ **Der Video-Hinweis führt auch nach `apps/` — drei Wächter mussten das lernen**,
und zwei davon hat erst die Gegenprobe gezeigt: `smoke_all` (Geister-Karte: zuerst
auf die Fußzeile eingeengt und damit blind, jetzt jeder apps-Link außer `.mk-video`),
`smoke_sitemap` (der Laufzeit-Knopf: das Muster traf die Video-Zeile, jetzt samt
`mk_details`) und ein toter Anker in zwei Gegenproben, weil `mk_video` mitten in der
gesuchten Zeile stand. Die alten Gegenproben liefen je in einer **eigenen** Kopie —
in einer gemeinsamen hinterließ `gegenprobe_statische_listen.sh` Reste, und
`gegenprobe_wartung.sh` brach danach „schon rot" ab. Diese Gegenprobe meldet auch auf
`origin/main` drei „erwartet gruen/rot"-Zeilen (Fall C und Endstand) bei rc=0 —
eingereiht, nicht nebenbei repariert.

✅ **REPARIERT AM 2026-09-28 — und es waren ZWEI Ursachen, die eine dritte versteckten.**
Nachgestellt in einer Kopie: (1) Fall C setzt Kimboard in `assets/config/spore-stand.json`
auf rot, und diese Datei stand **nicht** in der Sicherung — sie blieb liegen, jeder
„Endstand" danach war rot (27 statt 26 Außen-Links), und im echten Baum stand hinterher
eine erfundene Sperre. Das sind die „Reste", an denen `gegenprobe_wartung.sh` danach
„schon rot" abbrach (`smoke_wartung` liest `spore-stand.json`; der Zusammenhang ist
gefolgert, der Rest selbst gemessen). (2) Der `sed`-Anker von C
(`<div class="listing-foot"></div>`) war **tot**, seit die Karte „Einzelheiten" trägt —
die Sabotage änderte nichts, und das sah aus wie ein blinder Wächter. (3) Die Datei gab
**keinen Rückgabewert**. Seitdem: `spore-stand.json` in der Sicherung · jede `sed`-Sabotage
über `sabotiere`, das einen toten Anker als rote Zeile meldet · jede ✗-Zeile zählt, Ende
mit 1. Gemessen: 18 Zeilen wie erwartet, rc=0, Kopie danach byte-gleich; von Hand
gegengeprüft — alter Anker → „TOTER ANKER", rc=1 · `spore-stand.json` aus der Sicherung
genommen → vier rote Endstand-Zeilen, rc=1.

⚠ **`smoke_all` zählte jeden Link nach `apps/` als Karte** — der Video-Hinweis
machte daraus eine „Karte ohne Eintrag". Gezählt wird jetzt der Knopf in der
Fußzeile. **`smoke_fremdmarkt` ist in einem Behälter ohne Lighthouse rot**,
auch auf `origin/main` (nachgestellt mit Nachbar-Klon): ohne Lighthouse fehlt
die Zeile „Deckel 0", die der Wächter liest. Eingereiht, nicht nebenbei gebaut.

⚠ **BENANNTE GRENZE: der Messdeckel.** Der Marktplatz wächst von 21 auf 30
Einträge, der nächtliche Lauf misst höchstens zehn — jede Karte kommt seltener
dran. Dafür misst der Forschungs-Lauf neun Ziele weniger.

### Geprüft

```bash
node tests/smoke_angleichen.mjs         # ohne Browser, echte Daten, gebaute Seiten
bash tests/gegenprobe_angleichen.sh     # Wegwerf-Kopie, prüft den Namen der roten Zeile
```

⚠ **Cache-Bump v132 → v133**, `ASSET_V` mitgezogen.

## ▶ DAS WERBEVIDEO LÄUFT IM RAHMEN DER STARTSEITE (Klaus 2026-10-06)

Klaus: *„Es soll in dem Container, wo Family Projekt mit Namen steht, mit der
Sonne und der Erde. Und da soll auch die Bedienung drin sein. Das Video soll
aber nicht automatisch starten, sondern erst auf Klick. Und es soll gestreamt
werden. Herunterladen soll man auch angeboten bekommen. Verschiedene
Qualitäten. Und es soll auch wieder gestoppt werden können."* · *„Und
Vollbildmodus soll auch möglich sein."* · *„Kommt man zurück, läuft das Video
dort weiter."*

| | |
|---|---|
| `assets/abspielen-kern.js` | **byte-1:1 aus FP-Videos**, im Worker per `importScripts`: setzt `werbevideo/<kennung>.mp4` aus den geprüften Teilen auf github.io zusammen (Range → 206, nächster Teil vorgeholt, ≤ 3 Teile im Speicher, **nie** im Vorrat) |
| `assets/abspielen-rahmen.js` | **byte-1:1 aus FP-Videos**: baut Leiste und Menü IN `#tagesbildPad` |
| `sw.js` | `VIDEO_BASIS` + Route `^/werbevideo/<kennung>.mp4$` **vor** dem Ausstieg für fremde Ursprünge und vor jedem Vorrat |
| `index.html` | die `data-video-*`-Marken am Rahmen — alles Seitenabhängige steht dort, nie im Spieler |

**Beide Dateien werden in FP-Videos gepflegt.** Wer hier etwas ändert, bricht
den SHA-Pin in `tests/smoke_werbevideo.mjs` — mit Absicht.

Gestreamt wird zuerst **720p** (27 MB statt 198 MB für 67 s); 480p und 1080p
sind im Menü wählbar, der Wechsel behält Stelle und Lauf. **Herunterladen**
führt je Qualität auf die Video-Seite (`index.html?laden=<kennung>`): dort wird
jeder Teil geprüft und eine Datei gespeichert. Die Größen im Menü werden erst
beim Öffnen gefragt. **Vor dem ersten Tipp geht kein einziger Abruf an die
Video-Seite** — das Bild bleibt LCP, die Leiste liegt `position:absolute` darüber.

⚠ **Playwright sieht den Netzverkehr eines Service-Workers NICHT von selbst.**
Der erste Lauf war 10 × rot: der Kern holte `videos.json` am gestellten
github.io vorbei aus dem gesperrten Netz und antwortete 503. Die Probe setzt
deshalb `PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS=1`. *Eine gestellte Seite,
die der Worker nicht erreicht, misst den Proxy des Behälters.*

⚠ **ZWEI WÄCHTER WAREN TRIVIAL GRÜN** und sind geschärft: „läuft an der
gemerkten Stelle weiter" war bei gemerkter Stelle **0** wahr, und der Ladebalken
galt als gezeigt, sobald irgendwo ein `%` stand — auch während nichts lief.

⚠ **⏸ ALS SCHRIFTZEICHEN FEHLT MANCHEN SCHRIFTEN** — im Testbrowser stand ein
leerer Knopf da (Bildschirmfoto, nicht Probe). Die Symbole sind seitdem SVG, und
damit auch nie mit dem orangen Emoji-⏸ der Kopfleiste verwechselbar.

```bash
node tests/smoke_werbevideo.mjs            # A ohne Browser · B echter Browser, VP9-Stellvertreter
bash tests/gegenprobe_werbevideo.sh        # 15 Fälle; Pin-Sabotagen mit eigenem Fall
```

⚠ **DER ERSTE GEGENPROBE-LAUF MELDETE 12 · 2 BLIND · 1 AUS FALSCHEM GRUND —
alle drei in der PROBE, keiner im Spieler.** *Die Zahlen bleiben stehen, weil
sie die Funde gemacht haben:*

| Fall | warum er nichts (oder das Falsche) mass |
|---|---|
| **QUALITAET** (blind) | gewartet wurde, bis `currentTime ≥ alte Stelle` — ein Video, das **vorn** beginnt, spielt in 20 s einfach dorthin. Gemessen wird jetzt die **erste** Zeitmeldung nach dem Wechsel |
| **MENUE** (blind) | gemessen bei 320/360 px — dort stehen die Größen nur im `title`, das Menü passte auch mit dem alten Rand. Der Fall war **380 px**. Jetzt 320 · 360 · 380 · 412 |
| **FUENFFACH** (falscher Grund) | ohne Riegel öffnet der 5. Tipp das Bild-Fenster, dessen Hintergrund verdeckt den 6., `p.click` wartete 30 s und **warf**. Getippt wird jetzt per `element.click()`, und ein Stolpern der Probe ist eine rote Zeile mit Namen |

Danach, in einer frischen Kopie: alle drei **schlagen an**, jeder mit seinem Namen.

⚠ **BENANNTE GRENZEN:** nicht gemessen sind das echte H.264-MP4 am Tablet und am
DeX, **ob github.io den Abruf von family-projekt.de aus zulässt** (CORS; aus dem
Behälter gesperrt, 403), das Vollbild am iPhone (dort nur `webkitEnterFullscreen`
am Video, ohne unsere Leiste) und ein Selbststart nach dem Zurückkommen — es geht
an der gemerkten Stelle weiter, aber erst auf Tipp. Den Sichttest ersetzt keine Probe.

⚠ **Kein Nav-Link „Werbevideo".** Der Plan sah einen vor; Klaus' Wunsch nennt den
Rahmen auf der Startseite, und die Kopfleiste bricht am Handy schon jetzt in drei
Zeilen um. Eingereiht als Frage an Klaus, nicht gebaut.

### Werbevideo 2027 im Rahmen (Klaus 2027-01-01)

Klaus: *„Das Werbevideo. Das kann eigentlich schon so rein … es kann gleich ersetzt werden."* Im Rahmen läuft seitdem
`werbevideo-2027-fassung2` (3:07; zuerst 720p mit 59 MB, dazu 480p mit 24 MB und 1080p mit 130 MB). Geändert sind nur die
Marken in `index.html`; der Rahmen-Spieler ist unverändert. Dazu ist `abspielen-kern.js` byte-gleich nachgezogen: steht die Leitung 20 s still, beginnt er den Teil neu (Pin in `smoke_werbevideo` mitgezogen). Die Stelle wird unter dem neuen Schlüssel
`fp_werbevideo_2027_stelle` gemerkt, sonst stiege das neue Video an der Stelle des alten ein. Das alte Video (67 s) bleibt auf
der Video-Seite. Cache v198 → v199, `ASSET_V` mitgezogen. ⚠ Am Tablet nicht gemessen.

### Nach Klaus' erstem Test (2026-10-06)

Klaus: *„Rechts und links sind ein großer breiter Balken"* · *„sobald das Video
fertig ist … wieder in die Grundansicht"* · *„beim Start … mit Punkten …
umkreisen während es lädt, damit die sehen, dass das Internet nicht
unterbrochen wurde"*.

| | |
|---|---|
| **Form des Films** | solange das Video spielt, trägt der Rahmen das Seitenverhältnis des Films (`--vr-format` aus `loadedmetadata`). In Ruhe hat er die Form des Bildes, im Vollbild steht `auto`. Gemessen: Rahmen = Film auf 2 %, der Film füllt ≥ 98 % |
| **Ende → Grundansicht** | `ended` stoppt: Bild, ▶, keine Quelle, die gemerkte Stelle gelöscht |
| **kreisende Punkte** | 8 Punkte, solange `readyState < 3`. Bei „weniger Bewegung" drehen sie sich nicht |

Der Spieler ist wieder byte-1:1 aus FP-Videos (PR #8, SHA `c0bc3333…`).
Gegenprobe: `FORM:` · `ENDE:` · `PUNKTE:` schlagen alle an, jede rote Zeile trägt
ihren Namen. ⚠ Am Tablet nicht gemessen (Form des Rahmens auf dem DeX, Ende am Gerät).
⚠ **Cache-Bump v140 → v141**, `ASSET_V` mitgezogen.

### Die schlanke Leiste (Klaus 2026-10-06)

| | |
|---|---|
| **Leiste tritt zurück** | beim Abspielen nach `LEISE_MS` (2,5 s) → `data-vr-leise`; nicht während Menü, Ziehen oder Pause |
| **ein Tipp holt sie** | ist sie zurückgetreten, holt ein Tipp aufs Video sie wieder (`wach()`), statt anzuhalten |
| **Qualität** | „720p" verschwindet nach `QUAL_MS` (2 s) |
| **Titel** | der Name des Videos steht nicht mehr sichtbar da, nur „weiter bei mm:ss", wenn eine Stelle gemerkt ist |

Spieler byte-1:1 aus Family-Projekt.de-Video (SHA `bfc69ca9…460e`), `smoke_werbevideo`
**89 grün** (B11 misst die vier Zusicherungen im Browser), Gegenprobe: **22 Fälle** (hier stand 23; gezählt sind 22) — Lauf 1: 20 schlagen an · 1 blind (MENUE) · 1 aus falschem Grund (TITEL) · 0 tot; beide geschärft. Lauf 2 (2026-10-06, Stand `f5b41c9`, je Fall eine Wegwerf-Kopie): **22 schlagen an · 0 blind · 0 aus falschem Grund · 0 tote Anker** — 15 im ersten Durchgang, der bei FORM an der Zeitgrenze abbrach, die übrigen 7 einzeln (`NUR_FALL="<NAME>:"`), Rückgabewert je 0.
⚠ **Cache-Bump v142 → v143**, `ASSET_V` mitgezogen.
✅ **Klaus' Sichttest am Tablet (2026-10-06):** *„Ja, hat wunderbar funktioniert. Man sieht gar
nichts mehr. So, genauso sollte es sein."* Hier stand: *„⚠ Am Tablet nicht gemessen (schlanke
Leiste, Ausblenden mit dem Finger)."* Seine Auskunft gilt dem Ganzen (Leiste unten, Startbild);
DeX hat er nicht getrennt genannt.

⚠ **Ein `NUR_ANKER=1`-Aufruf lief einmal als VOLLER Lauf im echten Baum** — das Skript
kannte den Schalter nicht, und eine unbekannte Umgebungsvariable ist kein Fehler. Angehalten,
aus der Sicherung zurückgelegt. Seitdem kennt `gegenprobe_werbevideo.sh` `NUR_ANKER` (prüft
jeden Anker auf genau einen Treffer, fasst den Baum nicht an). *Wer einen Schalter benutzt,
sieht zuerst nach, ob das Skript ihn kennt.*

### Der Rahmen in Ruhe ist nie größer als das Video (Klaus 2026-10-06)

Klaus: *„Immer ein angepasster Container und das Bild sollte reingepasst werden … ohne
Ränder"* · *„soll nicht größer sein als die Videoansicht."* Ein eigenes Startbild
(5-fach-Tipp, `fp_tagesbild_img`) setzte das Seitenverhältnis des Rahmens auf das des
Bildes — ein quadratisches Bild machte ihn 1016 × 1016 statt 1016 × 572.

| | |
|---|---|
| Form | `renderTages` setzt `max(Bild, 16:9)` (`FORMAT_VIDEO`): ein breites Bild behält seine Form, ein hohes füllt den Rahmen per `cover` |
| Breite | `.doodle .pad{max-width:calc(85vh * 16 / 9)}` — dieselbe Höchstbreite wie der laufende Film |

Gemessen (Rahmen mit hohem Bild ⟷ Video): 2000×1100 1016×571 ⟷ 1016×572 · 1280×600
907×510 ⟷ 907×510 · 360×740 316×178 ⟷ 316×178. Das Standardbild (2,5:1) bleibt unverändert.
`smoke_werbevideo` B12 (105 grün) · Gegenprobe `STARTBILD:`/`STARTBREITE:` 2 schlagen an (STARTBREITE erst „aus falschem Grund“: das „×“ im Muster sind zwei Bytes). Cache v144.
⚠ Bei hohem Bild wird oben und unten beschnitten (`cover`) — ohne Ränder geht es nicht anders.
✅ Klaus' Sichttest am Tablet (2026-10-06): in Ordnung. Hier stand: *„⚠ Am Tablet nicht gemessen."*

### Die Leiste selbst ist unsichtbar (Klaus 2026-10-06)

Klaus: *„es soll eigentlich nur der Play-Button und der Vollbild-Button stehen bleiben. Der
Container selber soll unsichtbar sein."* `.vr-leiste` trägt keinen Grund und keinen Schatten
mehr (`background:transparent; box-shadow:none`), die Zeit hat einen Text-Schatten, damit sie auf
hellem Bild lesbar bleibt. Spieler byte-1:1 aus FP-Videos #10 (SHA `3e5c3b7c…a905a`).
`smoke_werbevideo` B11 misst `rgba(0, 0, 0, 0) | none` bei 360×740, 740×360 und 1280×800;
Gegenprobe `LEISTE:` schlägt an. Cache v145.
✅ Am Tablet bestätigt (Klaus 2026-10-06, mit Bild: nur ▶ und Vollbild zu sehen).

### Lädt zu lange, Punkte unsichtbar (Klaus 2026-10-06)

Klaus: *das Video lädt viel länger als 67 s und ruckelt; die Punkte bei „lädt kurz vor …"
sind nicht zu sehen.*

| | |
|---|---|
| **Herunterladen hält an** | ein Tipp auf einen Download im Menü hält das laufende Video an und merkt die Stelle — Stream und Download teilten sich sonst die Leitung |
| **Punkte** | Kreis 24 px statt 14, Punkte 5 px statt 3; die Pille steht **mindestens 0,8 s** (`WARTE_MIN_MS`) statt aufzublitzen |
| **Kern** | trägt jetzt `ausVorrat()` — genutzt nur im Worker von FP-Videos (dort holt die Lade-Seite einen Teil, den der Kern schon hält, nicht ein zweites Mal). Hier ohne Wirkung: die Teile kommen von github.io, und dieser Worker beantwortet nur `werbevideo/<kennung>.mp4` |

Spieler und Kern byte-1:1 aus FP-Videos (Pins `29f72bdc…3bc8` · `7b7d8c6f…e2f1`).
`smoke_werbevideo` **113 grün** (B2 misst Größe und Sichtzeit der Punkte, B5 die Pause beim
Download), Gegenprobe `PUNKTEGROESSE:` · `PUNKTEZEIT:` · `LADENPAUSE:`.

⚠ **BENANNTE GRENZE, gelesen, nicht gemessen:** der Kern antwortet erst, wenn der **ganze**
Teil (14 MB) da und geprüft ist — bei 720p kommt das erste Bild, wenn die erste Hälfte der
Datei geladen ist (bei 10 Mbit/s rund 11 s). Kleinere Teile wären die eigentliche Abhilfe;
eine Frage an Klaus, nicht gebaut. Am Tablet nicht gemessen.
⚠ **Cache-Bump v145 → v146**, `ASSET_V` mitgezogen, alle `?v=`.

## ≈ DER BEWEGUNGS-KNOPF SAGT, WAS IST (Klaus 2026-10-06)

Klaus: *„oben der Button funktioniert nicht. Außerdem steht er auf Pause."*
**Beides stimmte aus seiner Sicht, und eins davon war ein echter Fehler:**

| | |
|---|---|
| **das Zeichen** | ⏸ hieß „läuft, Tippen hält an" — ein Video-Zeichen, und seit im Rahmen darunter ein Video spielt, verwechselbar. Jetzt **„≈ Bewegt" / „≈ Steht"**, als Wort, schon im HTML (kein Nachschieben), beide Wörter gleich breit (`min-width:6ch`) |
| **die Selbst-Bremse** | `MycelBgPause.steht()` kannte sie nicht. Hielt die Bremse den Hintergrund an, zeigte der Knopf weiter „läuft", und ein Tipp schaltete auf „angehalten" — **sichtbar änderte sich nichts.** Jetzt zählt `gebremst` mit, die Bremse meldet sich (`fp:bg-zustand`), und ein Tipp danach versucht es **neu**, statt ein „angehalten" zu merken |
| **ohne Grafikchip** | ein Tipp änderte nur den Vorlese-Text. Jetzt ist der Knopf **blass**, und ein Tipp zeigt den Grund **sichtbar** für 4 s („kein Grafikchip", „Gerät: wenig Bewegung", „zu langsam", „nicht geladen") |

```bash
node tests/smoke_bewegungsknopf.mjs        # drei Lagen: ohne Chip, mit Chip, gebremst; 320–412 px
bash tests/gegenprobe_bewegungsknopf.sh    # 4 schlagen an · 0 blind · 0 aus falschem Grund · 0 tote Anker
```

⚠ **OFFEN, nur Klaus' Gerät kann es sagen:** ob sein DeX einen Grafikchip meldet
und ob dort „weniger Bewegung" eingestellt ist. Sein Bild zeigt den Hintergrund
still — der Knopf sagt es jetzt beim ersten Tipp selbst.

⚠ **Cache-Bump v139 → v140**, `ASSET_V` mitgezogen, alle `?v=` (64 Verweise).

## ▭ DIE KOPFLEISTE IST KOMPAKT — und das ersetzt den Abschnitt darüber zum Teil (Klaus 2026-10-06)

Klaus mit drei Bildern vom Handy: *„Aktualisieren einfach das Wort raus. DE, EN
kann man einfach nur die Sprache, die aktuell ist, machen. Und dann geht oben das
auf und dann kann man wählen. … Steht kann man auch wegnehmen."*

⚠ **TAFEL-EVOLUTION, AUSDRÜCKLICH BENANNT.** Der Abschnitt darüber sagte am selben
Tag: der Bewegungs-Knopf zeigt **„≈ Bewegt" / „≈ Steht" als Wort**, und ein Tipp
zeigt den Grund im Knopf. Ersetzt, nicht stillschweigend getauscht:

| | vorher | jetzt |
|---|---|---|
| `#fpReload` | ↻ Aktualisieren | **↻** (Name nur zum Vorlesen) |
| `#langBtn` | DE · EN als Umschalter | **die aktuelle Sprache**; ein Tipp öffnet eine Auswahl (Deutsch · English) |
| `#bgPauseBtn` | ≈ + Wort | **nur das Zeichen**: Striche = bewegt, Dreieck = steht; der Name bleibt (`.nur-vorlesen`) |
| Grund nach einem Tipp | Wort im Knopf | **Blase unter dem Knopf**, 4 s |

- Die Auswahl und die Blase hängen an `body` mit `position:fixed` — sie verschieben
  die Kopfleiste nicht (gemessen). Die Wahl setzt `fp_lang_wahl` wie vorher.
- `@media (max-width:360px)` verdichtet die Reiter (`nav.top` gap 5 px, Reiter
  7×8 px, .86rem). **Gemessen (Nav-Reihen, die Marke zählt nicht — so hat Klaus
  gezählt):** `origin/main` 4 · 4 · 4, jetzt **3 · 3 · 3** bei 320 · 360 · 412 px.
- ⚠ **`werkzeuge/geschenkbox.html` hat keinen `#bgPauseBtn`** — sie hat keinen
  Mycel-Hintergrund. Die Proben finden die Seiten über `id="langBtn"` und fragen
  den Bewegungs-Knopf nur, wo es ihn gibt.

```bash
node tests/smoke_kopfleiste.mjs           # 320 · 360 · 412 px, alle Seiten, Auswahl im Browser
bash tests/gegenprobe_kopfleiste.sh       # 5 Fälle; NUR_ANKER=1 nur die Anker — IN EINER KOPIE fahren
bash tests/gegenprobe_bewegungsknopf.sh   # GRUND/ZEICHEN nachgezogen, WORT neu
```

⚠ **Zwei Fälle der Bewegungsknopf-Gegenprobe zeigten ins Leere** (GRUND auf
`w0.textContent`, ZEICHEN auf das alte Markup). Nachgezogen, nicht gestrichen; die
Gegenprobe kennt seitdem `NUR_ANKER`.

**Gemessen (2026-10-06, in einer Wegwerf-Kopie):** `smoke_kopfleiste` **208 grün · 0 rot** ·
`gegenprobe_bewegungsknopf` **6 schlagen an · 0 blind · 0 aus falschem Grund · 0 tot** ·
`gegenprobe_kopfleiste` erst **4 schlagen an · 1 blind** — RELOAD sabotierte
`index.html`, aber `mountReloadButton` schreibt die Beschriftung bei jedem Laden neu
(`setLabel`), die Sabotage kam nie an. Er sabotiert jetzt `assets/app.js` und schlägt an.
*Die Zahl davor bleibt stehen, weil sie den Fund gemacht hat.*

⚠ **Cache-Bump v141 → v142**, `ASSET_V` mitgezogen, alle `?v=` (95 Verweise).

## 🎞 VIDEO-SPIEGEL auf videos.family-projekt.de (Klaus 2026-10-06)

Klaus: *„jedes Werbevideo … in einen separaten Ordner … videos.family-projekt.de/workfloh-pdf/…"*
Der Hetzner **Cloud**-Server holt die Videos alle 10 Minuten selbst von GitHub Pages
(`server/videos/spiegeln.mjs`, Liste in `server/videos/quellen.json`, ein Ordner je App) und
liefert sie über einen eigenen Caddy-Container `videos` aus. Einrichten: `server/videos/EINRICHTEN.md`.
**Schritt 2 (Apps auf die neue Adresse umstellen, github.io als Rückfall) ist NICHT gebaut.**

- Teile und Videos werden per SHA-256 geprüft, sonst per ETag/304; geschrieben wird über
  tmp-Datei + Umbenennen. Ein Lauf hält eine Sperre (älter als 3 h wird übernommen).
  **Gelöscht wird nie.** `.spiegel/` (Stand, Teile) wird nie ausgeliefert.
- CORS nur für github.io, family-projekt.de, www, pwa-toolpoint.de — nie `*`. Kein `encode` im
  äußeren Block (bricht Range-Anfragen).
- `einrichten.sh`: Sicherungen vorher, Caddy erst nach `validate` neu laden, sonst Rückweg mit
  `cat >` (nie `cp`), Cron ersetzt sich selbst (Marke `videos-spiegel`).
- Der Cron zieht das Depot **nicht** nach: ein neuer Ordner braucht `git -C /srv/family-project pull`,
  eine geänderte innere Caddyfile zusätzlich `docker restart videos`.

```bash
node tests/smoke_videos_spiegel.mjs       # gestellter Server statt github.io
node tests/gegenprobe_videos_spiegel.mjs  # 16 Fälle, Wegwerf-Kopie; NUR_ANKER=1, NUR_FALL="…"
```

⚠ Ein Gegenprobe-Fall („unveränderte Teile werden nicht neu zusammengesetzt") war zuerst blind:
der Teile-Vorrat behält die Teile ohnehin, und „unverändert" traf auch die 304-Zeile. Gemessen
wird jetzt der Inode der Datei und die Meldung „unverändert (2 Teile)".
✅ **Eingerichtet und gemessen am 2026-10-06 (Klaus, Hetzner Cloud):** erster Lauf 36 neu · 2 Fehler,
zweiter Lauf **37 unverändert · 0 Fehler** — die zwei waren vorübergehend und wurden nachgeholt (welche
Dateien, ist nicht mehr zu lesen: der erste Lauf schrieb nur ins Terminal). Von außen: `videos.json` 200 ·
`workfloh-pdf-quer.mp4` 200 · `.spiegel/stand.json` 404. Hier stand: *„Nicht gemessen: der echte Server,
echte Downloads von github.io … ob jede Adresse heute antwortet."* ⚠ Weiter nicht gemessen: Gesamtgröße,
das Tablet. **Schritt 2 (Apps umstellen):** Brief `docs/BRIEF_VIDEO_SPIEGEL_SCHRITT2.md`.

## Dieses Repo trägt seine eigenen Rezepte

Unter `.claude/skills/` liegen fünf Skills — Marktplatz-Karten, saubere
Netz-Anmeldung, Seiten-Bauregeln, Siegel/Status-Leiste, verschlüsselter
Schlüssel-Tresor. **Sie werden nur auf Abruf geladen.** Wer hier an einer Seite, am
Marktplatz oder an der Ladezeit arbeitet, schlägt sie **zuerst** auf — sonst baut er
Wissen nach, das längst aufgeschrieben ist.

## Netzweit — gilt in jedem Repo, steht in Sage

Freibrief zum Selbst-Mergen · Gerätename im Verbinden-Panel · frisch von
`origin/main` vor jeder Arbeit · Ton · kein PII · Ehrlichkeit:
**[`Sage-Protokol/docs/NETZWEIT.md`](https://github.com/lausiklauskn-png/Sage-Protokol/blob/main/docs/NETZWEIT.md)**

Verbindliche Verträge: **[`INTERFACES.md`](https://github.com/lausiklauskn-png/Sage-Protokol/blob/main/docs/INTERFACES.md)** (Andock §11,
Briefkasten §11.6, Gerätename §11.7). Die Fallen beim Abzweigen und
Veröffentlichen: **[`LEHREN.md`](https://github.com/lausiklauskn-png/Sage-Protokol/blob/main/docs/LEHREN.md)**.

Das Kurze davon, weil es täglich gebraucht wird:

```bash
git fetch origin --quiet && git checkout -B <branch> origin/main
git push -u origin refs/heads/<branch>:refs/heads/<branch>
git diff --stat origin/main origin/<branch>     # leer = der PR wäre leer
```

> **Bis 2026-08-22 stand das hier ausgeschrieben** — und wortgleich in bis zu
> 19 weiteren Repos. Zwanzig Kopien einer Regel sind nicht zwanzigmal so
> verbindlich; sie sind zwanzig Stellen, an denen sie auseinanderlaufen kann.
> Genau das war passiert. Die alte Fassung dieser Datei steht vollständig in
> [`docs/archiv/CLAUDE-2026-08-22.md`](docs/archiv/CLAUDE-2026-08-22.md).

## 🔒 Internes Relais `relay-intern.family-projekt.de` (2026-10-13)

Für das eigene Netz (Sage, Modul 23 „Netz“). Werkzeug und Anleitung: `server/relais-intern/`
(`EINRICHTEN.md`, `einrichten.sh`, `config.toml`, `Caddyfile.block`). Es ist ein zweiter
Container `relay-intern` neben `relay` in `/opt/relay`. Er nutzt dieselbe Software
(abgelesen, nicht geraten), Konfig und Datenbank liegen unter `/opt/relay-intern`.

- **Keine pubkey_whitelist** (Klaus: „jederzeit ein neues Tool hinzufügen“).
- Die Flut-Grenzen sind die des öffentlichen Relais.
- Eine vorhandene Konfig wird nie überschrieben.
- Das Caddyfile wird nur mit `>>` geändert und nur nach `validate` neu geladen.

Proben: `smoke_relais_intern` (21, gestelltes docker) · `gegenprobe_relais_intern` (9 Fälle).

⚠ Bis Klaus' Lauf auf dem Server ist nichts davon am echten Server gemessen.

## 🛡 Prüfliste vor dem KI-Richter · Halt bei „Text aus Foto" (Sage Bau 04.J / 24.R, 2026-10-14)

Modul 04 und Modul 24 kommen neu aus dem Kanon (Sage #1082, verteilt mit `kanon-verteilen`). Der Richter prüft die Suchfrage und jede fremde Antwort mit der Prüfliste. Fehlt die Liste, läuft er nicht. Eine Antwort mit einer Anweisung an eine KI geht nicht an die KI; sie bekommt „gefahr" und `ausgeschlossen: "ki-anweisung"`. Hier nutzt ihn Modul 15 (`queryLocalJudged`).

- `sbkim/pruefer-mail.js` ist byte-1:1 aus dem Auslieferungsprüfer und steht auf **jeder** Seite, die Modul 04 lädt, direkt danach (index, werkzeuge, referenzen, netzwerk, markt, mycelkarte). Die Probe findet diese Seiten selbst.
- **📷 Text aus Foto** (`runOcr` in `assets/app.js`) geht über Modul 24. Das schickt nie das Original: ein Foto geht ohne Metadaten bzw. neu gezeichnet hinaus. Versteckter Text hält einmal an. Steht im erkannten Text eine Anweisung an eine KI, hält es ebenfalls einmal an: „OK" übernimmt den Text ohne diese Zeilen, „Abbrechen" übernimmt nichts.
- ⚠ **Benannte Grenzen:**
  - Heute tragen alle Felder auf den Seiten `data-noocr`, der 📷 erscheint also an keinem. Der Halt ist gebaut und gemessen, im Betrieb wird er erst an einem Feld ohne `data-noocr` sichtbar.
  - Modul 24 lädt seine Reinigung von `/Workflow-PDF/`. Diese Adresse gibt es auf family-projekt.de nicht. Ein JPEG wird deshalb neu gezeichnet statt 1:1 ohne Metadaten gesendet; ein Original geht trotzdem nie hinaus.
  - Ein PDF nimmt das Feld nicht an (`accept="image/*"`).
- Proben: `node tests/smoke_ki_pruefliste.mjs` (21 grün, echtes Modul 24, Mistral gestellt, ein JPEG mit EXIF-Kennung) · `bash tests/gegenprobe_ki_pruefliste.sh` (8 gefangen · 0 durchgerutscht · 0 aus falschem Grund · 0 tote Anker; `NUR_ANKER=1`, `NUR_FALL=…`). Der erste Anker-Lauf meldete einen toten Anker (das Wort traf 14-mal); nachgezogen.
- Alle 48 `tests/smoke_*.mjs` liefen danach mit Rückgabe 0. Cache v151 → v152 (der Verteiler hat `ASSET_V` an 96 Stellen mitgezogen).
- ⚠ Am Tablet nicht gemessen, auch nicht mit einer echten KI.

## ⬇ Installieren-Knopf (2026-10-18, Klaus: „In jede App“)

`assets/installieren.js` ist byte-1:1 aus Sage-Protokol (SHA-256 `e0644084…c3`) — nie hier abwandeln. Keine Einstellungen,
also steht er in der Kopfleiste vor ↻, auf den sechs Seiten mit Manifest (index, netzwerk, werkzeuge, markt, referenzen,
mycelkarte); nur das Zeichen ⬇, wie ↻. Als installierte App verschwindet er.

⚠ **Er erscheint erst nach dem Laden** — ein unsichtbarer Platzhalter `#install-platz` (gleiche Pille) hält seinen Platz
vorher frei, der Knopf kommt davor (`data-vor="install-platz"`), danach blendet CSS den Platzhalter aus; als App ist er per
`display-mode` von Anfang an weg. So bleibt `smoke_kopfleiste` („mit und ohne JavaScript gleich hoch“) grün. Gemessen:
Kopfhöhe und CLS bei 320 · 360 · 412 · 900 · 1280 px gleich wie auf main.

Cache v164, `ASSET_V` und alle `?v=` mitgezogen. Gemessen im Browser: sichtbar, als App weg, Meldung lesbar,
`getInstallabilityErrors` leer. Alle 49 `tests/smoke_*.mjs` mit Rückgabe 0 (`smoke_kopfleiste` 208, `smoke_all` 125,
`smoke_cache_version` 12) — ⚠ `smoke_netzverwaltung` war im ersten Lauf (Maschine unter Last) 4× rot („Failed to fetch“),
danach zweimal 16 grün, auf main ebenfalls 16 grün. Am Tablet nicht gemessen.

## 🧠 Private Brain heißt jetzt Private Brain V3 (Klaus 2026-10-25)

Die alte App „Private Brain“ (`lausiklauskn-png.github.io/Privat-Brain/`) ist eingestellt, ihr Depot privat.
An ihre Stelle tritt die Browserfassung **Private Brain V3**: `https://lausiklauskn-png.github.io/Privat-Brain-Pro-V3/`
(installierbar, Symbol `icon-v3-512.png`, Spore unter `sbkim/spore.json`, beides von `tools/native/prepare-pages.mjs`
bzw. `prepare-web.mjs` im V3-Depot ausgeliefert — dort nachgelesen, von hier aus nicht abrufbar: der Proxy sperrt github.io).

- **Die Kennung bleibt `markt-privat-brain`.** Sie ist die Identität der Messreihe; ein neuer Schlüssel hätte eine leere
  Reihe begonnen (Präzedenzfall `eigen-toolpoint-pruefer`, oben). Geändert sind Titel, `url`, `img`, `sporeUrl`, `text`,
  `text_en`, `vorstellung`. `besonders` bleibt („Liest nur, schlägt vor, bewegt nichts“), das gilt für V3 genauso.
- **Die Wartung ist beendet.** Sie stand seit 2026-10-19 in `wache-hand.json` und im Bericht `spore-stand.json`
  (`in_wartung`), weil die alte Adresse ging. Beide Stellen sind zurückgenommen, sonst bliebe die Karte bis zur Nacht
  aus der gebauten Seite weg (benannte Grenze der Wartung, oben).
- **Im Bericht ist die Grundlage des Wächters entfernt** (`grundlage`, `fgrundlage`, `pruefsumme`). Sie gehörte zur alten
  Seite; mit ihr hätte die neue Adresse in der ersten Nacht „fingerabdruck_geaendert“ (gelb) bekommen. Ohne sie gilt
  „erste_pruefung“. Die Adressen im Bericht zeigen auf V3.
- ⚠ **BENANNTE GRENZE:** Verlauf und Messband zeigen bis zur nächsten Messung der neuen Adresse noch die Zahlen der
  ALTEN App (die Reihe in `forschung/` wird hier nicht angefasst). Die Reihenfolge misst das Älteste zuerst; die letzte
  Messung war am 2026-10-25, es kann also einige Nächte dauern.
- ⚠ **Das Vektor-Paket ist für diesen Eintrag veraltet** (Hash passt nicht mehr zum Text). Das Modell ist im Behälter
  nicht vorhanden; der Marktplatz rechnet einen solchen Eintrag zur Laufzeit selbst, und der nächtliche Lauf schreibt
  den Vektor fort.
- **Cache-Bump v164 → v165**, `ASSET_V` und alle `?v=` mitgezogen (101 Verweise). Nötig, weil `markt.html` neu gebaut
  wird und in `CORE` steht; `smoke_cache_version` hat es gemeldet.
- Die Spore von V3 trägt noch Namen und Text des alten Private Brain (eine Kopie); ohne `sporeAuto` wird ein Unterschied
  nur gemeldet, nichts übernommen.

## 💬 Kim-sync im Marktplatz (Klaus 2026-10-26)

Klaus: *„Kannst du Kim-sync jetzt hochladen auf Family Project und PWA Toolpoint? Mit allem drum und dran … die
Bedeutungssuche gleich aktivieren, alle Einträge machen und genehmigen.“* Kim-sync (`lausiklauskn-png.github.io/Kim-sync/`,
privates Depot, Pages liefert aus) stand bis dahin in **keinem** Markt. Hier gab es nur das Messziel `eigen-kim-sync`,
seit 2026-08-04 auf `aktiv: false` („kein index.html“), **nie gemessen** (keine Reihe in `forschung/messreihe.json`).

- **Die Kennung bleibt `eigen-kim-sync`** (Identität der Messreihe, siehe `_felder.id`; Präzedenzfall
  `eigen-toolpoint-pruefer`). Das Messziel bleibt `aktiv: false`, der Grund ist neu: der Markt-Lauf misst jetzt. Über
  `bekannteKennungen()` findet der Fremdmarkt-Weg die Kennung auch bei PWA Toolpoint nicht ein zweites Mal.
- Eintrag in `listings.js` hinter Kimboard, mit `vorstellung` (Stichpunkte, für wen) und `besonders` (eine Hervorhebung,
  kein Gedankenstrich). Kein `sporeUrl`: im Depot liegt keine Spore (sie entsteht in Klaus' Browser), der Bericht schreibt
  `ohne_spore`. Keine Wartung, keine Ampel: freigegeben.
- `tools/statische-listen.mjs` (markt.html 34 Einträge), `tools/detailseiten.mjs` (`apps/eigen-kim-sync/`),
  `tools/sitemap-bauen.mjs` (48 Adressen). Cache **v165 → v166**, `ASSET_V` und alle `?v=` mitgezogen (markt.html steht
  in `CORE`).
- **Bedeutungssuche und Messung, erledigt am selben Tag:** PR #372 übernommen, danach `vektoren-taeglich.yml` von Hand
  angestoßen (Lauf 40376740750, grün). Ergebnis auf `main` (Commit `1dd4a37`): Vektor für `eigen-kim-sync` im Paket
  (`built` 2026-10-26), Wächter-Ampel **grün** (`erste_pruefung`, HTTP 200, `ohne_spore`), erste Messung in
  `forschung/messreihe.json` und im Bericht: Leistung **99**, Bedienbarkeit 100, gute Praxis 100, Auffindbarkeit 100
  (Handy, Lighthouse 13.5.0, Quelle google). PWA Toolpoint hat die Zahlen über seinen Messwerte-Lauf sofort übernommen.
- Browserproben vor dem Merge: alle 23 grün (`smoke_all` 125, `smoke_kopfleiste` 208, `smoke_detail_gestalt` 209,
  `smoke_stufe5_messung` 153, `smoke_stufe3_waechter` 94, `smoke_kartenknoepfe` 83, `smoke_markt_vecpack` 11 …);
  im Behälter brauchen sie `node_modules/playwright` und `playwright-core` als Verweis auf `/opt/node-tools`, nicht
  committet. Die Proben ohne Browser waren schon vorher alle grün.
- ⚠ Am Tablet nicht gemessen; die Karte im Browser nicht gesehen; die Adresse aus dem Netz nicht abgerufen (Proxy).

## 📒 BookLedger Basic im Regal (Klaus 2026-10-26)

Klaus: *„du kannst die BookLedger Basic in Family Project und PWA Toolpoint hochladen."* BookLedger Basic ist die
**PWA-Fassung** von BookLedgerPro (`https://lausiklauskn-png.github.io/BookLedger-Basic/`, Depot `BookLedger-Basic`,
Kopie von Pro mit eigener DB-Endung); das Pro-Depot wird die native App (Android, Windows) und bekommt später eine eigene
Seite, nicht diesen Markt.
- Eintrag `eigen-bookledger-basic` in `assets/config/listings.js`, hinten vor der Marke; **dieselbe Kennung in PWA Toolpoint**
  (Identität der Messreihe, wie bei `eigen-workflow-pdf`). `markt-bookledgerpro` bleibt unverändert.
- Bild: das App-Symbol `assets/icons/icon-512.png` der Basic-Adresse — das `og-image.png` dort trägt den Schriftzug
  „BookLedgerPro" und wäre an dieser Karte eine falsche Auskunft. **Keine `sporeUrl`:** Basic trägt noch die Spore des
  Pro-PWA; zwei Karten mit derselben Knoten-Identität wären für den Wächter eine Kollision. Kommt Klaus' eigene Basic-Spore,
  wird sie hier nachgetragen.
- Gebaut mit `statische-listen` (34 Karten, eine auf Wartung), `detailseiten` (`apps/eigen-bookledger-basic/`),
  `sitemap-bauen` (48 Adressen). Cache `v166 → v167` (markt.html steht im Vorrat; v166 hatte parallel der Kim-sync-Eintrag #372 genommen), `ASSET_V` und alle `?v=` nachgezogen.
- Gemessen: alle `tests/smoke_*.mjs` grün (u. a. `smoke_all` 125, `statische_listen` 45, `detail_gestalt` 209, `sitemap` 249,
  `cache_version` 12, `a5_markt_sortierung`, `studio_vectors` 41, `stufe3_waechter` 94). ⚠ `smoke_hintergrund` ist **6 rot,
  auch auf main** (Hintergrund-Schalter mit three.js; im Behälter nachgemessen, nicht angefasst). ⚠ Messung und Eigenschaften der
  Karte kommen mit der nächsten Nacht; der Pages-Host ist aus dem Behälter nicht erreichbar, die Karte ist am Tablet nicht gesehen
  (Sichttest ausstehend).

## 🔑 Marktplatz Spezial: Pro-Apps nur gegen Passkey (Klaus 2026-11-26, Weg B)

**⚠ VERBINDLICHER WEG: [`docs/PLAN_MARKTPLATZ_SPEZIAL.md`](docs/PLAN_MARKTPLATZ_SPEZIAL.md)** (Klaus 2026-11-27) – neue Pro-App aufnehmen,
Passkey ausgeben, Nachkaufen, Gerätebindung, Lizenz in den Pro-Apps. Zuerst dort lesen, Änderungen zuerst dort eintragen.

Klaus: *„Alle Pro-Apps, die jetzt Android und Windows sind … eine separate Seite … die erst aufgeht, wenn ich
Marktplatz Spezial klicke … mit einem Passkey, den ich persönlich vergebe, in meinem Studio."* Entschieden: **Weg B**
(der Server gibt die Dateien aus), Node-Dienst auf dem Cloud-Server, Passkey je App wählbar, **je Seite ein eigener
Herausgeber-Schlüssel**, Knopf sichtbar für alle, GitHub-Releases **vorerst öffentlich** (benanntes Schlupfloch).

| | |
|---|---|
| `assets/spezial-kern.js` | Passkey `FPK1.<daten>.<unterschrift>` (PWA Toolpoint `TPK1.`), BIP-340 Schnorr wie die Freischalt-Codes von Private Brain Pro; Sperre `FPS1.` vom selben Schlüssel unterschrieben. **Byte-gleich in PWA Toolpoint** (dort im Drift-Guard) |
| `assets/spezial-seite.js` · `markt-spezial.html` | Käufer-Seite: Karten mit den **eigenen App-Symbolen** (`assets/spezial/`, Herkunft in `HERKUNFT.json`, Klaus: keine Emojis), Passkey-Feld, Download über einen 10-Minuten-Link. Keine Download-Adresse in der Seite. `noindex` |
| `assets/spezial-studio.js` · `spezial-studio.html` | Studio (aus dem Marktplatz-Studio verlinkt): Schlüssel anlegen (verschlüsselt im Browser, PBKDF2 600 000 → AES-GCM), Sicherung `FPSTUDIO1.`, Passkey erstellen, Liste, Sperren |
| `assets/config/spezial.js` | die Apps; **Kennungen nie umbenennen**, sie stehen unter der Unterschrift ausgegebener Passkeys |
| `server/spezial/` | `dienst.mjs` (prüft, Link, Datei mit Range, Sperre, Zähler), `spiegeln.mjs` (holt stündlich die neueste Freigabe je App/Art, SHA-256), `quellen.json`, `schluessel.json` (**öffentliche** Schlüssel; leer, bis Klaus sie schickt), Einrichten: `EINRICHTEN.md` |

⚠ **Bis Klaus' Schritte am Server und im Studio gelaufen sind, gilt kein Passkey** (`schluessel.json` leer, DNS
`spezial.family-projekt.de` / `spezial.pwa-toolpoint.de` fehlt). Nicht gemessen: der echte Server, echte Releases
(GitHub-API aus dem Behälter gesperrt; welche Datei je Release liegt, sagt erst der erste Spiegel-Lauf), das Tablet.

```bash
node tests/smoke_spezial_dienst.mjs      # Spiegel + Dienst gegen gestelltes GitHub (34)
node tests/smoke_spezial_seite.mjs       # echter Browser: Studio → Passkey → Download → Sperre (24)
bash tests/gegenprobe_spezial_dienst.sh  # 9 Riegel, je einer ausgebaut, in einer Wegwerf-Kopie
```

**Übergabe an den Käufer (Klaus 2026-11-26):** das Studio gibt keinen nackten Text mehr aus, sondern einen **Link**
(`markt-spezial.html#k=FPK1.…`, der Teil nach `#` geht nicht an den Server; die Seite schaltet sofort frei und nimmt ihn aus
der Adresszeile), ein **QR-Bild** zum Speichern/Teilen (`assets/qrcode-generator.js`, MIT, unverändert aus npm, nur im Studio)
und auf Haken **„Mit Code verschließen"**: der Link trägt dann nur `FPZ1.…` (AES-GCM, PBKDF2 600 000, Code 8 Zeichen), der
Code geht getrennt (Telefon/SMS). ⚠ **Ein Bild verschlüsselt nichts** — ohne Code ist der QR so offen wie der Text.
Probe `smoke_spezial_seite` 40 grün; drei Sabotagen (kein Hash-Lesen · falscher Code öffnet · kein Code erzeugt) je mit Namen rot.
Die Karten heißen jetzt „Android (APK)" und „Windows (Installer)"; ein Passkey gilt je App für beide. Cache v173.

Erster Gegenprobe-Lauf: 7 Fälle, **2 blind** (Markt unter der Unterschrift; SHA-Vergleich) — geschärft, jetzt 9 · 0 · 0.
Cache v170 → v171 (markt.html), `ASSET_V` und alle `?v=` mitgezogen. `smoke_angleichen` (Private Akte / Familienakte
fehlen hier als PWA) und `smoke_bewegungsknopf` sind auch auf `main` rot — nicht von dieser Arbeit.

## 🗂 Private Akte und Meine Familienakte im Regal (Klaus 2026-11-26)

Klaus: *„Privatakte und Familienakte als PWA-App online stellen auf Family Project und PWA Toolpoint."* Beide standen bis
dahin in **keinem** Markt; hier gab es für keine von beiden ein Messziel oder eine Reihe (`forschung/`, `tools/` per grep
geprüft). PWA Toolpoint macht eine eigene Sitzung mit **denselben Kennungen** (Identität der Messreihe).
- Einträge `eigen-private-akte` (`https://lausiklauskn-png.github.io/Private-Akte/`) und `eigen-familienakte`
  (`https://lausiklauskn-png.github.io/Meine-Familienakte/`) in `assets/config/listings.js`, hinten vor der Marke, Kategorie
  „Büro", Bild je `icons/icon-512.png`. Kein `sporeUrl`, keine Wartung, `own: true`. Texte ohne Gedankenstrich.
- Gebaut mit `statische-listen` (markt.html 37 Karten), `detailseiten` (`apps/eigen-private-akte/`, `apps/eigen-familienakte/`),
  `sitemap-bauen` (51 Adressen). Cache `v171 → v172` (v171 hatte parallel Marktplatz Spezial #381 genommen), `ASSET_V`
  und alle `?v=` nachgezogen.
- ⚠ Messung und Vektor kommen mit der nächsten Nacht (`vektoren-taeglich.yml`); die Pages-Adressen sind aus dem Behälter nicht
  abgerufen, die Karten am Tablet nicht gesehen.

**Die nächsten Pro-Apps (Klaus 2026-11-26):** Mein Rezeptbuch Pro, Mein Mixarium Pro und PseudoDoc Pro stehen mit `bald: true`
in `assets/config/spezial.js` und in `server/spezial/quellen.json`. Ihre Karte erscheint erst, wenn der Spiegel eine APK oder
einen Windows-Installer gefunden hat; im Studio lassen sich schon Passkeys ausgeben. PseudoDoc trägt sein Android-Symbol
(`HERKUNFT.json`), Rezeptbuch und Mixarium vorläufig das Symbol der Web-App. Cache v175.
⚠ **Ein getauschtes Symbol braucht eine neue Adresse** (Klaus 2026-11-27: im Studio standen nach dem Tausch weiter die alten Bilder). Der
Service Worker liefert gleich-ursprüngliche Dateien cache-first; ein Bild unter demselben Namen erreicht den Browser nie. Deshalb trägt
`bild` in `assets/config/spezial.js` ein `?v=N` – nach jedem Tausch eins hochzählen. Rezeptbuch Pro und Mixarium Pro: `?v=2`, Cache v181.

**Windows vom eigenen Update-Server (Klaus 2026-11-27):** BookLedger Pro und Datei-Organizer Pro standen im Spezial mit
„Windows (Installer) · noch keine Datei", obwohl die Installer veröffentlicht sind: `windows-release.yml` dort lädt nur nach
`family-projekt.de/updates/<ordner>/`, der Spiegel las nur GitHub. Seitdem trägt `quellen.json` je App optional
`server.<art>` (`ordner`, `app`, `schluessel` = `SCHLUESSEL` aus `windows/engine/src/DesktopUpdates.java` des Repos);
`spiegeln.mjs` holt `aktuell-<art>.json` + `.sig`, prüft Ed25519 (`feedPruefen`, rein), danach Größe und SHA-256. GitHub
zählt für diese Art nicht; der Feed wird auch bei GitHub-304 gefragt. Gilt für beide Märkte (ein Dienst, ein `stand.json`).
Probe `smoke_spezial_dienst` 47 · Gegenprobe 14/0/0. ⚠ Der echte Update-Server ist aus dem Behälter nicht erreichbar (Proxy);
gemessen ist die Mechanik an einem gestellten Server mit eigenem Wegwerf-Schlüssel. Die Pages-Seite wird nicht angefasst, kein Cache-Bump.

## 🕶 PseudoDoc im Regal (Klaus 2026-11-26)

Klaus: *„Pseudodoc Basic kann in PWA Toolpoint und in Family Project mit rein.“* Eintrag `eigen-pseudodoc`
(`https://lausiklauskn-png.github.io/PseudoDoc/app/`, Bild `app/pseudodoc-512.png`), Kategorie „Büro“, dieselbe Kennung in
PWA Toolpoint. PseudoDoc Pro steht im Marktplatz Spezial (`bald`). ⚠ Die Windows-Datei von PseudoDoc Pro 0.1.0 liegt nur
auf dem Update-Server (`family-projekt.de/updates/pseudodoc/`), nicht am GitHub-Release v0.1.0 (gemessen: APK 206, EXE 404) –
der Spiegel liest nur GitHub, also bietet Spezial vorerst nur die APK an.
Dazu `tools/messung-nachziehen.mjs` gefahren: Private Akte und Familienakte trugen eine Reihe, aber keine Messung auf der Karte
(`smoke_messung_nachziehen` war auf main rot). Cache v176.

**Studio-Zugang und Käuferseite (Klaus 2026-11-27):** Im Marktplatz-Studio steht „🔑 Marktplatz Spezial: wer welche Pro-App bekommt“
jetzt ganz oben (Knopf „Passkeys verwalten“); vorher trug der Abschnitt wegen doppelter Schlüssel `sp_h`/`sp_intro` die Überschrift
der Sporen und war nicht zu finden (jetzt `msp_*`). Studio-Fenster breiter (`.fpst-box` 1120 px, Toolpoint `.studio-panel`
min(1120px, 96vw)). `spezial-studio.html` 1240 px, ab 1000 px zweispaltig, „Passkey erstellen“ zuerst. Käuferseite: „Passkey hier
vergessen“ → „Passkey von diesem Gerät entfernen“ mit Rückfrage, nur sichtbar mit Passkey (`hidden` verlor gegen `.btn`); ohne Passkey
steht, woher man einen bekommt. Direkt: `https://family-projekt.de/spezial-studio.html`. Cache v180.

**Kurzlink und installierte App (Klaus 2026-11-27):** Ein geteilter Spezial-Link öffnete in der installierten App deren Startseite →
`launch_handler` `navigate-existing` im Manifest (#398). Bei „Mit Code verschließen“ holt das Studio jetzt einen **Kurzlink**
(`POST /kurz`, `GET /k/<id>` → 302 auf `markt-spezial.html#z=…`), **3 Tage** gültig (Klaus: 7 Tage sind zu viel, falls ihn jemand
weitergibt). Der Server legt nur den verschlossenen Teil ab (`/srv/spezial/kurz.json`), „Sperren“ löscht ihn mit. Kommt der Kurzlink nicht,
bleibt der lange Link. Nach dem Merge auf dem Cloud-Server einmal `docker restart spezial`. Probe `smoke_spezial_seite` 49; Sabotage
„Klartext im Speicher“ fällt mit 2 roten Zeilen. Cache v183. Später (nach Gewerbe): PayPal-Automatik, Plan im Chat vom 27.11.


**Gerätebindung (Klaus 2026-11-27):** je Passkey höchstens **2 Geräte** (Zufallskennung des Browsers `spezial_geraet_<markt>`, gemerkt beim ersten Download in `/srv/spezial/geraete.json`). Drittes Gerät: „schon auf 2 Geräten in Gebrauch“. Studio zeigt „n von 2“ und „Geräte zurücksetzen“ (unterschriebene Erklärung `{frei, t}` über `/sperren`, 15 Minuten gültig). Bremse zählt nur noch Fehlversuche. Proben `smoke_spezial_dienst` 61 · `smoke_spezial_seite` 53 · Gegenprobe 19/0/0. Cache v184. Nach dem Merge: `docker restart spezial`. Plan: `docs/PLAN_MARKTPLATZ_SPEZIAL.md`.

**Studio aufgeräumt (Klaus 2026-11-27):** Fenster eingeklappt (`<details class="sps-teil">`, nur für den Besuch gemerkt),
Knöpfe je Passkey gleich breit untereinander, „▸ geladen (n)“ je Passkey aus `zaehler.json` (`/pruefen` liefert `geladen`),
Gerätezahl wird bei `visibilitychange` neu gefragt. `dienst.mjs` geändert → nach dem Merge auf dem Cloud-Server
`docker restart spezial` (ohne Neustart bleibt „geladen“ einfach verborgen). Probe `smoke_spezial_seite` 57 (vier neue, je
von Hand sabotiert). Cache v185, tp v123.

## 🗂 Schlanke Karten im Marktplatz (Klaus 2026-11-27)

Klaus: *„Die App-Karten im Marktplatz sind zu groß. Bei rund 40 Apps dauert das Scrollen ewig … Ziel: in 3 bis 4
Bildschirmen komplett durchgescrollt."* Gleiches Grund-Layout, nur verdichtet:

| | vorher | jetzt |
|---|---|---|
| Bild | 16:9-Band über die ganze Karte | **Quadrat 52 px links neben dem Namen** (`.mk-kopf`) |
| Text | 3 Zeilen | **2 Zeilen** (der volle Text bleibt im HTML: Such-Korpus) |
| Messwerte | vier Pillen mit Wort, oft 2 Zeilen, dazu Satz und Hinweise | **eine Reihe, Symbol + Zahl**; das Wort steht für Vorleser und im `title` |
| Rest | offen | **unter „mehr"** (`<details class="mk-mehr">`): Satz zur Messung, Hinweise, „von Hand geprüft", 🎬 Erklärvideo, „Bewertung nachlesen" |
| Spalten | `auto-fill` | **1 / 2 / 3** (ab 600 · ab 900 px), nie 4 |
| Kartenhöhe | 570–670 px | **215 px** |

**Gemessen (38 Karten, echter Browser):** Handy 412×915 **25,9 → 9,4** Bildschirme · Tablet 820×1180 **10,3 → 3,7** ·
Monitor 1280×800 **10,0 → 3,7** · 1920×1080 **7,4 → 2,7**.

⚠ **BENANNTE GRENZE: am Handy sind 3–4 Bildschirme nicht zu schaffen.** In einer Spalte wären das unter 100 px je
Karte, weniger als Knopfreihe plus Name. Der Wächter dort ist ein **Nagel** (≤ 10), ausdrücklich so benannt.

⚠ **GELB UND ROT DES WÄCHTERS STEHEN WEITER OFFEN an der Karte**, nicht unter „mehr": eine Warnung, die man erst
aufklappen muss, ist keine. Nur das grüne „von Hand geprüft" ist eingeklappt.

⚠ **Die zugeklappten Zeilen tragen weiter ihre Klassen** (`.mk-mess` sitzt jetzt am `<details>`), also lesen
`smoke_stufe5_messung` und `smoke_messung_hand` sie wie vorher. Wer **klickt**, tippt erst „mehr" an — vier Stellen in
den Proben nachgezogen. `C2f–h` („die Knöpfe stehen auf einer Höhe") gilt jetzt der Fußzeile, die immer zu sehen ist.

⚠ **Gebaute und gezeichnete Karte gleich hoch:** `tools/statische-listen.mjs` legt einen leeren Platzhalter
`.mk-mehr-nur` dorthin, wo danach die Messwerte stehen, und `.listing-foot` reserviert 44 px für den Melde-Knopf (den
die gebaute Seite nicht trägt). Ohne beides war die gebaute Karte 206 statt 215 px hoch.

⚠ **Logos sind aus dem Behälter nicht abrufbar** (github.io gesperrt); gemessen ist das Feld, nicht das Bild.
Breite og-Bilder (z. B. BookLedgerPro) werden im Quadrat mittig beschnitten (`cover`). Am Tablet nicht gesehen.

```bash
node tests/smoke_schlanke_karten.mjs          # 4 Lagen, mehr/Warnung, ohne und mit Skript
bash tests/gegenprobe_schlanke_karten.sh      # 12 Fälle; NUR_ANKER=1, NUR_FALL="…" — in einer Kopie fahren
```

Gemessen: `smoke_schlanke_karten` **43 grün · 0 rot**; danach alle **53** `tests/smoke_*.mjs` nacheinander mit Rückgabe 0.
Nachgezogene Anker in `gegenprobe_kartenknoepfe` (Fall 6), `gegenprobe_angleichen` (C), `gegenprobe_uebersetzung`
(Name im `mk-kopf-t`). Cache **v185 → v186**, `ASSET_V` und alle `?v=` mitgezogen.

Gegenprobe-Lauf (2026-11-27, Wegwerf-Kopie): `gegenprobe_schlanke_karten` erst **11 schlagen an · 1 blind** (EINE-REIHE:
die Sabotage nahm nur `position:absolute` heraus, `width:1px` blieb, die Wörter nahmen keinen Platz), geschärft →
**12 · 0 · 0 · 0**. `gegenprobe_kartenknoepfe` **10 · 0 · 0 · 0**. ⚠ **Schon auf `main` so, nicht von dieser Arbeit:**
`gegenprobe_angleichen` 2 blind („eine App von PWA Toolpoint fehlt hier", „ein .mp4 kommt in den Vorrat"; auf `main`
nachgemessen, gleich) · `gegenprobe_uebersetzung` 1 toter Anker („der Knopf waehlt nicht mehr ausdruecklich", Anker in
`assets/app.js`). Eingereiht, nicht nebenbei repariert.

## ↕ Karten kippen weg · Schieberegler fürs Handy (Klaus 2026-11-27)

Klaus: *„die klappen nach hinten weg und kommen unten wieder hoch"* (wie PWA Toolpoint) · Schieberegler *„nur fürs
Handy … nicht so riesig … schneller, als wenn du mit der Hand scrollst … ob dann die Apps gerollt werden sollen oder die
Seite. Entscheide du."* Gebaut in **`assets/markt-blaettern.js`** (nur `markt.html`, im `CORE` des Service Workers).

⚠ **ENTSCHIEDEN: DER REGLER BEWEGT DIE SEITE, NICHT EINEN KASTEN.** Ein Rollkasten in der Seite fängt am Handy den
Finger (wer darin wischt, kommt nicht mehr an den Rest der Seite), und zwei Rollflächen übereinander verwirren. Der Regler
rechnet aber nur über die **Liste**: ganz oben = erste App direkt unter der Kopfleiste, ganz unten = letzte App am
unteren Rand. Ein Zug über die Schiene ist die ganze Liste (gemessen: 38 Karten, ein Zug).

| | |
|---|---|
| **Regler** | `position:fixed` rechts, 32 px Anfassfläche, sichtbar 5 px Schiene + Griff 22×40; nur unter 600 px (Skript **und** CSS) und nur, solange die Liste im Bild ist; endet über der Pille „🌐 Mycel"; beim Ziehen „n / 38"; `role="slider"`, Tastatur (Pfeile, Bild, Pos1/Ende); Sprung `behavior:"instant"` (die Seite trägt `scroll-behavior:smooth`) |
| **Kippen** | aus PWA Toolpoint übernommen: Schwelle .5 (kurzes Bild 2/3), Layout-Werte statt `getBoundingClientRect`, Kopfleiste als Deckel, `MutationObserver` + `toggle` in der Fangphase („mehr" schiebt). `--kipp` vor dem Maus-Neigen in der `transform`-Kette |
| **weniger Bewegung** | kein Kippen (Skript), zweiter Riegel im CSS; der Regler bleibt |

⚠ **Die Toolpoint-Falle hat MEINE PROBE erwischt:** der Wächter „jede ganz sichtbare Karte steht gerade" maß mit
`getBoundingClientRect` und hielt 9 gekippte Karten (im Bild auf einen Strich geschrumpft) für „ganz sichtbar". Er misst
jetzt mit `offsetTop`. *Wer eine verdrehte Karte misst, misst die Drehung mit* — auch in der Probe.

```bash
node tests/smoke_blaettern.mjs          # 21 grün · 0 rot; danach alle 54 smoke_*.mjs mit Rückgabe 0
bash tests/gegenprobe_blaettern.sh      # 13 Fälle; NUR_ANKER=1, NUR_FALL="…"; DATEI2/ALT2/NEU2 für doppelte Riegel
```

Gegenprobe erst **11 · 2 blind** (KIPP-ZU-FRUEH: die Sabotage traf `zuWenig`, entschieden wird aber erst bei „oben
raus/unten rein" · KIPP-FLACKERN: zweimal direkt hintereinander gemessen, ohne die Bewegung abzuwarten), geschärft →
**13 · 0 · 0 · 0**. ⚠ **BENANNTE GRENZE:** die CSS-Riegel **allein** (Regler ab 600 px, flache Karte bei „weniger
Bewegung") sind nicht messbar, solange das Skript seinen Teil tut; gemessen sind sie zusammen mit ihm.
⚠ Am Handy nicht gesehen (Wischen mit dem Finger, DeX). Cache **v186 → v187**.

### „mehr" unten neben „Melden" · Kaffeekasse an der Karte (Klaus 2026-11-28)

Klaus mit Bild vom Handy (größere Schrift): *„das mehr … ist an der falschen Stelle. Es sollte unten mit sein bei
melden … das mehr steht genau in einem der Anzeigen für die Messwerte"* · *„die Kaffeetasse sollte noch mit in
Familienprojekt rein."* **Tafel-Evolution, benannt:** „mehr" ist kein `<details>`-Kopf in der Messwert-Zeile mehr.

| | |
|---|---|
| Messwerte | `.mk-mehr-reihe` gehört den vier Zahlen allein, `flex:1` je Pille, bricht bei sehr großer Schrift um statt zu überdecken |
| „mehr" | `<button class="mk-mehr-zu" aria-expanded aria-controls>` in der Fußzeile, mit „Melden" in `.mk-fuss-rechts` gepaart (sie brechen gemeinsam um); der Teil `.mk-mehr-innen[hidden]` öffnet sich über den Knöpfen, danach `FP_MARKT_BLAETTERN.sammeln()` |
| ☕ Kaffeekasse | `kaffeeKnopf()` unter „mehr", nur an `own: true`, Adresse aus `assets/config/spenden.js` (`FP_SPENDEN`), in der Knopf-Familie |
| Knöpfe | Polster 10/8 px, `.76rem`, Abstand 6 px: sonst passten die vier am Monitor nicht (gemessen 331 px gebraucht, 302 da) |
| gebaute Seite | leere `.mk-mehr-reihe` als Platzhalter, Video-Link im versteckten Teil, **kein** „mehr"-Knopf (ohne Skript wäre er tot) |

Gemessen: Karte 217 px bei 412 und 1280 px, alle Knöpfe einzeilig; bei 360 und 900 px rutschen „mehr" + „Melden"
gemeinsam rechts in die zweite Reihe. ⚠ **Drei Gestalt-Proben** (`smoke_kartenknoepfe`, `smoke_schlanke_karten`,
`smoke_markt_melden`) laufen jetzt mit `reducedMotion: "reduce"`: eine gekippte Karte ist im Bild auf 37 px gestaucht,
und `getBoundingClientRect` misst die Drehung mit. Das Kippen misst `smoke_blaettern`. ⚠ Eine ältere Regel
`.listing .mk-mess p` überstimmte die neue Zeile (gezeichnet 217 ⟷ gebaut 213 px); geschärft.

Gegenprobe `schlanke_karten`: neu MEHR-OBEN · PAAR · MEHR · WARNUNG · SPRUNG; erster Lauf **12 · 1 blind · 1 falsch**
(UEBERLAPP blind: selbst bei 360 px und 140 % Schrift passen die vier Zahlen — als benannte Grenze herausgenommen;
REIHE: die Wörter lassen die Reihe jetzt umbrechen statt abschneiden, erwartet ist „in EINER Reihe"). `kartenknoepfe`
10/0/0/0 nach nachgezogenem Anker. Alle **54** `smoke_*.mjs` mit Rückgabe 0. Cache **v187 → v188**.

## ☰ Das Kopf-Menü · Karten bleiben länger stehen (Klaus 2026-11-28)

Klaus: *„Da wo jetzt der Installationsbutton ist, bei Family Project im Handy kommt der Button hin für das Menü und dann
sind darunter die anderen Button versteckt … Und auch das Myzel versteckst du mit in den Einstellungen."* · *„die zweite
App, die auftaucht, soll etwas länger zu sehen sein."*

⚠ **TAFEL-EVOLUTION, BENANNT:** die Kopfleiste trug ⬇ · ↻ · DE · ◐ · Bewegung offen, die Mycel-Pille schwebte unten
rechts. Jetzt liegen alle hinter **☰** (`<details class="kopf-menue" id="kopfMenue">`), rechts neben den Lampen
LEBT · VERKEHR · FREMD · SIEGEL. Die Lampen bleiben offen. Auf allen 13 Seiten mit Kopfleiste.

| | |
|---|---|
| Menü | `<details>`: Auf/Zu und Tastatur ohne Skript; der Teil darunter `position:absolute`, er schiebt nichts. `kopfMenue()` in `assets/app.js`: Tipp daneben und Esc schließen, Name zweisprachig, der Teil rückt ins Fenster (`einpassen`) |
| Mycel | dockt über `data-sbkim-mycel-platz` (Modul 23 kennt den Platz) **im Menü** ein. Wer die Pille früher einmal gezogen hat, behält seine gemerkte Lage; ⤺ im Mycel-Fenster holt sie zurück |
| Knöpfe | unverändert (`#fpReload`, `#langBtn`, `#themeBtn`, `#bgPauseBtn`, `#install-platz` mit `data-vor`); Sprach-Auswahl, Bewegungs-Blase und Mycel-Fenster zählen als „im Menü" |
| Kippen | `assets/markt-blaettern.js`: Schwelle 0,5 → **0,35**, am kurzen Bild 2/3 → **0,45** |
| Regler | zählt nur eine **schwebende** Mycel-Pille (sonst schrumpfte er auf nichts, weil ein zugeklapptes `<details>` in Chrome sein Layout behält) |

**Gemessen (Kopfhöhe, echter Browser):** 360 px **170 → 132** · 412 px **173 → 134** · 820 px **133 → 94** · 1280 px 61.

⚠ **Ein zugeklapptes `<details>` hat in Chrome eine Höhe** (`content-visibility`), sein Inhalt ein Rechteck. Gemessen wird
Sichtbarkeit mit `checkVisibility()`, nie mit der Höhe; der erste Lauf der Probe war daran 13× rot.

⚠ `smoke_bewegungsknopf` war **auch auf `main`** in 3 von 3 Läufen rot („ein Tipp: Dreieck …"): gemessen wurde vor der
Wirkung. Die Probe wartet jetzt höchstens 3 s auf den Zustand, danach dreimal grün.

```bash
node tests/smoke_kopfleiste.mjs       # Menü: zu beim Laden, alle Knöpfe drin, neben dem Siegel, im Fenster, schließt
node tests/smoke_blaettern.mjs        # Regler ignoriert die angedockte Pille
```
Gegenproben (Wegwerf-Kopie, 2026-11-28): `kopfleiste` **11 · 0 · 0 · 0** (sechs neue Fälle fürs Menü) ·
`bewegungsknopf` 6/0/0/0 · `kartenknoepfe` 10/0/0/0 · `blaettern` erst **11 · 2 blind**, `schlanke_karten` erst
**12 · 0 · 1 aus falschem Grund**. Die zwei Blinden: REGLER-PILLE (die Pille schwebt nicht mehr, der Wächter war bei
`null` trivial grün; jetzt wird eine herausgezogene Pille gestellt) und KIPP-FLACKERN (bei Schwelle 0,35 lag keine
Karte mehr an der Grenze; jetzt wird die Ursache gemessen: `FP_MARKT_BLAETTERN.lagen()` muss Layout-Werte tragen).
PAAR fiel unter dem Nachbarnamen derselben Zusicherung („unten links neben Melden"). Danach **13 · 0 · 0 · 0**.

Cache **v188 → v189**, `ASSET_V` und alle `?v=` mitgezogen. ⚠ Am Handy nicht gesehen.

## 🏢 Familienbüro im Regal · Spezial-Text aufgefrischt (Klaus 2026-12-02)

Klaus: *„Zu 1 ja. Text und Bild auffrischen."* (Brief `Familienbuero-Pro/docs/BRIEF_SITZUNG_2026-12-03_OFFENE-PUNKTE.md`)
- Eintrag **`eigen-familienbuero`** (`…/Familienbuero-Pro/`, Symbol `icons/document-512.png`), Kategorie „Büro", hinten vor der Marke,
  mit `vorstellung` und `besonders`, ohne Gedankenstrich. Dieselbe Kennung in PWA Toolpoint (dort PR #207). Kein Messziel, keine Reihe:
  der Markt-Lauf misst ab der nächsten Nacht.
- Spezial-Karte `familienbuero-pro`: Text mit Spracheingabe und Co-Pilot. **Das Bild blieb:** `familienbuero-pro.png` ist das heutige
  Zeichen, nur auf 128 px verkleinert.
- `statische-listen` (markt.html 39), `detailseiten`, `sitemap-bauen` (53). Cache **v189 → v190**, `ASSET_V` und alle `?v=`.
- Gemessen: alle 54 `tests/smoke_*.mjs` (Browser über `PW_CHROMIUM=/opt/pw-browsers/chromium`; ohne die Angabe sucht Playwright hier
  `chromium-1194` und 23 Proben laufen gar nicht erst) — 51 mit Rückgabe 0.
- ⚠ **Befund, auf `main` genauso rot, nicht von dieser Arbeit:** `smoke_knoepfe` (wartet auf `#fpReload`), `smoke_start` (`#themeBtn`),
  `smoke_uebersetzung` (`#langBtn`). Seit dem ☰-Kopf-Menü (2026-11-28) liegen diese Knöpfe zugeklappt im Menü; die drei Proben öffnen es
  nicht. Am Stand `origin/main` nachgefahren, gleiche Zeilen. Abhilfe: in den drei Proben vorher `#kopfMenue` öffnen — nicht hier gebaut.

**Windows-Hinweis (Klaus 2026-12-07):** Sobald ein Windows-Installer bereitliegt, steht oben auf der Spezial-Seite einmal der Satz, dass Windows beim ersten Start warnt (nicht signiert) und wie man trotzdem startet („Weitere Informationen“ → „Trotzdem ausführen“). `assets/spezial-seite.js` (`winHin`, `[data-sp-win-hin]`), byte-gleich in PWA Toolpoint. Cache v191. ⚠ Ohne eigenen Wächter (benannt).

**Eingangsbestätigung (Klaus 2026-12-28):** Wer eine App einreicht, bekommt sofort eine Mail, dass sie angekommen ist (`server/einreichung.php`, für
beide Märkte). Fester Text ohne Formular-Inhalt und höchstens eine je Adresse und Tag, sonst könnte man darüber Fremde anschreiben. Gemerkt wird nur
ein Hash in `.bestaetigt.json`. Proben: `tests/gegenprobe_einreichung_haertung.sh`. Von Klaus per WebFTP hochgeladen und am 2026-12-28 mit einer echten Einreichung bestätigt. ⚠ Der Editor dort bekam beim ersten Einfügen nur 70 von 387 Zeilen: vor dem Speichern immer die letzte Zeile ansehen.

**Mein Rezeptbuch, Text aufgefrischt (Klaus 2026-12-30: „lade es auf PWA Toolpoint und auf Family Projekt hoch"):** Karte `markt-rezeptbuch` nennt den neuen Einkaufszettel
(Läden und Abteilungen, gesprochen, Angebotspreise, Prospekt), dazu eine Zeile in `vorstellung`. Adresse, Kennung und Messreihe bleiben. Der Vektor zieht mit der nächsten Nacht nach
(`vektoren-taeglich.yml`). `statische-listen`, `detailseiten`, `sitemap-bauen`. Cache **v194 → v195**, `ASSET_V` und alle `?v=`.
Mit 0.59.0 (Klaus 2026-12-30: „Brauchst du einfach nur aktualisieren"): Karte und Eintrag `rezeptbuch-pro` im Marktplatz Spezial noch einmal aufgefrischt, sonst nichts Neues; die Android-Datei
holt `spiegeln.mjs` stündlich selbst aus der neuesten Ausgabe. Cache **v195 → v196**.

**Küchenzettel heißt jetzt Notizblock (Auftrag von Klaus, 2026-12-31):** Karte `eigen-kuechenzettel` mit neuem Namen, Text, `vorstellung` und `besonders`, Kategorie „Büro“. Kennung,
Adresse und Messreihe bleiben; die Adresse ändert sich erst mit der Umbenennung des Repos (dann auch `forschung/messziele.json` und `tests/gegenprobe_angleichen.sh`).
`statische-listen`, `detailseiten`, `sitemap-bauen`. Cache **v196 → v197**, `ASSET_V` und alle `?v=`.

**Notizblock 1.0.0 (Auftrag von Klaus, 2026-12-31):** Die Karte `eigen-notizblock` (vorher `eigen-kuechenzettel`) steht für die Web-App (Basic), Zeichen weiß ohne Farbrand, Bild mit `?v=2`, Text um Markieren, Malen und Notizzettel
ergänzt. Android und Windows gibt es im Marktplatz Spezial: `notizblock-pro` („Notizblock Pro“, `bald: true`), Zeichen mit Farbring, Windows aus dem eigenen Release `windows-v…`.
Adresse und Bild unter der neuen Adresse `…/Notizblock/` (Repo umbenannt). Die Messreihe ist unter die neue Kennung mitgezogen,
die alte Adresse der Detailseite leitet weiter (`tools/lib/umgezogen.mjs`). Kein Preis, keine Download-Adresse auf der Seite. Cache **v197 → v198**, `ASSET_V` und alle `?v=`.

**Zeichen im Reiter (Klaus 2026-12-31):** jede Detailseite trägt das Zeichen ihrer App statt das des Marktplatzes (`tools/lib/zeichen.mjs`, in beiden Märkten gleich). Es kommt aus `img` der Karte; ist das Bild kein Quadrat, steht das richtige in `EIGENES`. Ohne eigenes Bild bleibt das Marktplatz-Zeichen. Nach einer neuen Karte: `node tests/smoke_app_zeichen.mjs` holt jedes Bild.

**🎬 Erklärvideos von der Video-Seite (Klaus 2027-01-01: „alles hochladen in die PWA Toolpoint und familienprojekt.de“):** Das Feld `video` einer Karte kann jetzt `{ id, dauer, poster?, zeigt?, kurz?: { id, dauer } }` tragen. Die Detailseite zeigt das
Vorschaubild mit ▶; erst ein Tipp holt den Abspieler der Video-Seite in den Rahmen (`assets/video-rahmen.js`), ohne Skript ist es ein Link. Abschnitt und Prüfung baut `tools/lib/erklaervideo.mjs` (beide Dateien und `tests/smoke_erklaervideo.mjs` byte-gleich
in beiden Märkten); die alte Form `{ quer, hoch, poster, dauer }` geht weiter. Kennungen mit „entwurf“ werden verworfen. `zeigt` steht da, wenn das Video nicht die App der Karte zeigt (Workflow PDF: zu sehen ist die Pro-Fassung). Im Marktplatz Spezial dasselbe Feld in
`assets/config/spezial.js`, dort nur als Link. Cache **v199 → v200**.
Seit 2027-01-01 freigegeben und eingetragen: `private-akte-erklaervideo` (7:22, `zeigt` Private Akte Pro), `notizblock-erklaervideo` (6:49) und `private-brain-pro-erklaervideo` (4:05, `zeigt` Private Brain Pro). Cache **v200 → v201**.
Seit 2027-01-01 auch `familienakte-erklaervideo` (7:01). Der Rahmen nutzt `&rahmen=1&start=1` der Video-Seite: nur der Abspieler, und ein Tipp genügt. Cache **v201 → v202**.

**Eine weitere App eintragen** (endgültige Kennung aus `videos.json`, nie eine mit „-entwurf“) in `assets/config/listings.js` und `assets/config/spezial.js`.
Die Zeile: `"video": { "id": "<kennung>", "dauer": "5:07" },` (zeigt das Video die Pro-Fassung, zusätzlich `"zeigt": "<Name> Pro"`). Danach `statische-listen`, `detailseiten`, `sitemap-bauen`, Cache-Bump, `node tests/smoke_erklaervideo.mjs --netz` (prüft die Kennungen an der echten `videos.json`).
