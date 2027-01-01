/* Effekte des Werbevideos 2027, Fassung 2. Alles selbst programmiert (three.js r160, eigene Shader), kein Rechnen außerhalb der Seite.
 *
 * Ebene 1 (#fluid, aufhellend über dem Bild): Flüssigmetall am Ring und am Schluss; Sporen, die
 *   – „40 PLUS“ formen (Ring),
 *   – aus den Pilzen aufsteigen und zu den Zeichen der Apps werden (vier Gruppen).
 * Ebene 2 (#gl2, durchsichtig): Wasser mit Lichtbrechung und Blasen (Übergang zu Perfect Skin Beauty),
 *   Gravitationslinse am schwarzen Loch. Shader: js/wasser.mjs.
 *
 * Gerendert wird bei jedem „hf-seek“ genau für die Zeit des Einzelbilds; die Zeiten kommen aus window.ZEIT. */
import * as THREE from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { baueGl2 } from './wasser.mjs';

const Z = window.ZEIT;
window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
const cl = (v) => Math.max(0, Math.min(1, v));
const eio = (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, eo = (k) => 1 - Math.pow(1 - k, 3), eis = (k) => 0.5 - 0.5 * Math.cos(Math.PI * cl(k));

/* ================= Ebene 1: Flüssigmetall und Sporen ================= */
const cv = document.getElementById('fluid');
const r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.setSize(1920, 1080, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.9; r.setClearColor(0x000000, 1);
const sc = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(35, 1920 / 1080, 0.1, 100); cam.position.set(0, 0, 6);
const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [200, 900], clearcoat: 1, envMapIntensity: 0.6 });
[[0x6ee7d3, -3, 2, 3], [0xa78bfa, 3, -1, 3], [0x7c9cff, 0, 3, -2], [0xe6b450, -2, -3, 2]].forEach(([c, x, y, z]) => { const l = new THREE.PointLight(c, 40, 20); l.position.set(x, y, z); sc.add(l); });
const mc = new MarchingCubes(48, mat, false, false, 60000); sc.add(mc);
const comp = new EffectComposer(r); comp.addPass(new RenderPass(sc, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(1920, 1080), 0.6, 0.5, 0.75)); comp.addPass(new OutputPass());

