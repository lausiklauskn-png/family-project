// Notizblock 1.0.3: ein (erfundenes) Prospekt als PDF aufs Notizblatt legen und markieren. Das ist eine echte Funktion der App
// (Datei aufs Blatt, „Markieren“ mit Leuchtstift und Stift). Der Laden „Mustermarkt“ und seine Preise sind erfunden.
import { chromium } from "./pw.mjs";
import { serve } from "./server.mjs";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const ZIEL = "prospekt"; mkdirSync(ZIEL, { recursive: true });
// dieselben kleinen Zeichnungen wie im Film (js/mikro.js)
const mik = readFileSync(new URL("../../js/mikro.js", import.meta.url), "utf8");
const O = (0, eval)("(" + mik.slice(mik.indexOf("const O = {") + 10, mik.indexOf("};", mik.indexOf("const O = {")) + 1).replace(/\/\/[^\n]*\n/, "\n") + ")");
const A = [["mandarine", "Mandarinen", "Netz 1 kg", "1,99"], ["kaffee", "Kaffee", "500 g", "4,49"], ["brot", "Landbrot", "750 g", "1,89"], ["butter", "Butter", "250 g", "1,69"], ["eier", "Eier", "10 Stück", "2,19"], ["glas", "Konfitüre", "450 g", "1,59"]];
const html = `<!doctype html><html lang="de"><meta charset="utf-8"><style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#fffdf5;color:#1f2937;width:794px;height:1123px;position:relative}
.kopf{background:#166534;color:#fff;padding:26px 44px;display:flex;align-items:baseline;gap:18px}.kopf h1{margin:0;font-size:50px;letter-spacing:-.5px}.kopf span{font-size:20px;opacity:.9}
.muster{background:#fde68a;color:#422006;font-weight:700;text-align:center;padding:8px;font-size:17px}
h2{margin:26px 44px 2px;font-size:40px;color:#b91c1c;letter-spacing:-.5px}.unter{margin:0 44px 14px;font-size:19px;color:#7c6f57}
.g{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:0 44px}
.a{background:#fff;border:2px solid #eadfca;border-radius:20px;height:250px;position:relative;overflow:hidden}
.a svg{position:absolute;left:18px;top:14px;width:200px;height:138px}.a b{position:absolute;left:22px;top:158px;font-size:31px}.a i{position:absolute;left:22px;top:200px;font-size:19px;color:#6b7280;font-style:normal}
.a em{position:absolute;right:16px;bottom:16px;background:#dc2626;color:#fff;font-size:40px;font-weight:800;font-style:normal;padding:6px 16px;border-radius:14px;transform:rotate(-4deg)}
.fuss{position:absolute;left:44px;right:44px;bottom:22px;font-size:15px;color:#7c6f57}
</style><div class="kopf"><h1>Mustermarkt</h1><span>Prospekt · Beispielwoche</span></div>
<div class="muster">MUSTER · erfundenes Prospekt · erfundene Preise · kein echter Laden</div>
<h2>Fürs Frühstück</h2><p class="unter">Angebote der Woche · gültig bis Samstag</p>
<div class="g">${A.map(([o, n, e, p]) => `<div class="a" data-n="${n}"><svg viewBox="0 0 128 88">${O[o]}</svg><b>${n}</b><i>${e}</i><em>${p}</em></div>`).join("")}</div>
<p class="fuss">Den Mustermarkt gibt es nicht. Dieses Blatt ist ein erfundenes Beispiel für ein Werbevideo.</p></html>`;
writeFileSync(`${ZIEL}/prospekt.html`, html);
const b = await chromium.launch();
{ const p = await b.newPage({ viewport: { width: 794, height: 1123 } }); await p.setContent(html); await p.pdf({ path: `${ZIEL}/mustermarkt-prospekt.pdf`, format: "A4", printBackground: true }); await p.screenshot({ path: `${ZIEL}/mustermarkt-prospekt.png` });
  var ORT = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll(".a")].flatMap((a) => [["b", a.querySelector("b")], ["em", a.querySelector("em")], ["i", a.querySelector("i")]].map(([k, e]) => { const r = e.getBoundingClientRect(); return [a.dataset.n + "." + k, [r.left / 794, r.top / 1123, r.right / 794, r.bottom / 1123]]; }))));
  await p.close(); }
