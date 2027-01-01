// Musik für das Family-Projekt-Werbevideo 2027, Fassung 2 — 187,5 s, 128 BPM, 100 Takte, a-Moll (Am–F–C–G).
// AUFGEHOBEN FÜR DEN RÜCKTAUSCH: im Film klingt seit dem 01.01.2027 ein fertiges Stück (werkzeug/ton.mjs). Diese eigene Musik ist die aus
// Fassung 2, auf den neuen Schnitt verlängert; sie trägt ihre Geräusche in sich. Zurück zu ihr: in werkzeug/ton.mjs  const MUSIK = EIGENE.
// Rein synthetisch, deterministisch (fester Zufalls-Startwert), keine fremden Klänge.
// Aufruf: node musik.mjs  → assets/music.wav (48 kHz, Stereo, 16 Bit)
import fs from "node:fs";

const SR = 48000, DUR = 187.5, N = SR * DUR;
const BPM = 128, BEAT = 60 / BPM, BAR = BEAT * 4, STEP = BEAT / 4;

const bus = () => [new Float32Array(N), new Float32Array(N)];
const DRUM = bus(), DUCK = bus(), FX = bus(), VERB = bus(), DLY = bus();
const kicks = [];

let seed = 0x5eed1234;
function rnd() { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const noise = () => rnd() * 2 - 1;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const si = (t) => Math.round(t * SR);
const panL = (p) => Math.cos(((p + 1) * Math.PI) / 4), panR = (p) => Math.sin(((p + 1) * Math.PI) / 4);
function put(b, i, l, r) { if (i >= 0 && i < N) { b[0][i] += l; b[1][i] += r; } }
const TAU = Math.PI * 2;

class SVF {
  constructor() { this.a = 0; this.b = 0; this.set(1000, 0.7); }
  set(c, q) { c = Math.min(Math.max(c, 10), SR * 0.45); const g = Math.tan((Math.PI * c) / SR); this.k = 1 / q; this.a1 = 1 / (1 + g * (g + this.k)); this.a2 = g * this.a1; this.a3 = g * this.a2; }
  tick(x) { const v3 = x - this.b; const v1 = this.a1 * this.a + this.a2 * v3; const v2 = this.b + this.a2 * this.a + this.a3 * v3; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; this.lp = v2; this.bp = v1; this.hp = x - this.k * v1 - v2; return v2; }
}
function blep(t, dt) { if (t < dt) { t /= dt; return t + t - t * t - 1; } if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; } return 0; }
class Saw { constructor(f, ph) { this.p = ph ?? rnd(); this.dt = f / SR; } tick() { const v = 2 * this.p - 1 - blep(this.p, this.dt); this.p += this.dt; if (this.p >= 1) this.p -= 1; return v; } }

// ── Schlagzeug ──────────────────────────────────────────────
function kick(t, g = 1) {
  const i0 = si(t), n = si(0.5); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR, f = 42 + 125 * Math.exp(-tt * 30); ph += (TAU * f) / SR;
    const env = Math.exp(-tt * 6.5) * Math.min(1, tt / 0.0015);
    let s = Math.sin(ph) * env + noise() * Math.exp(-tt * 380) * 0.22;
    s = Math.tanh(s * 1.7) * g; put(DRUM, i0 + i, s, s);
  }
  kicks.push(t);
}
function hat(t, open = false, g = 0.16, pan = 0.25) {
  const i0 = si(t), n = si(open ? 0.32 : 0.07), f = new SVF(); f.set(8200, 0.8);
  for (let i = 0; i < n; i++) { const tt = i / SR, env = Math.exp(-tt * (open ? 10 : 70)); f.tick(noise()); const s = f.hp * env * g; put(DRUM, i0 + i, s * panL(pan), s * panR(pan)); }
}
function clap(t, g = 0.45) {
  const i0 = si(t), n = si(0.4), f = new SVF(); f.set(1500, 1.3);
  for (let i = 0; i < n; i++) {
    const tt = i / SR; let env = 0;
    for (const o of [0, 0.011, 0.023]) if (tt >= o) env += Math.exp(-(tt - o) * 170) * 0.8;
    if (tt >= 0.03) env += Math.exp(-(tt - 0.03) * 15) * 0.55;
    f.tick(noise()); const s = f.bp * env * g * 2.2;
    put(DRUM, i0 + i, s * 0.92, s); put(VERB, i0 + i, s * 0.3, s * 0.3);
  }
}
function snare(t, g = 0.35) {
  const i0 = si(t), n = si(0.2), f = new SVF(); f.set(3000, 0.9); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR; ph += (TAU * (180 + 70 * Math.exp(-tt * 40))) / SR; f.tick(noise());
    const s = (Math.sin(ph) * Math.exp(-tt * 28) * 0.5 + f.bp * 1.7 * Math.exp(-tt * 18)) * g;
    put(DRUM, i0 + i, s, s); put(VERB, i0 + i, s * 0.2, s * 0.2);
  }
}
function wirbel(t0, t1, g0 = 0.08, g1 = 0.4) { // Snare-Wirbel, wird dichter
  const len = t1 - t0; let t = t0;
  while (t < t1 - 0.001) { const x = (t - t0) / len; snare(t, g0 + (g1 - g0) * x * x); t += x < 0.5 ? STEP * 2 : x < 0.75 ? STEP : STEP / 2; }
}

