// Geräusch-Spur für das Family-Projekt-Werbevideo 2027, Fassung 2 (187,5 s). Nur Wisch- und Übergangsgeräusche, leise gehalten:
// Rauschen (Wisch, Anlauf, rückwärts), ein tiefer Schlag an den großen Übergängen, der Scanner-Wisch der zwei Prüfer, Blasen und Tipp-Töne.
// Keine Musik, keine Glocken: die Musik ist ein eigenes Stück und wird in werkzeug/ton.mjs dazugemischt.
// Rein synthetisch, deterministisch (fester Zufalls-Startwert), keine fremden Klänge.
// Aufruf: node geraeusche.mjs  → assets/geraeusche.wav (48 kHz, Stereo, 16 Bit, fester Pegel: nicht auf die Spitze gezogen)
import fs from "node:fs";

const SR = 48000, DUR = 187.5, N = SR * DUR;
const BPM = 128, BEAT = 60 / BPM, BAR = BEAT * 4;

const bus = () => [new Float32Array(N), new Float32Array(N)];
const FX = bus(), VERB = bus();

let seed = 0x5eed1234;
function rnd() { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const noise = () => rnd() * 2 - 1;
const si = (t) => Math.round(t * SR);
const panL = (p) => Math.cos(((p + 1) * Math.PI) / 4), panR = (p) => Math.sin(((p + 1) * Math.PI) / 4);
function put(b, i, l, r) { if (i >= 0 && i < N) { b[0][i] += l; b[1][i] += r; } }
const TAU = Math.PI * 2;

class SVF {
  constructor() { this.a = 0; this.b = 0; this.set(1000, 0.7); }
  set(c, q) { c = Math.min(Math.max(c, 10), SR * 0.45); const g = Math.tan((Math.PI * c) / SR); this.k = 1 / q; this.a1 = 1 / (1 + g * (g + this.k)); this.a2 = g * this.a1; this.a3 = g * this.a2; }
  tick(x) { const v3 = x - this.b; const v1 = this.a1 * this.a + this.a2 * v3; const v2 = this.b + this.a2 * this.a + this.a3 * v3; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; this.lp = v2; this.bp = v1; this.hp = x - this.k * v1 - v2; return v2; }
}

// ── Bausteine ───────────────────────────────────────────────
function riser(t0, t1, g = 0.28) { // Anlauf: Rauschen, das heller und lauter wird
  const i0 = si(t0), n = si(t1 - t0), f = new SVF(); let ph = 0;
  for (let i = 0; i < n; i++) {
    const x = i / n; if (i % 32 === 0) f.set(300 * Math.pow(30, x), 1.6); f.tick(noise());
    ph += (TAU * 170 * Math.pow(9, x)) / SR; const s = (f.bp * 1.3 + Math.sin(ph) * 0.12 * x) * Math.pow(x, 2.2) * g;
    const w = 0.25 * Math.sin(TAU * 3 * x); put(FX, i0 + i, s * (0.85 + w), s * (0.85 - w)); put(VERB, i0 + i, s * 0.3, s * 0.3);
  }
}
function impact(t, g = 1, len = 3) { // tiefer Schlag mit Rauschfahne
  const i0 = si(t), n = si(len), fl = new SVF(), fr = new SVF(); fl.set(2600, 0.7); fr.set(2600, 0.7); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR; ph += (TAU * (30 + 62 * Math.exp(-tt * 5))) / SR;
    const sub = Math.sin(ph) * Math.exp(-tt * 1.7) * Math.min(1, tt / 0.003) * 0.85; fl.tick(noise()); fr.tick(noise());
    const env = Math.exp(-tt * 2.1) * 0.5 * Math.min(1, tt / 0.002);
    put(FX, i0 + i, (sub + fl.hp * env) * g, (sub + fr.hp * env) * g); put(VERB, i0 + i, fl.hp * env * g * 0.35, fr.hp * env * g * 0.35);
  }
}
function whoosh(tc, len = 1.2, g = 0.22, dir = 1) { // Wisch: Rauschen, das vorbeizieht (tc = lauteste Stelle)
  const i0 = si(tc - len * 0.62), n = si(len), f = new SVF();
  for (let i = 0; i < n; i++) {
    const x = i / n; if (i % 32 === 0) f.set(350 * Math.pow(18, Math.sin(Math.PI * Math.min(1, x * 1.05))), 2.2); f.tick(noise());
    const env = Math.pow(Math.sin(Math.PI * x), 2), p = dir * (x * 2 - 1), s = f.bp * env * g * 1.6;
    put(FX, i0 + i, s * panL(p), s * panR(p)); put(VERB, i0 + i, s * 0.25, s * 0.25);
  }
}
function scan(t0, dur = 1.2, g = 0.2) {
  // Scanner-Wisch: beginnt und endet mit dem Balken im Bild (js/film.js, wipe()). Ort und Tempo des Balkens folgen power2.inOut;
  // der Ton wandert mit ihm von links nach rechts und ist so laut, wie der Balken schnell ist. Eigenes Rauschen (unabhängig vom Rest).
  const i0 = si(t0), n = si(dur), f = new SVF(); let ph = 0, z = 977 + i0;
  const rausch = () => { z = (Math.imul(z, 1664525) + 1013904223) | 0; return (z >>> 8) / 8388608 - 1; };
  for (let i = 0; i < n; i++) {
    const x = i / n, p = x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x), v = x < 0.5 ? 4 * x : 4 * (1 - x);
    if (i % 32 === 0) f.set(700 * Math.pow(6, p), 3.0); f.tick(rausch());
    ph += (TAU * (520 + 1400 * p)) / SR;
    const env = Math.pow(Math.min(1, v / 1.6), 0.7) * Math.min(1, i / (0.004 * SR)) * Math.min(1, (n - i) / (0.004 * SR));
    const w = (f.bp * 1.5 * Math.pow(6, -0.5 * p) + Math.sin(ph) * 0.06) * env * g * 1.7, pan = 0.85 * (p * 2 - 1);   // 6^(-p/2): gleich laut über den ganzen Weg, am lautesten in der Mitte
    put(FX, i0 + i, w * panL(pan), w * panR(pan)); put(VERB, i0 + i, w * 0.2, w * 0.2);
  }
}
function rueckwaerts(t0, t1, g = 0.3) { // rückwärts laufendes Rauschen in einen Übergang hinein
  const i0 = si(t0), n = si(t1 - t0), fl = new SVF(), fr = new SVF(); fl.set(4200, 0.7); fr.set(4200, 0.7);
  for (let i = 0; i < n; i++) { const x = i / n, env = Math.pow(x, 3); fl.tick(noise()); fr.tick(noise()); put(FX, i0 + i, fl.hp * env * g, fr.hp * env * g); put(VERB, i0 + i, fl.hp * env * g * 0.2, fr.hp * env * g * 0.2); }
}
function blub(t, f0 = 420, g = 0.12, pan = 0) { // Blase oder Tipp: kurzer Sinus, der in der Tonhöhe steigt
  const i0 = si(t), n = si(0.16); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR, f = f0 * (1 + 1.5 * Math.pow(tt / 0.16, 1.6)); ph += (TAU * f) / SR;
    const env = Math.min(1, tt / 0.004) * Math.exp(-tt * 22) * (1 - tt / 0.16);
    const s = Math.sin(ph) * env * g; put(FX, i0 + i, s * panL(pan), s * panR(pan)); put(VERB, i0 + i, s * 0.5, s * 0.5);
  }
}
function luft(t0, t1, g = 0.03) { // leises, weites Rauschen (Raum), langsam bewegt: unter dem Anfang, solange die Musik noch schweigt
  const i0 = si(t0), n = si(t1 - t0), fl = new SVF(), fr = new SVF();
  for (let i = 0; i < n; i++) {
    const tt = i / SR; if (i % 64 === 0) { fl.set(260 + 120 * Math.sin(tt * 0.9), 1.4); fr.set(300 + 140 * Math.sin(tt * 0.7 + 1), 1.4); }
    fl.tick(noise()); fr.tick(noise());
    const env = Math.min(1, tt / 1.2) * Math.min(1, (n - i) / (SR * 2.5)) * g;
    put(FX, i0 + i, fl.bp * env, fr.bp * env); put(VERB, i0 + i, fl.bp * env * 0.6, fr.bp * env * 0.6);
  }
}

