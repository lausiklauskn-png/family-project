// Private Akte aufnehmen: dieselben erfundenen Muster-Daten wie im ersten Entwurf (akte-muster.cjs),
// danach die Einrichtung über die Oberfläche abschließen, damit die Leiste „Backup · Spracherkennung · KI-Schlüssel“ von selbst verschwindet.
// Aufruf der Reihe nach: node private-akte.mjs daten · schluss fertig · schluss lang · foto · video   (KLON_AKTE = Klon des Depots Private-Akte)
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync, mkdirSync, rmSync, copyFileSync, writeFileSync } from "node:fs";
import { extname, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const D = dirname(fileURLToPath(import.meta.url)), AUS = D + "/akte", PROF = AUS + "/profil", ROOT = resolve(process.env.KLON_AKTE || "../../../../Private-Akte"), PORT = 47613;
mkdirSync(AUS + "/muster", { recursive: true });
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".wasm": "application/wasm", ".ico": "image/x-icon" };
const srv = createServer((q, a) => { let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; const f = join(ROOT, p);
  if (!f.startsWith(ROOT) || !existsSync(f) || statSync(f).isDirectory() || /node_modules|\.git\//.test(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "content-type": TYP[extname(f)] || "application/octet-stream", "cache-control": "no-store" }); a.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, "127.0.0.1", r));
const URL0 = `http://127.0.0.1:${PORT}/`;
const docs = require("./akte-muster.cjs");
const start = async (opt = {}) => {
  const c = await chromium.launchPersistentContext(PROF, Object.assign({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "de-DE", timezoneId: "Europe/Berlin", isMobile: true, hasTouch: true, serviceWorkers: "block", acceptDownloads: true }, opt));
  const p = c.pages()[0] || await c.newPage();
  p.on("dialog", (d) => { console.log("DIALOG", d.type(), d.message().slice(0, 200)); d.accept().catch(() => {}); });
  p.on("pageerror", (e) => console.log("FEHLER", e.message.slice(0, 200)));
  return { c, p };
};
const heim = async (p) => { await p.goto(URL0, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2000); };
const vis = (p, s) => p.locator(s).filter({ visible: true });
const lage = async (p, n = 900) => { console.log(await p.evaluate((n) => document.body.innerText.slice(0, n).replace(/\n+/g, " | "), n));
  console.log("--- sichtbar:", await p.evaluate(() => [...document.querySelectorAll("[data-a]")].filter((e) => e.checkVisibility()).map((e) => e.dataset.a + "|" + (e.innerText || e.title || e.getAttribute("aria-label") || "").slice(0, 28).replace(/\n/g, " ")).filter((v, i, a) => a.indexOf(v) === i).join(" ; ").slice(0, 2500))); };
const was = process.argv[2];

if (was === "daten") {
  rmSync(PROF, { recursive: true, force: true });
  { const b = await chromium.launch(), p = await b.newPage();
    for (const d of docs) { await p.setContent(`<html><body style="font-family:sans-serif;padding:40px"><div style="color:#b00;font-size:28px;border:3px solid #b00;display:inline-block;padding:4px 14px;transform:rotate(-4deg)">MUSTER</div><h1>${d.titel}</h1><p style="font-size:15px;line-height:1.6">${d.text}</p><p style="color:#777">Erfundenes Musterdokument. Alle Namen, Nummern und Beträge sind frei erfunden.</p></body></html>`);
      await p.pdf({ path: AUS + "/muster/" + d.datei, format: "A4" }); }
    await b.close(); }
  const { c, p } = await start(); await heim(p);
  try {
    // Unterlagen hereinholen (Reihenfolge wie im ersten Entwurf)
    await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1500);
    const ord = [2, 5, ...docs.keys()].filter((v, i, a) => a.indexOf(v) === i);
    for (const i of ord) { const d = docs[i];
      await p.setInputFiles("#echt-datei", AUS + "/muster/" + d.datei);
      const f = p.locator('form[data-form="echt"]'); await f.waitFor({ timeout: 20000 });
      await f.locator("[name=titel]").fill(d.titel); await f.locator("[name=bereich]").fill(d.bereich); await f.locator("[name=datum]").fill(d.datum);
      for (const w of d.wer) { const cb = f.locator("label.wahlchip", { hasText: w }).locator("input"); if (await cb.count()) await cb.first().check(); else await f.locator("[name=zp_neu]").fill(w); }
      await f.locator("button[type=submit]").click(); await f.waitFor({ state: "detached", timeout: 60000 }); await p.waitForTimeout(1200);
      console.log("ok", d.titel); }
    // Portemonnaie einrichten und acht Posten
    await heim(p);
    await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500);
    await p.fill('[placeholder="z. B. 80"]', "80"); await p.fill('[placeholder="z. B. 1.200"]', "1200"); await p.click("text=Los geht’s"); await p.waitForTimeout(2000);
    await heim(p);
    const E = [["Gehalt Musterfirma", "2145,30", "2026-12-01", "k", "", "ein"], ["Miete Musterstraße 1", "990,00", "2026-12-03", "k", "wohnen", "aus"], ["Supermarkt Musterstadt", "64,80", "2026-12-05", "bar", "lebensmittel", "aus"], ["Autowerkstatt Muster", "268,40", "2026-12-10", "k", "auto", "aus"], ["Drogerie Muster", "23,45", "2026-12-12", "bar", "haushalt", "aus"], ["Musterversicherung Haftpflicht", "68,00", "2026-12-15", "k", "vertraege", "aus"], ["Restaurant Musterhof", "48,50", "2026-12-19", "bar", "freizeit", "aus"], ["Wochenmarkt Musterstadt", "31,20", "2026-12-22", "bar", "lebensmittel", "aus"]];
    await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500);
    await p.click('[data-a="pm-monat"] >> nth=0'); await p.waitForTimeout(800);
    for (const [t, b, am, wo, fach, art] of E) {
      if (!await p.locator("form[data-form=posten]").count()) await p.click('[data-a="hb-eintragen"]');
      const f = p.locator("form[data-form=posten]"); await f.waitFor();
      await f.locator("[name=t]").fill(t); await f.locator("[name=b]").fill(b); await f.locator("[name=am]").fill(am);
      await f.locator("[name=wo]").selectOption(wo === "k" ? { index: 1 } : "bar"); if (fach) await f.locator("[name=fach]").selectOption(fach);
      await f.locator(`button[value=${art}]`).click(); await p.waitForTimeout(1500); console.log("ok", t); }
    // Termine an den Unterlagen
    await heim(p);
    const T = [["Kfz-Versicherung Musterauto", "Beitrag Kfz-Versicherung zahlen", "2027-01-04", "", "deadline"], ["Zahnarzt Heil- und Kostenplan", "Zahnarzttermin Max", "2027-01-08", "10:00", "task"], ["Nebenkostenabrechnung 2025", "Nebenkosten nachzahlen", "2027-01-15", "", "deadline"], ["Privathaftpflicht Police", "Beitrag Haftpflicht fällig", "2027-02-01", "", "deadline"], ["TÜV-Bericht Musterauto", "Hauptuntersuchung Musterauto", "2027-02-12", "09:30", "task"]];
    if (!await vis(p, '[data-a="echt-auf"].ezeile').count()) { await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1500); }
    for (const [doc, t, tag, zeit, art] of T) {
      await p.locator('[data-a="echt-auf"]', { hasText: doc }).first().click(); await p.waitForTimeout(1200);
      await vis(p, '[data-a="echt-termin"]').first().click();
      const f = p.locator('form[data-form="termin-echt"]'); await f.waitFor({ timeout: 5000 });
      await f.locator("[name=titel]").fill(t); await f.locator("[name=tag]").fill(tag); if (zeit) await f.locator("[name=zeit]").fill(zeit); await f.locator("[name=art]").selectOption(art);
      await f.locator("button[type=submit]").click(); await p.waitForTimeout(2000); console.log("ok", t);
      const z = vis(p, '[data-a="zu"]'); if (await z.count()) { await z.first().click(); await p.waitForTimeout(600); } }
    await heim(p);
    if (await vis(p, '[data-a="echt-knoten"]').count()) { await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(800); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
    await p.screenshot({ path: AUS + "/d-start.png" }); await lage(p);
  } catch (e) { console.log("ABBRUCH", e.message.slice(0, 500)); await p.screenshot({ path: AUS + "/fehler.png" }); await lage(p); }
  await c.close();
}

