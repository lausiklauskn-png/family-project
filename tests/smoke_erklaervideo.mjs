/* Das Erklärvideo der Video-Seite auf Detailseite, Karte und im Marktplatz Spezial (Klaus 2027-01-01).
 *   node tests/smoke_erklaervideo.mjs
 * Byte-gleich in pwa-toolpoint und family-project. Die Video-Seite ist im Browser-Teil gestellt; ob eine Kennung
 * dort wirklich steht, prüft `node tests/smoke_erklaervideo.mjs --netz` an der echten videos.json. */
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";
import { videoVon, videoAbschnitt, videoKopf, VIDEO_SEITE } from "../tools/lib/erklaervideo.mjs";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const lies = (p) => readFileSync(join(WURZEL, p), "utf8");
let rot = 0, gruen = 0;
const ok = (c, m) => { if (c) { gruen++; console.log("  ✓", m); } else { rot++; console.log("  ✗", m); } };

console.log("── Das Feld video ──");
const E = (video) => ({ label: "Probe", video });
ok(videoVon(E({ id: "probe-video", dauer: "1:00" })).poster === VIDEO_SEITE + "videos/probe-video/vorschau.jpg", "ohne poster kommt das Vorschaubild der Video-Seite");
ok(videoVon(E({ id: "probe-entwurf" })) === null && videoVon(E({ id: "probe-entwurf-480p" })) === null, "eine Entwurf-Kennung wird verworfen");
ok(videoVon(E({ id: "probe", kurz: { id: "kurz-entwurf" } })).kurz === null, "auch als Kurzfassung");
ok(videoVon(E({ id: 'x"><script>' })) === null && videoVon(E({ quer: "javascript:alert(1)" })) === null && videoVon(E("x")) === null, "eine unsaubere Angabe fällt weg");
const alt = videoAbschnitt(E({ quer: "https://a.invalid/q.mp4", hoch: "https://a.invalid/h.mp4", poster: "https://a.invalid/p.jpg", dauer: "3:39" })).join("\n");
ok(/<video[^>]*preload="none"[^>]*poster="https:\/\/a\.invalid\/p\.jpg"/.test(alt) && alt.includes('<source src="https://a.invalid/h.mp4" type="video/mp4" media="(orientation: portrait)">') && alt.includes('src="https://a.invalid/q.mp4"'),
   "die alte Form (mp4) geht weiter: lädt erst auf Tipp, mit Bild, hochkant die Hochformat-Fassung");
ok(videoAbschnitt(E(undefined)).length === 0 && videoKopf(E(undefined), 1) === "", "ohne Video kein Abschnitt, kein Stil, kein Skript");

console.log("── Die echten Einträge ──");
const w = {}; new Function("window", lies("assets/config/listings.js"))(w);
const liste = Object.values(w).find(Array.isArray) || [];
const mit = liste.filter((e) => videoVon(e) && videoVon(e).id);
ok(mit.length > 0, "es gibt Einträge mit einem Video der Video-Seite");
ok(!/"id": "[^"]*entwurf/.test(lies("assets/config/listings.js")) && !/id: "[^"]*entwurf/.test(lies("assets/config/spezial.js")), "nirgends ist ein Entwurf eingetragen");
for (const e of mit) {
  const p = `apps/${e.anchorId}/index.html`, h = existsSync(join(WURZEL, p)) ? lies(p) : "";
  ok(h.includes(`abspielen.html?id=${e.video.id}"`) && h.includes("assets/video-rahmen.js"), `${e.anchorId}: die gebaute Seite trägt das Video`);
  ok(!e.video.zeigt || h.includes(`>${e.video.zeigt}</span>`), `${e.anchorId}: sie sagt, welche App zu sehen ist`);
}

if (process.argv.includes("--netz")) {
  console.log("── Die echte Video-Seite ──");
  const s = {}; new Function("window", lies("assets/config/spezial.js"))(s);
  const ids = new Set();
  for (const v of [...mit.map((e) => e.video), ...s.SPEZIAL.apps.map((a) => a.video).filter(Boolean)]) { ids.add(v.id); if (v.kurz) ids.add(v.kurz.id); }
  const da = JSON.parse(await (await fetch(VIDEO_SEITE + "videos.json", { cache: "no-store" })).text()).videos;
  for (const id of ids) ok(da.some((x) => x.id === id), `${id} steht in videos.json`);
}