/* Sporen. Zielpunkte werden aus den Zeichen in #cE abgetastet (Farbe + Lage), für „40 PLUS“ aus der Schrift. */
const N = 1500, PX = 2 * 6 * Math.tan(17.5 * Math.PI / 180) / 1080;       // PX: eine Bildpunkt-Breite in Welt-Einheiten (z = 0)
const ET = [30, 33.75, 37.5, 41.25], DIS = 2.34375, E_ON = 29.5, E_OFF = 44.9;   // Zeit der Sporen-Szene: 30 = Z.E
const PILZ_AB = 30 - (Z.E - (Z.M + 0.95));                                  // ab hier steigen Sporen aus den Pilzen
let sd = 7341; const rr = () => { sd = sd + 0x6D2B79F5 | 0; let x = Math.imul(sd ^ sd >>> 15, 1 | sd); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const sph = () => { let x, y, z; do { x = rr() * 2 - 1; y = rr() * 2 - 1; z = rr() * 2 - 1; } while (x * x + y * y + z * z > 1); return [x, y, z]; };
const sMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1, iridescence: 0.8, iridescenceIOR: 1.4, iridescenceThicknessRange: [200, 700], envMapIntensity: 1.4 });
sMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * 0.6;'); };
const spor = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), sMat, N);
spor.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); spor.frustumCulled = false; spor.visible = false; sc.add(spor);
const TG = [], CO = [], CL = [];               // je Gruppe: Ziel, Farbe, Wolke
const PH = new Float32Array(N * 3), RS = new Float32Array(N), DL = new Float32Array(N), PILZ = new Float32Array(N * 3), STEIG = new Float32Array(N);
// Die Hüte der drei Pilze im Bild (Mitte der Clips, oberes Drittel): von dort steigen die Sporen auf
const HUT = [[90 + 300, 104 + 120], [680 + 290, 104 + 250], [1270 + 270, 104 + 210]];
for (let i = 0; i < N; i++) {
  PH.set([rr() * 6.3, rr() * 6.3, rr() * 6.3], i * 3); RS[i] = 0.75 + rr() * 0.55; DL[i] = rr();
  const h = HUT[i % 3], a = rr() * 6.283, q = Math.sqrt(rr()); PILZ.set([(h[0] + Math.cos(a) * q * 120 - 960) * PX, (540 - (h[1] + Math.sin(a) * q * 60)) * PX, (rr() - 0.5) * 0.3], i * 3); STEIG[i] = 0.3 + rr() * 0.65;
}
const loadImg = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
const bildVon = async (el) => { let src = null, url = null; if (el && el.tagName.toLowerCase() === 'svg') { url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' })); src = url; } else if (el) src = el.src; const im = src ? await loadImg(src) : null; if (url) URL.revokeObjectURL(url); return im; };
async function sample() {
  const S = 96, c = document.createElement('canvas'); c.width = c.height = S; const x2 = c.getContext('2d', { willReadFrequently: true });
  for (let g = 0; g < 4; g++) {
    const embs = Array.from(document.querySelectorAll('#eg' + g + ' .emb')), pts = [];
    for (const em of embs) {
      const L = parseFloat(em.style.left), T = parseFloat(em.style.top), W = parseFloat(em.style.width);
      const im = await bildVon(em.querySelector('.ico svg, .ico img'));
      x2.clearRect(0, 0, S, S); x2.save(); x2.beginPath(); x2.roundRect(0, 0, S, S, S * 0.22); x2.clip();
      if (im) x2.drawImage(im, 0, 0, S, S); else { x2.fillStyle = '#7c9cff'; x2.fillRect(0, 0, S, S); }
      x2.restore(); const d = x2.getImageData(0, 0, S, S).data, list = [];
      for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) { const o = (py * S + px) * 4; if (d[o + 3] > 140) list.push([px, py, d[o], d[o + 1], d[o + 2]]); }
      for (let k = list.length - 1; k > 0; k--) { const m = Math.floor(rr() * (k + 1)); [list[k], list[m]] = [list[m], list[k]]; }
      pts.push({ L, T, W, list });
    }
    const tg = new Float32Array(N * 3), co = new Float32Array(N * 3), cw = new Float32Array(N * 3), col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const e = pts[i % pts.length], q = e.list[Math.floor(i / pts.length) % Math.max(1, e.list.length)] || [48, 48, 124, 156, 255];
      const sx = e.L + (q[0] + rr()) / S * e.W, sy = e.T + (q[1] + rr()) / S * e.W;
      const x = (sx - 960) * PX, y = (540 - sy) * PX; tg.set([x, y, (rr() - 0.5) * 0.06], i * 3);
      col.setRGB(q[2] / 255 * 0.85 + 0.1, q[3] / 255 * 0.85 + 0.1, q[4] / 255 * 0.85 + 0.1, THREE.SRGBColorSpace); co.set([col.r, col.g, col.b], i * 3);
      const [a, b, z] = sph(); cw.set([x * 1.7 + a * 1.4, y * 1.5 + b * 1.1 + 0.15, z * 1.6], i * 3);
    }
    TG.push(tg); CO.push(co); CL.push(cw);
  }
}
/* „40 PLUS“: die Punkte der Schrift, so wie sie im Bild steht (#d25), als Ziele der Sporen */
const ZT = new Float32Array(N * 3), ZC = new Float32Array(N * 3), ZW = new Float32Array(N * 3), ZA = new Float32Array(N * 3); let zahlDa = false;
function zahlAbtasten() {
  const el = document.getElementById('d25'); if (!el) return;
  // Lage der Schrift: #ringText sitzt bei (960 − 700, 560 − 480), 1400 breit, Schrift 190 px, mittig
  const B = 1400, H = 230, c = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
  x.font = '900 190px Geist, system-ui, sans-serif'; x.textBaseline = 'alphabetic'; x.letterSpacing = '-7.6px';
  const t1 = '40', lz = ' ', t2 = 'PLUS', w1 = x.measureText(t1).width, wl = x.measureText(lz).width, w2 = x.measureText(t2).width, x0 = (B - (w1 + wl + w2)) / 2;
  x.fillStyle = '#ff0000'; x.fillText(t1, x0, 172); x.fillStyle = '#00ff00'; x.fillText(t2, x0 + w1 + wl, 172);
  const d = x.getImageData(0, 0, B, H).data, list = [];
  for (let py = 0; py < H; py += 2) for (let px = 0; px < B; px += 2) { const o = (py * B + px) * 4; if (d[o + 3] > 150) list.push([px, py, d[o + 1] > d[o] ? 1 : 0]); }
  if (list.length < 200) return;
  for (let k = list.length - 1; k > 0; k--) { const m = Math.floor(rr() * (k + 1)); [list[k], list[m]] = [list[m], list[k]]; }
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const q = list[i % list.length], sx = 960 - 700 + q[0] + rr() * 2, sy = 560 - 480 + q[1] + rr() * 2 - 16;       // −16: die Neigung des Rings hebt die Schrift leicht
    ZT.set([(sx - 960) * PX, (540 - sy) * PX, (rr() - 0.5) * 0.05], i * 3);
    if (q[2]) col.setRGB(0.43, 0.91, 0.83, THREE.SRGBColorSpace); else col.setRGB(0.93, 0.95, 0.97, THREE.SRGBColorSpace); ZC.set([col.r, col.g, col.b], i * 3);
    const [a, b, z] = sph(); ZW.set([a * 3.4, b * 2.0, z * 1.8], i * 3);                 // Wolke nach dem Knall
    const w = rr() * 6.283, rad = 3.2 + rr() * 2.4; ZA.set([Math.cos(w) * rad, Math.sin(w) * rad * 0.62, (rr() - 0.5) * 2], i * 3);   // wohin sie am Ende davonfliegen
  }
  zahlDa = true;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SV = new THREE.Vector3(), C3 = new THREE.Color();