// ── Bass, Flächen, Plucks ───────────────────────────────────
function bass(t, dur, m, g = 0.32, cut = 850) {
  const i0 = si(t), n = si(dur + 0.04), o = new Saw(mtof(m), 0), f = new SVF(), fs = mtof(m - 12); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR; if (i % 32 === 0) f.set(cut * (0.55 + 1.7 * Math.exp(-tt * 14)), 0.9);
    const env = Math.min(1, tt / 0.004) * (tt < dur ? 1 : Math.exp(-(tt - dur) * 80));
    ph += (TAU * fs) / SR; const s = Math.tanh((f.tick(o.tick()) * 0.6 + Math.sin(ph) * 0.75) * 1.25) * env * g;
    put(DUCK, i0 + i, s, s);
  }
}
function pad(t, dur, ms, g = 0.045, cut = 1800, att = 0.4, rel = 0.8, send = 0.4) {
  const i0 = si(t), n = si(dur + rel * 1.5);
  for (const m of ms) for (const [d, p] of [[-0.1, -0.75], [0, 0], [0.1, 0.75]]) {
    const o = new Saw(mtof(m + d)), f = new SVF(); f.set(typeof cut === "number" ? cut : cut(0), 0.7);
    for (let i = 0; i < n; i++) {
      const tt = i / SR; if (typeof cut !== "number" && i % 64 === 0) f.set(cut(tt), 0.7);
      let env = tt < att ? tt / att : 1; if (tt > dur) env *= Math.exp(-((tt - dur) * 4) / rel);
      const s = f.tick(o.tick()) * env * g; put(DUCK, i0 + i, s * panL(p), s * panR(p)); put(VERB, i0 + i, s * send * panL(p), s * send * panR(p));
    }
  }
}
function pluck(t, m, g = 0.1, pan = 0, bright = 0.6) {
  const i0 = si(t), n = si(0.42), o = new Saw(mtof(m)), o2 = new Saw(mtof(m) * 1.004), f = new SVF();
  for (let i = 0; i < n; i++) {
    const tt = i / SR; if (i % 32 === 0) f.set(260 + 5200 * bright * Math.exp(-tt * 22), 1.1);
    const env = Math.min(1, tt / 0.002) * Math.exp(-tt * 9.5); const s = f.tick((o.tick() + o2.tick()) * 0.5) * env * g;
    put(DUCK, i0 + i, s * panL(pan), s * panR(pan)); put(DLY, i0 + i, s * 0.4, s * 0.4); put(VERB, i0 + i, s * 0.2, s * 0.2);
  }
}
function bell(t, m, g = 0.12, pan = 0, dur = 2.6, verb = 0.5) {
  const i0 = si(t), n = si(dur), fc = mtof(m), fm = fc * 3.51;
  for (let i = 0; i < n; i++) {
    const tt = i / SR, idx = 3.5 * Math.exp(-tt * 3);
    const s = Math.sin(TAU * fc * tt + idx * Math.sin(TAU * fm * tt)) * Math.exp(-tt * 2.1) * Math.min(1, tt / 0.002) * g;
    put(FX, i0 + i, s * panL(pan), s * panR(pan)); put(VERB, i0 + i, s * verb, s * verb); put(DLY, i0 + i, s * 0.25, s * 0.25);
  }
}
const DET = [-0.2, -0.12, -0.05, 0, 0.05, 0.12, 0.2], SPAN = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9];
function supersaw(t, dur, ms, g = 0.03, cut = 6000, att = 0.01, rel = 0.35, b = DUCK, send = 0.25) {
  const i0 = si(t), n = si(dur + rel * 1.6);
  for (const m of ms) for (let v = 0; v < 7; v++) {
    const o = new Saw(mtof(m + DET[v])), f = new SVF(); f.set(cut, 0.7); const pl = panL(SPAN[v]), pr = panR(SPAN[v]);
    for (let i = 0; i < n; i++) {
      const tt = i / SR; let env = tt < att ? tt / att : 1; if (tt > dur) env *= Math.exp(-((tt - dur) * 4) / rel);
      const s = f.tick(o.tick()) * env * g; put(b, i0 + i, s * pl, s * pr); put(VERB, i0 + i, s * send * pl, s * send * pr);
    }
  }
}
function lead(t, dur, m, g = 0.05) {
  const i0 = si(t), n = si(dur + 0.25), f = new SVF(), os = [-0.12, -0.04, 0.04, 0.12].map((d) => new Saw(mtof(m + d))); const pans = [-0.5, -0.2, 0.2, 0.5];
  for (let i = 0; i < n; i++) {
    const tt = i / SR; if (i % 32 === 0) f.set(1800 + 6000 * Math.exp(-tt * 6), 0.9);
    let env = Math.min(1, tt / 0.006); if (tt > dur) env *= Math.exp(-(tt - dur) * 18);
    let l = 0, r = 0; for (let k = 0; k < 4; k++) { const v = os[k].tick(); l += v * panL(pans[k]); r += v * panR(pans[k]); }
    const lf = f.tick((l + r) * 0.5); const side = (l - r) * 0.18;
    const sl = (lf + side) * env * g, sr = (lf - side) * env * g;
    put(DUCK, i0 + i, sl, sr); put(DLY, i0 + i, sl * 0.3, sr * 0.3); put(VERB, i0 + i, sl * 0.3, sr * 0.3);
  }
}
function drone(t0, t1, ms, g = 0.08, fadeIn = 2.5) {
  const i0 = si(t0), n = si(t1 - t0);
  for (const [m, p] of ms) { let ph = 0; const f = mtof(m);
    for (let i = 0; i < n; i++) { const tt = i / SR; ph += (TAU * f * (1 + 0.002 * Math.sin(TAU * 0.3 * tt))) / SR;
      const env = Math.min(1, tt / fadeIn) * Math.min(1, (n - i) / (SR * 0.6)); const s = Math.sin(ph) * env * g * (0.85 + 0.15 * Math.sin(TAU * 0.5 * tt));
      put(DUCK, i0 + i, s * panL(p), s * panR(p)); put(VERB, i0 + i, s * 0.3, s * 0.3); } }
}

