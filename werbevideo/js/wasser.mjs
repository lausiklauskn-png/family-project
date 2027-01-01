/* Zweite WebGL-Ebene (#gl2): Wasser mit Lichtbrechung, Blasen mit App-Zeichen, Gravitationslinse.
 * Eigene Shader, three.js r160. Gerendert wird nur im Fenster eines Effekts; sonst ist die Ebene leer.
 * Die Ebene ist durchsichtig (premultiplied alpha): über der Wasserlinie bleibt das lebende Bild darunter stehen. */
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const RAUSCH = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+vec2(17.3,9.1); a*=.5; } return s; }`;

/* ---------- Wasser ---------- */
const FS_WASSER = `precision highp float;
uniform sampler2D tB; uniform vec2 uRes; uniform float uT, uHoehe, uRuhe, uDeck, uMass; uniform vec4 uDunkel;
varying vec2 vUv;
${RAUSCH}
// Kaustik: überlagerte, gegeneinander verschobene Wellenfronten
float kaustik(vec2 uv, float t){
  vec2 p = mod(uv*6.28318, 6.28318) - 250.; vec2 i = p; float c = 1.; const float st = .005;
  for (int n=0; n<4; n++){ float tt = t*(1. - (3.5/float(n+1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1./length(vec2(p.x/(sin(i.x+tt)/st), p.y/(cos(i.y+tt)/st))); }
  c /= 4.; c = 1.17 - pow(c, 1.4); return pow(abs(c), 8.); }
vec3 bild(vec2 uv){ vec2 q = (uv - .5)/uMass + .5; return texture2D(tB, q).rgb; }
void main(){
  vec2 uv = vUv; float asp = uRes.x/uRes.y, amp = 1. - uRuhe;
  float welle = .020*sin(uv.x*7. + uT*2.6) + .011*sin(uv.x*17. - uT*4.1) + .006*sin(uv.x*41. + uT*6.3);
  float d = uHoehe + welle - uv.y;                       // > 0: unter Wasser
  if (d < 0.) { gl_FragColor = vec4(0.); return; }
  vec2 q = vec2(uv.x*asp, uv.y);
  float n1 = fbm(q*3. + vec2(0., -uT*.35)), n2 = fbm(q*3. + vec2(5.2, 1.3 - uT*.35));
  vec2 ab = (vec2(n1, n2) - .5) * .07 * amp;
  float men = smoothstep(0., .008, d) * (1. - smoothstep(.008, .075, d));   // Wölbung an der Oberfläche
  ab.y += men * .065 * amp;
  vec3 col = vec3(bild(uv + ab*1.3).r, bild(uv + ab).g, bild(uv + ab*.75).b);   // Brechung mit leichter Farbzerlegung
  col = mix(col, uDunkel.rgb, uDunkel.a);
  vec3 ton = vec3(.10, .56, .64); float tief = clamp(d*1.5, 0., 1.);
  col = mix(col, col*mix(vec3(1.), ton*1.7, .8) + ton*.08, amp*(.5 + .4*tief));
  col += vec3(.55, .95, 1.) * kaustik(q*.5 + ab*2., uT*.9) * .6 * amp * (1. - .5*tief);
  float kante = smoothstep(0., .004, d) * (1. - smoothstep(.004, .024, d));
  col += vec3(.78, 1., .98) * kante * amp;
  gl_FragColor = vec4(col, 1.) * uDeck;
}`;

/* ---------- Blasen: je Blase ein Viereck, im Shader zur Glaskugel geformt ---------- */
const VS_BLASE = `attribute vec3 aOrt; attribute vec3 aArt; uniform vec2 uRes; varying vec2 vQ; varying vec3 vArt; varying vec2 vMitte; varying float vR;
void main(){ vQ = position.xy*2.; vArt = aArt; vMitte = aOrt.xy/uRes; vR = aOrt.z/uRes.y;
  vec2 px = aOrt.xy + position.xy*2.*aOrt.z; gl_Position = vec4(px/uRes*2. - 1., 0., 1.); }`;
const FS_BLASE = `precision highp float;
uniform sampler2D tB, tZ; uniform vec2 uRes; uniform float uMass, uZeilen, uSpalten; uniform vec4 uDunkel;
varying vec2 vQ; varying vec3 vArt; varying vec2 vMitte; varying float vR;
void main(){
  float r2 = dot(vQ, vQ); if (r2 > 1.) discard;
  float z = sqrt(1. - r2), deck = vArt.y;
  // was hinter der Kugel liegt, steht in ihr auf dem Kopf und vergrößert (Kugellinse)
  vec2 uv = vMitte - vQ*vec2(vR*uRes.y/uRes.x, vR)*(.55 + .6*(1. - z));
  vec3 col = texture2D(tB, (uv - .5)/uMass + .5).rgb; col = mix(col, uDunkel.rgb, uDunkel.a*.8) * 1.15 + vec3(.02,.06,.07);
  // App-Zeichen in der Blase, leicht gewölbt
  if (vArt.x >= 0.) { vec2 k = vQ*(.78 + .30*r2)*.5 + .5; k.y = 1. - k.y;
    if (k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { float s = mod(vArt.x, uSpalten), zl = floor(vArt.x/uSpalten);
      vec4 zc = texture2D(tZ, (vec2(s, zl) + vec2(k.x, k.y))/vec2(uSpalten, uZeilen)); col = mix(col, zc.rgb, zc.a*(1. - .25*r2)); } }
  float rand = pow(1. - z, 2.4);
  col += vec3(.70, .95, 1.)*rand*.9;
  vec2 l1 = vQ - vec2(-.36, .42), l2 = vQ - vec2(.33, -.40);
  col += vec3(1.)*smoothstep(.055, 0., dot(l1*vec2(1., 1.6), l1*vec2(1., 1.6)))*.95;
  col += vec3(.8, .95, 1.)*smoothstep(.02, 0., dot(l2, l2))*.5;
  float a = smoothstep(1., .965, r2) * deck;
  gl_FragColor = vec4(col*a, a);
}`;

/* ---------- Gravitationslinse: lenkt das Licht des Hintergrunds um eine Masse ---------- */
const FS_LINSE = `precision highp float;
uniform sampler2D tB; uniform vec2 uRes, uOrt; uniform float uRadius, uStark, uMass, uDeck, uT; uniform vec4 uDunkel;
varying vec2 vUv;
void main(){
  float asp = uRes.x/uRes.y; vec2 d = (vUv - uOrt)*vec2(asp, 1.); float r = length(d) + 1e-5;
  float rE = uRadius;                                    // Einstein-Radius in Bildhöhen
  vec2 uv = vUv - (d/r) * (rE*rE/r) * uStark / vec2(asp, 1.);   // Ablenkung ~ 1/r
  vec3 col = texture2D(tB, (uv - .5)/uMass + .5).rgb;
  // zweites, gespiegeltes Bild innerhalb des Rings
  float innen = smoothstep(rE*1.02, rE*.55, r);
  col = mix(col, col*1.25, innen*.5);
  col = mix(col, uDunkel.rgb, uDunkel.a);
  float ring = exp(-pow((r - rE)/(rE*.055), 2.)); col += vec3(1., .86, .62)*ring*.55*uStark;
  float schatten = smoothstep(rE*.62, rE*.52, r); col *= 1. - schatten*uStark;
  gl_FragColor = vec4(col, 1.)*uDeck;
}`;

export function baueGl2(canvas, B = 1920, H = 1080) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(B, H, false); r.setClearColor(0x000000, 0); r.autoClear = true;
  const sz = new THREE.Scene(), kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), res = new THREE.Vector2(B, H);
  const leer = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); leer.needsUpdate = true;
  const voll = new THREE.PlaneGeometry(2, 2);
  const mWasser = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS_WASSER, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { tB: { value: leer }, uRes: { value: res }, uT: { value: 0 }, uHoehe: { value: 0 }, uRuhe: { value: 0 }, uDeck: { value: 1 }, uMass: { value: 1 }, uDunkel: { value: new THREE.Vector4(0, 0, 0, 0) } } });
  const wasser = new THREE.Mesh(voll, mWasser); wasser.frustumCulled = false; wasser.renderOrder = 1; sz.add(wasser);
  const mLinse = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS_LINSE, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { tB: { value: leer }, uRes: { value: res }, uOrt: { value: new THREE.Vector2(.5, .5) }, uRadius: { value: .3 }, uStark: { value: 0 }, uMass: { value: 1 }, uDeck: { value: 1 }, uT: { value: 0 }, uDunkel: { value: new THREE.Vector4(0, 0, 0, 0) } } });
  const linse = new THREE.Mesh(voll, mLinse); linse.frustumCulled = false; linse.renderOrder = 0; sz.add(linse);
  // Blasen
  const MAXB = 96, geo = new THREE.InstancedBufferGeometry(); geo.index = voll.index; geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, .5, 0, .5, .5, 0, -.5, -.5, 0, .5, -.5, 0]), 3)); geo.setAttribute('uv', voll.attributes.uv);
  const aOrt = new THREE.InstancedBufferAttribute(new Float32Array(MAXB * 3), 3), aArt = new THREE.InstancedBufferAttribute(new Float32Array(MAXB * 3), 3); geo.setAttribute('aOrt', aOrt); geo.setAttribute('aArt', aArt);
  const mBlase = new THREE.ShaderMaterial({ vertexShader: VS_BLASE, fragmentShader: FS_BLASE, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { tB: { value: leer }, tZ: { value: leer }, uRes: { value: res }, uMass: { value: 1 }, uZeilen: { value: 1 }, uSpalten: { value: 1 }, uDunkel: { value: new THREE.Vector4(0, 0, 0, 0) } } });
  const blasen = new THREE.Mesh(geo, mBlase); blasen.frustumCulled = false; blasen.renderOrder = 2; sz.add(blasen);
  let leerGezeigt = false;
  return {
    renderer: r, MAXB,
    /** o = { wasser: {bild, hoehe, ruhe, deck, mass, dunkel:[r,g,b,a]}, linse: {bild, ort:[x,y], radius, stark, mass, deck, dunkel}, blasen: {bild, zeichen, spalten, zeilen, mass, dunkel, liste:[[x,y,r,zeichen,deck],…]} } */
    zeichne(t, o) {
      if (!o || (!o.wasser && !o.linse && !(o.blasen && o.blasen.liste.length))) { if (!leerGezeigt) { r.clear(); leerGezeigt = true; } return; }
      leerGezeigt = false;
      wasser.visible = !!o.wasser; linse.visible = !!o.linse; blasen.visible = !!(o.blasen && o.blasen.liste.length);
      if (o.wasser) { const u = mWasser.uniforms, w = o.wasser; u.tB.value = w.bild || leer; u.uT.value = t; u.uHoehe.value = w.hoehe; u.uRuhe.value = w.ruhe || 0; u.uDeck.value = w.deck ?? 1; u.uMass.value = w.mass || 1; u.uDunkel.value.fromArray(w.dunkel || [0, 0, 0, 0]); }
      if (o.linse) { const u = mLinse.uniforms, w = o.linse; u.tB.value = w.bild || leer; u.uOrt.value.fromArray(w.ort); u.uRadius.value = w.radius; u.uStark.value = w.stark; u.uMass.value = w.mass || 1; u.uDeck.value = w.deck ?? 1; u.uT.value = t; u.uDunkel.value.fromArray(w.dunkel || [0, 0, 0, 0]); }
      if (blasen.visible) { const u = mBlase.uniforms, w = o.blasen, n = Math.min(MAXB, w.liste.length); u.tB.value = w.bild || leer; u.tZ.value = w.zeichen || leer; u.uSpalten.value = w.spalten || 1; u.uZeilen.value = w.zeilen || 1; u.uMass.value = w.mass || 1; u.uDunkel.value.fromArray(w.dunkel || [0, 0, 0, 0]);
        for (let i = 0; i < n; i++) { const [x, y, rad, z, d] = w.liste[i]; aOrt.setXYZ(i, x, H - y, rad); aArt.setXYZ(i, z ?? -1, d ?? 1, 0); }
        aOrt.needsUpdate = true; aArt.needsUpdate = true; geo.instanceCount = n; }
      r.render(sz, kam);
    }
  };
}
