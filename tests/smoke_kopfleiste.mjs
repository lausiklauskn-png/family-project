/* Wächter für die schmale Kopfleiste (Klaus 2026-10-06).
 *   node tests/smoke_kopfleiste.mjs
 *
 * Klaus: „Aktualisieren einfach das Wort raus. DE, EN kann man einfach nur die
 * Sprache, die aktuell ist, machen. Und dann geht oben das auf und dann kann man
 * wählen. … Steht kann man auch wegnehmen … Einfach nur ein Symbol."
 *
 * Gemessen wird bei 320 · 360 · 412 px, auf jeder Seite mit Kopfleiste
 * (gefunden, nicht gepflegt), und zwar das, was ein Mensch sieht:
 *   · höchstens drei Reihen in der Kopfleiste
 *   · nichts ragt aus dem Fenster
 *   · ↻ trägt kein sichtbares Wort mehr, der Sprachknopf nur die Sprache
 *   · mit und ohne JavaScript dieselbe Kopfhöhe (kein Sprung beim Laden)
 *   · die Auswahl geht auf, liegt im Fenster, verschiebt nichts, und die Wahl wirkt
 *
 * ⚠ Die Reihen-Zahl ist an Klaus' Satz gehängt, nicht an einen Messwert von heute:
 * vier Reihen waren der Befund, drei die Obergrenze.
 *
 * ⚠ TAFEL-EVOLUTION (Klaus 2026-11-28): seit dem Menü ☰ liegen ↻, Sprache,
 * Thema, Bewegung, ⬇ und die Mycel-Pille HINTER einem Knopf („dann rutscht das
 * schon wieder eine Zeile nach oben"). Die Obergrenze ist deshalb ZWEI Reihen,
 * die Knöpfe werden als Text gelesen (versteckt hat innerText keinen), und das
 * Menü bekommt eigene Zusicherungen: zu beim Laden, enthält alle Knöpfe, liegt
 * offen im Fenster, verschiebt nichts, ein Tipp daneben schließt es.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let pw;
try { pw = await import(process.env.PW_CORE || "playwright-core"); }
catch (e) { console.log("⊘ nicht lauffähig: playwright-core fehlt"); process.exit(2); }
const chromium = pw.chromium || (pw.default && pw.default.chromium);
const exe = process.env.PW_CHROMIUM || "/opt/pw-browsers/chromium-1194/chrome-linux/chrome";
if (!fs.existsSync(exe)) { console.log("⊘ nicht lauffähig: Chromium fehlt"); process.exit(2); }

const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const fp = path.join(ROOT, p);
  if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": MIME[path.extname(fp)] || "application/octet-stream" });
  fs.createReadStream(fp).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;

let pass = 0, fail = 0;
const ok = (c, m, d) => { if (c) { pass++; console.log("  ✓", m); } else { fail++; console.log("  ✗", m + (d ? " — " + d : "")); } };

/* Seiten: jede HTML-Datei mit dem Sprachknopf. Gefunden, nicht gepflegt. */
const SEITEN = [];
for (const d of [".", "werkzeuge"]) for (const f of fs.readdirSync(path.join(ROOT, d)))
  if (f.endsWith(".html")) { const rel = d === "." ? f : d + "/" + f;
    if (/id="langBtn"/.test(fs.readFileSync(path.join(ROOT, rel), "utf8"))) SEITEN.push(rel); }
ok(SEITEN.length >= 10, "Seiten mit Kopfleiste gefunden", String(SEITEN.length));