console.log("Orte:", JSON.stringify(ORT["Mandarinen.b"]), JSON.stringify(ORT["Kaffee.em"]));
const KLON = process.env.KLON_NOTIZBLOCK || "../../../../Notizblock";   // Klon des Depots Notizblock
const { basis, ende } = await serve(KLON);
const c = await b.newContext({ viewport: { width: 340, height: 736 }, locale: "de-DE", timezoneId: "Europe/Berlin", deviceScaleFactor: 2, hasTouch: true, isMobile: true });
await c.addInitScript(() => { if (localStorage.getItem("nb_internet") === null) localStorage.setItem("nb_internet", "an"); });
const p = await c.newPage(); p.on("pageerror", (e) => console.log("FEHLER", e.message));
await p.goto(basis); await p.waitForFunction(() => window.__nb, null, { timeout: 30000 }); await p.waitForTimeout(800);
const bild = async (n) => { await p.mouse.move(2, 400); await p.evaluate(() => document.activeElement?.blur()); await p.waitForTimeout(600); await p.screenshot({ path: `${ZIEL}/${n}.png` }); console.log("Bild", n); };
await p.evaluate(() => __nb.buehne.geh("blatt")); await p.waitForTimeout(500);
await p.setInputFiles("#blattdatei", `${ZIEL}/mustermarkt-prospekt.pdf`); await p.waitForTimeout(7000);
console.log("Blatt:", await p.evaluate(() => JSON.stringify(__nb.Z.blaetter.map((x) => ({ st: (x.st || []).map((s) => s.a + ":" + (s.t || s.n || "").slice(0, 20)), mk: (x.mk || []).length })))));
console.log("Knöpfe:", await p.evaluate(() => [...document.querySelectorAll("[data-a]")].filter((e) => e.offsetParent).map((e) => e.dataset.a + (e.dataset.w ? ":" + e.dataset.w : "") + (e.dataset.f ? ":" + e.dataset.f : "")).filter((v, i, a) => a.indexOf(v) === i).join(" ")));
await bild("a-prospekt-offen");
await p.click("[data-a=markieren]"); await p.waitForSelector(".mkf"); await p.waitForTimeout(400);
console.log("Markier-Knöpfe:", await p.evaluate(() => [...document.querySelectorAll("[data-a^=mk]")].filter((e) => e.offsetParent).map((e) => e.dataset.a + "|" + (e.dataset.w || e.dataset.f || e.dataset.d || "") + "|" + (e.getAttribute("aria-label") || "")).join(" , ")));
const r = await p.locator(".mkf").first().boundingBox(); console.log("mkf", JSON.stringify(r));
const zug = async (pts) => { await p.mouse.move(r.x + r.width * pts[0][0], r.y + r.height * pts[0][1]); await p.mouse.down(); for (const [x, y] of pts.slice(1)) { await p.mouse.move(r.x + r.width * x, r.y + r.height * y); await p.waitForTimeout(15); } await p.mouse.up(); await p.waitForTimeout(400); };
const lin = (x1, y1, x2, y2) => Array.from({ length: 13 }, (_, i) => [x1 + (x2 - x1) * i / 12, y1 + (y2 - y1) * i / 12]);
const mitte = (k) => { const [a, b2, c2, d] = ORT[k]; return lin(a + .004, (b2 + d) / 2, c2 - .004, (b2 + d) / 2); };
await p.click("[data-a=mkwerk][data-w=m]"); await p.waitForTimeout(300);
await zug(mitte("Mandarinen.b"));
await p.click('[data-a=mkfarbe][data-f="Grün"]'); await zug(mitte("Kaffee.b"));
await p.click("[data-a=mkwerk][data-w=z]"); await p.waitForTimeout(300);
await p.click('[data-a=mkfarbe][data-f="#c62828"]');
{ const [a, b2, c2, d] = ORT["Mandarinen.em"], mx = (a + c2) / 2, my = (b2 + d) / 2, rx = (c2 - a) / 2 + .025, ry = (d - b2) / 2 + .016; await zug(Array.from({ length: 41 }, (_, i) => [mx + rx * Math.cos(i / 40 * 6.6 + 2.2), my + ry * Math.sin(i / 40 * 6.6 + 2.2)])); }
console.log("Markierungen:", await p.evaluate(() => JSON.stringify(__nb.Z.blaetter.find((x) => (x.mk || []).length)?.mk.map((m) => m.a + ":" + (m.f || "") + ":" + (m.r?.[0]?.text || "")))));
await bild("b-markieren-werkzeuge");
await p.click("[data-a=mkfertig]"); await bild("c-markiert");
// Seitenleiste einklappen wie in den anderen Bildern
await p.click("#griff"); await p.waitForTimeout(400); console.log("Leiste:", await p.evaluate(() => document.querySelector("#sg")?.dataset.stand));
await bild("nb-prospekt-markiert");
await b.close(); ende();