// ── Effekte: Riser, Einschlag, Whoosh, rückwärts Becken ─────
function riser(t0, t1, g = 0.28) {
  const i0 = si(t0), n = si(t1 - t0), f = new SVF(); let ph = 0;
  for (let i = 0; i < n; i++) {
    const x = i / n; if (i % 32 === 0) f.set(300 * Math.pow(30, x), 1.6); f.tick(noise());
    ph += (TAU * 170 * Math.pow(9, x)) / SR; const s = (f.bp * 1.3 + Math.sin(ph) * 0.12 * x) * Math.pow(x, 2.2) * g;
    const w = 0.25 * Math.sin(TAU * 3 * x); put(FX, i0 + i, s * (0.85 + w), s * (0.85 - w)); put(VERB, i0 + i, s * 0.3, s * 0.3);
  }
}
function impact(t, g = 1, len = 3) {
  const i0 = si(t), n = si(len), fl = new SVF(), fr = new SVF(); fl.set(2600, 0.7); fr.set(2600, 0.7); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR; ph += (TAU * (30 + 62 * Math.exp(-tt * 5))) / SR;
    const sub = Math.sin(ph) * Math.exp(-tt * 1.7) * Math.min(1, tt / 0.003) * 0.85; fl.tick(noise()); fr.tick(noise());
    const env = Math.exp(-tt * 2.1) * 0.5 * Math.min(1, tt / 0.002);
    put(FX, i0 + i, (sub + fl.hp * env) * g, (sub + fr.hp * env) * g); put(VERB, i0 + i, fl.hp * env * g * 0.35, fr.hp * env * g * 0.35);
  }
}
function whoosh(tc, len = 1.2, g = 0.22, dir = 1) {
  const i0 = si(tc - len * 0.62), n = si(len), f = new SVF();
  for (let i = 0; i < n; i++) {
    const x = i / n; if (i % 32 === 0) f.set(350 * Math.pow(18, Math.sin(Math.PI * Math.min(1, x * 1.05))), 2.2); f.tick(noise());
    const env = Math.pow(Math.sin(Math.PI * x), 2), p = dir * (x * 2 - 1), s = f.bp * env * g * 1.6;
    put(FX, i0 + i, s * panL(p), s * panR(p)); put(VERB, i0 + i, s * 0.25, s * 0.25);
  }
}
function scan(t0, dur = 1.2, g = 0.2) {
  // Scanner-Wisch: beginnt und endet mit dem Balken im Bild (js/film.js, wipe()). Ort und Tempo des Balkens folgen power2.inOut;
  // der Ton wandert mit ihm von links nach rechts und ist so laut, wie der Balken schnell ist.
  // Eigenes Rauschen: so bleibt der Rest der Musik Abtastwert für Abtastwert gleich, ob der Scanner klingt oder nicht.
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
function rueckwaerts(t0, t1, g = 0.3) {
  const i0 = si(t0), n = si(t1 - t0), fl = new SVF(), fr = new SVF(); fl.set(4200, 0.7); fr.set(4200, 0.7);
  for (let i = 0; i < n; i++) { const x = i / n, env = Math.pow(x, 3); fl.tick(noise()); fr.tick(noise()); put(FX, i0 + i, fl.hp * env * g, fr.hp * env * g); put(VERB, i0 + i, fl.hp * env * g * 0.2, fr.hp * env * g * 0.2); }
}

// ── Noten ───────────────────────────────────────────────────
const CH = [[57, 60, 64, 69], [57, 60, 65, 69], [55, 60, 64, 67], [55, 59, 62, 67]]; // Am F C G
const BASS = [45, 41, 48, 43];
const HOOK = [ // [Schritt, Länge in 16teln, MIDI] je Takt
  [[0, 2, 76], [3, 1, 76], [4, 2, 74], [6, 2, 72], [8, 3, 72], [11, 1, 74], [12, 4, 76]],
  [[0, 2, 77], [3, 1, 77], [4, 2, 76], [6, 2, 72], [8, 4, 72], [12, 2, 69], [14, 2, 72]],
  [[0, 2, 76], [3, 1, 76], [4, 2, 74], [6, 2, 72], [8, 3, 79], [11, 1, 76], [12, 4, 76]],
  [[0, 3, 74], [3, 1, 74], [4, 2, 72], [6, 2, 71], [8, 8, 74]],
];
const ARP = [0, 1, 2, 3, 4, 3, 2, 1];
const arpTon = (ch, k) => (k === 4 ? ch[0] + 24 : ch[k] + 12);

function groove(t0, { clapOn = true, sech = false, offen = false, kickAus = 4 } = {}) {
  for (let b = 0; b < 4; b++) {
    const tb = t0 + b * BEAT;
    if (b < kickAus) kick(tb);
    hat(tb + BEAT / 2, offen, offen ? 0.11 : 0.15, 0.3);
    if (sech) for (const s of [1, 3]) hat(tb + s * STEP, false, 0.06, -0.3);
    if (clapOn && (b === 1 || b === 3)) clap(tb);
  }
}
function bassBar(t0, c, cut = 850, g = 0.32) { for (const s of [2, 6, 10, 14]) bass(t0 + s * STEP, STEP * 1.6, BASS[c], g, cut); bass(t0, STEP * 0.9, BASS[c] - 12, g * 0.7, cut * 0.7); }
function arpBar(t0, c, g = 0.08, bright = 0.55) { for (let s = 0; s < 16; s++) pluck(t0 + s * STEP, arpTon(CH[c], ARP[s % 8]), g * (s % 4 === 0 ? 1.15 : 0.9), (s % 2 ? 0.35 : -0.35), bright); }
function hookBar(t0, c, g = 0.05, okt = 0) { for (const [s, l, m] of HOOK[c]) lead(t0 + s * STEP, l * STEP * 0.92, m + okt, g); }


const PENTA = [81, 84, 86, 88, 91, 93], PENTA_ = (k) => PENTA[((k % 6) + 6) % 6];
// ── Blasen: kurzer Sinus, der in der Tonhöhe steigt („Blub“) ──
function blub(t, f0 = 420, g = 0.12, pan = 0) {
  const i0 = si(t), n = si(0.16); let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR, f = f0 * (1 + 1.5 * Math.pow(tt / 0.16, 1.6)); ph += (TAU * f) / SR;
    const env = Math.min(1, tt / 0.004) * Math.exp(-tt * 22) * (1 - tt / 0.16);
    const s = Math.sin(ph) * env * g; put(FX, i0 + i, s * panL(pan), s * panR(pan)); put(VERB, i0 + i, s * 0.5, s * 0.5);
  }
}

