// Ton des Werbevideos: Musik (ein fertiges Stück, austauschbar) + Geräusche (geraeusche.mjs) → assets/ton.wav (48 kHz, Stereo, 16 Bit).
// Das Bild ist stumm; kodieren.sh legt diese Datei unter das Bild.
//
// Aufruf:  node geraeusche.mjs && node werkzeug/ton.mjs [Musikdatei]
// Die Musik liegt NICHT im Depot (extern/ steht in .gitignore). Herkunft und Maße des Stücks: README.
//
// Ein anderes Stück einsetzen = die Datei in STUECK tauschen (oder als Argument mitgeben). Die übrigen Zahlen beschreiben das Stück:
// wo einer seiner Abschnitte beginnt und welche Filmzeit er treffen soll, und was herausgeschnitten wird, damit sein Schluss aufs Filmende fällt.
// Zurück zur eigenen Musik (musik.mjs, aufgehoben für den Rücktausch) = die eine Zeile  const MUSIK = STUECK  auf EIGENE stellen
// und vorher  node musik.mjs  aufrufen. Die eigene Musik trägt ihre Geräusche schon in sich und ist auf den Film geschrieben.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const hier = path.dirname(new URL(import.meta.url).pathname), wurzel = path.join(hier, "..");
const STUECK = {
  datei: process.argv[2] || process.env.MUSIK || path.join(wurzel, "extern/musik.mp3"),   // das Stück, das Klaus am 01.01.2027 ausgesucht hat (liegt nicht im Depot)
  // Gemessen am Stück (128 Schläge je Minute, wie der Film; Abschnitte von 8 Takten = 15 s, Harmoniefolge 4 Takte):
  eins: 21.414,                 // hier beginnt im Stück der Abschnitt mit vollem Schlag (s); die Abschnitte davor und danach liegen 15 s auseinander
  aufFilm: 26.25,               // … und auf diese Filmzeit wird er gelegt (erste Haupt-App). Damit fallen die Abschnitte auch auf 11,25 (Truhe), 71,25, 101,25 („40 PLUS“), 131,25, 146,25, 161,25, 176,25 (Schluss).
  schnitt: [178.914, 186.414],  // 4 Takte des Stücks, die herausgenommen werden: so fällt sein Schlussakkord auf 183,75 s und klingt bis zum Filmende aus
  pegel: 1.0,                   // Lautstärke der Musik vor der Summe (1 = wie geliefert)
  geraeusche: 1.0,              // Lautstärke der Geräusch-Spur dazu
  fahrten: true,                // Tiefpass- und Pegelfahrten (unter Wasser, vor der Tür, …) und der Hall am Schluss
};
const EIGENE = { datei: path.join(wurzel, "assets/music.wav"), eins: 0, aufFilm: 0, schnitt: null, pegel: 1.0, geraeusche: 0, fahrten: false };   // die eigene Musik aus musik.mjs (mit ihren Geräuschen)
const MUSIK = STUECK;           // ← der Tausch der Musik ist diese eine Zeile: STUECK oder EIGENE
const GERAEUSCHE = { datei: path.join(wurzel, "assets/geraeusche.wav"), pegel: MUSIK.geraeusche };
const ZIEL = process.env.TON_ZIEL || path.join(wurzel, "assets/ton.wav"), LAUTHEIT = -15.0;   // Ziel der Summe in LUFS (kodieren.sh nimmt noch 1 dB weg)
const SR = 48000, DUR = 187.5, N = Math.round(SR * DUR);

if (!fs.existsSync(MUSIK.datei)) { console.error("Musikdatei fehlt: " + MUSIK.datei + "\nSie liegt nicht im Depot; Herkunft siehe README. Aufruf: node werkzeug/ton.mjs <Datei>"); process.exit(1); }
if (GERAEUSCHE.pegel && !fs.existsSync(GERAEUSCHE.datei)) { console.error("Geräusch-Spur fehlt: erst  node geraeusche.mjs  aufrufen"); process.exit(1); }

