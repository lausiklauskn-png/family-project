// Ring mischen: misst, welche Kacheln einander ähnlich sehen, und sucht eine Reihenfolge, in der Ähnliche weit auseinander stehen.
// Aufruf: node werkzeug/ring-mischen.mjs   → schreibt werkzeug/ring-kacheln.png (alle Kacheln) und nennt die neue Reihenfolge.
// Die Reihenfolge selbst steht in js/film.js (REIHE); dieses Skript schlägt sie nur vor und prüft sie.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const W = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".mp4": "video/mp4", ".wav": "audio/wav" };
const srv = createServer((q, a) => { let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; const f = join(W, p);
  if (!f.startsWith(W) || !existsSync(f) || statSync(f).isDirectory()) { a.writeHead(404); return a.end(); } a.writeHead(200, { "content-type": TYP[extname(f)] || "application/octet-stream" }); a.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForFunction(() => window.FILM_APPS && document.querySelectorAll("#hTiles .tile").length > 0, null, { timeout: 60000 });
const Z = 96, SP = 7;
const namen = await p.evaluate(([Z, SP]) => { const g = document.createElement("div"); g.id = "probe"; g.style.cssText = `position:fixed;left:0;top:0;z-index:2147483647;background:#101018;display:grid;grid-template-columns:repeat(${SP},${Z}px);grid-auto-rows:${Z}px`;
  for (const t of document.querySelectorAll("#hTiles .tile")) { const c = t.cloneNode(true); c.style.cssText = `width:${Z - 8}px;height:${Z - 8}px;margin:4px;border-radius:18px;opacity:1;overflow:hidden;position:relative`; g.appendChild(c); }
  document.body.appendChild(g); return window.FILM_APPS; }, [Z, SP]);
await p.waitForTimeout(800);
const zeilen = Math.ceil(namen.length / SP);
writeFileSync(join(W, "werkzeug/ring-kacheln.png"), await p.screenshot({ clip: { x: 0, y: 0, width: SP * Z, height: zeilen * Z } }));
// Merkmale je Kachel: 6×6 Farbfelder, im Browser gerechnet (Canvas)
const merk = await p.evaluate(async ([Z, SP, n, url]) => { const img = new Image(); img.src = url; await img.decode(); const c = document.createElement("canvas"); c.width = 6; c.height = 6; const x = c.getContext("2d", { willReadFrequently: true }); const aus = [];
  for (let i = 0; i < n; i++) { x.clearRect(0, 0, 6, 6); x.drawImage(img, (i % SP) * Z + 8, Math.floor(i / SP) * Z + 8, Z - 16, Z - 16, 0, 0, 6, 6); aus.push([...x.getImageData(0, 0, 6, 6).data].filter((_, k) => k % 4 !== 3)); } return aus; },
  [Z, SP, namen.length, "data:image/png;base64," + readFileSync(join(W, "werkzeug/ring-kacheln.png")).toString("base64")]);
await b.close(); srv.close();
const n = namen.length, abst = (a, c) => Math.sqrt(a.reduce((s, v, k) => s + (v - c[k]) ** 2, 0) / a.length);
const D = namen.map((_, i) => namen.map((_, j) => abst(merk[i], merk[j])));
// Familien, die unabhängig vom Bild nicht nebeneinander stehen sollen
const FAM = [[/perfect-skin/], [/tresor/], [/workfloh|workflow|werbetechnik/], [/bookledger/], [/rezeptbuch/], [/akte|familienbuero/], [/kim/], [/sage|mycel|sbkim/], [/pruefer/]];
const fam = namen.map((x) => FAM.findIndex((f) => f[0].test(x)));
const aehn = (i, j) => Math.max(0, 1 - D[i][j] / 60) + (fam[i] >= 0 && fam[i] === fam[j] ? 1 : 0);   // 0 = verschieden, 1 = gleiches Bild, +1 = gleiche Familie
const kreis = (a, c) => { const d = Math.abs(a - c); return Math.min(d, n - d); };
// Kosten: fast gleiche Bilder (Abstand unter 15) sollen mindestens 12 Plätze auseinander stehen, damit sie nie zugleich vorn sind; sonst zählt Ähnlichkeit durch Abstand².
const kosten = (ord) => { const ort = []; ord.forEach((k, pos) => { ort[k] = pos; }); let s = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = kreis(ort[i], ort[j]);
  if (D[i][j] < 15) s += d < 12 ? 50 : 6 / d; else { const a = aehn(i, j); if (a > 0.25) s += a / d ** 2; } } return s; };
const paare = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) paare.push([D[i][j], namen[i], namen[j]]); paare.sort((a, c) => a[0] - c[0]);
console.log("ähnlichste Paare (Abstand der Bilder, 0 = gleich):"); paare.slice(0, 10).forEach(([d, a, c]) => console.log("  ", d.toFixed(1), a, "·", c));
const jetzt = namen.map((_, i) => i); console.log("Kosten der heutigen Reihenfolge:", kosten(jetzt).toFixed(3));
// Suche: zufälliges Tauschen, bessere Reihenfolgen bleiben (fester Zufall, damit das Ergebnis gleich bleibt)
let z = 20270101; const rnd = () => (z = (z * 1664525 + 1013904223) >>> 0) / 2 ** 32;
let best = jetzt.slice(), kb = kosten(best), ord = best.slice(), ko = kb;
for (let it = 0; it < 200000; it++) { const a = Math.floor(rnd() * n), c = Math.floor(rnd() * n); if (a === c) continue; [ord[a], ord[c]] = [ord[c], ord[a]]; const k = kosten(ord), T = 0.02 * (1 - it / 200000);
  if (k < ko || rnd() < Math.exp((ko - k) / Math.max(T, 1e-6))) { ko = k; if (k < kb) { kb = k; best = ord.slice(); } } else [ord[a], ord[c]] = [ord[c], ord[a]]; }
// Perfect Skin Beauty hat direkt vor dem Ring ihren eigenen Auftritt: der Ring wird so gedreht, dass sie hinten steht (Platz 33 von 41)
const psb = namen.findIndex((x) => /perfect-skin-beauty/.test(x)), dreh = (33 - best.indexOf(psb) + n) % n, fertig = best.map((_, pos) => best[(pos - dreh + n) % n]);
console.log("Kosten der neuen Reihenfolge:", kosten(fertig).toFixed(3));
const ort = []; fertig.forEach((k, pos) => { ort[k] = pos; });
const zeig = (re) => namen.map((x, i) => [x, ort[i]]).filter(([x]) => re.test(x)).map(([x, o]) => x.replace(/^m\/(markt|eigen)-/, "") + "@" + o).join("  ");
FAM.forEach((f) => console.log("  ", zeig(f[0])));
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (D[i][j] < 15) console.log("  fast gleiches Bild:", namen[i], "@" + ort[i], "·", namen[j], "@" + ort[j], "→", kreis(ort[i], ort[j]), "Plätze");
let eng = 1e9, wer = ""; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (aehn(i, j) > 0.5 && kreis(ort[i], ort[j]) < eng) { eng = kreis(ort[i], ort[j]); wer = namen[i] + " · " + namen[j]; }
console.log("kleinster Abstand zwischen zwei Ähnlichen:", eng, "Plätze (", wer, ")");
console.log("REIHE=" + JSON.stringify(fertig.map((k) => namen[k])));