// ── Ablauf: [erster Takt, letzter Takt + 1, Art] · Zeiten = Takt × 1,875 s ──
//  0 Observatorium · 2 Kosmos, Logo · 6 Werktruhe · 8 Sende-Prüfer · 11 Auslieferungsprüfer · 14 Private Akte · 20 Notizblock ·
// 26 das schwebende Mikrofon · 32 Prospekt, dasselbe Mikrofon · 38 Mein Rezeptbuch · 44 Mein Mixarium · 50 Perfect Skin Beauty (unter Wasser) ·
// 52 schwarzes Loch (Aufbau) · 54 Ring „40 PLUS“ (Drop 1) · 58 Pilze · 60 Zeichen aus Sporen · 68 Schlüssel und Tür ·
// 70 alle Betriebssysteme · 78 Agenten · 86 nachprüfbar · 90 Drop 2 · 94 Schluss
// Die Szenen mit 6 Takten (Prüfer, Haupt-Apps, Prospekt) beginnen jede auf a-Moll: Am F C G F G (Prüfer: zweimal Am F G).
const TEILE = [[0, 2, "blick"], [2, 6, "intro"], [6, 8, "truhe"], [8, 14, "werk"], [14, 20, "app", 0], [20, 26, "app", 1], [26, 32, "mikro"], [32, 38, "prospekt"],
  [38, 44, "app", 2], [44, 50, "app", 3], [50, 52, "wasser"], [52, 54, "aufbau"], [54, 58, "drop"], [58, 60, "pilze"], [60, 68, "zeichen"], [68, 70, "tuer"], [70, 78, "geraete"],
  [78, 86, "stadt"], [86, 90, "zahlen"], [90, 94, "drop2"], [94, 100, "schluss"]];