/** beliebige Tondatei als Stereo-Gleitkomma bei 48 kHz lesen (über ffmpeg) */
function lies(datei) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", datei, "-f", "f32le", "-ar", String(SR), "-ac", "2", "-"], { maxBuffer: 1 << 30 });
  if (r.status !== 0) { console.error(String(r.stderr)); process.exit(1); }
  const f = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength >> 2);
  return { n: f.length >> 1, f };
}
const M = lies(MUSIK.datei), G = GERAEUSCHE.pegel ? lies(GERAEUSCHE.datei) : { n: 0, f: new Float32Array(0) };
const versatz = MUSIK.aufFilm - MUSIK.eins, schnittFilm = MUSIK.schnitt ? MUSIK.schnitt[0] + versatz : Infinity, sprung = MUSIK.schnitt ? MUSIK.schnitt[1] - MUSIK.schnitt[0] : 0;
console.log(`Musik: ${(M.n / SR).toFixed(2)} s · Versatz ${versatz.toFixed(3)} s · Schnitt bei Filmzeit ${schnittFilm.toFixed(3)} s (${sprung.toFixed(3)} s heraus) · Ende des Stücks bei ${(M.n / SR + versatz - sprung).toFixed(2)} s`);

// ── Verlauf: Stützstellen [Filmzeit, Wert]; dazwischen wird gerade (Pegel in dB) bzw. in Tonhöhe (Grenzfrequenz) gefahren ──
const OFFEN = 20000;
const FILTER = [   // Tiefpass über der Musik: „unter Wasser“, vor der Tür, vor dem zweiten Schlag. Sonst offen.
  [92.9, OFFEN], [93.75, 620], [97.5, 760], [100.9, 2600], [101.2, 9000], [101.25, OFFEN],     // Wasser (Perfect Skin Beauty), schwarzes Loch, dann „40 PLUS“
  [127.3, OFFEN], [127.8, 1000], [130.4, 1700], [131.2, 9000], [131.25, OFFEN],                // Schlüssel und Tür, dann ins Licht
  [167.75, OFFEN], [168.1, 1300], [168.6, 2200], [168.74, OFFEN],                              // ein Takt Luft vor „Finden. Entdecken. Anbieten.“
];
const PEGEL = [    // Lautstärke der Musik in dB
  [0, 8], [10.3, 8], [11.25, 0],                                // der leise Anfang des Stücks (bis zu seinem ersten Schlag) wird angehoben: er schwillt unter Kosmos und Logo an
  [48.3, 0], [49.2, -2], [70.6, -2], [71.25, 0],                // Mikrofon-Geschichte: etwas leiser, damit man die Tipp-Töne hört
  [92.9, 0], [93.75, -2.5], [100.9, -1.5], [101.25, 0],         // unter Wasser
];
const fahr = (liste, t, log) => {
  if (t <= liste[0][0]) return liste[0][1];
  for (let i = 1; i < liste.length; i++) if (t < liste[i][0]) { const [t0, a] = liste[i - 1], [t1, b] = liste[i], k = (t - t0) / (t1 - t0); return log ? a * Math.pow(b / a, k) : a + (b - a) * k; }
  return liste[liste.length - 1][1];
};
class TP { // Tiefpass 2. Ordnung (zwei hintereinander = 24 dB je Oktave)
  constructor() { this.a = 0; this.b = 0; }
  set(c) { const g = Math.tan((Math.PI * Math.min(c, SR * 0.45)) / SR), k = 1 / 0.707; this.k = k; this.a1 = 1 / (1 + g * (g + k)); this.a2 = g * this.a1; this.a3 = g * this.a2; }
  tick(x) { const v3 = x - this.b, v1 = this.a1 * this.a + this.a2 * v3, v2 = this.b + this.a2 * this.a + this.a3 * v3; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; return v2; }
}
const holMusik = (c, m) => { // Abtastwert des Stücks zur Musikzeit m (s), zwischen zwei Werten gemittelt
  const p = m * SR, i = Math.floor(p), k = p - i; if (i < 0 || i + 1 >= M.n) return 0; return M.f[2 * i + c] * (1 - k) + M.f[2 * (i + 1) + c] * k;
};