// ── Ereignisse auf der Zeitachse (passend zu den Bildern; Zeiten = Takt × 1,875 s, wie window.ZEIT in index.html) ──
const T_ = (takt) => takt * BAR;
const Z = { O: T_(0), A: T_(2), T: T_(6), B: T_(8), N1: T_(14), N2: T_(20), MIK: T_(26), PRO: T_(32), N3: T_(38), N4: T_(44), K: T_(50), L: T_(52), D: T_(54), M: T_(58), E: T_(60), Q: T_(68), P: T_(70), S: T_(78), F: T_(86), G: T_(90), H: T_(94) };
// Anfang: die Musik schweigt noch (sie setzt leise bei 4,8 s ein, ihr Schlag bei 11,25 s). Raum, die Kuppel, der Blick durchs Fernrohr, das Logo.
luft(Z.O, Z.T + 0.6, 0.16);
impact(Z.O + 0.45, 0.55, 3.2);                                                           // die Kuppel geht auf (im Bild bei 0,4 bis 0,6 s)
rueckwaerts(Z.O + 1.9, Z.A - 0.05, 0.14);                                                // es zieht den Blick zum Fernrohr
whoosh(Z.A - 0.1, 1.4, 0.2, 1);                                                          // Blick durchs Fernrohr
whoosh(Z.A + 1.0, 1.6, 0.12, 1);
for (let k = 0; k < 3; k++) whoosh(Z.A + [2.72, 2.95, 3.18][k], 0.5, 0.07, [-0.8, 0.8, 0][k] || 1);   // drei Knoten fliegen ein
riser(Z.A + 2.3, Z.A + 3.75, 0.16);
whoosh(Z.A + 3.75, 0.9, 0.16, -1); impact(Z.A + 3.75, 0.45, 2.6);                        // das Logo steht (7,5 s)
riser(Z.A + 5.625, Z.T, 0.18); rueckwaerts(Z.A + 6.56, Z.T, 0.16);
impact(Z.T, 0.3, 2.2);                                                                   // die Truhe (hier setzt der Schlag der Musik ein)
riser(Z.T + 1.875, Z.B, 0.12);
// Die zwei Prüfer, je 3 Takte (js/film.js): Zeichen und Name auf Schlag 0, das Fenster auf Schlag 4, der Wisch beginnt auf Schlag 6 und dauert 1,2 s.
// Rund um die Wische klingt kein anderes Rauschen, damit nichts wie ein dritter Wisch wirkt.
// OHNE_SCAN=1 lässt die Wische weg: der Unterschied der zwei Spuren ist dann genau der Scanner-Ton (zum Nachmessen).
for (let i = 0; i < 2; i++) {
  const t = Z.B + i * 12 * BEAT;
  if (i) whoosh(t, 0.6, 0.08, 1);                                                        // das zweite Werkzeug: kurz und leise
  if (!process.env.OHNE_SCAN) scan(t + 6 * BEAT, 1.2, 0.36);                             // der Wisch
}
// Die vier Haupt-Apps, je 6 Takte (js/apps.js): Name auf Schlag 0, freier Blick ab Schlag 16. Zu den Stichworten klingt nichts.
[Z.N1, Z.N2, Z.N3, Z.N4].forEach((t, i) => {
  whoosh(t, 1.0, 0.16, i % 2 ? 1 : -1);                                                  // App-Wechsel
  whoosh(t + 16 * BEAT, 0.9, 0.1, i % 2 ? -1 : 1);                                       // die App kommt nah heran
});
blub(Z.N2 + 16 * BEAT + 1.85, 520, 0.07, 0.2);                                           // Notizblock: Tipp auf den Haken, der Satz wird zum Termin
// Das schwebende Mikrofon
whoosh(Z.MIK, 1.2, 0.14, -1);
blub(Z.MIK + 2.45, 620, 0.08, 0.3);                                                      // Tipp auf das Mikrofon
blub(Z.MIK + 5.45, 460, 0.06, 0);                                                        // gespeichert
blub(Z.MIK + 6.9, 520, 0.07, 0.3);                                                       // Haken
whoosh(Z.MIK + 7.7, 1.0, 0.1, 1);                                                        // zurück in den Notizblock
whoosh(Z.PRO, 1.0, 0.14, 1);                                                             // Liste einsprechen: erst das Stichwort (drei Schläge), dann die Handlung
{ const H = Z.PRO + 3 * BEAT, Q = Z.PRO + 15 * BEAT, F = Q + 3 * BEAT + 0.1;
  whoosh(H + 1.25, 0.5, 0.06, -1);                                                       // blättern
  blub(H + 2.2, 620, 0.08, 0.3); blub(H + 3.9, 460, 0.06, 0);                            // Tipp, gespeichert
  whoosh(H + 4.6, 0.6, 0.07, 1); blub(H + 5.0, 520, 0.06, 0.3);                          // die zwei Sachen fliegen auf den Zettel, Haken
  whoosh(Q, 0.9, 0.1, -1);                                                               // dasselbe Mikrofon: Stichwort
  whoosh(F + 0.45, 0.8, 0.08, 1); blub(F + 0.8, 620, 0.09, 0.4); }                       // das Mikrofon wandert hinüber und sitzt im Rezeptbuch
