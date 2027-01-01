// Notizblock 1.0.3 (Depot-Stand = veröffentlichte Fassung), nur erfundene Beispiel-Daten.
import { chromium } from "./pw.mjs";
import { serve } from "./server.mjs";
const DPR = +(process.argv[2] || 2), ZIEL = process.argv[3] || "out";
const KLON = process.env.KLON_NOTIZBLOCK || "../../../../Notizblock";   // Klon des Depots Notizblock (Stand der veröffentlichten Fassung)
const { basis, ende } = await serve(KLON);
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 340, height: 736 }, locale: "de-DE", timezoneId: "Europe/Berlin", deviceScaleFactor: DPR, hasTouch: true, isMobile: true });
await c.addInitScript(() => { if (localStorage.getItem("nb_internet") === null) localStorage.setItem("nb_internet", "an"); });
const p = await c.newPage();
p.on("pageerror", (e) => console.log("FEHLER", e.message));
await p.goto(basis); await p.waitForFunction(() => window.__nb, null, { timeout: 30000 });
const sag = async (s, ans = "") => { const a = await p.evaluate(([s, ans]) => __nb.verarbeite(s, ans), [s, ans]); console.log(JSON.stringify(s), "→", JSON.stringify(a)); return a; };
const bild = async (name, opt = {}) => { await p.waitForTimeout(450); await p.screenshot({ path: `${ZIEL}/${name}.png`, ...opt }); };
const geh = (z) => p.evaluate((z) => { __nb.buehne.geh(z); }, z);
// Beispiel-Daten über die Wege der App selbst
for (const s of ["Idee: Gartenbank neu streichen", "Geschenk für Oma besorgen", "Paketnummer nachsehen", "Erinnere mich morgen um 9 Uhr, Erika anzurufen", "Termin am Dienstag um 18 Uhr Elternabend", "Termin am 12. Januar um 15 Uhr Friseur", "Tagebuch: heute am See gewesen",
  "1800 Euro Gehalt bekommen", "49,20 Euro im Supermarkt ausgegeben", "45 Euro getankt", "18 Euro beim Italiener ausgegeben"]) await sag(s);