const BREITEN = [320, 360, 412];
const messe = () => {
  const h = document.querySelector("header"); if (!h) return { fehlt: true };
  /* Gezählt werden die Reihen der LEISTE, ohne die Marke darüber — so hat Klaus gezählt:
     auf seinem Handy (360 px) standen die Knöpfe in vier Reihen, „≈ Steht" allein in der vierten. */
  const items = [...document.querySelectorAll("nav.top > *")]
    .filter((e) => e && e.getClientRects().length && e.getBoundingClientRect().width > 0);
  const tops = [];
  for (const e of items) { const r = e.getBoundingClientRect(); const m = r.top + r.height / 2;
    if (!tops.some((t) => Math.abs(t - m) < r.height / 2)) tops.push(m); }
  const W = innerWidth;
  const raus = [document.querySelector(".brand"), ...items].filter((e) => e).filter((e) => { const r = e.getBoundingClientRect(); return r.right > W + 0.5 || r.left < -0.5; })
    .map((e) => e.id || e.className || e.tagName);
  const rl = document.getElementById("fpReload"), lb = document.getElementById("langBtn");
  return { fehlt: false, reihen: tops.length, raus, quer: document.documentElement.scrollWidth > W,
    kopf: Math.round(h.getBoundingClientRect().height),
    reloadText: rl ? rl.textContent.trim() : null, langText: lb ? lb.textContent.trim() : null,
    menue: (() => { const m = document.getElementById("kopfMenue"); if (!m) return null;
      const t = m.querySelector(".kopf-menue-teil");
      const drin = (id) => !!(document.getElementById(id) && t.contains(document.getElementById(id)));
      /* ⚠ checkVisibility, nicht die Höhe: ein zugeklapptes <details> behält in
         Chrome sein Layout (content-visibility), die Höhe ist dort NICHT null. */
      return { zu: !m.open && !t.checkVisibility(),
        knoepfe: ["fpReload", "langBtn", "themeBtn"].every(drin)
          && (!document.getElementById("bgPauseBtn") || drin("bgPauseBtn"))
          && (!document.getElementById("install-platz") || drin("install-platz")),
        mycel: !!t.querySelector("[data-sbkim-mycel-platz]"),
        neben: (() => { const d = document.getElementById("fp-dock"); if (!d) return true;
          const a = d.getBoundingClientRect(), b = m.querySelector("summary").getBoundingClientRect();
          return Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2) < 20 && b.left >= a.right - 1; })() }; })() };
};