// Wasser: es steigt, es blubbert, es klärt sich
riser(Z.K - 1.6, Z.K, 0.18); rueckwaerts(Z.K - 0.9, Z.K, 0.18);
for (let k = 0; k < 16; k++) blub(Z.K - 1.0 + k * 0.17 + 0.05 * Math.sin(k * 2.3), 300 + 70 * ((k * 5) % 7), 0.05 + 0.04 * (k % 3 === 0), (k % 2 ? 1 : -1) * (0.2 + 0.1 * (k % 4)));
impact(Z.K, 0.3, 2.6);
blub(Z.K + 0.62, 250, 0.16, 0);                                                          // die große Blase: Perfect Skin Beauty
for (let k = 0; k < 6; k++) blub(Z.K + 1.5 + k * 0.33, 380 + 60 * ((k * 3) % 5), 0.035, k % 2 ? 0.5 : -0.5);
// Schwarzes Loch → Ring
whoosh(Z.L, 1.3, 0.16, -1);
riser(Z.L + 0.6, Z.D, 0.3); rueckwaerts(Z.D - 0.94, Z.D, 0.26);
impact(Z.D, 0.9);                                                                        // der Ring, „40 PLUS“
whoosh(Z.D + 3.75, 0.9, 0.12, -1);
whoosh(Z.M, 0.9, 0.14, 1);                                                               // Pilze
for (let g = 0; g < 4; g++) {                                                            // Zeichen aus Sporen: je Gruppe setzt sich das Zeichen, hält, und zerfällt nach 5 Schlägen
  const T = Z.E + g * 3.75, B = T + BEAT * 5;
  whoosh(T, 0.6, 0.1, g % 2 ? -1 : 1); whoosh(B + 0.3, 0.9, 0.08, g % 2 ? 1 : -1);
}
// Schlüssel und Tür
whoosh(Z.Q, 1.0, 0.14, 1);
riser(Z.Q + 1.3, Z.P, 0.24); rueckwaerts(Z.P - 0.94, Z.P, 0.24);
whoosh(Z.P, 1.2, 0.18, -1); impact(Z.P, 0.5, 2.6);                                       // ins Licht: „Eine App. Jedes Gerät.“
whoosh(Z.P + 5.625, 0.9, 0.14, 1);                                                       // Marktplatz Spezial
riser(Z.S - 1.9, Z.S, 0.16); rueckwaerts(Z.S - 0.94, Z.S, 0.2);
impact(Z.S, 0.4, 3.0); whoosh(Z.S, 1.4, 0.14, -1);                                       // die Agenten
for (let k = 0; k < 5; k++) blub(Z.S + [0.12, 0.32, 0.47, 0.62, 0.77][k], 360 + 70 * k, 0.05, [0, -0.6, 0.6, -0.6, 0.6][k]);   // fünf Fenster springen auf
whoosh(Z.S + 3.75, 1.0, 0.1, 1);                                                         // die Fenster wechseln zu den Agenten
whoosh(Z.S + 11.25, 1.0, 0.1, -1);                                                       // das mittlere Fenster wächst
rueckwaerts(Z.F - 1.4, Z.F, 0.18);
whoosh(Z.F, 1.2, 0.16, -1); impact(Z.F, 0.35, 2.5);                                      // „20 Apps mit Leistung 100“
riser(Z.G - 1.875, Z.G, 0.28); rueckwaerts(Z.G - 0.94, Z.G, 0.26);
impact(Z.G, 0.9);                                                                        // „Finden. Entdecken. Anbieten.“
whoosh(Z.G + 3.75, 0.9, 0.12, 1);
whoosh(Z.H, 1.2, 0.18, -1); impact(Z.H, 0.4, 2.0);                                       // Schluss
riser(Z.H + 1.875, Z.H + 3.75, 0.18); rueckwaerts(Z.H + 1.875, Z.H + 3.75, 0.26);
impact(Z.H + 3.75, 0.9, 3.6);                                                            // das Logo setzt sich zusammen (180,0 s)

