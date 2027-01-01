// Fügt die Quelltexte (js/*.js, js/*.mjs) in eine Seite zusammen: index.html ist die Quelle, bau/index.html das Ergebnis für das Rendern.
// Grund: das Render-Werkzeug (HyperFrames 0.8.111) fährt die Zeitachse nur dann richtig, wenn Skripte und Anmeldung in der Seite selbst stehen.
// Aufruf: node werkzeug/zusammenbauen.mjs [Zielordner]   (ohne Ziel: ./bau)
import fs from "node:fs";
import path from "node:path";
const hier = path.dirname(new URL(import.meta.url).pathname), wurzel = path.join(hier, "..");
const lies = (p) => fs.readFileSync(path.join(wurzel, p), "utf8");
let s = lies("index.html");
const wasser = lies("js/wasser.mjs").replace("import * as THREE from 'three';\n", "");
const fx = lies("js/fx.mjs").replace("import { baueGl2 } from './wasser.mjs';\n", "").replace(/(import \{ OutputPass \}[^\n]*\n)/, `$1/* ---- js/wasser.mjs ---- */\n${wasser.replace(/^export function /m, "function ")}\n/* ---- js/fx.mjs ---- */\n`);
const ers = (alt, neu) => { if (!s.includes(alt)) throw new Error("fehlt in index.html: " + alt); s = s.replace(alt, () => neu); };
ers('<script type="module" src="./js/fx.mjs"></script>', `<script type="module">\n${fx}</script>`);
ers('<script src="./js/mikro.js"></script>\n<script src="./js/apps.js"></script>\n<script src="./js/film.js"></script>\n<script>window.__timelines = window.__timelines || {}; window.__timelines["main"] = window.FILM_ZEITACHSE;</script>',
  `<script>\n${lies("js/mikro.js")}\n${lies("js/apps.js")}\n${lies("js/film.js").replace("window.FILM_ZEITACHSE=master;", 'window.__timelines["main"]=master;')}</script>`);
// Ziel: ein Ordner neben den Quellen (Vorgabe ./bau) mit index.html; assets/ und vendor/ werden verknüpft, nicht kopiert.
const ziel = path.resolve(process.argv[2] || path.join(wurzel, "bau"));
fs.mkdirSync(ziel, { recursive: true });
fs.writeFileSync(path.join(ziel, "index.html"), s);
for (const o of ["assets", "vendor"]) { const l = path.join(ziel, o); try { fs.lstatSync(l); } catch { fs.symlinkSync(path.join(wurzel, o), l, "dir"); } }
for (const d of ["hyperframes.json", "meta.json", "package.json"]) fs.copyFileSync(path.join(wurzel, d), path.join(ziel, d));
console.log("geschrieben:", path.join(ziel, "index.html"), (s.length / 1024).toFixed(0) + " KB");