const T_ = (takt) => takt * BAR;
for (const [von, bis, art, stufe] of TEILE) for (let bar = von; bar < bis; bar++) {
  const t0 = bar * BAR, inner = bar - von, letzter = bar === bis - 1;
  const c = art === "werk" ? [0, 1, 3, 0, 1, 3][inner] : art === "app" || art === "prospekt" ? [0, 1, 2, 3, 1, 3][inner] : inner % 4;
  switch (art) {
    case "blick": { // Observatorium: still, weit
      pad(t0, BAR, CH[c], 0.03, (tt) => 380 + (inner * BAR + tt) * 120, 1.2, 1.0, 0.6);
      break; }
    case "intro": { // Kosmos, Logo
      pad(t0, BAR, CH[c], 0.035 + 0.01 * inner, (tt) => 500 + (inner * BAR + tt) * 260, inner === 0 ? 1.4 : 0.5, 0.9, 0.5);
      if (inner >= 1) arpBar(t0, c, 0.035 + 0.015 * inner, 0.15 + 0.12 * inner);
      break; }
    case "truhe": { // Werktruhe: halber Schlag, es baut sich auf
      kick(t0, 0.8); kick(t0 + BEAT * 2, 0.6); if (inner) { kick(t0 + BEAT, 0.45); kick(t0 + BEAT * 3, 0.5); }
      for (let s = 0; s < 16; s++) hat(t0 + s * STEP, false, s % 4 === 2 ? 0.06 : 0.03, s % 2 ? 0.4 : -0.4);
      bass(t0, BAR * 0.95, BASS[c], 0.22, 500 + inner * 200); pad(t0, BAR, CH[c], 0.04, 1500 + inner * 500, 0.3, 0.8, 0.5); arpBar(t0, c, 0.055 + 0.015 * inner, 0.45 + 0.15 * inner);
      break; }
    case "werk": { // Sende-Prüfer, Auslieferungsprüfer: je 3 Takte. Takt 1 Zeichen und Name (leichter), Takt 2 und 3 das Fenster mit dem Wisch
      const k = inner % 3;
      groove(t0, { clapOn: k > 0 }); bassBar(t0, c, 800); pad(t0, BAR, CH[c], 0.025, 1300); arpBar(t0, c, k ? 0.07 : 0.05, 0.5);
      break; }
    case "app": { // eine Haupt-App in 6 Takten: Takt 1 Zeichen und Name · Takt 2 bis 4 die Stichworte · Takt 5 und 6 freier Blick (mit Melodie)
      const ende = stufe === 3 && letzter;   // nach dem Mixarium steigt das Wasser: der letzte Takt bricht ab
      if (ende) { groove(t0, { sech: true, kickAus: 2, clapOn: false }); for (const s of [2, 6]) bass(t0 + s * STEP, STEP * 1.6, BASS[c], 0.3, 1200); }
      else { groove(t0, { sech: inner > 0, offen: inner >= 4, clapOn: inner > 0 }); bassBar(t0, c, 900 + 50 * stufe + (inner >= 4 ? 150 : 0)); }
      pad(t0, BAR, CH[c], 0.025, 1400 + 120 * stufe + inner * 60); arpBar(t0, c, inner === 0 ? 0.05 : 0.07, 0.5 + 0.05 * stufe + (inner >= 4 ? 0.12 : 0) + inner * 0.01);
      if (inner >= 4 && !ende) hookBar(t0, c, 0.026 + 0.004 * stufe);
      break; }
    case "prospekt": { // Liste einsprechen, dasselbe Mikrofon: Schlag und etwas Melodie, aber Platz für die Töne der Handlung
      groove(t0, { sech: true, offen: inner % 2 === 1, clapOn: inner > 0 }); bassBar(t0, c, 1000);
      pad(t0, BAR, CH[c], 0.03, 1800 + inner * 60); arpBar(t0, c, 0.06, 0.58);
      if (inner >= 1 && inner <= 3) hookBar(t0, c, 0.022);
      break; }
    case "mikro": { // das schwebende Mikrofon: Platz für die Geschichte, kein Klatschen, weiche Fläche
      kick(t0, 0.7); kick(t0 + BEAT * 2, 0.5); if (inner >= 3) kick(t0 + BEAT * 3.5, 0.35);
      for (let s = 2; s < 16; s += 4) hat(t0 + s * STEP, false, 0.045, s % 8 ? 0.4 : -0.4);
      bass(t0, BAR * 0.95, BASS[c], 0.2, 460 + inner * 40);
      pad(t0, BAR, CH[c], 0.05, 1900 + inner * 110, 0.3, 1.0, 0.6); arpBar(t0, c, 0.032, 0.42);
      if (letzter) { for (const s of [8, 10, 12, 13, 14, 15]) snare(t0 + s * STEP, 0.05 + s * 0.012); }
      break; }
    case "wasser": { // Perfect Skin Beauty: unter Wasser, gedämpft, ohne Schlagzeug
      pad(t0, BAR, CH[c], 0.075, (tt) => 520 + (inner * BAR + tt) * 330, 0.25, 1.2, 0.8);
      bass(t0, BAR * 0.95, BASS[c], 0.16, 300);
      for (const [s, l, m] of HOOK[c]) if (s % 4 === 0) bell(t0 + s * STEP, m, 0.04, (s % 8 ? 0.4 : -0.4), 1.8, 0.8);
      break; }
    case "aufbau": { // schwarzes Loch: alles zieht sich zusammen
      for (let b = 0; b < 4; b++) kick(t0 + b * BEAT, 0.55 + 0.1 * inner);
      if (inner) for (let b = 0; b < 4; b++) kick(t0 + (b + 0.5) * BEAT, 0.4);
      for (let s = 0; s < 16; s++) hat(t0 + s * STEP, false, 0.04 + 0.02 * inner, s % 2 ? 0.4 : -0.4);
      bass(t0, BAR * 0.95, BASS[0] - (inner ? 0 : 0), 0.24, 500 + inner * 500);
      pad(t0, BAR, CH[0], 0.05, (tt) => 700 + (inner * BAR + tt) * 900, 0.2, 0.5, 0.5); arpBar(t0, 0, 0.05 + 0.02 * inner, 0.5 + 0.3 * inner);
      break; }
    case "drop": case "drop2": {
      groove(t0, { sech: true, offen: true }); bassBar(t0, c, 1150, 0.34);
      supersaw(t0, BAR * 0.98, CH[c], 0.016, 5200, 0.01, 0.3);
      hookBar(t0, c, 0.055); if (art === "drop2") hookBar(t0, c, 0.03, 12);
      arpBar(t0, c, 0.045, 0.7);
      break; }
    case "pilze": { // Atem nach dem Drop: Fläche, Glocken, leiser Schlag
      kick(t0, 0.7); kick(t0 + BEAT * 2, 0.45);
      for (let s = 2; s < 16; s += 4) hat(t0 + s * STEP, false, 0.04, s % 8 ? 0.4 : -0.4);
      bass(t0, BAR * 0.95, BASS[c], 0.2, 480);
      pad(t0, BAR, CH[c], 0.055, 2200, 0.3, 1.1, 0.7); arpBar(t0, c, 0.035, 0.45);
      break; }
    case "zeichen": { // ein Takt mit Stich (das Zeichen setzt sich), ein Takt zum Atmen (Sporen fliegen)
      if (inner % 2 === 0) {
        groove(t0, { sech: true }); bassBar(t0, c, 1000);
        supersaw(t0, 0.28, CH[c].map((m) => m + 12), 0.03, 7000, 0.003, 0.25, FX, 0.45);
        impact(t0, 0.32, 1.6); pad(t0, BAR, CH[c], 0.025, 1600); arpBar(t0, c, 0.06, 0.6);
      } else {
        kick(t0, 0.7);
        for (let s = 2; s < 16; s += 4) hat(t0 + s * STEP, false, 0.04, s % 8 ? 0.4 : -0.4);
        bass(t0, BAR * 0.95, BASS[c], 0.2, 500);
        pad(t0, BAR, CH[c], 0.05, 2400, 0.25, 0.9, 0.6); arpBar(t0, c, 0.035, 0.45);
      }
      break; }
    case "tuer": { // Schlüssel und Tür: in der Schwebe, dann geht es ins Licht
      pad(t0, BAR, CH[c], 0.06, (tt) => 900 + (inner * BAR + tt) * 700, 0.3, 1.0, 0.7);
      bass(t0, BAR * 0.95, BASS[c], 0.18, 380 + inner * 300);
      kick(t0, 0.6); if (inner) for (let b = 1; b < 4; b++) kick(t0 + b * BEAT, 0.35 + 0.08 * b);
      arpBar(t0, c, 0.03 + 0.02 * inner, 0.4 + 0.25 * inner);
      break; }
    case "geraete": { // alle Betriebssysteme: vier Takte Aufbau, vier Takte mit vollem Schlag
      if (inner < 4) {
        kick(t0, 0.8); kick(t0 + BEAT * 2, 0.6); if (inner >= 2) { kick(t0 + BEAT, 0.5); kick(t0 + BEAT * 3, 0.5); }
        for (let s = 0; s < 16; s++) hat(t0 + s * STEP, false, s % 4 === 2 ? 0.07 : 0.035, s % 2 ? 0.4 : -0.4);
        bass(t0, BAR * 0.95, BASS[c], 0.22, 520 + inner * 120); pad(t0, BAR, CH[c], 0.045, 2000 + inner * 250, 0.3, 0.8, 0.5); arpBar(t0, c, 0.065, 0.55 + inner * 0.06);
      } else if (inner < 7) {
        groove(t0, { sech: true, offen: inner % 2 === 1 }); bassBar(t0, c, 1100); pad(t0, BAR, CH[c], 0.035, 2600); arpBar(t0, c, 0.075, 0.8);
        supersaw(t0, 0.28, CH[c].map((m) => m + 12), 0.022, 6500, 0.003, 0.25, FX, 0.4);
      } else { groove(t0, { kickAus: 2, clapOn: false }); pad(t0, BAR, CH[c], 0.05, 2200, 0.2, 1.2, 0.6); arpBar(t0, c, 0.04, 0.5); }
      break; }
    case "stadt": { // ruhig und weit, Glocken tragen die Melodie; ab der Mitte kommt leiser Schlag dazu
      pad(t0, BAR, CH[c], 0.06, 2100 + inner * 120, 0.5, 1.3, 0.7);
      bass(t0, BAR * 0.95, BASS[c], 0.2, 420);
      kick(t0, 0.6); if (inner >= 4) { kick(t0 + BEAT * 2, 0.5); for (let s = 2; s < 16; s += 4) hat(t0 + s * STEP, false, 0.045, s % 8 ? 0.4 : -0.4); arpBar(t0, c, 0.03, 0.4); }
      for (const [s, l, m] of HOOK[c]) if (s % 4 === 0 || l >= 3) bell(t0 + s * STEP, m, 0.05, (s % 8 ? 0.4 : -0.4), 1.8, 0.6);
      break; }
    case "zahlen": { // nachprüfbar: ruhiger, Zahlen zählen hoch
      if (inner < 3) {
        kick(t0, 0.8); kick(t0 + BEAT * 2, 0.55);
        for (let s = 0; s < 16; s++) hat(t0 + s * STEP, false, s % 4 === 2 ? 0.07 : 0.035, s % 2 ? 0.4 : -0.4);
        bass(t0, BAR * 0.95, BASS[c], 0.22, 520);
        pad(t0, BAR, CH[c], 0.045, 2300, 0.3, 0.8, 0.5); arpBar(t0, c, 0.07, 0.65);
      } else { groove(t0, { sech: true }); bassBar(t0, c, 1100); pad(t0, BAR, CH[c], 0.04, 2600); arpBar(t0, c, 0.08, 0.8); }
      break; }
    case "schluss": { // ein Takt Schlag, ein Takt Luft, dann steht das Logo; danach klingt es aus
      if (inner === 0) { groove(t0, { sech: true }); bassBar(t0, c, 1000); supersaw(t0, BAR * 0.98, CH[c], 0.013, 4500, 0.02, 0.3); arpBar(t0, c, 0.05, 0.6); }
      else if (inner === 1) { groove(t0, { kickAus: 2, clapOn: false }); pad(t0, BAR, CH[c], 0.035, 2200); arpBar(t0, c, 0.045, 0.5); }
      else { const k2 = inner - 2; pad(t0, BAR, [48, 55, 60, 64, 67], 0.06 - 0.008 * k2, 2000 - 250 * k2, 0.4, 1.4, 0.8); bass(t0, BAR * 0.95, 36, 0.16 - 0.025 * k2, 320);
        for (const [k, s] of [[0, 0], [2, 4], [4, 8], [3, 12]]) pluck(t0 + s * STEP, [72, 76, 79, 84, 86][k], 0.07 - 0.012 * k2, k % 2 ? 0.4 : -0.4, 0.5);
        if (k2 < 3) kick(t0, 0.5 - 0.12 * k2); }
      break; }
  }
}

