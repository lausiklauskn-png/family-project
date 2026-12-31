/* Marktplatz-Einträge (Apps/Seiten) = zugleich Such-Korpus.
 *
 * Schema pro Eintrag (Brief §4 + Sage-Such-Korpus-Schema {label,anchorId,text},
 * erweitert um Markt-Felder):
 *   {
 *     label:    anzeigbarer Titel,
 *     anchorId: opake ID (z.B. "markt-0001"),
 *     text:     Bedeutungs-Text für die Suche (mit Alltags-Synonymen),
 *     by:       Anbieter-Handle (KEIN Klarname / kein PII),
 *     url:      Link zur Anbieter-Seite (target=_blank rel=noopener). Dorthin
 *               führt der Knopf „→ Zur Seite".
 *     neu:      optional — Datum (YYYY-MM-DD), an dem die App NEU GESTALTET
 *               online ging (Klaus 2026-11-25, Mein Rezeptbuch). Vermerk für den
 *               „Neu"-Knopf an der Karte; Kennung und Messreihe bleiben.
 *     appUrl:   optional — die eigentliche App, WENN der Eintrag ein
 *               Schaufenster (eine vorgeschaltete Landingpage) hat. Klaus'
 *               Entscheidung 2026-08-02: gemessen und auf der Karte gezeigt
 *               wird dann die APP, damit alle Einträge untereinander
 *               vergleichbar bleiben — zwölf von vierzehn zeigen ohnehin
 *               direkt auf die App. Das Schaufenster wird zusätzlich gemessen
 *               und steht beschriftet im Bewertungs-Fenster, damit niemand
 *               zwei Zahlen für dieselbe Sache hält. OHNE dieses Feld ändert
 *               sich nichts: `url` ist dann Link UND Mess-Ziel.
 *     laden:    optional — { android, windows }: Adressen zum Herunterladen der App fürs Gerät. Nur die Detailseite zeigt sie,
 *               und nur ohne rote Ampel. Adressen ohne Fassung im Namen nehmen (…/releases/latest/download/…), sonst veralten sie.
 *     img:      PFLICHT — Bild-Link (https, JPG/PNG/WebP; KEIN SVG),
 *     category: optionale Kategorie,
 *     own:      true = Klaus' eigene Beispiel-App (aus seinen Repos). Zählt
 *               NICHT zu den 100 Gratis-Plätzen des Gründer-Angebots — nur
 *               FREMDE Einträge (ohne own) werden gezählt (Klaus 2026-07-12).
 *     sporeUrl: optional — https-Link auf die sbkim/spore.json im EIGENEN Repo
 *               des Anbieters, z.B.
 *               https://raw.githubusercontent.com/<owner>/<repo>/main/sbkim/spore.json
 *               Der Anbieter behält seine Spore bei sich und ändert sie dort;
 *               der Marktplatz LIEST sie nur (Stufe 2 der Katalog-Spore).
 *     sporeAuto: optional true — die Beschreibung dieses Eintrags darf sich
 *               über Nacht selbst aus der Spore aktualisieren. OHNE dieses
 *               Feld (Standard) meldet die tägliche Aktion eine Änderung nur,
 *               und Klaus übernimmt sie im Studio per Knopf. Klaus'
 *               Entscheidung 2026-08-02: automatisch ja, aber nur, wo er es
 *               ausdrücklich erlaubt hat.
 *   }
 *
 * WARUM der Vektor NICHT aus der Spore übernommen wird (gemessen 2026-08-02):
 * Die Spore trägt zwar einen fertigen domainVector mit demselben Modell — aber
 * nicht über denselben Text. In diesem Repo allein gibt es zwei Regeln:
 * sbkim-init.js rechnet embedPassage(description), der Siegel-Wizard dagegen
 * embedPassage(description + ". " + keywords). Ein fremder Knoten kann eine
 * dritte benutzen. Ein übernommener Vektor sähe richtig aus und gehörte zu
 * einem anderen Text — genau die Falle „funktioniert alles, bringt nichts".
 * Der Marktplatz rechnet den Vektor deshalb immer selbst über den Text, den er
 * auch hasht (tools/vektoren-bauen.mjs).
 *
 * SICHERHEIT (Brief §5): FREMDE Einträge werden NICHT automatisch veröffentlicht.
 * Klaus gibt frei (Freigabe-Liste). Nur Link + Text + Bild-Link, alles wird beim
 * Rendern escaped. Kein fremder Code, Bilder nur als <img src>, SVG gesperrt.
 * Kein Bild -> kein Eintrag.
 *
 * Start-Bestückung (2026-07-12): Klaus' eigene, gehostete Apps als lebende
 * Beispiele — anklickbar, direkt verlinkt UND über die (Bedeutungs-)Suche
 * auffindbar. Bilder: App-eigenes Icon (github.io) bzw. lokale Kachel unter
 * assets/apps/ (beides https, kein SVG). Fremde Einträge kommen über den
 * Einreich-Dienst + Freigabe darunter dazu.
 */
// Einreich-/Kontakt-Endpunkt (Marktplatz + Kontakt → Klaus' Postfach info@).
// EU-eigen, ohne Dritt-Dienst: das PHP-Skript server/einreichung.php läuft auf
// Klaus' Hetzner-Webhosting, nimmt den POST an, schützt gegen Spam, legt den
// Eintrag in eine Warteschlange und mailt ihn lokal an info@. Klaus trägt hier
// die volle URL des hochgeladenen Skripts ein, z.B.
//   "https://DEIN-WEBHOSTING/formular/einreichung.php"
// Anleitung: server/README.md. Einziger Schaltpunkt — solange leer, bleibt das
// Formular fail-soft (Einreichung: kopierbarer Block; Kontakt: mailto-Vordruck),
// nichts geht verloren, kein Fehler. Klaus 2026-07-21.
window.FP_MARKT_SUBMIT_ENDPOINT = "https://formular.family-projekt.de/einreichung.php";

// Prüf-/Freigabe-Warteschlange (Studio holt eingereichte Apps vom Server). Adresse der
// marktplatz-api.php auf DEINEM Server. Leer = Warteschlange aus (Rest unverändert).
// Einrichtung: server/README-marktplatz-api.md. Klaus 2026-07-26.
window.FP_MARKT_API = "https://formular.family-projekt.de/marktplatz-api.php";