const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
try {
  for (const w of BREITEN) {
    console.log(`\n═══ ${w} px ═══`);
    const mit = await browser.newContext({ viewport: { width: w, height: 760 } });
    const ohne = await browser.newContext({ viewport: { width: w, height: 760 }, javaScriptEnabled: false });
    const pm = await mit.newPage(), po = await ohne.newPage();
    for (const s of SEITEN) {
      await pm.goto(`${base}/${s}`, { waitUntil: "load" }); await pm.waitForTimeout(400);
      await po.goto(`${base}/${s}`, { waitUntil: "load" });
      const a = await pm.evaluate(messe), b = await po.evaluate(messe);
      if (a.fehlt) { ok(false, `${s}: Kopfleiste da`); continue; }
      ok(a.reihen <= 2, `${s}: höchstens ZWEI Reihen in der Kopfleiste (seit dem Menü)`, `${a.reihen} Reihen`);
      ok(!!a.menue, `${s}: die Kopfleiste trägt das Menü ☰`);
      if (a.menue) {
        ok(a.menue.zu, `${s}: das Menü ist beim Laden zu`);
        ok(a.menue.knoepfe, `${s}: ↻, Sprache, Thema, Bewegung und ⬇ liegen IM Menü`);
        ok(a.menue.mycel, `${s}: die Mycel-Pille hat ihren Platz im Menü`);
        ok(a.menue.neben, `${s}: das Menü steht neben dem Siegel (rechts der Lampen, gleiche Höhe)`);
      }
      ok(!a.raus.length && !a.quer, `${s}: nichts ragt aus dem Fenster`, JSON.stringify(a.raus) + (a.quer ? " quer" : ""));
      ok(a.reloadText !== null && !/[A-Za-zÄÖÜäöü]/.test(a.reloadText), `${s}: der Aktualisieren-Knopf zeigt nur das Zeichen`, JSON.stringify(a.reloadText));
      ok(a.langText === "EN" && b.langText === "EN", `${s}: der Sprachknopf zeigt das ZIEL (EN), mit und ohne JavaScript`, JSON.stringify([a.langText, b.langText]));
      ok(Math.abs(a.kopf - b.kopf) <= 1, `${s}: mit und ohne JavaScript gleich hoch (kein Sprung)`, `${b.kopf} → ${a.kopf} px`);
    }
    // Sprach- und Themen-Knopf, auf der Startseite.
    await pm.goto(`${base}/index.html`, { waitUntil: "load" }); await pm.waitForTimeout(400);
    await pm.evaluate(() => { try { localStorage.removeItem("fp_lang_wahl"); localStorage.removeItem("fp_lang"); } catch (e) {} });
    await pm.reload({ waitUntil: "load" }); await pm.waitForTimeout(400);
    const kopf0 = await pm.evaluate(() => Math.round(document.querySelector("header").getBoundingClientRect().height));
    await pm.click("#kopfMenue > summary"); await pm.waitForTimeout(150);
    const mo = await pm.evaluate(() => { const t = document.querySelector("#kopfMenue .kopf-menue-teil").getBoundingClientRect();
      const sicht = ["fpReload", "langBtn", "themeBtn", "bgPauseBtn"].every((id) => { const e = document.getElementById(id); return e && e.checkVisibility(); });
      return { drin: t.left >= 0 && t.right <= innerWidth && t.top >= 0 && t.bottom <= innerHeight, sicht,
        kopf: Math.round(document.querySelector("header").getBoundingClientRect().height) }; });
    ok(mo.sicht, "ein Tipp auf ☰ zeigt ↻, Sprache, Thema und Bewegung");
    ok(mo.drin, "das offene Menü liegt ganz im Fenster");
    ok(mo.kopf === kopf0, "das offene Menü verschiebt die Kopfleiste nicht", `${kopf0} → ${mo.kopf}`);
    /* ⚠ TAFEL-EVOLUTION (Klaus 2026-12-10): „Was ich beim Klicken auf einen
     * Knopf erwarte, muss auf dem Knopf stehen – nicht, was gerade ist."
     * Bei zwei Sprachen trägt der Knopf das ZIEL und schaltet sofort; die
     * Auswahl (2026-10-06) gibt es erst ab drei Sprachen. */
    const v = await pm.evaluate(() => ({ lang: document.documentElement.lang,
      txt: document.getElementById("langBtn").innerText.trim(),
      popup: document.getElementById("langBtn").hasAttribute("aria-haspopup"),
      thema: document.getElementById("themeName").textContent.trim(), name: document.getElementById("langBtn").getAttribute("aria-label") || "" }));
    ok(v.lang === "de" && v.txt === "EN", "der Sprachknopf zeigt das ZIEL: Deutsch aktiv → EN", JSON.stringify(v));
    ok(!v.popup, "bei zwei Sprachen verspricht er keine Auswahl (kein aria-haspopup)");
    ok(v.name.startsWith("EN") && /Englisch/.test(v.name), "der Vorlese-Name sagt das Ziel (auf Englisch umschalten)", v.name);
    ok(v.thema === "Neon", "der Themen-Knopf zeigt das NÄCHSTE Thema: Dunkel aktiv → Neon", v.thema);
    await pm.click("#langBtn"); await pm.waitForTimeout(150);
    const n = await pm.evaluate(() => ({ lang: document.documentElement.lang, txt: document.getElementById("langBtn").innerText.trim(),
      menu: !!document.getElementById("langMenu"), wahl: localStorage.getItem("fp_lang_wahl") }));
    ok(n.lang === "en" && n.txt === "DE", "ein Tipp schaltet auf EN, danach zeigt der Knopf DE (das neue Ziel)", JSON.stringify(n));
    ok(!n.menu, "ein Tipp öffnet keine Auswahl, er schaltet");
    ok(n.wahl === "1", "die Wahl ist als ausdrückliche Wahl gemerkt");
    const kopf1 = await pm.evaluate(() => Math.round(document.querySelector("header").getBoundingClientRect().height));
    ok(kopf1 === kopf0, "der Wechsel verschiebt die Kopfleiste nicht", `${kopf0} → ${kopf1}`);
    const thVor = await pm.evaluate(() => document.getElementById("themeName").textContent.trim());
    await pm.click("#themeBtn"); await pm.waitForTimeout(150);
    const th = await pm.evaluate(() => ({ bg: getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(),
      txt: document.getElementById("themeName").textContent.trim() }));
    ok(thVor === "Neon" && th.bg === "#08081a" && th.txt === "Light", "ein Tipp auf »Neon« schaltet auf Neon, danach steht das nächste da (Light)", JSON.stringify({ thVor, ...th }));
    await pm.evaluate(() => { try { localStorage.removeItem("fp_theme"); } catch (e) {} });
    await pm.mouse.click(5, 700); await pm.waitForTimeout(100);
    ok(await pm.evaluate(() => !document.getElementById("kopfMenue").open), "ein Tipp daneben schließt das Menü");
    await mit.close(); await ohne.close();
  }
} catch (e) { fail++; console.log("  ✗ die Probe ist unterwegs gestolpert —", e.message); }
await browser.close(); server.close();
console.log(`\n${pass} grün, ${fail} rot`);
process.exit(fail ? 1 : 0);