// ── Ereignisse auf der Zeitachse (passend zu den Bildern) ──
const Z = { O: T_(0), A: T_(2), T: T_(6), B: T_(8), N1: T_(14), N2: T_(20), MIK: T_(26), PRO: T_(32), N3: T_(38), N4: T_(44), K: T_(50), L: T_(52), D: T_(54), M: T_(58), E: T_(60), Q: T_(68), P: T_(70), S: T_(78), F: T_(86), G: T_(90), H: T_(94) };
// Observatorium
drone(Z.O, Z.A + 7.3, [[33, 0], [40, -0.3], [45, 0.3]], 0.06, 3.2);
impact(Z.O + 0.45, 0.32, 2.6); bell(Z.O + 0.45, 81, 0.07, -0.3, 3.5, 0.8); bell(Z.O + 0.6, 88, 0.05, 0.3, 3.2, 0.8);   // die Kuppel geht auf (im Bild bei 0,4 bis 0,6 s)
bell(Z.O + 1.9, 88, 0.045, 0.3, 3.2, 0.8);
whoosh(Z.A - 0.1, 1.4, 0.14, 1);                                                          // Blick durchs Fernrohr
// Kosmos, Logo (wie im Entwurf, 3,75 s später)
bell(Z.A + 0.25, 88, 0.07, -0.2, 3.5, 0.7); bell(Z.A + 0.25, 93, 0.05, 0.2, 3.5, 0.7);  // Lichtpunkt
whoosh(Z.A + 1.0, 1.6, 0.12, 1);
bell(Z.A + BEAT * 6, 76, 0.1, -0.5); bell(Z.A + BEAT * 6.5, 81, 0.1, 0.5); bell(Z.A + BEAT * 7, 84, 0.1, 0); // drei Knoten fliegen ein
whoosh(Z.A + BEAT * 8, 0.9, 0.18, -1); impact(Z.A + BEAT * 8, 0.35, 2.4);               // Logo steht
bell(Z.A + 4.45, 88, 0.05, 0.3, 2.5, 0.7);                                               // Schriftzug
riser(Z.A + 5.625, Z.T, 0.22); rueckwaerts(Z.A + 6.56, Z.T, 0.22);
impact(Z.T, 0.5);                                                                         // die Truhe
bell(Z.T + 1.5, 84, 0.06, 0.3, 2.2, 0.7); bell(Z.T + 1.62, 91, 0.05, -0.3, 2.2, 0.7);   // der Schlüssel dreht sich
riser(Z.T + 1.875, Z.B, 0.24); wirbel(Z.T + 1.875, Z.B, 0.04, 0.3);
impact(Z.B, 0.6);                                                                         // Truhe offen, Groove setzt ein
// Die zwei Prüfer, je 3 Takte (js/film.js): Zeichen und Name auf Schlag 0, das Fenster auf Schlag 4, der Wisch beginnt auf Schlag 6 und dauert 1,2 s.
// Rund um die Wische klingt kein anderes Rauschen, damit nichts wie ein dritter Wisch wirkt.
// OHNE_SCAN=1 lässt die Wische weg: der Unterschied der zwei Tonspuren ist dann genau der Scanner-Ton (zum Nachmessen).
for (let i = 0; i < 2; i++) {
  const t = Z.B + i * 12 * BEAT;
  if (i) whoosh(t, 0.6, 0.09, 1);                                                         // das zweite Werkzeug: kurz und leise
  bell(t + 0.2, 84 + 3 * i, 0.05, i ? 0.3 : -0.3, 1.6, 0.6);                              // Zeichen und Name
  if (!process.env.OHNE_SCAN) scan(t + 6 * BEAT, 1.2, 0.42);                              // der Wisch
}
// Die vier Haupt-Apps, je 6 Takte (js/apps.js): Name auf Schlag 0, Stichworte auf Schlag 4, 7, 10, 13, freier Blick ab Schlag 16
[Z.N1, Z.N2, Z.N3, Z.N4].forEach((t, i) => {
  whoosh(t, 1.0, 0.2, i % 2 ? 1 : -1);                                                    // App-Wechsel
  whoosh(t + 16 * BEAT, 0.9, 0.12, i % 2 ? -1 : 1);                                       // die App kommt nah heran. Zu den Stichworten klingt nichts (die Glockentöne dort waren im Sichttest „Geklimper“).
});
// Das schwebende Mikrofon
whoosh(Z.MIK, 1.2, 0.18, -1); impact(Z.MIK, 0.28, 2.0);
blub(Z.MIK + 2.45, 620, 0.09, 0.3);                                                       // Tipp auf das Mikrofon
for (let k = 0; k < 7; k++) pluck(Z.MIK + 3.3 + k * 0.26, 88 + [0, 3, 0, 7, 3, 0, 7][k], 0.03, k % 2 ? 0.3 : -0.3, 0.5);   // die Leiste schreibt mit
bell(Z.MIK + 5.45, 84, 0.07, -0.3, 1.8, 0.7); bell(Z.MIK + 5.6, 91, 0.07, 0.3, 1.8, 0.7);   // gespeichert
blub(Z.MIK + 6.9, 520, 0.07, 0.3);                                                        // Haken
whoosh(Z.MIK + 7.7, 1.0, 0.14, 1);
bell(Z.MIK + 8.3, 88, 0.06, 0, 2.2, 0.7); bell(Z.MIK + 8.42, 96, 0.045, 0.4, 2.2, 0.7);  // der Termin steht im Kalender
riser(Z.PRO - 1.4, Z.PRO, 0.16);
whoosh(Z.PRO, 1.0, 0.2, 1); impact(Z.PRO, 0.3, 1.8);                                      // Liste einsprechen: erst das Stichwort (drei Schläge), dann die Handlung
{ const H = Z.PRO + 3 * BEAT, Q = Z.PRO + 15 * BEAT, F = Q + 3 * BEAT + 0.1;
  blub(H + 2.2, 620, 0.08, 0.3); bell(H + 3.9, 84, 0.06, -0.3, 1.6, 0.7); bell(H + 4.02, 91, 0.06, 0.3, 1.6, 0.7);   // Tipp, gespeichert
  whoosh(Q, 0.9, 0.14, -1); bell(Q + 0.05, 88, 0.05, 0, 1.8, 0.7);                        // dasselbe Mikrofon: Stichwort
  for (let k = 0; k < 4; k++) pluck(F + 0.05 + k * 0.2, 88 + [0, 3, 7, 12][k], 0.035, -0.4 + k * 0.27, 0.5);   // der Faden: das Mikrofon wandert hinüber
  blub(F + 0.8, 620, 0.09, 0.4); bell(F + 0.85, 96, 0.04, 0.4, 1.6, 0.7); }               // es sitzt im Rezeptbuch