const setze = (i, x, y, z, rad, cr, cg, cb) => { const q = Math.max(0.0001, rad); M4.compose(V.set(x, y, z), Q, SV.set(q, q, q)); spor.setMatrixAt(i, M4); spor.setColorAt(i, C3.setRGB(cr, cg, cb)); };
/** Zeichen aus Sporen. t: Zeit der Szene (30 = Z.E). Vor 30 steigen die Sporen aus den Pilzen auf. */
function spores(t) {
  let g = 0; for (let k = 1; k < 4; k++) if (t >= ET[k] - 0.35) g = k;
  const C0 = g ? ET[g] - 0.35 : E_ON, C1 = ET[g] + 0.75, D = ET[g] + DIS, last = g === 3;
  const fade = last ? 1 - cl((t - (D + 0.45)) / 0.7) : 1;
  const tg = TG[g], co = CO[g], cw = CL[g], pw = g ? CL[g - 1] : null, pc = g ? CO[g - 1] : null;
  const wob = (i, a) => [a * Math.sin(t * 0.9 + PH[i * 3]), a * Math.sin(t * 0.8 + PH[i * 3 + 1]), a * Math.sin(t * 0.7 + PH[i * 3 + 2])];
  for (let i = 0; i < N; i++) {
    const o = i * 3; let x, y, z, sc = 1, cr, cg, cb;
    if (t < C1) {
      const k = eio(cl((t - C0 - DL[i] * 0.3) / (C1 - C0 - 0.3)));
      let fx, fy, fz;
      if (g) { const w = wob(i, 0.14); fx = pw[o] + w[0]; fy = pw[o + 1] + w[1]; fz = pw[o + 2] + w[2]; cr = pc[o]; cg = pc[o + 1]; cb = pc[o + 2]; }
      else { // aus den Pilzen: jede Spore löst sich zu ihrer Zeit vom Hut und steigt auf
        const alter = t - (PILZ_AB + DL[i] * 2.3), a = Math.max(0, alter), w = wob(i, 0.04 + 0.05 * cl(alter));
        fx = PILZ[o] + w[0] + a * 0.16 * Math.sin(PH[o] * 3.1) + 0.08 * Math.sin(a * 1.7 + PH[o]); fy = PILZ[o + 1] + a * STEIG[i] + w[1]; fz = PILZ[o + 2] + w[2];
        cr = 1.0; cg = 0.74; cb = 0.36; sc = Math.floor(i / 3) % 3 === 0 ? cl(alter / 0.35) * 0.55 : 0; }   // nur jede dritte ist schon zu sehen (an allen drei Hüten), klein und golden
      const sw = Math.sin(Math.PI * k) * 0.35;
      x = fx + (tg[o] - fx) * k + sw * Math.sin(PH[o]); y = fy + (tg[o + 1] - fy) * k + sw * Math.cos(PH[o + 1]); z = fz + (tg[o + 2] - fz) * k + sw * Math.sin(PH[o + 2]);
      cr += (co[o] - cr) * k; cg += (co[o + 1] - cg) * k; cb += (co[o + 2] - cb) * k; sc *= 1.3 - 0.3 * k; if (!g) sc = sc + (1 - sc) * k;
    } else if (t < D) {
      const w = wob(i, 0.01); x = tg[o] + w[0]; y = tg[o + 1] + w[1]; z = tg[o + 2] + w[2]; cr = co[o]; cg = co[o + 1]; cb = co[o + 2];
    } else {
      const k = eo(cl((t - D - DL[i] * 0.25) / 0.85)), w = wob(i, 0.14 * k);
      x = tg[o] + (cw[o] + w[0] - tg[o]) * k; y = tg[o + 1] + (cw[o + 1] + w[1] - tg[o + 1]) * k; z = tg[o + 2] + (cw[o + 2] + w[2] - tg[o + 2]) * k;
      cr = co[o]; cg = co[o + 1]; cb = co[o + 2]; sc = 1 + 0.3 * k;
    }
    setze(i, x, y, z, PX * 4.6 * RS[i] * sc * fade, cr, cg, cb);
  }
  spor.instanceMatrix.needsUpdate = true; spor.instanceColor.needsUpdate = true;
}
/** „40 PLUS“ aus Sporen. s: Sekunden seit Z.D. Knall aus der Mitte, die Sporen setzen sich zur Zahl, die Schrift übernimmt, am Ende fliegen sie davon. */
function zahl(s) {
  const t = s + 22.5;
  for (let i = 0; i < N; i++) {
    const o = i * 3; let x, y, z, sc, cr = ZC[o], cg = ZC[o + 1], cb = ZC[o + 2];
    const wx = 0.012 * Math.sin(t * 1.1 + PH[o]), wy = 0.012 * Math.sin(t * 0.9 + PH[o + 1]);
    if (s < 1.3) {
      const k1 = eo(cl(s / 0.5)), k2 = eio(cl((s - 0.42 - DL[i] * 0.22) / 0.62));           // hinaus in die Wolke, dann zur Zahl
      const cx = ZW[o] * k1, cy = ZW[o + 1] * k1 + 0.5, cz = ZW[o + 2] * k1, sw = Math.sin(Math.PI * k2) * 0.3;
      x = cx + (ZT[o] - cx) * k2 + sw * Math.sin(PH[o]); y = cy + (ZT[o + 1] - cy) * k2 + sw * Math.cos(PH[o + 1]); z = cz + (ZT[o + 2] - cz) * k2;
      sc = cl(s / 0.12) * (1.5 - 0.5 * k2); const h = 1 - k2; cr += (1 - cr) * h * 0.6; cg += (0.86 - cg) * h * 0.6; cb += (0.62 - cb) * h * 0.6;
    } else if (s < 5.95) {
      x = ZT[o] + wx; y = ZT[o + 1] + wy; z = ZT[o + 2];
      // die scharfe Schrift liegt darüber; ein Drittel der Sporen bleibt als Glitzern stehen
      const bleibt = i % 3 === 0 ? 0.55 + 0.3 * Math.sin(t * 2.4 + PH[o + 2]) : 0; sc = 1 + (bleibt - 1) * cl((s - 1.45) / 0.5); sc += (1 - sc) * cl((s - 5.55) / 0.35);
    } else {
      const k = eo(cl((s - 5.95 - DL[i] * 0.3) / 1.1));
      x = ZT[o] + (ZA[o] - ZT[o]) * k + wx; y = ZT[o + 1] + (ZA[o + 1] - ZT[o + 1]) * k + wy; z = ZT[o + 2] + (ZA[o + 2] - ZT[o + 2]) * k; sc = (1 + 0.4 * k) * (1 - cl((s - 6.75) / 0.6));
    }
    setze(i, x, y, z, PX * 4.3 * RS[i] * sc, cr, cg, cb);
  }
  spor.instanceMatrix.needsUpdate = true; spor.instanceColor.needsUpdate = true;
}
let cleared = false, ready = false;
function ebene1(T) {
  const sD = T - Z.D, tE = 30 + (T - Z.E), sH = T - Z.H;
  const inD = sD >= -0.2 && sD <= 7.9, inH = sH >= -0.1 && sH <= 4.1, inE = TG.length === 4 && tE >= PILZ_AB && tE <= E_OFF;
  if (!inD && !inH && !inE) { if (!cleared) { r.clear(); cleared = true; } return; }
  cleared = false; mc.reset();
  let s = 0, spread = 0.22, t = T;
  if (inH) { t = 60 + sH; const k = cl((t - 60.1) / 2.8), sh = cl((t - 63.1) / 0.6); s = (0.3 + 0.7 * k) * (1 - 0.97 * sh); spread = 0.24 - 0.1 * k; }
  else if (inD) { t = 22.5 + sD; s = cl((t - 22.4) / 0.7) * (1 - 0.55 * cl((sD - 0.9) / 0.8)) * (1 - 0.35 * cl((t - 29.0) / 0.5)) * (1 - cl((t - 29.55) / 0.6)); }   // hinter der Zahl bleibt das Metall kleiner
  mc.visible = s > 0.002;
  if (mc.visible) {
    for (let i = 0; i < 9; i++) {
      const a = t * (0.55 + i * 0.07) + i * 2.1;
      mc.addBall(0.5 + spread * Math.sin(a), 0.5 + spread * 0.8 * Math.cos(a * 1.3 + i), 0.5 + spread * 0.6 * Math.sin(a * 0.7 + i * 1.7), 0.5, 12);
    }
    mc.update(); mc.scale.setScalar(Math.max(0.001, 1.8 * s)); mc.rotation.y = t * 0.35; mc.rotation.x = Math.sin(t * 0.3) * 0.3;
  }
  const zeigZahl = inD && zahlDa && sD >= 0 && sD <= 7.4;
  spor.visible = inE || zeigZahl; if (inE) spores(tE); else if (zeigZahl) zahl(sD);
  comp.render();
}