window.FP_LISTINGS = [
  {
    "label": "Mein Rezeptbuch",
    "anchorId": "markt-rezeptbuch",
    "text": "Rezeptbuch und Kochbuch für die Küche: eigene Rezepte sammeln, ordnen, suchen und kochen. Einkaufszettel nach Läden und Abteilungen, auch gesprochen, mit Angebotspreisen und dem Prospekt des Ladens; was im Wagen liegt, rutscht nach unten. Zutaten, Mengen, Einkaufsliste und Wochenplan / Menüplan. Läuft offline auf Handy und Tablet, ganz ohne Konto. Essen, Backen, Gerichte, Speisen, Mahlzeiten.",
    "text_en": "Recipe book and cookbook for the kitchen: collect, sort, search and cook your own recipes. Shopping list by shop and department, by voice too, with offer prices and the leaflet of the shop; what is in the trolley moves to the bottom. Ingredients, amounts and weekly meal plan. Runs offline on phone and tablet, with no account at all. Food, baking, dishes, meals.",
    "vorstellung": [
      "Für alle, die gern kochen und backen",
      "Eigene Rezepte sammeln, ordnen und wiederfinden",
      "Zutaten, Mengen und Schritte mit Foto",
      "Einkaufszettel nach Läden und Abteilungen, auch gesprochen",
      "Einkaufsliste und Wochenplan entstehen aus den eigenen Rezepten",
      "Läuft offline auf Handy und Tablet, ohne Konto"
    ],
    "besonders": "Die KI erkennt ein Rezept vom Foto. Blatt abfotografieren genügt, Zutaten und Schritte stehen danach im Buch.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/",
    "img": "https://lausiklauskn-png.github.io/Mein-Rezeptbuch/icons/rezeptbuch-neu-512.png",
    "category": "Küche",
    "own": true,
    "neu": "2026-11-25"
  },
  {
    "label": "Muttis Rezeptbuch",
    "anchorId": "eigen-muttis-rezeptbuch",
    "text": "Das erste Rezeptbuch, mit dem alles anfing: Rezepte sammeln, ordnen, suchen und kochen. Zutaten, Mengen, Einkaufsliste und Wochenplan. Schlichter gebaut als das spätere Mein Rezeptbuch und gerade deshalb schnell zu begreifen. Läuft offline auf Handy und Tablet, ganz ohne Konto. Essen, Backen, Gerichte, Speisen, Kochbuch.",
    "text_en": "The first recipe book, the one it all started with: collect, sort, search and cook recipes. Ingredients, amounts, shopping list and weekly plan. Built more plainly than the later My Recipe Book, and quicker to grasp for exactly that reason. Runs offline on phone and tablet, with no account at all. Food, baking, dishes, meals, cookbook.",
    "vorstellung": [
      "Für alle, die gern kochen und backen",
      "Eigene Rezepte sammeln, ordnen und wiederfinden",
      "Zutaten, Mengen und Schritte mit Foto",
      "Einkaufsliste und Wochenplan entstehen aus den eigenen Rezepten",
      "Läuft offline auf Handy und Tablet, ohne Konto"
    ],
    "besonders": "Hier wird zuerst gebaut. Was sich in diesem Buch bewährt, wandert danach in Mein Rezeptbuch. Die beiden sind Schwestern, und dieses ist die ältere.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Muttis-Rezeptbuch/",
    "img": "https://lausiklauskn-png.github.io/Muttis-Rezeptbuch/icons/icon-book-512.png",
    "category": "Küche",
    "own": true
  },
  {
    "label": "Mein Mixarium",
    "anchorId": "markt-mixarium",
    "text": "Getränke-Labor für Cocktails, Mocktails, Smoothies, Limonaden, Tees und Sirupe. Rezepte für Drinks sammeln, mischen und entdecken, mit und ohne Alkohol. Bar zuhause, trinken, Rezept, Mixgetränke. Offline nutzbar, kein Konto nötig.",
    "text_en": "Drinks lab for cocktails, mocktails, smoothies, lemonades, teas and syrups. Collect, mix and discover drink recipes, with and without alcohol. Home bar, drinking, recipe, mixed drinks. Works offline, no account needed.",
    "vorstellung": [
      "Für alle, die gern selbst mixen",
      "Cocktails, Mocktails, Smoothies und Limonaden sammeln und ordnen",
      "Eigene Rezepte mit Foto, Zutaten und Schritten",
      "Klassiker aus einer großen öffentlichen Cocktail-Datenbank, in sieben Sprachen",
      "Läuft offline auf Handy und Tablet, ohne Konto"
    ],
    "besonders": "Das KI-Labor erfindet Rezepte nach deinem Geschmack. Du bewertest, das Gute bleibt im Buch.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-Mixarium/neu/",
    "img": "https://lausiklauskn-png.github.io/Mein-Mixarium/icons/mixarium-neu-512.png?v=2",
    "category": "Getränke",
    "own": true,
    "neu": "2026-11-25"
  },
  {
    "label": "BookLedgerPro",
    "anchorId": "markt-bookledgerpro",
    "text": "Buchhaltung und Kassenbuch für Selbstständige und kleine Betriebe: Belege, Rechnungen, Konten, Umsatzsteuer und EÜR. Offline-first und verschlüsselt, Geld und Finanzen im Blick behalten. Buchführung, Beleg, Rechnung schreiben, Steuer.",
    "text_en": "Bookkeeping and cash book for freelancers and small businesses: receipts, invoices, accounts, VAT and cash-basis accounting. Offline-first and encrypted, keeping money and finances in view. Accounting, receipt, writing invoices, tax.",
    "vorstellung": [
      "Für Selbstständige und kleine Betriebe",
      "Belege, Rechnungen und Konten an einer Stelle",
      "Umsatzsteuer und EÜR im Blick",
      "Kassenbuch, das sich an die deutschen Regeln hält",
      "Läuft offline im Browser, verschlüsselt"
    ],
    "besonders": "Beleg abfotografieren und die Texterkennung trägt die Zahlen ein. Sie läuft über europäische Anbieter, mit deinem eigenen Zugang.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/BookLedgerPro/",
    "img": "https://lausiklauskn-png.github.io/BookLedgerPro/assets/img/og-image.png",
    "category": "Büro",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/BookLedgerPro/sbkim/spore.json"
  },
  {
    "label": "Mein Tresor",
    "anchorId": "markt-mein-tresor",
    "text": "Verschlüsselter Tresor für Dateien und Passwörter: alles sicher hinter Passwort und Schlüssel ablegen. Honigtopf-Tarnfach und Datei-Sicherung. Safe, Passwort-Manager, geheime Dateien, Datenschutz. Läuft offline im Browser, echte Verschlüsselung.",
    "text_en": "Encrypted vault for files and passwords: keep everything safe behind a password and a key. Honeypot decoy compartment and file backup. Safe, password manager, secret files, privacy. Runs offline in the browser, with real encryption.",
    "vorstellung": [
      "Für alle, die Dateien und Passwörter sicher ablegen wollen",
      "Zwanzig nummerierte Fächer, jedes mit eigenem Passwort",
      "Dateien, Notizen und Schlüssel hinter echter Verschlüsselung",
      "Sicherung als eine einzige Datei zum Mitnehmen",
      "Läuft offline im Browser, nichts geht nach draußen"
    ],
    "besonders": "Das Tarnfach. Wer zum Öffnen gedrängt wird, gibt ein zweites Passwort ein und sieht einen harmlosen Inhalt.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-Tresor/",
    "img": "https://family-projekt.de/assets/apps/mein-tresor.webp",
    "category": "Sicherheit",
    "own": true,
    "sporeUrl": "https://raw.githubusercontent.com/lausiklauskn-png/Mein-Tresor/main/sbkim/spore.json"
  },
  {
    "label": "Jasons Tresor",
    "anchorId": "markt-jasons-tresor",
    "text": "Verschlüsselte Bibliothek für JSON-Dateien und Schlüssel: laden, benennen, ordnen, suchen und exportieren, mit Passwort-Verschlüsselung. Von außen ein Tresor, drinnen eine Bibliothek. Safe, Datei-Sammlung, Backup, Datenschutz. Offline im Browser.",
    "text_en": "Encrypted library for JSON files and keys: load, name, sort, search and export them, with password encryption. A vault from the outside, a library inside. Safe, file collection, backup, privacy. Offline in the browser.",
    "vorstellung": [
      "Für alle, die viele Daten-Dateien und Schlüssel ordnen wollen",
      "Laden, benennen, sortieren und wiederfinden",
      "Alles hinter einem Passwort, echte Verschlüsselung",
      "Export und Import als eine Datei",
      "Läuft offline im Browser"
    ],
    "besonders": "Von außen ein Tresor, drinnen eine Bibliothek. Die Dateien bleiben durchsuchbar, ohne den Schutz aufzugeben.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Jasons-Tresor/",
    "img": "https://family-projekt.de/assets/apps/jasons-tresor.webp",
    "category": "Sicherheit",
    "own": true,
    "sporeUrl": "https://raw.githubusercontent.com/lausiklauskn-png/Jasons-Tresor/main/sbkim/spore.json"
  },
  {
    "label": "Tomys Hub",
    "anchorId": "markt-tomys-hub",
    "text": "Tomy, dein Werkzeugkasten für personalisierten Druck: Gestalte im Browser druckfertige Vorlagen für T-Shirts, Tassen, Aufkleber und Werbeartikel. Vom KI-Motiv bis zur fertigen Druckdatei mit 300 dpi, mit Schaufenster voller Beispiele und Werkstatt-Werkzeugen für Auftrag und Angebot. Ideal für Verein, Firma oder privat, um Logo und eigene Motive individuell drucken zu lassen. Stichworte: Digitaldruck, Textildruck, Sublimation, Siebdruck, Stickerei, Werbetechnik, T-Shirt bedrucken, Tasse bedrucken, Aufkleber und Flyer drucken, Werbegeschenke, Druckvorlage gestalten, Motiv erstellen. Läuft offline im Browser, ohne Konto. Du gestaltest, wir drucken.",
    "text_en": "Tomy, your toolbox for personalised printing: design print-ready artwork for T-shirts, mugs, stickers and promotional items right in the browser. From an AI motif to a finished 300 dpi print file, with a showcase full of examples and workshop tools for jobs and quotes. Made for clubs, companies or private use, to have a logo or your own artwork printed. Keywords: digital printing, textile printing, sublimation, screen printing, embroidery, sign making, printing T-shirts, printing mugs, stickers and flyers, promotional gifts, designing artwork, creating a motif. Runs offline in the browser, no account. You design, we print.",
    "vorstellung": [
      "Für Vereine, Firmen und alle, die etwas bedrucken lassen wollen",
      "T-Shirts, Tassen, Aufkleber und Werbeartikel im Browser gestalten",
      "Vom Motiv bis zur druckfertigen Datei mit 300 dpi",
      "Schaufenster voller Beispiele, dazu Auftrag und Angebot",
      "Läuft offline im Browser, ohne Konto"
    ],
    "besonders": "Das KI-Motiv. Beschreiben, was draufkommen soll, und die Vorlage entsteht gleich in Druckqualität.",
    "by": "@tomy",
    "url": "https://lausiklauskn-png.github.io/Tomys-Hub/showcase/",
    "appUrl": "https://lausiklauskn-png.github.io/Tomys-Hub/",
    "img": "https://lausiklauskn-png.github.io/Tomys-Hub/icons/icon-512.png",
    "category": "Druck & Design",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/Tomys-Hub/sbkim/spore.json"
  },
  {
    "label": "Perfect Skin Beauty",
    "anchorId": "markt-perfect-skin-beauty",
    "text": "Kosmetikstudio in Hamburg von Alina: professionelle Haarentfernung mit Sugaring, Waxing und Zuckerpaste sowie Kosmetik-Behandlungen, dazu zertifizierte Depilations-Kurse zum Selberlernen. Beauty, Hautpflege, Enthaarung, Wachsen, Gesichtsbehandlung, Wellness. Zweisprachig Deutsch und Russisch, Termin online buchbar.",
    "text_en": "Alina's beauty studio in Hamburg: professional hair removal with sugaring, waxing and sugar paste, plus cosmetic treatments and certified depilation courses you can take yourself. Beauty, skincare, hair removal, waxing, facials, wellness. Bilingual German and Russian, appointments bookable online.",
    "vorstellung": [
      "Für alle, die in Hamburg Haarentfernung und Hautpflege suchen",
      "Sugaring, Waxing und Zuckerpaste bei Alina im Studio",
      "Kosmetik-Behandlungen für Gesicht und Körper",
      "Termine lassen sich online anfragen",
      "Auf Deutsch und Russisch"
    ],
    "besonders": "Die zertifizierten Depilations-Kurse. Wer es selbst lernen will, bekommt eine Ausbildung statt nur einen Termin.",
    "by": "@alis",
    "url": "https://perfectskinbeauty.de/",
    "img": "https://family-projekt.de/assets/apps/perfect-skin-beauty.webp",
    "category": "Beauty & Kosmetik",
    "own": true
  },
  {
    "label": "Perfect Skin Fashion",
    "anchorId": "markt-perfect-skin-fashion",
    "text": "Mode- und Design-Studio zum Gestalten und Bestellen: eigene Designs im Design-Studio entwerfen, im Video-Shop stöbern und über die Warenwirtschaft verwalten. Mode, Kleidung, Fashion, Shop, Design gestalten, Motive, Lager. Läuft im Browser.",
    "text_en": "Fashion and design studio for designing and ordering: create your own designs in the design studio, browse the video shop and manage everything through the inventory system. Fashion, clothing, shop, designing, motifs, stock. Runs in the browser.",
    "vorstellung": [
      "Für alle, die eigene Mode entwerfen und bestellen wollen",
      "Designs im Design-Studio selbst gestalten",
      "Im Video-Shop stöbern",
      "Lager und Bestellungen über die Warenwirtschaft",
      "Läuft im Browser"
    ],
    "besonders": "Das Design-Studio. Eigene Motive auf Kleidung setzen und direkt bestellen, ohne Umweg über ein fremdes Portal.",
    "by": "@alis",
    "url": "https://lausiklauskn-png.github.io/Perfect-Skin-Fashion/",
    "img": "https://lausiklauskn-png.github.io/Perfect-Skin-Fashion/assets/logo-512.png",
    "category": "Mode & Design",
    "own": true
  },
  {
    "label": "Sage-Protokol",
    "anchorId": "eigen-sage",
    "text": "Der offene Bauplan hinter den anderen Apps hier: das SBKIM-Protokoll, mit dem Programme einander ohne Server finden und sich gegenseitig Fragen beantworten. Dazu die Werkzeugkiste zum Nachbauen: Suche nach Bedeutung, Spracheingabe, Texterkennung, Verschlüsselung, Siegel. Alles offen zum Lesen und Kopieren. Semantische Suche, Peer-to-Peer, offline, Mycel, SBKIM.",
    "text_en": "The open blueprint behind the other apps here: the SBKIM protocol, which lets programs find each other without a server and answer each other's questions. Plus the toolbox for rebuilding it: search by meaning, speech input, text recognition, encryption, seals. All of it open to read and copy. Semantic search, peer-to-peer, offline, mycelium, SBKIM.",
    "vorstellung": [
      "Für alle, die wissen wollen, wie die Apps hier zusammenhängen",
      "SBKIM heißt Semantisches Bidirektionales KI-Matching: zwei Programme finden einander daran, dass sie dasselbe meinen",
      "Kein Server dazwischen, kein Verzeichnis, bei dem man sich anmeldet",
      "Die Bauteile liegen offen da und dürfen kopiert werden",
      "Glossar und Doku erklären jeden Begriff, den die anderen Apps benutzen"
    ],
    "besonders": "Hier entstehen die Bauteile, die in fast jeder App dieses Marktplatzes stecken. Wer wissen will, warum Kim-Bell, Kimseek, die Mycel-Karte und die Pinnwand überhaupt miteinander reden können, findet die Antwort an dieser Stelle.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Sage-Protokol/",
    "img": "https://lausiklauskn-png.github.io/Sage-Protokol/assets/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Mycel-Karte",
    "anchorId": "markt-mycel-karte",
    "text": "Lebende Netz-Karte des SBKIM-Mycels als installierbare Offline-App: zeigt die verbundenen Knoten als Kräfte-Graph und lässt echten Netz-Verkehr live aufleuchten. Reine Anzeige, sendet nie (Empfangsmodus). Netzwerk, Visualisierung, Karte, Knoten, Graph, PWA. Läuft offline im Browser, ohne Konto.",
    "text_en": "A living network map of the SBKIM mycelium as an installable offline app: it shows the connected nodes as a force graph and lets real network traffic light up live. Display only, it never sends (receive mode). Network, visualisation, map, node, graph, PWA. Runs offline in the browser, no account.",
    "vorstellung": [
      "Für alle, die sehen wollen, wie die Apps dieses Netzes einander finden",
      "Zeigt jede verbundene App als Punkt auf einer lebenden Karte",
      "Echter Netz-Verkehr leuchtet auf, während er läuft",
      "Aufgezeichnete Läufe abspielen, anhalten und Schritt für Schritt nachsehen",
      "Reine Anzeige, sie sendet selbst nie etwas ins Netz"
    ],
    "besonders": "Ein Tipp auf einen Knoten sagt, was die App von sich ankündigt, wie nah sie den anderen steht und woher diese Zahl kommt. So wird das SBKIM-Protokoll, über das die Apps einander finden, zum ersten Mal sichtbar.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/mycel-karte/",
    "img": "https://lausiklauskn-png.github.io/mycel-karte/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Kim-Bell",
    "anchorId": "markt-kim-bell",
    "text": "Kim-Bell. Läute die Glocke und melde dich sauber im gemeinsamen Netz-Raum an. Installierbare App und kopierbare Vorlage für die server-lose SBKIM-Netz-Anmeldung (Rendezvous): eigene Identität direkt im Browser, privater Schlüssel bleibt lokal. Netzwerk, verbinden, anmelden, Knoten, Rendezvous, Vorlage. Läuft offline im Browser.",
    "text_en": "Kim-Bell. Ring the bell and announce yourself cleanly in the shared network room. An installable app and a copyable template for server-less SBKIM network sign-on (rendezvous): your own identity right in the browser, the private key stays local. Network, connecting, signing on, node, rendezvous, template. Runs offline in the browser.",
    "vorstellung": [
      "Für alle, die eine eigene App ans gemeinsame Netz anschließen wollen",
      "Meldet ein Gerät sauber im gemeinsamen Raum an",
      "Die eigene Identität entsteht im Browser, der private Schlüssel bleibt dort",
      "Ohne Server und ohne Konto",
      "Läuft offline im Browser"
    ],
    "besonders": "Kim-Bell ist die Vorarbeit für den Verbinden-Knopf in allen anderen Apps dieses Netzes und läuft trotzdem für sich allein. Wer den Weg nachbauen will, kopiert sie Zeile für Zeile.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Kim-Bell/",
    "img": "https://lausiklauskn-png.github.io/Kim-Bell/icon-512.png",
    "category": "Werkzeug",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/Kim-Bell/sbkim/spore.json"
  },
  {
    "label": "Kimseek",
    "anchorId": "markt-kimseek",
    "text": "Kimseek, die semantische Bedeutungs-Suche als installierbare App: beschreib in eigenen Worten, was du suchst, und finde Treffer nach Sinn statt nach Stichwörtern. Optional Sprach- und Bild-Eingabe sowie eine KI-Brücke. Zugleich eigener Netz-Knoten. Suchen, finden, Bedeutung, Sprachsuche, semantisch, Wissen. Läuft im Browser, Schlüssel bleibt lokal.",
    "text_en": "Kimseek, semantic meaning-based search as an installable app: describe in your own words what you are looking for and find results by sense instead of by keywords. Optional speech and image input plus an AI bridge. Also a network node in its own right. Searching, finding, meaning, voice search, semantic, knowledge. Runs in the browser, the key stays local.",
    "vorstellung": [
      "Für alle, die nach Sinn suchen statt nach Stichwörtern",
      "Beschreib in eigenen Worten, was du suchst",
      "Findet auch, was dasselbe meint und anders heißt",
      "Sprache und Bild als Eingabe, dazu eine KI-Brücke",
      "Läuft im Browser, dein Schlüssel bleibt bei dir"
    ],
    "besonders": "Die Bedeutungs-Suche. Sie vergleicht den Sinn statt der Buchstaben, mit derselben Technik, über die sich auch die Apps dieses Netzes gegenseitig finden.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Kimseek/",
    "img": "https://lausiklauskn-png.github.io/Kimseek/icon-512.png",
    "category": "Werkzeug",
    "own": true,
    "sporeUrl": "https://raw.githubusercontent.com/lausiklauskn-png/Kimseek/main/sbkim/spore.json"
  },
  {
    "label": "Kimboard",
    "anchorId": "markt-kimboard",
    "text": "Kimboard, die semantische Pinnwand als installierbare App: Fragen und Notizen an ein geteiltes Brett heften, Antworten kommen geräteübergreifend zurück und werden nach Bedeutung sortiert. Optional privates, verschlüsseltes Brett. Notizen, merken, Pinnwand, Ideen, Zettel, Fragen. Läuft server-los im Browser, Schlüssel bleibt lokal.",
    "text_en": "Kimboard, a semantic pinboard as an installable app: pin questions and notes to a shared board, answers come back across devices and are sorted by meaning. Optionally a private, encrypted board. Notes, remembering, pinboard, ideas, slips, questions. Runs server-less in the browser, the key stays local.",
    "vorstellung": [
      "Für alle, die Fragen und Notizen von mehreren Geräten aus ablegen wollen",
      "Zettel an ein gemeinsames Brett heften",
      "Antworten kommen zurück und stehen nach Bedeutung sortiert",
      "Ein eigenes, verschlüsseltes Brett ist möglich",
      "Läuft ohne eigenen Server, dein Schlüssel bleibt bei dir"
    ],
    "besonders": "Die Pinnwand sortiert nach Bedeutung. Wer viel anheftet, findet die passende Antwort wieder, ohne die richtige Frage noch einmal zu tippen.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Kimboard/",
    "img": "https://lausiklauskn-png.github.io/Kimboard/icon-512.png",
    "category": "Werkzeug",
    "own": true,
    "sporeUrl": "https://raw.githubusercontent.com/lausiklauskn-png/Kimboard/main/sbkim/spore.json"
  },
  {
    "label": "Kim-sync",
    "anchorId": "eigen-kim-sync",
    "text": "Kim-sync, der kleine Messenger für Familie und Freunde: Bilder, Videos, Dateien und kurze Nachrichten zwischen den eigenen Geräten und in Gruppen, Ende-zu-Ende verschlüsselt über einen gemeinsamen Raum-Code, ohne Konto und ohne Telefonnummer. Gruppen mit Profilbild und Leitung, Einlass nur nach Bestätigung, private Nachricht an eine Person, Lesebestätigung, Suche nach Wort und Bedeutung, Diktat, Übersetzen auf dem Gerät, Sicherung in eine Datei, eigene oder öffentliche Relais, Dateien bis 200 MB. Messenger, Chat, Bilder teilen, Familie, verschlüsselt, ohne Konto, Nachrichten. Läuft als App im Browser, die Schlüssel bleiben auf dem Gerät.",
    "text_en": "Kim-sync, the small messenger for family and friends: pictures, videos, files and short messages between your own devices and in groups, end-to-end encrypted with a shared room code, no account and no phone number. Groups with profile picture and a leader, admission only after confirmation, private message to one person, read receipts, search by word and by meaning, dictation, translation on the device, backup to a file, your own or public relays, files up to 200 MB. Messenger, chat, share pictures, family, encrypted, no account, messages. Runs as an app in the browser, the keys stay on the device.",
    "vorstellung": [
      "Für Familien und kleine Gruppen, die Bilder und Nachrichten ohne großen Anbieter austauschen wollen",
      "Bilder, Videos, Dateien und kurze Nachrichten, verschlüsselt über einen gemeinsamen Raum-Code",
      "Gruppen mit Profilbild und Leitung, Einlass nur nach Bestätigung",
      "Suche nach Wort und Bedeutung, Diktat und Übersetzen auf dem Gerät",
      "Sicherung in eine Datei, eigene oder öffentliche Relais, kein Konto"
    ],
    "besonders": "Kein Konto und keine Telefonnummer. Ein Raum-Code genügt, und wer ihn hat, kommt erst hinein, wenn die Leitung der Gruppe es bestätigt.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Kim-sync/",
    "img": "https://lausiklauskn-png.github.io/Kim-sync/icons/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Private Brain V3",
    "anchorId": "markt-privat-brain",
    "text": "Private Brain V3, dein privates, offline betriebenes zweites Gehirn im Browser: lass deine eigenen Daten (Mails, Dokumente, Fotos, Notizen) einmal durchlaufen. Die App liest jede Datei nur einmal, merkt sich einen kleinen Bedeutungs-Katalog und lässt die Originale unberührt. Suche nach Wort oder mit dem Schalter Bedeutung nach Sinn, quer über gemischte Daten. Postfach, Explorer mit ziehbaren Spaltenbreiten, fünf Designs zur Wahl, Deutsch, Englisch, Russisch, Polnisch. Installierbar als App. Wissen, Archiv, Dokumente, Notizen, Mails, Suche, zweites Gehirn, privat, offline. Kein großes Unternehmen dahinter.",
    "text_en": "Private Brain V3, your private, offline second brain in the browser: run your own data through it once (mail, documents, photos, notes). The app reads each file only once, keeps a small catalogue of meaning and leaves the originals untouched. Search by word or, with the Meaning switch, by sense, across mixed data. Inbox, explorer with adjustable column widths, five designs to choose from, German, English, Russian, Polish. Installable as an app. Knowledge, archive, documents, notes, mail, search, second brain, private, offline. No big company behind it.",
    "vorstellung": [
      "Für alle, die ihre eigenen Daten wiederfinden wollen",
      "Mails, Dokumente, Fotos und Notizen einmal durchlaufen lassen",
      "Suchen nach Wort oder mit dem Schalter Bedeutung nach Sinn",
      "Postfach und Explorer, Spaltenbreiten selbst ziehen, fünf Designs",
      "Läuft offline im Browser und lässt sich als App installieren",
      "Für Android und Windows entsteht daneben die App Private Brain V3 Pro, mit echten Mailkonten über das eigene Gerät"
    ],
    "besonders": "Liest nur, schlägt vor, bewegt nichts. Keine Datei wird verschoben, umbenannt oder gelöscht.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Privat-Brain-Pro-V3/",
    "img": "https://lausiklauskn-png.github.io/Privat-Brain-Pro-V3/icon-v3-512.png",
    "category": "Büro",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/Privat-Brain-Pro-V3/sbkim/spore.json"
  },
  {
    "label": "WorkFloh",
    "anchorId": "markt-workfloh",
    "text": "WorkFloh, der digitale Auftragszettel für den Werbetechnik-Betrieb: von der Kundenannahme über die Produktion (Schilder, Folierung, Beschriftung, Druck) bis zur Übergabe, mit Zeiterfassung sowie Angebot und Rechnung. Installierbare Offline-PWA mit SBKIM-Siegel, eigener Netz-Knoten. Werbetechnik, Auftrag, Auftragszettel, Werkstatt, Handwerk, Schilder, Folierung, Beschriftung, Druck, Zeiterfassung, Angebot, Rechnung. Läuft server-los im Browser, Schlüssel bleibt lokal.",
    "text_en": "WorkFloh, the digital job sheet for a sign-making business: from taking the order through production (signs, vehicle wrapping, lettering, printing) to handover, with time tracking, quotes and invoices. An installable offline PWA with an SBKIM seal, a network node in its own right. Sign making, job, job sheet, workshop, trade, signs, wrapping, lettering, printing, time tracking, quote, invoice. Runs server-less in the browser, the key stays local.",
    "vorstellung": [
      "Für Werbetechnik-Betriebe und kleine Werkstätten",
      "Der Auftragszettel von der Annahme bis zur Übergabe",
      "Schilder, Folierung, Beschriftung und Druck im Blick",
      "Zeiterfassung, Angebot und Rechnung",
      "Läuft offline im Browser, ohne Server"
    ],
    "besonders": "Ein fertiger Auftrag geht mit einem Klick an die Buchhaltung BookLedgerPro. Nichts wird ein zweites Mal abgetippt.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-WorkFloh/",
    "img": "https://lausiklauskn-png.github.io/Mein-WorkFloh/icon-512.png",
    "category": "Büro",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/Mein-WorkFloh/sbkim/spore.json"
  },
  {
    "label": "PWA Toolpoint",
    "anchorId": "markt-pwa-toolpoint",
    "text": "PWA Toolpoint, der offene Marktplatz für installierbare Web-Apps: Werkzeuge und Apps nach Bedeutung finden, mit gemessenen Ladezeiten und ihrem Messdatum daneben — auch den schlechten. Zweite Instanz neben diesem Marktplatz, offen für alle statt für den engen Kreis. Zugleich eigener SBKIM-Knoten im Mycel, mit Siegel und eigener Identität. App-Verzeichnis, Marktplatz, Apps finden, Werkzeuge, Messwerte, Ladezeit, PWA, Knoten. Läuft offline im Browser.",
    "text_en": "PWA Toolpoint, the open marketplace for installable web apps: find tools and apps by meaning, with measured loading times and the date they were measured beside them — including the bad ones. A second instance alongside this marketplace, open to everyone instead of a close circle. Also an SBKIM node in the mycelium in its own right, with a seal and its own identity. App directory, marketplace, finding apps, tools, measurements, loading time, PWA, node. Runs offline in the browser.",
    "vorstellung": [
      "Für alle, die Apps suchen, die sofort im Browser laufen",
      "Offener Marktplatz, jeder kann eine App einreichen",
      "Gemessene Ladezeiten mit ihrem Messdatum daneben",
      "Zu jeder App eine eigene Seite mit Messverlauf und Mängeln",
      "Läuft offline im Browser"
    ],
    "besonders": "Die Messwerte stehen offen da, auch die schlechten. Jede Zahl trägt das Datum, an dem sie gemessen wurde.",
    "by": "@klaus",
    "url": "https://pwa-toolpoint.de/",
    "img": "https://pwa-toolpoint.de/assets/icon-512.png",
    "category": "Werkzeug",
    "own": true,
    "sporeUrl": "https://pwa-toolpoint.de/sbkim/spore.json"
  },
  {
    "label": "Auslieferungsprüfer",
    "anchorId": "markt-auslieferungspruefer",
    "text": "Auslieferungsprüfer: sieh nach, was eine fertige Seite oder Datei wirklich nach außen gibt, bevor sie online geht. Findet Zeilen, die etwas von einem fremden Rechner holen, vergessene Platzhalter aus der Bauzeit, Bilder ohne Beschreibung, Links, die nirgendwohin führen, und fehlende Sprachangaben — dazu Personenbezug und offen mitgelieferte Geheimnisse. Sechs Eingänge: Datei, Text, Adresse, Ordner, E-Mail und Foto oder einzelne Datei. Anhänge und Fotos werden gelesen, nie ausgeführt: Daten hinter dem Bildende, Standort im Foto, Makros, Skripte und Zählpixel in HTML-Seiten. Anweisungen an eine KI findet er auch als Text im Bild, als blasse Schrift und als unsichtbaren Text im PDF; auf Knopfdruck sucht er versteckten Text in den Bildpunkten. Zugleich eigener SBKIM-Knoten mit eigenem Siegel. Prüfen, Datenschutz, Sicherheit, Befund, Auslieferung, Webseite prüfen, Datenleck, Anhang prüfen, Steganografie. Läuft im Browser, nichts wird hochgeladen.",
    "text_en": "Delivery Checker: see what a finished page or file really hands out before it goes online. It finds lines that fetch something from someone else's machine, forgotten placeholders from build time, images without a description, links that lead nowhere and missing language declarations — plus personal data and secrets shipped in the open. Six ways in: file, text, address, folder, email and photo or single file. Attachments and photos are read, never run: data behind the end of a picture, location in a photo, macros, scripts and tracking pixels in HTML pages. It also finds instructions aimed at an AI as text in an image, as faint lettering and as invisible text in a PDF; at the tap of a button it looks for text hidden in the pixels. Also an SBKIM node with a seal of its own. Checking, privacy, security, findings, delivery, checking a website, data leak, checking attachments, steganography. Runs in the browser, nothing is uploaded.",
    "vorstellung": [
      "Für alle, die eine Seite oder Datei vor der Veröffentlichung prüfen wollen",
      "Findet Zeilen, die heimlich etwas von fremden Rechnern holen",
      "Findet vergessene Platzhalter, Bilder ohne Beschreibung und tote Links",
      "Meldet Personenbezug und offen mitgelieferte Schlüssel",
      "Findet Anweisungen an eine KI in Fotos, blasser Schrift und unsichtbarem PDF-Text",
      "Läuft im Browser, nichts wird hochgeladen"
    ],
    "besonders": "Er ist in die App-Seiten von PWA Toolpoint eingebaut. Ein Klick auf „Prüf es selbst\" öffnet ihn mit der Adresse der App, die gerade davorsteht.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Auslieferung-Pruefer/auslieferungspruefer.html",
    "img": "https://lausiklauskn-png.github.io/Auslieferung-Pruefer/icons/icon-512.png",
    "category": "Sicherheit",
    "own": true,
    "sporeUrl": "https://pwa-toolpoint.de/sbkim/pruefer-spore.json"
  },
  {
    "label": "Sende-Prüfer",
    "anchorId": "eigen-sende-pruefer",
    "text": "Sende-Prüfer: prüft einen Text, bevor er an eine KI geht. Zugangsschlüssel, Mailadressen, Telefonnummern, IBANs, Beträge, Rechnungsnummern und selbst eingetragene Namen werden durch Platzhalter ersetzt, die Antwort der KI kommt wieder im Klartext zurück. Postfach für eingefügte Mails, Aufgaben zum Antippen, Prüfung von Anhängen auf versteckte Daten und Anweisungen an eine KI, auch als Text im Bild, als blasse Schrift, als unsichtbarer Text im PDF und in HTML-Seiten; auf Knopfdruck sucht er versteckten Text in den Bildpunkten. Senden mit eigenem Schlüssel an Claude, ChatGPT, Gemini, OpenRouter oder Mistral, oder kopieren fürs eigene KI-Abo. Zugleich eigener SBKIM-Knoten. KI, Datenschutz, Pseudonymisierung, Mail beantworten, Kundendaten, DSGVO, Steganografie. Die Prüfung läuft im Browser.",
    "text_en": "Send Checker: checks a text before it goes to an AI. Access keys, e-mail addresses, phone numbers, IBANs, amounts, invoice numbers and names you enter yourself are replaced by placeholders, and the AI's answer comes back in plain text. An inbox for pasted mails, tasks to tap, checks of attachments for hidden data and instructions aimed at an AI, also as text in an image, as faint lettering, as invisible text in a PDF and in HTML pages; at the tap of a button it looks for text hidden in the pixels. Send with your own key to Claude, ChatGPT, Gemini, OpenRouter or Mistral, or copy it for your own AI subscription. Also an SBKIM node in its own right. AI, privacy, pseudonymisation, answering mail, customer data, GDPR, steganography. The checking runs in the browser.",
    "vorstellung": [
      "Für alle, die eine Mail mit KI beantworten wollen, ohne Kundendaten preiszugeben",
      "Ersetzt Namen, Adressen, Nummern und Beträge durch Platzhalter",
      "Die Antwort kommt mit den echten Angaben zurück",
      "Prüft Anhänge auf versteckte Daten und Anweisungen an eine KI, auch in Fotos und unsichtbarem PDF-Text",
      "Senden mit eigenem Schlüssel oder kopieren fürs eigene KI-Abo"
    ],
    "besonders": "Vor dem Senden zeigt die Ansicht „Was die KI sieht“ genau den Text, der hinausgeht. Der Schlüssel liegt verschlüsselt im eigenen Tresor.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Sende-Pruefer/",
    "img": "https://lausiklauskn-png.github.io/Sende-Pruefer/icons/icon-512.png",
    "category": "Sicherheit",
    "own": true
  },
  /* Klaus 2026-09-17: „gleich hinter dem Auslieferungsprüfer". Hier ist die
     Reihenfolge Handarbeit, also steht die Schulung wörtlich dahinter. Kein
     Knoten, deshalb keine sporeUrl. Kein Preis, kein Versprechen von
     Rechtskonformität — die Karte sagt „Vorlage", nicht „konform". */
  {
    "label": "KI-Schulung nach Art. 4 EU AI Act",
    "anchorId": "markt-ki-schulung",
    "text": "KI-Schulung nach Art. 4 EU AI Act: eine Schulungs-Unterlage für Firmen zur KI-Kompetenz. Zehn Abschnitte (was ein KI-System ist, Datenschutz, Urheberrecht, Diskriminierung, Transparenz, verbotene und Hochrisiko-Anwendungen, sicherer Umgang, betriebliche Regeln, Dokumentation), ein Wissenstest mit 15 Fragen und Auswertung im Browser, eine Bescheinigung zum Ausdrucken und ein Lösungsschlüssel für die Schulungsleitung. Eine einzige Datei, läuft offline, nichts wird hochgeladen. Eine Vorlage für die eigene Schulung — keine Rechtsberatung, kein amtliches Zertifikat, ersetzt keine Einzelfallprüfung. Auf Deutsch. Mitarbeiter schulen, KI-Kompetenz nachweisen, KI-Verordnung, Schulungsnachweis, Bescheinigung, Wissenstest, Vorlage.",
    "text_en": "AI training under Art. 4 EU AI Act: a training document for companies on AI literacy. Ten sections (what an AI system is, data protection, copyright, discrimination, transparency, prohibited and high-risk uses, safe use, company rules, documentation), a knowledge test with 15 questions scored in the browser, a printable certificate and an answer key for the trainer. One single file, runs offline, nothing is uploaded. A template for your own training — not legal advice, not an official certificate, no substitute for a case-by-case review. In German. Train staff, document AI literacy, AI regulation, training record, certificate, knowledge test, template.",
    "vorstellung": [
      "Für Firmen, die ihre Mitarbeiter nach Art. 4 EU AI Act schulen müssen",
      "Zehn Abschnitte von Datenschutz bis Hochrisiko-Anwendungen",
      "Wissenstest mit 15 Fragen, Auswertung im Browser",
      "Bescheinigung zum Ausdrucken, dazu ein Lösungsschlüssel für die Schulungsleitung",
      "Artikel 4 verlangt kein amtliches Zertifikat: die Vorlage ist für die eigene Schulung gedacht"
    ],
    "besonders": "Eine einzige Datei bringt alles mit: Schulung, Test und Auswertung laufen offline im Browser. Kein Ergebnis verlässt das Gerät, die Seite ruft nichts von außen ab.",
    "by": "@klaus",
    "url": "https://family-projekt.de/werkzeuge/ki-schulung.html",
    "img": "https://family-projekt.de/assets/appicons/ki-schulung.png",
    "category": "Vorlage",
    "own": true
  },
  {
    "label": "Kim Hub Company",
    "anchorId": "markt-kim-hub-company",
    "text": "Kim Hub Company, die Werkstatt im Browser: acht Rollen mit Namen arbeiten nacheinander an einem Auftrag — vorschlagen, bauen, prüfen, Fehler suchen, aufschreiben. Heraus kommt ein Übergabe-Blatt, das man an ein großes Modell weitergeben kann. Läuft auf dem eigenen KI-Zugang (BYOK), mit einem Deckel je Schicht und einem Fahrtenbuch, das jede Fahrt mit ihren Kosten festhält, auch die abgebrochene. Zugleich eigener SBKIM-Knoten. Werkstatt, Agenten, Auftrag, Werkzeug bauen, Konferenz, Protokoll, KI. Der Schlüssel bleibt im Browser.",
    "text_en": "Kim Hub Company, a workshop in the browser: eight named roles work on a job one after another — proposing, building, checking, hunting for mistakes, writing it down. Out comes a handover sheet you can pass to a large model. It runs on your own AI access (BYOK), with a cap per shift and a logbook that records every run and what it cost, including the ones that were cut short. Also an SBKIM node in its own right. Workshop, agents, job, building tools, conference, record, AI. The key stays in the browser.",
    "vorstellung": [
      "Für alle, die eine Aufgabe von mehreren KI-Rollen bearbeiten lassen wollen",
      "Acht Rollen mit Namen: vorschlagen, bauen, prüfen, Fehler suchen, aufschreiben",
      "Heraus kommt ein Übergabe-Blatt für ein großes Modell",
      "Läuft auf deinem eigenen KI-Zugang",
      "Der Schlüssel bleibt im Browser"
    ],
    "besonders": "Der Deckel und das Fahrtenbuch. Vor jeder Schicht steht, was sie höchstens kosten darf, und danach steht da, was sie wirklich gekostet hat, auch bei einem Abbruch.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/kim-hub-company/",
    "img": "https://lausiklauskn-png.github.io/kim-hub-company/icons/kimhub-512.png",
    "category": "Werkzeug",
    "own": true,
    "sporeUrl": "https://lausiklauskn-png.github.io/kim-hub-company/sbkim/spore.json"
  },
  // ── Angeglichen an PWA Toolpoint (Klaus 2026-09-28): jede App von dort steht
  //    auch hier. Kennungen = die vorhandenen Forschungs-Ziele (eigen-…), damit
  //    ihre Messreihe weiterläuft. Alis Moderaum steht auf Wartung (wache-hand).
  {
    "label": "Workflow PDF",
    "anchorId": "eigen-workflow-pdf",
    "text": "Formulare als PDF ausfüllen, ohne Drucker und ohne Konto: PDF oder Foto einlesen, Felder erkennen lassen oder selbst setzen, ausfüllen und als festes oder ausfüllbares PDF ausgeben. Dazu Scannen mit der Kamera samt Blatt-Erkennung, Texterkennung für Gescanntes, Text markieren, einen Stapel Briefe trennen und einordnen, PDF übersetzen (Deutsch, Englisch, Russisch) mit Bildern und Aufbau des Originals, Suche nach Wort und Bedeutung in allen Dokumenten, Ordner, Teilen und Spracheingabe. Mit Erklärvideo. Formular ausfüllen, Behördenformular, Antrag, PDF bearbeiten, Dokument scannen, übersetzen, Unterschrift. Läuft offline im Browser, nichts wird hochgeladen.",
    "text_en": "Fill in PDF forms without a printer and without an account: load a PDF or a photo, let the app find the fields or place them yourself, fill them in and export a fixed or fillable PDF. Plus scanning with the camera including page detection, text recognition for scans, highlighting text, splitting and filing a stack of letters, translating PDFs (German, English, Russian) with the pictures and layout of the original, search by word and by meaning across all documents, folders, sharing and voice input. With an explainer video. Fill in a form, official form, application, edit a PDF, scan a document, translate, signature. Runs offline in the browser, nothing is uploaded.",
    "vorstellung": [
      "Für alle, die Formulare ausfüllen müssen und keinen Drucker haben",
      "PDF oder Foto einlesen, die Felder findet die App selbst",
      "Mit der Kamera scannen, Blatt gerade ziehen, Text erkennen",
      "PDF übersetzen, Bilder und Aufbau des Originals bleiben",
      "Suche nach Wort und nach Bedeutung in allen Dokumenten",
      "Läuft offline im Browser, nichts wird hochgeladen"
    ],
    "besonders": "Ein Behördenformular auf Russisch oder Englisch lässt sich übersetzen, auf Deutsch ausfüllen und die Einträge zurück ins Original tragen. Ein Erklärvideo zeigt den ganzen Weg.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Workfloh-PDF-Page/",
    "appUrl": "https://lausiklauskn-png.github.io/Workflow-PDF/",
    "video": {
      "quer": "https://lausiklauskn-png.github.io/Workfloh-PDF-Page/assets/workfloh-pdf-quer.mp4",
      "hoch": "https://lausiklauskn-png.github.io/Workfloh-PDF-Page/assets/workfloh-pdf-hochvoll.mp4",
      "poster": "https://lausiklauskn-png.github.io/Workfloh-PDF-Page/assets/poster-de.jpg",
      "dauer": "3:39"
    },
    "img": "https://lausiklauskn-png.github.io/Workflow-PDF/icons/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "SBKIM-Demo",
    "anchorId": "eigen-sbkim-demo",
    "text": "Zwei Apps fragen sich gegenseitig nach Bedeutung: eine sagt in eigenen Worten, was sie sucht, die andere prüft selbst, ob sie dazu etwas hat, und antwortet aus ihrem eigenen Bestand — oder sagt ehrlich, dass sie nichts hat. Zwei Geräte finden sich über einen QR-Code und reden direkt miteinander. Der erste lauffähige Stand des Protokolls vom März 2026, absichtlich so stehen geblieben. Zum Ausprobieren mit eigenem KI-Schlüssel. Bidirektionales Matching, semantische Suche, Peer-to-Peer, WebRTC, SBKIM.",
    "text_en": "Two apps ask each other about meaning: one says in its own words what it is looking for, the other checks for itself whether it has anything on that and answers from its own holdings — or says honestly that it has nothing. Two devices find each other through a QR code and talk directly. The first working state of the protocol from March 2026, deliberately left as it was. To try out with your own AI key. Bidirectional matching, semantic search, peer-to-peer, WebRTC, SBKIM.",
    "vorstellung": [
      "Für alle, die sehen wollen, wie das Netz hier angefangen hat",
      "Zwei Apps fragen einander in eigenen Worten nach Bedeutung",
      "Die gefragte App prüft selbst und sagt ehrlich, wenn sie nichts hat",
      "Zwei Geräte finden sich über einen QR-Code",
      "Zum Ausprobieren mit eigenem KI-Schlüssel"
    ],
    "besonders": "Der erste lauffähige Stand des Protokolls vom März 2026, absichtlich so stehen geblieben. Was die anderen Apps heute können, hat hier angefangen.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Sage-Protokol/sbkim-demo/",
    "img": "https://lausiklauskn-png.github.io/Sage-Protokol/sbkim-demo/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "SB·KIMTool·Point",
    "anchorId": "eigen-kimtool-point",
    "text": "Die Werkzeugkiste zum Mitnehmen: die Bausteine aus dem Sage-Protokol einzeln erklärt, jeder mit Nutzen, Verwendung und Einbau. Für alle, die so etwas selbst bauen wollen, statt es zu mieten. Zeigt auch, was der Kasten kann und was nicht. Offen, ohne Anmeldung, zum Kopieren. Baukasten, Module, Vorlage, Entwickler.",
    "text_en": "The toolbox to take with you: the building blocks from the Sage protocol explained one by one, each with its use, how to work with it and how to fit it in. For everyone who wants to build something like this themselves instead of renting it. It also shows what the box can do and what it cannot. Open, no sign-up, made to be copied. Construction kit, modules, template, developers.",
    "vorstellung": [
      "Für alle, die so etwas selbst bauen wollen, statt es zu mieten",
      "Die Bausteine aus dem Sage-Protokol einzeln erklärt",
      "Zu jedem Baustein Nutzen, Verwendung und Einbau",
      "Sagt auch, was der Kasten nicht kann",
      "Offen, ohne Anmeldung, zum Kopieren"
    ],
    "besonders": "Jedes Werkzeug trägt dieselben fünf Angaben: was es ist, wozu es taugt, wie man es benutzt, wie man es einbaut und wann es anspringt.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/SB-KIMTool-Point/",
    "img": "https://lausiklauskn-png.github.io/SB-KIMTool-Point/assets/img/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Sage-Protokol · Such-Werkzeug",
    "anchorId": "eigen-sage-suchtool",
    "text": "Sucht nach dem, was gemeint ist, statt nach dem Wort: wer „was hilft gegen Wespen\" eintippt, findet auch den Eintrag, in dem nur „Insektenstiche\" steht. Mit Spracheingabe, drei getrennt wählbaren Bereichen (eigene Sachen, verbundene Knoten, Internet) und einer Merkliste. Läuft ohne Server im Browser; ein eigener KI-Schlüssel bleibt auf dem Gerät. Suche, Bedeutung, Semantik.",
    "text_en": "It searches for what you mean instead of for the word: type “what helps against wasps” and you also find the entry that only says “insect stings”. With speech input, three separately selectable areas (your own things, connected nodes, the internet) and a shortlist. Runs without a server in the browser; your own AI key stays on the device. Search, meaning, semantics.",
    "vorstellung": [
      "Für alle, die nach dem suchen wollen, was sie meinen",
      "Findet auch Einträge, in denen das gesuchte Wort gar nicht steht",
      "Spracheingabe und eine Merkliste",
      "Drei Bereiche einzeln wählbar: eigene Sachen, verbundene Apps, Internet",
      "Läuft ohne Server im Browser"
    ],
    "besonders": "Wer „was hilft gegen Wespen\" eintippt, findet auch den Zettel, auf dem nur „Insektenstiche\" steht. Ein eigener KI-Schlüssel bleibt auf dem Gerät.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Sage-Protokol/such-tool/",
    "img": "https://lausiklauskn-png.github.io/Sage-Protokol/such-tool/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Sage-Protokol · Pinnwand",
    "anchorId": "eigen-sage-pinnwand",
    "text": "Ein schwarzes Brett über Geräte hinweg, ohne dass jemand einen Server dafür betreibt: Frage anheften, Antworten einsammeln, nach Bedeutung sortiert statt nach Eingangszeit. Als Transportweg dient ein geborgtes fremdes Brett; sortiert wird im eigenen Browser. Notizen, Fragen, Antworten, Zettel, Austausch.",
    "text_en": "A notice board across devices, without anybody running a server for it: pin a question, collect answers, sorted by meaning instead of by arrival time. A borrowed foreign board serves as the transport; the sorting happens in your own browser. Notes, questions, answers, slips, exchange.",
    "vorstellung": [
      "Für alle, die eine Frage an mehrere Geräte heften wollen",
      "Frage anheften, Antworten einsammeln",
      "Sortiert nach Bedeutung statt nach Eingangszeit",
      "Kein eigener Server, sortiert wird im eigenen Browser"
    ],
    "besonders": "Als Transportweg dient ein geborgtes fremdes Brett. Das Brett sieht nur Zettel, verstanden werden sie erst auf dem eigenen Gerät.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Sage-Protokol/pinnwand/",
    "img": "https://lausiklauskn-png.github.io/Sage-Protokol/pinnwand/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  {
    "label": "Muster Werbetechnik",
    "anchorId": "eigen-workfloh-page",
    "text": "Vorlage für die Website einer Werbetechnik-Firma: Leistungen, Arbeitsproben, Anfahrt und Kontakt-Formular. Bewusst neutral gehalten und mit eigenem Namen, eigenen Farben und eigenen Bildern zur fertigen Firmenseite ausbaubar. Installierbar und offline-fähig wie eine App. Werbetechnik, Firmenseite, Beschriftung, Folierung, Digitaldruck, Schilder.",
    "text_en": "Template for the website of a sign-making company: services, examples of work, how to find them and a contact form. Deliberately kept neutral, and ready to be built out into a finished company site with its own name, its own colours and its own pictures. Installable and offline-capable like an app. Sign making, company site, lettering, vehicle wrapping, digital printing, signs.",
    "vorstellung": [
      "Für Werbetechnik-Firmen, die eine eigene Webseite wollen",
      "Leistungen, Arbeitsproben, Anfahrt und Kontakt-Formular",
      "Bewusst neutral, mit eigenem Namen und eigenen Farben ausbaubar",
      "Installierbar und offline-fähig wie eine App"
    ],
    "besonders": "Alle Namen, Texte und Kontaktdaten sind Platzhalter. Wer sie ersetzt, hat seine fertige Firmenseite, ohne monatlich an einen Baukasten zu zahlen.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-Workfloh-Page/",
    "img": "https://lausiklauskn-png.github.io/Mein-Workfloh-Page/icon-512.png",
    "category": "Druck & Design",
    "own": true
  },
  {
    "label": "Company Brain",
    "anchorId": "eigen-company-brain",
    "text": "Probeversion, der Kern läuft: findet eigene Dateien nach Bedeutung statt nach Dateinamen. Verträge, Rechnungen, Notizen, Bilder. Liest jede Datei einmal, merkt sich den Sinn und rührt die Originale nicht an, nichts wird kopiert, verschoben oder gelöscht. Offline im Browser, ohne Konto und ohne Cloud. Ablage, Archiv, Dokumente, Wissen, Suche fürs Büro.",
    "text_en": "A trial version with a working core: it finds your own files by meaning instead of by file name. Contracts, invoices, notes, pictures. It reads every file once, remembers the sense of it and leaves the originals alone — nothing is copied, moved or deleted. Offline in the browser, with no account and no cloud. Filing, archive, documents, knowledge, search for the office.",
    "vorstellung": [
      "Für Büros, in denen die Ablage über den Kopf wächst",
      "Findet eigene Dateien nach Bedeutung statt nach Dateinamen",
      "Verträge, Rechnungen, Notizen und Bilder",
      "Liest nur, schlägt vor, bewegt nichts",
      "Offline im Browser, ohne Konto und ohne Cloud"
    ],
    "besonders": "Die Originale bleiben unberührt: nichts wird kopiert, verschoben oder gelöscht. Die App merkt sich nur den Sinn jeder Datei. Noch eine Probeversion, der Kern läuft.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Company-Brain/",
    "img": "https://lausiklauskn-png.github.io/Company-Brain/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "Notizblock",
    "anchorId": "eigen-kuechenzettel",
    "text": "Notizen, Erinnerungen, Termine und Einkaufszettel in einer App: geschrieben, gesprochen oder fotografiert, offline auf dem Gerät und ohne Konto. „Erinnere mich morgen um neun“ steht von selbst im Kalender. Einkaufszettel nach Läden und Abteilungen, Zutaten aus Rezepten, Portemonnaie mit Bon-Foto, Taschenrechner und Notizblätter mit gerade gezogenen Fotos, Texterkennung, Textmarker, Zeichnen und Ausgabe als PDF oder Word. Im Browser, als Android-App und für Windows. Wer möchte, gleicht Handy, Tablet und PC verschlüsselt ab. Merkzettel, Tagebuch, Kalender, Einkaufsliste, Haushaltsbuch.",
    "text_en": "Notes, reminders, appointments and shopping lists in one app: written, spoken or photographed, offline on the device and with no account. “Remind me tomorrow at nine” goes into the calendar by itself. Shopping lists by shop and section, ingredients from recipes, a wallet with receipt photos, a calculator, and note sheets with straightened photos, text recognition, highlighter, drawing and output as PDF or Word. In the browser, as an Android app and for Windows. If you like, phone, tablet and PC sync encrypted. Memo, diary, calendar, grocery list, household budget. The app itself speaks German.",
    "vorstellung": [
      "Für alles, was schnell festgehalten werden soll",
      "Schreiben, sprechen oder fotografieren",
      "Erinnerungen und Termine stehen von selbst im Kalender",
      "Einkaufszettel nach Läden, Zutaten aus Rezepten",
      "Portemonnaie mit Bon-Foto und Taschenrechner",
      "Offline auf dem Gerät, ohne Konto, Abgleich nur auf Wunsch"
    ],
    "besonders": "Ein gesprochener Satz landet von selbst dort, wo er hingehört: im Kalender, auf dem Einkaufszettel, im Portemonnaie oder bei den Notizen.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Kuechenzettel/",
    "img": "https://lausiklauskn-png.github.io/Kuechenzettel/icons/icon-512.png",
    "laden": {
      "android": "https://github.com/lausiklauskn-png/Kuechenzettel/releases/latest/download/Notizblock.apk",
      "windows": "https://github.com/lausiklauskn-png/Kuechenzettel/releases/latest/download/Notizblock-Windows-setup.exe"
    },
    "category": "Büro",
    "own": true
  },
  {
    "label": "Alis Moderaum",
    "anchorId": "eigen-alis-moderaum",
    "text": "Entwurf einer Damenboutique im Netz: Sortiment, Warenkorb, Kasse und Gebrauchsanleitung, alles offline im Browser. Gedacht als Vorlage für kleine Läden, die einen eigenen Auftritt wollen, ohne monatlich an einen Baukasten zu zahlen. Namen und Texte lassen sich direkt auf der Seite ändern. Mode, Boutique, Shop, Laden, Onlineshop.",
    "text_en": "A draft of a women's boutique on the web: range, basket, checkout and instructions, all offline in the browser. Meant as a template for small shops that want a presence of their own without paying a site builder every month. Names and texts can be changed directly on the page. Fashion, boutique, shop, store, online shop.",
    "vorstellung": [
      "Für kleine Läden, die einen eigenen Auftritt im Netz wollen",
      "Sortiment, Warenkorb, Kasse und Gebrauchsanleitung",
      "Namen und Texte lassen sich direkt auf der Seite ändern",
      "Läuft offline im Browser"
    ],
    "besonders": "Ein Entwurf ohne monatliche Gebühr an einen Baukasten. Zusammen mit der Warenwirtschaft daneben gehen freigegebene Artikel vom Lager direkt in den Shop.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Alis-Moderaum/",
    "img": "https://lausiklauskn-png.github.io/Alis-Moderaum/assets/icon-512.png",
    "category": "Mode & Design",
    "own": true
  },
  {
    "label": "Alis Moderaum · Warenwirtschaft",
    "anchorId": "eigen-alis-warenwirtschaft",
    "text": "Entwurf einer Lagerverwaltung für einen kleinen Laden: Wareneingang und Warenausgang buchen, Artikelstammdaten pflegen, Bewegungs-Journal, Nachbestell-Liste, verschlüsselter Sicherungs-Tresor. Freigegebene Artikel gehen von hier in den Shop. Läuft offline im Browser, die Daten bleiben auf dem Gerät. Lager, Bestand, Inventur, Warenwirtschaft.",
    "text_en": "A draft of stock management for a small shop: book goods in and out, maintain article master data, movement journal, reorder list, encrypted backup vault. Released articles go from here into the shop. Runs offline in the browser, the data stays on the device. Stock, inventory, stocktaking, goods management.",
    "vorstellung": [
      "Für kleine Läden mit eigenem Lager",
      "Wareneingang und Warenausgang buchen",
      "Artikelstammdaten, Bewegungs-Journal und Nachbestell-Liste",
      "Verschlüsselter Sicherungs-Tresor",
      "Die Daten bleiben auf dem Gerät"
    ],
    "besonders": "Freigegebene Artikel gehen von hier in den Shop von Alis Moderaum. Ein Entwurf, der zeigt, wie Lager und Laden ohne Server zusammenarbeiten.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Alis-Moderaum/warehouse.html",
    "img": "https://lausiklauskn-png.github.io/Alis-Moderaum/assets/icon-512.png",
    "category": "Büro",
    "own": true
  },
  /* Klaus 2026-10-02: die Download-Seite für große Videos als eigene App.
     Kein Knoten, deshalb keine sporeUrl. Keine Messwerte erfunden — die
     Karte bekommt ihre Zahlen erst aus dem nächtlichen Lauf. */
  {
    "label": "Family-Projekt.de · Videos",
    "anchorId": "eigen-fp-videos",
    "text": "Family-Projekt.de · Videos: große Videos von family-projekt.de herunterladen, auch als installierbare App. Das Video kommt in Teilen zu je 14 MB, jeder Teil wird mit SHA-256 geprüft, am Ende wird eine Datei gespeichert. Nach einem Abbruch holt „Weiter laden“ nur, was noch fehlt. Vier Lade-Wege mit demselben Ergebnis: schlicht, mit Hintergrundbildern, mit Werbeschau samt Musik oder mit Vorschaufilm. Jede Karte nennt Länge, Bild und Größe, gemessen statt geschätzt. Ohne Konto, ohne Zähler, ausgeliefert über GitHub Pages. Video herunterladen, großer Download, Prüfsumme, Werbevideo, Download fortsetzen.",
    "text_en": "Family-Projekt.de · Videos: download large videos from family-projekt.de, also as an installable app. The video comes in parts of 14 MB each, every part is checked with SHA-256, and at the end one file is saved. After an interruption, “Continue loading” fetches only what is still missing. Four ways to load with the same result: plain, with background pictures, with a promo show and music, or with a preview film. Every card states length, picture size and file size, measured rather than estimated. No account, no counter, delivered via GitHub Pages. Download a video, large download, checksum, promo video, resume a download.",
    "vorstellung": [
      "Für alle, die ein großes Video von family-projekt.de in voller Qualität haben wollen",
      "Das Video kommt in Teilen zu je 14 MB, jeder Teil wird geprüft",
      "Am Ende liegt eine einzige Datei auf dem Gerät",
      "Vier Lade-Wege: schlicht, mit Bildern, mit Werbeschau oder mit Vorschaufilm",
      "Länge, Bild und Größe stehen gemessen auf jeder Karte",
      "Ohne Konto, ohne Zähler, auch als App installierbar"
    ],
    "besonders": "Ein abgebrochener Download geht weiter, ohne dass schon geprüfte Teile neu geholt werden.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Family-Projekt.de-Video/",
    "img": "https://lausiklauskn-png.github.io/Family-Projekt.de-Video/icons/icon-512.png",
    "category": "Werkzeug",
    "own": true
  },
  /* Klaus 2026-10-16: drei Knoten, die alle Pflicht-Module tragen, aber in
     keinem Markt standen. Keine sporeUrl (keine sbkim/spore.json im Repo),
     keine Messwerte erfunden: die Zahlen kommen aus dem naechtlichen Lauf. */
  {
    "label": "Mein In-and-Out-Book",
    "anchorId": "eigen-in-and-out",
    "text": "Prüft auf dem eigenen Gerät, was hereinkommt: Dateien, PDFs, Bilder, E-Mails und eingefügter Text. Sucht versteckte Anweisungen an eine KI, unsichtbaren Text im PDF, getarnte Dateien, Makros und fremde Abrufe. Jede Prüfung endet als Befund, ungeprüft oder kein Befund. Läuft offline im Browser, ohne Konto, ohne Server. Kein Virenscanner. Eingangsprüfung, Prompt-Injektion, KI-Sicherheit, Anhang prüfen, E-Mail prüfen.",
    "text_en": "Checks on your own device what comes in: files, PDFs, images, e-mails and pasted text. Looks for hidden instructions to an AI, invisible text in a PDF, disguised files, macros and outside fetches. Every check ends as a finding, unchecked or no finding. Runs offline in the browser, with no account and no server. Not a virus scanner. Incoming check, prompt injection, AI safety, check an attachment, check an e-mail.",
    "vorstellung": [
      "Für alle, die Dateien und E-Mails an eine KI weitergeben",
      "Findet versteckte Anweisungen in Text, PDF und Bild",
      "Prüft E-Mails samt Anhängen",
      "Läuft offline auf dem Gerät, ohne Konto"
    ],
    "besonders": "„Ungeprüft“ heißt nie „sauber“: was die App nicht prüfen konnte, sagt sie auch so.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Mein-In-and-Out-Book/",
    "img": "https://lausiklauskn-png.github.io/Mein-In-and-Out-Book/icons/icon-512.png",
    "category": "Sicherheit",
    "own": true
  },
  {
    "label": "Workflow Calculate",
    "anchorId": "eigen-workflow-calculate",
    "text": "Angebote kalkulieren für Werkstatt und Werbetechnik: Produkt wählen, Maße, Menge und Material eingeben. Die App rechnet Material, Arbeitszeit, Maschine, Verpackung und Versand nach der Zuschlagskalkulation und schreibt das Angebot. Die Kalkulation bleibt intern, der Kunde sieht nur Leistung, Staffelpreise und Summen. Offline, ohne Konto, ohne Server. Angebot, Kalkulation, Kosten berechnen, Staffelpreis, Nachkalkulation.",
    "text_en": "Quotes for workshops and sign making: pick a product, enter size, quantity and material. The app works out material, labour time, machine, packaging and shipping using overhead costing and writes the quote. The costing stays internal; the customer only sees the work, tiered prices and totals. Offline, with no account and no server. Quote, costing, work out costs, tiered prices, post-calculation.",
    "vorstellung": [
      "Für Werkstätten, die Angebote schnell und nachvollziehbar rechnen wollen",
      "Material, Arbeitszeit, Maschine, Verpackung und Versand",
      "Der Kunde sieht Leistung und Summe, nicht die Kalkulation",
      "Läuft offline im Browser, ohne Konto"
    ],
    "besonders": "Jede Alternative zeigt ihre Wirkung, bevor sie gilt.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Workflow-Calculate/",
    "img": "https://lausiklauskn-png.github.io/Workflow-Calculate/icons/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "Workflow Bedarfsanalyse",
    "anchorId": "eigen-workflow-needs",
    "text": "Aufträge in drei Stufen: Bedarfsprotokoll mit 18 Bereichen ohne Betrag, dann Umfang und Schätzung als Spanne, dann das Angebot mit zwei Unterschriftsfeldern. Fassungen mit Vergleich und Nachtrag. Kundendaten bleiben auf dem Gerät. Offline im Browser, ohne Konto, ohne Server. Bedarfsanalyse, Anforderungen, Angebot, Schätzung, Auftrag.",
    "text_en": "Jobs in three stages: a needs record with 18 areas and no amount, then scope and estimate as a range, then the quote with two signature fields. Versions with comparison and addendum. Customer data stays on the device. Offline in the browser, with no account and no server. Needs analysis, requirements, quote, estimate, job.",
    "vorstellung": [
      "Für alle, die vor dem Angebot erst den Bedarf klären",
      "Bedarfsprotokoll, Schätzung und Angebot in einer App",
      "Fassungen mit Vergleich und Nachtrag",
      "Kundendaten bleiben auf dem Gerät"
    ],
    "besonders": "Das Bedarfsprotokoll für den Kunden zeigt nur, was freigegeben ist.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Workflow-Needs/",
    "img": "https://lausiklauskn-png.github.io/Workflow-Needs/icons/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "BookLedger Basic",
    "anchorId": "eigen-bookledger-basic",
    "text": "Die Browserfassung von BookLedgerPro: Buchhaltung und Kassenbuch für Selbstständige, kleine Betriebe und den privaten Haushalt. Belege, Rechnungen, Angebote, Konten, Umsatzsteuer und EÜR. Beleg fotografieren, Text lesen, nach Wörtern und Bedeutung suchen. Läuft als installierbare App offline im Browser, verschlüsselt, ohne Konto und ohne Server. Buchführung, Beleg, Rechnung schreiben, Steuer, Haushaltsbuch.",
    "text_en": "The browser edition of BookLedgerPro: bookkeeping and cash book for freelancers, small businesses and private households. Receipts, invoices, quotes, accounts, VAT and cash-basis accounting. Photograph a receipt, read its text, search by words and by meaning. Runs as an installable app offline in the browser, encrypted, with no account and no server. Accounting, receipt, writing invoices, tax, household book.",
    "vorstellung": [
      "Für Selbstständige, kleine Betriebe und den privaten Haushalt",
      "Belege, Rechnungen, Angebote und Konten an einer Stelle",
      "Umsatzsteuer und EÜR im Blick",
      "Beleg fotografieren, Text lesen, nach Wörtern und Bedeutung suchen",
      "Läuft offline im Browser, verschlüsselt, ohne Konto und ohne Server"
    ],
    "besonders": "Dieselbe Buchhaltung wie BookLedgerPro, als freie Browserfassung zum Installieren. Alle Daten bleiben verschlüsselt auf dem Gerät.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/BookLedger-Basic/",
    "img": "https://lausiklauskn-png.github.io/BookLedger-Basic/assets/icons/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "Private Akte",
    "anchorId": "eigen-private-akte",
    "text": "Eine App für alle eigenen Unterlagen. Ablegen, nach Bereichen und nach Akten je Person ordnen. Suche nach Wörtern und nach Bedeutung, auch im Text von PDFs und Fotos dank Texterkennung. Kalender und Notizen mit Erinnerung, Portemonnaie für Bargeld und Bank mit Monatsabschluss. Datei-Organizer und Workflow PDF zum Scannen eingebaut. Backup verschlüsselt mit Passwort. Alles bleibt auf dem Gerät, offline, ohne Konto. Ablage, Dokumente, Ordner, Scannen, Haushaltsbuch.",
    "text_en": "One app for all your own documents. File them, sort them by area and by folder per person. Search by words and by meaning, including the text of PDFs and photos through text recognition. Calendar and notes with reminders, a wallet for cash and bank with month-end closing. File organizer and Workflow PDF for scanning built in. Backup encrypted with a password. Everything stays on the device, offline, with no account. Filing, documents, folders, scanning, household book.",
    "vorstellung": [
      "Für alle, die ihre Unterlagen an einer Stelle haben wollen",
      "Ablegen, nach Bereichen und Akten je Person ordnen",
      "Suche nach Wörtern und Bedeutung, auch in PDFs und Fotos",
      "Kalender, Notizen mit Erinnerung und Portemonnaie",
      "Datei-Organizer und Workflow PDF zum Scannen eingebaut",
      "Offline auf dem Gerät, ohne Konto, Backup verschlüsselt"
    ],
    "besonders": "Findet eine Unterlage auch über ihren Inhalt, selbst in einem gescannten Brief oder Foto.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Private-Akte/",
    "img": "https://lausiklauskn-png.github.io/Private-Akte/icons/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "Meine Familienakte",
    "anchorId": "eigen-familienakte",
    "text": "Der private Aktenschrank für die ganze Familie. Unterlagen, Personen mit Steckbrief, Fristen und Aufgaben je Person. Kalender je Person mit Erinnerungen, Notizen per Sprache. Suche nach Wörtern und nach Bedeutung. Workflow PDF eingebaut. Verschlüsselte Sicherung. Alles bleibt im Browser, offline, ohne Konto. Familie, Dokumente, Fristen, Termine, Ablage.",
    "text_en": "The private filing cabinet for the whole family. Documents, people with a profile, deadlines and tasks per person. A calendar per person with reminders, notes by voice. Search by words and by meaning. Workflow PDF built in. Encrypted backup. Everything stays in the browser, offline, with no account. Family, documents, deadlines, appointments, filing.",
    "vorstellung": [
      "Für Familien, die Unterlagen und Fristen gemeinsam im Blick haben wollen",
      "Personen mit Steckbrief, Fristen und Aufgaben je Person",
      "Kalender je Person mit Erinnerungen, Notizen per Sprache",
      "Suche nach Wörtern und Bedeutung, Workflow PDF eingebaut",
      "Offline im Browser, ohne Konto, Sicherung verschlüsselt"
    ],
    "besonders": "Jede Person der Familie hat ihren eigenen Kalender, ihre Fristen und ihren Steckbrief.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Meine-Familienakte/",
    "img": "https://lausiklauskn-png.github.io/Meine-Familienakte/icons/icon-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "PseudoDoc",
    "anchorId": "eigen-pseudodoc",
    "text": "Dateien prüfen, pseudonymisieren und sicher weitergeben: vor dem Öffnen, auf dem Weg zur KI und vor dem Teilen. Rein: prüft eine Datei oder Mail, bevor du sie öffnest, auf versteckten Text, Anweisungen an eine KI, Makros und getarnte Programme. Zur KI: Namen, Anschriften und Nummern mit Prüfziffer werden zu Platzhaltern, in Bildern deckst du Stellen schwarz ab, ein Klick auf ChatGPT, Claude oder Gemini, und die Antwort bekommt die echten Angaben zurück, geprüft auf erfundene Platzhalter und neue Kontonummern. Raus: entfernt vor dem Weitergeben Ort und Kamera aus Fotos, Autor aus Word und Dokument-Infos aus PDF, auf Wunsch pseudonymisiert. Alles auf dem Gerät, ohne Konto. KI, Datenschutz, Pseudonymisierung, DSGVO, Schwärzen, Metadaten.",
    "text_en": "Check files, pseudonymise and share safely: before opening, on the way to the AI and before sharing. In: checks a file or e-mail before you open it for hidden text, instructions to an AI, macros and disguised programs. To the AI: names, addresses and numbers with check digits become placeholders, you black out areas in images, one click to ChatGPT, Claude or Gemini, and the answer gets the real details back, checked for invented placeholders and new account numbers. Out: before sharing, removes location and camera data from photos, the author from Word files and document info from PDFs, pseudonymised on request. Everything on the device, with no account. AI, privacy, pseudonymisation, GDPR, redaction, metadata.",
    "vorstellung": [
      "Für alle, die Unterlagen mit einer KI besprechen oder weitergeben wollen, ohne ihre Daten herzugeben",
      "Rein: Datei oder Mail vor dem Öffnen prüfen",
      "Zur KI: Namen und Nummern werden zu Platzhaltern, Bilder schwarz abdecken",
      "Die Antwort bekommt die echten Angaben zurück und wird geprüft",
      "Raus: bereinigte Kopie ohne Ort, Autor und Dokument-Infos"
    ],
    "besonders": "Die KI sieht nur Platzhalter, und ihre Antwort kommt trotzdem mit den echten Namen zurück.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/PseudoDoc/app/",
    "img": "https://lausiklauskn-png.github.io/PseudoDoc/app/pseudodoc-512.png",
    "category": "Büro",
    "own": true
  },
  {
    "label": "Familienbüro",
    "anchorId": "eigen-familienbuero",
    "text": "Büropaket für zu Hause: Briefe, Tabellen und Folien öffnen, bearbeiten und speichern. Mit den Editoren von ONLYOFFICE, ganz auf dem Gerät, ohne Konto und ohne Server. PDF bearbeitbar öffnen, Diktieren per Spracheingabe, Workflow PDF zum Scannen und Ausfüllen dabei. Co-Pilot mit KI über den eigenen Schlüssel: verdeckt Namen und Anschriften, bevor etwas hinausgeht, und schlägt nur vor. Quelltext offen (AGPL). Textverarbeitung, Tabellenkalkulation, Präsentation, docx, xlsx, pptx, PDF.",
    "text_en": "An office suite for home: open, edit and save letters, spreadsheets and slides. With the ONLYOFFICE editors, entirely on the device, with no account and no server. Open PDFs as editable documents, dictate by voice, Workflow PDF for scanning and filling in included. An AI co-pilot using your own key: it hides names and addresses before anything leaves the device, and only makes suggestions. Open source (AGPL). Word processing, spreadsheets, presentations, docx, xlsx, pptx, PDF.",
    "vorstellung": [
      "Für alle, die Briefe, Tabellen und Folien zu Hause bearbeiten",
      "Öffnet und speichert docx, xlsx und pptx",
      "PDF bearbeitbar öffnen, Scannen mit Workflow PDF",
      "Diktieren per Spracheingabe",
      "Co-Pilot mit KI über den eigenen Schlüssel",
      "Auf dem Gerät, ohne Konto und ohne Server"
    ],
    "besonders": "Der Co-Pilot verdeckt Namen und Anschriften, bevor etwas zur KI geht, und ändert nichts ohne deinen Tipp.",
    "by": "@klaus",
    "url": "https://lausiklauskn-png.github.io/Familienbuero-Pro/",
    "img": "https://lausiklauskn-png.github.io/Familienbuero-Pro/icons/document-512.png",
    "category": "Büro",
    "own": true
  },
  // FP_LISTINGS_INSERT_HERE — freigabe.php fügt freigegebene Einträge hier ein
  // (davor, mit abschließendem Komma). Die Marke NICHT entfernen.
];