// Wasser: es steigt, es blubbert, es klärt sich
riser(Z.K - 1.6, Z.K, 0.2); rueckwaerts(Z.K - 0.9, Z.K, 0.22);
for (let k = 0; k < 16; k++) blub(Z.K - 1.0 + k * 0.17 + 0.05 * Math.sin(k * 2.3), 300 + 70 * ((k * 5) % 7), 0.05 + 0.04 * (k % 3 === 0), (k % 2 ? 1 : -1) * (0.2 + 0.1 * (k % 4)));
impact(Z.K, 0.35, 2.6);
blub(Z.K + 0.62, 250, 0.16, 0);                                                           // die große Blase: Perfect Skin Beauty
bell(Z.K + 0.7, 88, 0.06, -0.3, 2.6, 0.8); bell(Z.K + 0.82, 95, 0.05, 0.3, 2.6, 0.8);
for (let k = 0; k < 6; k++) blub(Z.K + 1.5 + k * 0.33, 380 + 60 * ((k * 3) % 5), 0.035, k % 2 ? 0.5 : -0.5);
// Schwarzes Loch → Ring
whoosh(Z.L, 1.3, 0.2, -1); impact(Z.L, 0.4, 2.4);
riser(Z.L + 0.6, Z.D, 0.34); rueckwaerts(Z.D - 0.94, Z.D, 0.3); wirbel(Z.L + 1.875, Z.D, 0.06, 0.42);
impact(Z.D, 1.0);                                                                         // Drop 1: der Ring, „40 PLUS“
for (let k = 0; k < 6; k++) bell(Z.D + 0.75 + k * 0.07, PENTA_(k), 0.05 - k * 0.004, (k % 2 ? 1 : -1) * (0.2 + k * 0.1), 1.8, 0.7);   // die Zahl setzt sich
whoosh(Z.D + 3.75, 0.9, 0.16, -1);
// Pilze
whoosh(Z.M, 0.9, 0.18, 1); impact(Z.M, 0.3, 2.2);
for (let k = 0; k < 9; k++) bell(Z.M + 1.1 + k * 0.27, PENTA_(k * 2 + 1), 0.03, (k % 2 ? 1 : -1) * 0.5, 1.4, 0.8);   // Sporen steigen auf
// Zeichen aus Sporen: je Gruppe setzt sich das Zeichen auf dem Takt, hält, und zerfällt nach 5 Schlägen
for (let g = 0; g < 4; g++) {
  const T = Z.E + g * 3.75, B = T + BEAT * 5;
  whoosh(T, 0.6, 0.12, g % 2 ? -1 : 1);
  for (let k = 0; k < 6; k++) bell(B + k * 0.06, PENTA_(k * 2 + g), 0.04 - k * 0.004, (k % 2 ? 1 : -1) * (0.2 + k * 0.1), 1.6, 0.7);
  whoosh(B + 0.3, 0.9, 0.1, g % 2 ? 1 : -1);
  if (g < 3) rueckwaerts(B + 0.6, T + 3.75, 0.12);
}
// Schlüssel und Tür
whoosh(Z.Q, 1.0, 0.16, 1);
bell(Z.Q + 0.3, 88, 0.07, -0.2, 2.4, 0.8); bell(Z.Q + 0.42, 93, 0.06, 0.2, 2.4, 0.8); bell(Z.Q + 0.9, 100, 0.035, 0, 2.0, 0.8);
riser(Z.Q + 1.3, Z.P, 0.26); rueckwaerts(Z.P - 0.94, Z.P, 0.28);
whoosh(Z.P, 1.2, 0.2, -1); impact(Z.P, 0.5, 2.6);                                         // ins Licht: alle Betriebssysteme
for (let k = 0; k < 3; k++) bell(Z.P + 0.45 + k * 0.42, [84, 88, 91][k], 0.06, k - 1, 1.6, 0.6);  // drei Geräte: je Karte, wenn sie losfliegt (js/film.js: 67,95 + i · 0,42)
whoosh(Z.P + 5.625, 0.9, 0.18, 1); impact(Z.P + 5.625, 0.3, 1.8);                             // Marktplatz Spezial
for (let k = 0; k < 11; k++) bell(Z.P + 5.875 + k * 0.075, 84 + [0, 3, 7, 12][k % 4], 0.03, k % 2 ? 0.5 : -0.5, 0.7, 0.4);
riser(Z.S - 1.9, Z.S, 0.2); rueckwaerts(Z.S - 0.94, Z.S, 0.26);
impact(Z.S, 0.5, 3.2); whoosh(Z.S, 1.4, 0.16, -1);                                        // Stadt-Filme
for (let k = 0; k < 5; k++) blub(Z.S + [0.12, 0.32, 0.47, 0.62, 0.77][k], 360 + 70 * k, 0.07, [0, -0.6, 0.6, -0.6, 0.6][k]);   // fünf Fenster springen auf
whoosh(Z.S + 3.75, 1.0, 0.13, 1);                                                          // die Fenster wechseln zu den Agenten
bell(Z.S + 4.1, 84, 0.06, -0.3, 2.0, 0.7); bell(Z.S + 4.22, 91, 0.05, 0.3, 2.0, 0.7);     // die Zeile
whoosh(Z.S + 11.25, 1.0, 0.13, -1);                                                        // Schlusspunkt: das mittlere Fenster wächst
bell(Z.S + 11.7, 88, 0.06, 0, 2.0, 0.7);
rueckwaerts(Z.F - 1.4, Z.F, 0.22);
whoosh(Z.F, 1.2, 0.2, -1); impact(Z.F, 0.4, 2.5);                                         // nachprüfbar
for (let k = 0; k < 8; k++) bell(Z.F + 0.7 + k * BEAT * 0.5, 84 + [0, 3, 7, 12][k % 4], 0.035, k % 2 ? 0.5 : -0.5, 0.9, 0.4); // Zahlen ticken
riser(Z.G - 1.875, Z.G, 0.32); rueckwaerts(Z.G - 0.94, Z.G, 0.3); wirbel(Z.G - 1.875, Z.G, 0.06, 0.42);
impact(Z.G, 1.0);                                                                         // Drop 2
whoosh(Z.G + 3.75, 0.9, 0.16, 1);
whoosh(Z.H, 1.2, 0.22, -1); impact(Z.H, 0.45, 2.0);
riser(Z.H + 1.875, Z.H + 3.75, 0.2); rueckwaerts(Z.H + 1.875, Z.H + 3.75, 0.32); wirbel(Z.H + 2.8, Z.H + 3.75, 0.03, 0.22);
impact(Z.H + 3.75, 1.0, 3.6);                                                             // Logo setzt sich zusammen
supersaw(Z.H + 3.75, 2.8, [48, 55, 60, 62, 64, 67, 72], 0.02, 3800, 0.02, 1.4, FX, 0.6);   // C(add9) — Schlussakkord
drone(Z.H + 3.75, DUR - 0.2, [[36, 0], [43, -0.2], [48, 0.2]], 0.06, 0.05);
bell(Z.H + 3.75, 84, 0.06, -0.4, 3.4, 0.8); bell(Z.H + 3.9, 88, 0.05, 0.4, 3.4, 0.8); bell(Z.H + 4.7, 91, 0.04, 0, 2.6, 0.8);
bell(Z.H + 7.5, 96, 0.03, 0.2, 3.0, 0.9);