// ── Musik auf die Filmzeit legen, schneiden, fahren ──
const aus = [new Float32Array(N), new Float32Array(N)], hallEin = [new Float32Array(N), new Float32Array(N)];
const tp = [[new TP(), new TP()], [new TP(), new TP()]], BLENDE = 0.012;   // Blende am Schnitt: 12 ms davor und danach
let fc = OFFEN, gain = 1, nass = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  if (i % 32 === 0) {
    fc = MUSIK.fahrten ? fahr(FILTER, t, true) : OFFEN; gain = Math.pow(10, (MUSIK.fahrten ? fahr(PEGEL, t, false) : 0) / 20) * MUSIK.pegel;
    nass = fc >= OFFEN * 0.98 ? 0 : fc <= 8000 ? 1 : 1 - Math.log(fc / 8000) / Math.log(OFFEN * 0.98 / 8000);   // über 8 kHz blendet der Filter aus
    for (const k of tp) for (const f of k) f.set(Math.min(fc, 18000));
  }
  const d = t - schnittFilm, w = d <= -BLENDE ? 0 : d >= BLENDE ? 1 : 0.5 + 0.5 * Math.sin((Math.PI / 2) * (d / BLENDE));   // 0 = vor dem Schnitt, 1 = danach
  const halle = !MUSIK.fahrten || t < schnittFilm - 0.03 ? 0 : Math.min(1, (t - (schnittFilm - 0.03)) / 0.06) * 0.9;   // nur der Schlussakkord bekommt Hall, damit er bis zum Filmende ausklingt
  for (let c = 0; c < 2; c++) {
    let x = 0;
    if (w < 1) x += holMusik(c, t - versatz) * Math.cos((w * Math.PI) / 2);
    if (w > 0) x += holMusik(c, t - versatz + sprung) * Math.sin((w * Math.PI) / 2);
    const y = tp[c][1].tick(tp[c][0].tick(x));
    const s = (x * (1 - nass) + y * nass) * gain;
    aus[c][i] = s; hallEin[c][i] = s * halle;
  }
}
// Hall nur für den Schluss (ab dem Schlussakkord)
if (MUSIK.fahrten && isFinite(schnittFilm)) { const a = Math.round((schnittFilm - 0.1) * SR), sc = SR / 44100, combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617].map((x) => Math.round(x * sc)), aps = [556, 441, 341, 225].map((x) => Math.round(x * sc)), spread = Math.round(23 * sc), room = 0.965, damp = 0.25;
  for (const [ch, off] of [[0, 0], [1, spread]]) {
    const cb = combs.map((l) => ({ b: new Float32Array(l + off), i: 0, st: 0 })), ab = aps.map((l) => ({ b: new Float32Array(l + off), i: 0 }));
    for (let i = a; i < N; i++) {
      const x = (hallEin[0][i] + hallEin[1][i]) * 0.015; let s = 0;
      for (const c of cb) { const y = c.b[c.i]; c.st = y * (1 - damp) + c.st * damp; c.b[c.i] = x + c.st * room; if (++c.i >= c.b.length) c.i = 0; s += y; }
      for (const q of ab) { const bo = q.b[q.i]; const y = -s + bo; q.b[q.i] = s + bo * 0.5; if (++q.i >= q.b.length) q.i = 0; s = y; }
      aus[ch][i] += s * 4.0;
    }
  }
}
// ── Geräusche dazu, am Ende ausblenden, als Gleitkomma-Datei ablegen ──
const roh = ZIEL.replace(/\.wav$/, "") + "-roh.wav", ende = Math.round((DUR - 1.0) * SR);
const buf = Buffer.alloc(44 + N * 8);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 8, 4); buf.write("WAVE", 8); buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(3, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 8, 28); buf.writeUInt16LE(8, 32); buf.writeUInt16LE(32, 34); buf.write("data", 36); buf.writeUInt32LE(N * 8, 40);
for (let i = 0; i < N; i++) {
  const f = i < ende ? 1 : Math.pow(Math.cos(((i - ende) / (N - ende)) * Math.PI / 2), 2), fi = Math.min(1, i / (SR * 0.02));
  for (let c = 0; c < 2; c++) buf.writeFloatLE((aus[c][i] + (i < G.n ? G.f[2 * i + c] : 0) * GERAEUSCHE.pegel) * 0.6 * f * fi, 44 + i * 8 + c * 4);
}
fs.writeFileSync(roh, buf);
// ── Lautheit messen und auf das Ziel bringen (mit Begrenzer), als 16 Bit ablegen ──
const mess = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", roh, "-af", "ebur128", "-f", "null", "-"], { maxBuffer: 1 << 28 });
const I = parseFloat((String(mess.stderr).match(/Integrated loudness:\s*I:\s*(-?[\d.]+) LUFS/) || [])[1]);
if (!isFinite(I)) { console.error("Lautheit nicht messbar"); process.exit(1); }
const dB = LAUTHEIT - I;
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", roh, "-af", `volume=${dB.toFixed(2)}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled`, "-ar", String(SR), "-c:a", "pcm_s16le", ZIEL]);
if (r.status !== 0) { console.error(String(r.stderr)); process.exit(1); }
fs.unlinkSync(roh);
console.log(`${path.relative(wurzel, ZIEL)} geschrieben · Summe war ${I.toFixed(1)} LUFS, um ${dB.toFixed(2)} dB auf ${LAUTHEIT} LUFS gebracht`);
