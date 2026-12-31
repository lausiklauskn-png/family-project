/* DAS ZEICHEN IM REITER: jede Detailseite trägt das ihrer App.
 *
 *   node tests/smoke_app_zeichen.mjs            mit Netz: jedes Bild wird geholt
 *   node tests/smoke_app_zeichen.mjs --ohne-netz
 *
 * Geprüft wird die FERTIGE Seite, nicht der Bauplan. Antwortet eine Adresse mit
 * einem Fehler, ist das rot; ist sie von hier aus gar nicht zu erreichen, ist sie
 * UNGEPRÜFT, und das steht dann da.
 * Diese Datei liegt gleich in pwa-toolpoint und family-project. */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { EIGENES, zeichenAdresse, zeichenZeilen } from "../tools/lib/zeichen.mjs";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
let gruen = 0, rot = 0, offen = 0;
const ok = (b, was, dazu = "") => { b ? gruen++ : rot++; if (!b || !dazu) console.log(`  ${b ? "✓" : "✗ ROT:"} ${was}${dazu ? " — " + dazu : ""}`); };

const w = {};
new Function("window", readFileSync(join(WURZEL, "assets/config/listings.js"), "utf8"))(w);
const karten = w.PT_LISTINGS || w.FP_LISTINGS || [];
const klar = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&amp;/g, "&");
const zeichen = (html, art) => [...html.matchAll(new RegExp(`<link rel="${art}"[^>]*?href="([^"]*)"`, "g"))].map((m) => klar(m[1]));
const seite = (id) => { const f = join(WURZEL, "apps", id, "index.html"); return existsSync(f) ? readFileSync(f, "utf8") : null; };

/* ── 1 · Jede Seite trägt genau ein Zeichen, und es ist das ihrer App ── */
const uebersicht = zeichen(readFileSync(join(WURZEL, "apps/index.html"), "utf8"), "icon");
ok(uebersicht.length === 1 && (/^data:image/.test(uebersicht[0]) || /^\.\.\/assets\/icon-/.test(uebersicht[0])), "Die Übersicht trägt das Zeichen des Marktplatzes");
const falsch = [], bilder = new Map();
let geprueft = 0;
for (const e of karten) {
  const html = seite(String(e.anchorId));
  if (!html) continue;                       /* Wartung oder rote Ampel: keine Seite */
  geprueft++;
  const soll = zeichenAdresse(e), im = zeichen(html, "icon"), am = zeichen(html, "apple-touch-icon");
  if (!soll) { if (im.length !== 1 || /^https:/.test(im[0])) falsch.push(e.anchorId); continue; }
  if (im.length !== 1 || am.length !== 1 || im[0] !== soll || am[0] !== soll) falsch.push(`${e.anchorId}: ${im.join() || "keins"}`);
  bilder.set(soll, e.anchorId);
}
ok(geprueft > 20, `${geprueft} Detailseiten angesehen`);
ok(!falsch.length, "Jede Seite trägt genau ein Zeichen, das ihrer App", falsch.join("; "));
ok(Object.keys(EIGENES).every((id) => karten.some((e) => e.anchorId === id)), "Jede Ausnahme gehört zu einer Karte, die es gibt");

/* ── 2 · Ohne eigenes Bild bleibt das Zeichen des Marktplatzes ── */
ok(zeichenZeilen({ anchorId: "x" }, "MARKT") === "MARKT" && zeichenZeilen({ anchorId: "x", img: " " }, "MARKT") === "MARKT" && zeichenZeilen(null, "MARKT") === "MARKT",
  "Eine Karte ohne eigenes Bild behält das Zeichen des Marktplatzes");
ok(zeichenAdresse({ img: "assets/a.png" }) === "../../assets/a.png" && zeichenAdresse({ img: "https://a.de/b.png" }) === "https://a.de/b.png", "Ein Bild im Marktplatz selbst wird von der Seite aus gefunden");
ok(!/"><script/.test(zeichenZeilen({ img: 'https://a.de/"><script>' }, "")), "Eine Adresse kann nicht aus der Zeile ausbrechen");

/* ── 3 · Jedes Bild lädt und ist quadratisch ── */
function mass(b) {
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
    const art = b.toString("latin1", 12, 16);
    if (art === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (art === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (art === "VP8L") { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >>> 14) & 0x3fff)]; }
  }
  if (/<svg[\s>]/.test(b.toString("utf8", 0, 600))) return [1, 1];
  return null;
}
const netz = !process.argv.includes("--ohne-netz");
await Promise.all([...bilder].map(async ([adresse, id]) => {
  let b = null;
  if (!/^https:/.test(adresse)) {
    const f = join(WURZEL, "apps", id, adresse);
    if (!existsSync(f)) return ok(false, `${id}: das Bild fehlt`, adresse);
    b = readFileSync(f);
  } else {
    if (!netz) { offen++; return; }
    let r;
    try { r = await fetch(adresse, { signal: AbortSignal.timeout(20000) }); if (r.ok) b = Buffer.from(await r.arrayBuffer()); }
    catch { offen++; console.log(`  ⊘ ${id}: von hier aus nicht zu erreichen, ungeprüft — ${adresse}`); return; }
    if (!r.ok) return ok(false, `${id}: das Bild lädt nicht`, `${r.status} ${adresse}`);
  }
  const m = b.length > 30 ? mass(b) : null;
  ok(!!m && m[0] === m[1], `${id}: ein quadratisches Bild`, `${m ? m.join(" × ") : "kein Bild"} ${adresse}`);
}));

console.log(`\nZeichen im Reiter: ${gruen} grün, ${rot} ROT, ${offen} ungeprüft`);
process.exit(rot ? 1 : 0);