// ── Hall, Summe (fester Pegel) ──────────────────────────────
function freeverb(inL, inR, room = 0.86, damp = 0.32) {
  const sc = SR / 44100, combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617].map((x) => Math.round(x * sc)), aps = [556, 441, 341, 225].map((x) => Math.round(x * sc)), spread = Math.round(23 * sc);
  const out = [new Float32Array(N), new Float32Array(N)];
  for (const [ch, off] of [[0, 0], [1, spread]]) {
    const cb = combs.map((l) => ({ b: new Float32Array(l + off), i: 0, st: 0 })), ab = aps.map((l) => ({ b: new Float32Array(l + off), i: 0 }));
    const o = out[ch];
    for (let i = 0; i < N; i++) {
      const x = (inL[i] + inR[i]) * 0.015; let s = 0;
      for (const c of cb) { const y = c.b[c.i]; c.st = y * (1 - damp) + c.st * damp; c.b[c.i] = x + c.st * room; if (++c.i >= c.b.length) c.i = 0; s += y; }
      for (const a of ab) { const bo = a.b[a.i]; const y = -s + bo; a.b[a.i] = s + bo * 0.5; if (++a.i >= a.b.length) a.i = 0; s = y; }
      o[i] = s;
    }
  }
  return out;
}
const [vL, vR] = freeverb(VERB[0], VERB[1]);
const PEGEL = 0.5;   // fester Pegel: die Spur wird nicht auf ihre Spitze gezogen, damit jedes Geräusch so laut bleibt, wie es hier steht
let hpL = 0, hpR = 0, xL = 0, xR = 0, spitze = 0; const hpA = Math.exp((-TAU * 25) / SR);
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const l = FX[0][i] + vL[i] * 2.6, r = FX[1][i] + vR[i] * 2.6;
  const yl = hpA * (hpL + l - xL), yr = hpA * (hpR + r - xR); xL = l; xR = r; hpL = yl; hpR = yr;
  const ol = Math.tanh(yl * PEGEL), or = Math.tanh(yr * PEGEL); spitze = Math.max(spitze, Math.abs(ol), Math.abs(or));
  buf.writeInt16LE(Math.round(ol * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(or * 32767), 44 + i * 4 + 2);
}
fs.mkdirSync(new URL("./assets/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("./assets/geraeusche.wav", import.meta.url), buf);
console.log("assets/geraeusche.wav geschrieben · Spitze", spitze.toFixed(3));