/* ================= Ebene 2: Wasser, Blasen, Linse ================= */
const gl2 = baueGl2(document.getElementById('gl2'));
const TEX = {}; let atlas = null, spalten = 8, zeilen = 1; const ZEICHEN = {};
const ladeTex = (name, url) => new Promise((ok) => new THREE.TextureLoader().load(url, (t) => { t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; TEX[name] = t; ok(); }, undefined, () => ok()));
/** Die Zeichen der Apps (Kacheln des Rings) und das Logo von Perfect Skin Beauty in einem Bild, für die Blasen */
async function baueAtlas() {
  const kacheln = Array.from(document.querySelectorAll('#ring .tile')), K = 128; spalten = 8; zeilen = Math.ceil((kacheln.length + 1) / spalten);
  const c = document.createElement('canvas'); c.width = spalten * K; c.height = zeilen * K; const x = c.getContext('2d');
  const male = (im, i) => { const px = (i % spalten) * K, py = Math.floor(i / spalten) * K; x.save(); x.beginPath(); x.roundRect(px + 5, py + 5, K - 10, K - 10, 26); x.clip(); if (im) x.drawImage(im, px + 5, py + 5, K - 10, K - 10); else { x.fillStyle = '#7c9cff'; x.fillRect(px, py, K, K); } x.restore(); };
  for (let i = 0; i < kacheln.length; i++) male(await bildVon(kacheln[i].querySelector('svg, img')), i);
  ZEICHEN.psb = kacheln.length; male(await loadImg('assets/icons/psbeauty-512.png'), ZEICHEN.psb);
  atlas = new THREE.CanvasTexture(c); atlas.colorSpace = THREE.NoColorSpace; atlas.flipY = false; atlas.minFilter = THREE.LinearFilter; atlas.generateMipmaps = false; ZEICHEN.zahl = kacheln.length;
  // in den kleinen Blasen kommt das Zeichen von Perfect Skin nicht vor: es gehört der großen Blase
  const namen = window.FILM_APPS || []; ZEICHEN.frei = kacheln.map((_, i) => i).filter((i) => !/perfect-skin/.test(namen[i] || '')); if (!ZEICHEN.frei.length) ZEICHEN.frei = [0];
}
const DUNKEL = [11 / 255, 13 / 255, 20 / 255, 0.55];
// Blasen des Wasser-Übergangs: feste Liste, aus einem festen Zufalls-Startwert
let bs = 4711; const br = () => { bs = bs + 0x6D2B79F5 | 0; let x = Math.imul(bs ^ bs >>> 15, 1 | bs); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const BLASEN = Array.from({ length: 58 }, (_, i) => { const gross = i < 14; return { x: 90 + br() * 1740, r: gross ? 50 + br() * 34 : 8 + br() * 24, v: gross ? 520 + br() * 260 : 420 + br() * 520, t0: br() * (gross ? 1.5 : 2.1), ph: br() * 6.3, z: gross ? i : -1 }; });
function ebene2(T) {
  const o = {};
  // Wasser: steigt vor Z.K über das Mixarium, beruhigt sich über dem Bild von Perfect Skin Beauty und wird dann durchsichtig
  const w0 = Z.K - 1.05, w1 = Z.K + 1.45;
  if (T >= w0 - 0.02 && T <= w1 && TEX.gold) {
    const s = T - w0, hoehe = -0.09 + 1.32 * eis(s / 1.05), ruhe = cl((T - Z.K) / 0.95), deck = 1 - cl((T - (w1 - 0.3)) / 0.3);
    o.wasser = { bild: TEX.gold, hoehe, ruhe, deck, mass: 1.08, dunkel: DUNKEL };
    const linie = 1080 * (1 - hoehe), liste = [];
    for (const b of BLASEN) { const y = 1080 + b.r + 30 - b.v * (s - b.t0); if (s < b.t0 || y < -b.r - 10 || y < linie - b.r * 0.4) continue;
      liste.push([b.x + 24 * Math.sin(s * 2.3 + b.ph), y, b.r * (1 + 0.04 * Math.sin(s * 9 + b.ph)), b.z >= 0 ? ZEICHEN.frei[(b.z * 3 + 1) % ZEICHEN.frei.length] : -1, deck]); }
    // die große Blase trägt das Zeichen von Perfect Skin Beauty in die Mitte und platzt dort
    const g0 = Z.K - 0.72, gp = Z.K + 0.62, k = cl((T - g0) / (gp - g0));
    if (T >= g0 && T < gp + 0.14) { const p = cl((T - gp) / 0.14), y = 1300 + (375 - 1300) * eo(k); liste.push([960 + 30 * Math.sin(k * 5) * (1 - k), y, (95 + 85 * k) * (1 + 0.45 * p), ZEICHEN.psb, (1 - p) * deck]); }
    if (atlas) o.blasen = { bild: TEX.gold, zeichen: atlas, spalten, zeilen, mass: 1.08, dunkel: DUNKEL, liste };
  }
  // Gravitationslinse: das schwarze Loch biegt das Sternenbild dahinter
  const l0 = Z.L - 0.4, l1 = Z.D + 0.12;
  if (T >= l0 && T <= l1 && TEX.erde) {
    const s = T - Z.L, ein = eo(cl((s + 0.1) / 1.3)), sog = cl((T - (Z.D - 0.3)) / 0.3);
    o.linse = { bild: TEX.erde, ort: [0.5, 0.5], radius: 0.33 * (0.55 + 0.45 * ein) * (1 + 0.5 * sog) * (1 + 0.025 * Math.sin(s * 2.1)), stark: ein * (1 + 0.5 * sog), mass: 1.12, deck: cl((T - l0) / 0.35), dunkel: DUNKEL };
  }
  gl2.zeichne(T, o);
}

function renderAt(T) { if (!ready) return; ebene1(T); ebene2(T); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
window.__hf.buildReady['fluid'] = (async () => {
  try { if (document.fonts) { await document.fonts.load('900 190px Geist'); await document.fonts.ready; } await sample(); zahlAbtasten(); await Promise.all([ladeTex('gold', 'assets/bg/mycel-gold.jpg'), ladeTex('erde', 'assets/bg/kosmos-erde.jpg')]); await baueAtlas(); }
  catch (err) { console.warn('Effekte', err); }
  ready = true; renderAt(window.__hfThreeTime || 0);
})();