// ── Seitenketten-Pumpen, Delay, Hall, Summe ─────────────────
const duck = new Float32Array(N).fill(1);
for (const k of kicks) { const i0 = si(k), n = si(0.42); for (let i = 0; i < n && i0 + i < N; i++) { const tt = i / SR; const v = 1 - 0.72 * Math.exp(-tt / 0.085) * Math.min(1, tt / 0.004 + 0.3); if (v < duck[i0 + i]) duck[i0 + i] = v; } }

function delay(inp) {
  const d = si(BEAT * 0.75), fb = 0.42, oL = new Float32Array(N), oR = new Float32Array(N), bL = new Float32Array(N), bR = new Float32Array(N); let lpL = 0, lpR = 0;
  for (let i = 0; i < N; i++) {
    const pL = i >= d ? bL[i - d] : 0, pR = i >= d ? bR[i - d] : 0; lpL += 0.35 * (pL - lpL); lpR += 0.35 * (pR - lpR);
    bL[i] = (inp[0][i] + inp[1][i]) * 0.5 + lpR * fb; bR[i] = lpL * fb; oL[i] = pL; oR[i] = pR;
  }
  return [oL, oR];
}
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
const [dlL, dlR] = delay(DLY);
for (let i = 0; i < N; i++) { VERB[0][i] += dlL[i] * 0.25; VERB[1][i] += dlR[i] * 0.25; }
const [vL, vR] = freeverb(VERB[0], VERB[1]);

const mix = [new Float32Array(N), new Float32Array(N)];
let hpL = 0, hpR = 0, xL = 0, xR = 0; const hpA = Math.exp((-TAU * 25) / SR);
for (let i = 0; i < N; i++) {
  let l = DRUM[0][i] + DUCK[0][i] * duck[i] + FX[0][i] + dlL[i] * 0.45 + vL[i] * 2.6;
  let r = DRUM[1][i] + DUCK[1][i] * duck[i] + FX[1][i] + dlR[i] * 0.45 + vR[i] * 2.6;
  const yl = hpA * (hpL + l - xL), yr = hpA * (hpR + r - xR); xL = l; xR = r; hpL = yl; hpR = yr;
  mix[0][i] = yl; mix[1][i] = yr;
}
// weiche Begrenzung + Normalisierung + Ausblenden auf Stille am Ende
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(mix[0][i]), Math.abs(mix[1][i]));
const pre = 1.35 / peak; let peak2 = 0;
for (let i = 0; i < N; i++) for (const c of mix) { c[i] = Math.tanh(c[i] * pre); peak2 = Math.max(peak2, Math.abs(c[i])); }
const norm = 0.93 / peak2, fadeA = si(DUR - 2.2);
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const f = i < fadeA ? 1 : Math.pow(Math.cos(((i - fadeA) / (N - fadeA)) * Math.PI / 2), 2);
  const fi = Math.min(1, i / (SR * 0.02));
  for (let c = 0; c < 2; c++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mix[c][i] * norm * f * fi)) * 32767), 44 + i * 4 + c * 2);
}
fs.mkdirSync(new URL("./assets/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("./assets/music.wav", import.meta.url), buf);
console.log("assets/music.wav geschrieben · Spitze vor Begrenzung", peak.toFixed(2), "· Schläge", kicks.length);