if (was === "schluss") {   // Einrichtung über die Oberfläche abschließen
  const { c, p } = await start();
  await c.addInitScript(() => { window.showDirectoryPicker = async () => navigator.storage.getDirectory(); });
  await heim(p);
  try {
    console.log("Leiste vorher:", await p.evaluate(() => [...document.querySelectorAll("#einrichten .einr-k")].map((b) => b.textContent.trim() + ":" + b.dataset.stand + ":" + b.dataset.ziel).join(" , ")));
    const schritt = process.argv[3] || "alles";
    if (schritt === "fertig") {
      // Backup: die App verlangt einen Speicher-Ordner. Der Auswahl-Dialog des Systems lässt sich ohne Menschen nicht bedienen;
      // hier bekommt die App stattdessen einen Prüf-Ordner im Browser-Speicher. Alles Weitere macht die App selbst.
      await p.click('#einrichten .einr-k[data-id="backup"]'); await p.waitForTimeout(1200);
      const f = p.locator('form[data-form="export"]'); await f.locator("[name=p1]").fill("Muster-Passwort-2027"); await f.locator("[name=p2]").fill("Muster-Passwort-2027");
      await f.locator("button[type=submit]").click(); await p.waitForTimeout(9000);
      await p.screenshot({ path: AUS + "/s-backup2.png" }); await lage(p, 500);
      console.log("Fenster:", await p.evaluate(() => { const f = [...document.querySelectorAll(".fenster,dialog")].filter((e) => e.checkVisibility()); return f.map((e) => e.innerText.slice(0, 900)).join("\n=====\n"); }));
    }
    if (schritt === "lang") {
      // „KI-Schlüssel“ und „Auto-Backup“ braucht diese Beispiel-Akte nicht: langer Druck schaltet sie grau (so sieht es die App vor).
      for (const id of ["ki", "kopie"]) { const k = p.locator(`#einrichten .einr-k[data-id="${id}"]`); if (!await k.count()) { console.log("fehlt", id); continue; }
        if ((await k.getAttribute("data-stand")) !== "rot") { console.log(id, "ist schon", await k.getAttribute("data-stand")); continue; }
        const r = await p.evaluate((id) => { const e = document.querySelector(`#einrichten .einr-k[data-id="${id}"]`), l = e.closest(".einr"); l.style.scrollBehavior = "auto"; l.scrollLeft = 2000; const q = e.getBoundingClientRect(); return { x: q.x, y: q.y, width: q.width, height: q.height, roll: l.scrollLeft }; }, id); console.log(id, JSON.stringify(r)); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(750); await p.mouse.up(); await p.waitForTimeout(500);
        console.log("Leiste:", await p.evaluate(() => document.querySelector("#einrichten").innerText.replace(/\n+/g, " , "))); }
      await p.waitForTimeout(2600);
      console.log("Leiste danach:", JSON.stringify(await p.evaluate(() => document.querySelector("#einrichten").innerHTML.slice(0, 300))), await p.evaluate(() => localStorage.getItem("pa_einrichten_v1")));
      await p.evaluate(() => scrollTo(0, 0)); await p.mouse.move(200, 800); await p.waitForTimeout(500); await p.screenshot({ path: AUS + "/pa-1-start.png" });
    }
    if (schritt === "schau" || schritt === "alles") {
      await p.click('#einrichten .einr-k[data-id="backup"]'); await p.waitForTimeout(1500); await p.screenshot({ path: AUS + "/s-backup.png" }); await lage(p, 700);
      console.log("Fenster:", await p.evaluate(() => { const f = [...document.querySelectorAll("form,.fenster,dialog")].filter((e) => e.checkVisibility()); return f.map((e) => e.outerHTML.replace(/<svg[\s\S]*?<\/svg>/g, "").slice(0, 1800)).join("\n=====\n"); }));
    }
  } catch (e) { console.log("ABBRUCH", e.message.slice(0, 500)); await p.screenshot({ path: AUS + "/fehler.png" }); await lage(p); }
  await c.close();
}
if (was === "foto") {
  const { c, p } = await start(); await heim(p);
  if (await vis(p, '[data-a="echt-knoten"]').count()) { await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(800); await heim(p); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(900);
  console.log("Leiste:", JSON.stringify(await p.evaluate(() => document.querySelector("#einrichten").innerText)));
  await p.screenshot({ path: AUS + "/pa-1-start.png" }); await c.close();
}
if (was === "video") {   // derselbe Ablauf wie im ersten Entwurf: Suche tippen, Treffer antippen
  { const { c, p } = await start(); await heim(p); if (await vis(p, '[data-a="echt-knoten"]').count()) { await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(800); } await c.close(); }
  const dir = AUS + "/vidtmp"; rmSync(dir, { recursive: true, force: true });
  const t0 = Date.now(); const { c, p } = await start({ recordVideo: { dir, size: { width: 390, height: 844 } } }); const t = () => ((Date.now() - t0) / 1000).toFixed(2);
  await heim(p); await p.waitForTimeout(500);
  console.log("Leiste:", JSON.stringify(await p.evaluate(() => document.querySelector("#einrichten").innerText)));
  const start0 = +t(); console.log("bereit ab", start0);
  await p.waitForTimeout(1600);
  await p.tap("input[name=q]"); await p.waitForTimeout(700);
  await p.keyboard.type("Versicherung", { delay: 130 }); await p.waitForTimeout(1600); console.log("getippt", t());
  await p.locator("text=Kfz-Versicherung Musterauto").first().tap(); await p.waitForTimeout(3600); const ende = +t(); console.log("ende", ende);
  writeFileSync(AUS + "/vid-zeiten.json", JSON.stringify({ start: start0, ende }));
  const v = p.video(); await c.close(); const pth = await v.path(); copyFileSync(pth, AUS + "/pa-aufnahme-roh.webm"); console.log(pth, statSync(pth).size);
}
srv.close();