await sag("Neue Einkaufsliste für Mustermarkt"); await p.evaluate(() => { __nb.S.laden = "Mustermarkt"; });
for (const s of ["Butter, zehn Eier und ein Brot", "Tomaten, Äpfel und drei Küchenrollen", "Hake Butter ab"]) await sag(s, "einkauf");
await sag("fertig");
await geh("einkauf"); await p.waitForTimeout(300); await p.click("#griff"); await p.waitForTimeout(300); console.log("Leiste:", await p.evaluate(() => document.querySelector("#sg").dataset.stand));
await geh("start"); await bild("nb-start-vorher");
await geh("kalender"); await bild("nb-kalender-vorher");
await geh("einkauf"); await bild("nb-einkauf-vorher"); await bild("nb-einkauf-vorher-lang", { fullPage: true });
// Die Geschichte: drei gesprochene Sätze
const a1 = await sag("Termin am Freitag um 14 Uhr Zahnarzt");
await p.evaluate(() => { __nb.S.laden = "Mustermarkt"; }); const a2 = await sag("zwei Netze Mandarinen und Kaffee", "einkauf"); await sag("fertig");
const a3 = await sag("12,50 Euro beim Bäcker ausgegeben");
console.log("ANTWORTEN", JSON.stringify({ a1, a2, a3 }));
for (const [n, z] of [["nb-start", "start"], ["nb-notizen", "notizen"], ["nb-kalender", "kalender"], ["nb-einkauf", "einkauf"], ["nb-geld", "geld"], ["nb-blatt", "blatt"], ["nb-einstellungen", "einstellungen"]]) { await geh(z); await bild(n); }
await geh("einkauf"); await bild("nb-einkauf-lang", { fullPage: true }); await p.evaluate(() => scrollTo(0, 268)); await bild("nb-einkauf-gerollt"); console.log("Zeilen:", await p.evaluate(() => JSON.stringify([...document.querySelectorAll("*")].filter((x)=>x.children.length===0&&/^(Mandarinen|Kaffee)$/.test(x.textContent.trim())&&x.getBoundingClientRect().height>0).map((e)=>{ const r=e.getBoundingClientRect(); return [e.textContent.trim(), Math.round(r.top), Math.round(r.height)]; })))); await p.evaluate(() => scrollTo(0, 0));
// Kalender: den 8. antippen, dann steht der Tag in der Liste
await geh("kalender"); await p.waitForTimeout(300);
const tag = await p.evaluate(() => { const z = [...document.querySelectorAll("button, td, [data-tag], [data-a]")].filter((x) => /2027-01-08/.test(x.outerHTML.slice(0, 300))); return z.map((x) => x.outerHTML.slice(0, 160)); });
console.log("Tag 8:", tag.slice(0, 3));
await p.evaluate(() => { const z = [...document.querySelectorAll("[data-tag='2027-01-08'], [data-d='2027-01-08'], [data-iso='2027-01-08']")][0] || [...document.querySelectorAll("button, td")].find((x) => /2027-01-08/.test(x.outerHTML.slice(0, 300))); z?.click(); });
await bild("nb-kalender-tag"); await p.evaluate(() => scrollTo(0, 232)); await bild("nb-kalender-gerollt"); console.log("Zahnarzt-Kasten:", await p.evaluate(() => { const e=[...document.querySelectorAll("*")].filter((x)=>x.children.length===0&&x.textContent.trim()==="Zahnarzt"&&x.getBoundingClientRect().height>0).pop(); const k=e.closest("li,article,.zeile,.kzeile,div[class]"); const r=(k||e).getBoundingClientRect(); return JSON.stringify([r.left,r.top,r.width,r.height,(k||e).className]); })); await p.evaluate(() => scrollTo(0, 0)); await bild("nb-kalender-tag-lang", { fullPage: true });
await p.evaluate(() => { const e = [...document.querySelectorAll("strong, b, .mitte, span, div")].filter((x) => x.children.length === 0 && x.textContent.trim() === "Zahnarzt" && x.getBoundingClientRect().height > 0).pop(); if (e) { const r = e.getBoundingClientRect(); scrollBy(0, r.top - 420); } });
await bild("nb-kalender-liste");
// Notizblatt mit Markierungen (nach tools/markieren-bilder.mjs des Depots, ohne Ladennamen)
await p.evaluate(() => {
  const t = "Zuerst das Wasser abstellen und die Leitung entleeren. Danach Holzbretter für das Dach messen und im Baumarkt kaufen, dazu Schrauben und eine Rolle Dachpappe.\nAm Samstag dichten wir die Fenster ab, bitte warme Sachen mitbringen.", s = (a) => [t.indexOf(a), t.indexOf(a) + a.length], m = (id, a, f, x, n) => { const [von, bis] = s(x); return { id, a, f, st: "s", von, bis, ...(n ? { n } : {}) }; }, bogen = [], haken = [34, 70, 38, 76, 48, 60]; for (let i = 0; i <= 60; i++) bogen.push(+(66 + 13 * Math.cos(i / 9.4)).toFixed(1), +(62 + 8 * Math.sin(i / 9.4)).toFixed(1));
  __nb.Z.blaetter = [{ id: "b", neu: 1, geaendert: 1, st: [{ id: "k", a: "t", x: 7, y: 6, b: 86, t: "Laube winterfest machen" }, { id: "s", a: "t", x: 7, y: 14, b: 86, t }, { id: "z", a: "t", x: 58, y: 42.6, b: 30, t: "Leiter!" }], mk: [m("1", "m", "Gelb", "Wasser abstellen", "Haupthahn im Keller"), m("2", "m", "Grün", "Holzbretter für das Dach"), m("3", "u", "Rosa", "Schrauben und eine Rolle Dachpappe"), m("4", "m", "Blau", "Samstag"), { id: "5", a: "z", f: "#c62828", d: 0.8, p: bogen }, { id: "6", a: "z", f: "#15803d", d: 1.7, p: haken }, { id: "7", a: "n", f: "Orange", x: 25, y: 66, n: "Schlüssel liegt bei Oma" }] }]; __nb.S.blatt = "b"; __nb.buehne.geh("blatt");
});
await p.waitForTimeout(600); await bild("nb-blatt");
await p.evaluate(() => scrollTo(0, 0));
// Sprechfenster in der App (durchsichtig)
await geh("start"); await p.evaluate(() => { __nb.sprechFenster({ gleich: false }); }); await p.waitForTimeout(300);
await p.fill("#stext", "Termin am Freitag um 14 Uhr Zahnarzt"); await bild("nb-sprechen");
// derselbe Satz Stück für Stück, wie er beim Sprechen erscheint (für den freien Blick im Film)
for (const [i, t] of ["", "Termin am", "Termin am Freitag", "Termin am Freitag um 14 Uhr", "Termin am Freitag um 14 Uhr Zahnarzt"].entries()) { await p.fill("#stext", t); await bild(`nb-sprechen-${i}`); }
console.log("DOM Sprechfenster:", await p.evaluate(() => document.querySelector(".fenster")?.className + " | " + document.querySelector(".fenster h2")?.textContent));
console.log("Ansichten:", await p.evaluate(() => JSON.stringify(Object.keys(__nb.Z)).slice(0, 400)));
await p.keyboard.press("Escape"); await geh("start"); await bild("nb-start"); await bild("nb-start-lang", { fullPage: true });
for (const sel of ["[data-a=ktag][data-tag='2027-01-08']"]) console.log(sel);
await b.close(); ende();