console.log("── Im Browser ──");
let chromium = null;
for (const wo of [import.meta.url, "/opt/node-tools/"]) for (const n of ["playwright-core", "playwright"]) if (!chromium) try { chromium = createRequire(wo)(n).chromium; } catch { /* nächster */ }
const pfad = [process.env.PW_CHROMIUM, "/opt/pw-browsers/chromium"].find((p) => p && existsSync(p));
let b = null;
if (chromium) try { b = await chromium.launch(pfad ? { executablePath: pfad } : {}); } catch (x) { console.log("  (" + String(x.message).split("\n")[0] + ")"); }
if (!b) console.log("  ⊘ kein Browser da: dieser Teil ist NICHT gemessen");
else {
  const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
  const srv = createServer((q, r) => {
    let p = join(WURZEL, decodeURIComponent(q.url.split("?")[0])); if (p.endsWith("/")) p += "index.html";
    try { const d = readFileSync(p); r.writeHead(200, { "Content-Type": TYP[extname(p)] || "application/octet-stream" }); r.end(d); } catch { r.writeHead(404); r.end(); }
  });
  await new Promise((f) => srv.listen(0, "127.0.0.1", f));
  const basis = `http://127.0.0.1:${srv.address().port}/`, e = mit[0], seite = `${basis}apps/${e.anchorId}/`;
  const auf = async (width, js = true) => {
    const c = await b.newContext({ viewport: { width, height: 760 }, javaScriptEnabled: js, serviceWorkers: "block" }), p = await c.newPage(), geholt = [];
    await c.route((u) => !u.href.startsWith(basis), (r) => {
      const u = r.request().url(); if (u.startsWith(VIDEO_SEITE)) geholt.push(u.slice(VIDEO_SEITE.length));
      return /abspielen\.html/.test(u) ? r.fulfill({ contentType: "text/html", body: "<p id=ab-meldung>gestellt</p>" }) : r.fulfill({ status: 404, body: "" });
    });
    await p.goto(seite); await p.locator("#video").scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    return { c, p, geholt };
  };
  for (const breite of [360, 1280]) {
    const { c, p, geholt } = await auf(breite);
    ok(geholt.every((u) => /vorschau\.jpg$/.test(u)), `${breite} px: vor dem Tipp kommt höchstens das Vorschaubild (${geholt.join(", ")})`);
    const k = await p.locator(".vt-tafel").boundingBox(), s = await p.locator(".vt-start").boundingBox();
    ok(k && Math.abs(k.width / k.height - 16 / 9) < 0.03 && s && s.width >= 60, `${breite} px: Tafel 16:9 mit großem ▶, auch ohne Bild`);
    await p.locator(".vt-tafel").click();
    await p.locator("#video iframe").waitFor();
    await p.waitForTimeout(200);
    ok(geholt.some((u) => u === `abspielen.html?id=${e.video.id}&rahmen=1&start=1`), `${breite} px: ein Tipp holt den Abspieler in den Rahmen`);
    ok(c.pages().length === 1, `${breite} px: dabei geht kein neues Fenster auf`);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${breite} px: nichts ragt seitlich hinaus`);
    if (e.video.kurz) {
      await p.locator(`a[data-video-rahmen="${e.video.kurz.id}"]`).click(); await p.waitForTimeout(300);
      ok(await p.locator("#video iframe").count() === 1 && (await p.locator("#video iframe").getAttribute("src")).includes(e.video.kurz.id), `${breite} px: die Kurzfassung ersetzt das Video im selben Rahmen`);
    }
    await c.close();
  }
  const o = await auf(360, false);
  ok(await o.p.locator(".vt-tafel").getAttribute("href") === `${VIDEO_SEITE}abspielen.html?id=${e.video.id}`, "ohne Skript führt derselbe Tipp als Link auf die Video-Seite");
  await o.c.close();

  const sp = await b.newContext({ serviceWorkers: "block" }), p = await sp.newPage();
  await sp.route((u) => !u.href.startsWith(basis), (r) => r.fulfill({ status: 404, body: "" }));
  await p.goto(basis + "markt-spezial.html"); await p.locator('[data-sp-app="workflow-pdf-pro"]').waitFor();
  ok(await p.locator('[data-sp-app="workflow-pdf-pro"] .sp-video a').count() === 2, "Marktplatz Spezial: Workflow PDF Pro trägt Erklärvideo und Kurzfassung");
  ok(await p.locator(".sp-video").count() === await p.evaluate(() => window.SPEZIAL.apps.filter((a) => a.video && document.querySelector('[data-sp-app="' + a.id + '"]')).length), "… und sonst nur, wer ein Video hat (Karten mit „bald“ stehen hier nicht: kein Server)");
  await sp.close(); await b.close(); srv.close();
}
console.log(`\n${gruen} grün · ${rot} ROT`);
process.exit(rot ? 1 : 0);
