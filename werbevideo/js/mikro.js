/* Das schwebende Mikrofon (Notizblock, Android-App) und der Prospekt (Notizblock und Mein Rezeptbuch).
 *
 * Was hier echt ist und was nachgezeichnet:
 *  - Die Seiten des Notizblocks und von Mein Rezeptbuch sind Bildschirmfotos der Web-Apps mit erfundenen Daten.
 *  - Die Mikrofon-Leiste über der fremden App gibt es nur in der Android-App. Sie ist hier nachgezeichnet nach
 *    Notizblock/paket/android/java/SchwebePlugin.java (Stand 1.0.3): Farben, Maße in dp, Reihenfolge der Knöpfe.
 *    Die Sätze der Leiste sind die Antworten der echten App auf die gesprochenen Sätze (im Browser abgefragt).
 *  - Die „andere App“ (eine Nachricht) und der Laden „Mustermarkt“ mit seinem Prospekt sind erfunden.
 *
 * Maße: ein Schirm ist 392 × 850 dp. Die Leiste: Grund #0B3154 mit 60 % Deckkraft, Knopf #0B6F7A mit 70 %,
 * beim Zuhören #C62828 mit 85 %, Haken #2F6A4A mit 85 %; Knopf 56 dp, 104 dp über dem unteren Rand. */
window.baueMikro = function ({ tl, Z }) {
  const $ = (s) => document.querySelector(s), $$ = (s) => Array.from(document.querySelectorAll(s));
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" stroke="none"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const KAM = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const worte = (satz, k) => satz.split(' ').map((w, i) => `<span class="w${k}" style="opacity:0">${w}${i < satz.split(' ').length - 1 ? ' ' : ''}</span>`).join('');
  /** Leiste mit drei Textständen: a = „Ich höre zu …“, b = was gerade gesprochen wird, c = Antwort der App (nimmt erst Platz, wenn sie da ist) */
  const leiste = (id, satz, antwort) => `
    <div class="leiste" id="${id}L"><div class="in"><div class="x">✕</div><div class="m">–</div>
      <div class="mitte" id="${id}Mi"><div class="zeile" style="position:relative">
        <div id="${id}a" style="opacity:0;position:absolute;left:0;right:0;top:0">Ich höre zu …</div>
        <div id="${id}b">${worte(satz, id)}</div>
        <div id="${id}c" style="display:none;opacity:0">${antwort}</div></div>
        <div class="antw" id="${id}A" style="display:none;opacity:0"><b>Rückgängig</b><u>✓</u></div></div>
      <div class="kam">${KAM}</div><div style="width:56px;flex:none"></div></div></div>
    <div class="welle" id="${id}W1"></div><div class="welle" id="${id}W2"></div>
    <div class="mik" id="${id}M"><div class="rot" id="${id}R"></div>${MIC}</div>
    <div class="tippring" id="${id}TR"></div><div class="tipp" id="${id}T"></div>`;
  const ST = '<span>10:24</span><span style="display:flex;gap:5px;align-items:center"><svg width="15" height="11" viewBox="0 0 15 11"><path d="M1 10h2V7H1zm4 0h2V5H5zm4 0h2V3H9zm4 0h2V0h-2z" fill="currentColor"/></svg><svg width="22" height="11" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="2.5" fill="none" stroke="currentColor"/><rect x="2" y="2" width="13" height="7" rx="1.2" fill="currentColor"/><rect x="19.5" y="3.5" width="2" height="4" rx="1" fill="currentColor"/></svg></span>';

  /* ---------- die erfundene andere App: eine Nachricht wird geschrieben ---------- */
  const SATZ3 = 'Die Montage dauert zwei Tage. Als Termin schlage ich die zweite Januarwoche vor.';
  const app2 = `<div class="ebene app2" id="mkApp2">
    <div class="st">${ST}</div>
    <div class="kopf"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Neue Nachricht<span class="probe">andere App · Beispiel</span></div>
    <div class="feld" style="top:78px"><span>An</span>Erika Musterfrau</div>
    <div class="feld" style="top:118px"><span>Betreff</span>Angebot für den Gartenzaun</div>
    <div class="text"><p>Guten Tag Frau Musterfrau,</p><p>vielen Dank für Ihre Anfrage. Gern erstellen wir Ihnen ein Angebot für den Gartenzaun: 24 Meter, Höhe 1,20 m, Lärche natur.</p>
      <p>Im Preis enthalten sind die Pfosten, das Tor zur Straße und alle Fundamente. Das alte Holz nehmen wir mit.</p>
      <p>Für die Lasur stehen drei Farbtöne zur Wahl. Ein Muster bringe ich zum Aufmaß mit.</p>
      <p>Das Aufmaß dauert eine halbe Stunde. Danach erhalten Sie das Angebot schriftlich, mit Zeichnung.</p>
      <p id="mkTipp">${[...SATZ3].map((c) => `<span class="tz" style="opacity:0">${c}</span>`).join('')}</p></div>
    <div class="fuss"><i></i><i style="border-radius:50%"></i><i></i><span style="margin-left:auto;font-weight:700;color:#1f6feb">Senden</span></div><div class="nav"></div></div>`;

  /* ---------- der erfundene Laden mit Prospekt ---------- */
  const O = { // kleine Zeichnungen für die Angebote
    apfel: '<circle cx="48" cy="52" r="26" fill="#dc2626"/><circle cx="84" cy="56" r="24" fill="#65a30d"/><path d="M48 26q4-12 14-12" stroke="#4d7c0f" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="44" rx="6" ry="9" fill="#fff" opacity=".35"/>',
    tomate: '<circle cx="46" cy="54" r="25" fill="#ef4444"/><circle cx="86" cy="58" r="21" fill="#dc2626"/><path d="M36 32l10 6 10-6-4 10-12 0z" fill="#15803d"/><path d="M78 40l8 5 8-5-3 8-10 0z" fill="#15803d"/>',
    gurke: '<rect x="14" y="36" width="104" height="26" rx="13" fill="#3f8f3a" transform="rotate(-12 64 48)"/><rect x="22" y="40" width="70" height="5" rx="2.5" fill="#86c77a" opacity=".6" transform="rotate(-12 64 48)"/>',
    moehre: '<path d="M20 70l60-30 8 14z" fill="#f97316"/><path d="M30 80l58-24 6 14z" fill="#fb923c"/><path d="M84 42q10-16 24-14M90 56q12-12 26-6" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>',
    mandarine: '<path d="M14 84L40 16h52l26 68z" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 4" opacity=".7"/><circle cx="48" cy="60" r="19" fill="#f97316"/><circle cx="82" cy="60" r="19" fill="#fb923c"/><circle cx="65" cy="36" r="18" fill="#f59e0b"/><path d="M65 18q6-8 14-6" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>',
    kaffee: '<path d="M38 18h52l6 66H32z" fill="#7c2d12"/><rect x="44" y="40" width="40" height="26" rx="4" fill="#fde68a"/><ellipse cx="64" cy="53" rx="9" ry="6" fill="#7c2d12"/><path d="M38 18h52l-4-8H42z" fill="#9a3412"/>',
    brot: '<path d="M16 62q0-34 48-34t48 34v10q0 8-8 8H24q-8 0-8-8z" fill="#d6a86b"/><path d="M40 40l8 14M60 36l8 14M80 40l8 14" stroke="#a9773e" stroke-width="4" stroke-linecap="round"/>',
    banane: '<path d="M22 34q10 44 84 34q-30 26-62 12T22 34z" fill="#facc15"/><path d="M22 34q-2-8 6-10" stroke="#854d0e" stroke-width="5" fill="none" stroke-linecap="round"/>',
    zitrone: '<ellipse cx="50" cy="52" rx="28" ry="21" fill="#fde047" transform="rotate(-14 50 52)"/><ellipse cx="88" cy="56" rx="24" ry="18" fill="#facc15" transform="rotate(10 88 56)"/>',
    eier: '<rect x="14" y="48" width="100" height="30" rx="8" fill="#d6c7a1"/><ellipse cx="36" cy="44" rx="13" ry="17" fill="#fff7ed"/><ellipse cx="64" cy="44" rx="13" ry="17" fill="#fdf2e0"/><ellipse cx="92" cy="44" rx="13" ry="17" fill="#fff7ed"/>',
    glas: '<rect x="40" y="30" width="48" height="52" rx="9" fill="#be123c"/><rect x="44" y="18" width="40" height="14" rx="4" fill="#e5e7eb"/><rect x="48" y="46" width="32" height="20" rx="3" fill="#fff" opacity=".85"/>',
    butter: '<rect x="20" y="36" width="88" height="40" rx="6" fill="#fde68a"/><path d="M20 42q44-14 88 0" fill="none" stroke="#f5d060" stroke-width="3"/><rect x="36" y="48" width="56" height="16" rx="3" fill="#fff" opacity=".7"/>'
  };
  const ang = (o, n, e, p) => `<div class="ang"><svg viewBox="0 0 128 88">${O[o]}</svg><b>${n}</b><i>${e}</i><em>${p}</em></div>`;
  const ladenApp = `<div class="ebene laden" id="mkLaden" style="opacity:0">
    <div class="st">${ST}</div>
    <div class="kopf"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5M4 9v11h16V9M9 20v-6h6v6"/></svg><b>Mustermarkt</b><span class="probe">erfundener Laden · Beispiel</span></div>
    <div class="reiter"><u>Prospekt</u><span>Coupons</span><span>Märkte</span></div>
    <div class="blatt" id="mkBlatt">
      <div class="seite"><h4>Frisch und knackig</h4><small>Angebote der Woche · gültig bis Samstag</small><div class="gitter">${ang('apfel', 'Äpfel', '1 kg', '1,79')}${ang('tomate', 'Tomaten', '500 g', '1,49')}${ang('gurke', 'Salatgurke', 'Stück', '0,69')}${ang('moehre', 'Möhren', '1 kg', '0,99')}${ang('banane', 'Bananen', '1 kg', '1,29')}${ang('zitrone', 'Zitronen', 'Netz 500 g', '0,99')}</div><div class="sz">Seite 1 von 8</div></div>
      <div class="seite"><h4>Fürs Frühstück</h4><small>Angebote der Woche · gültig bis Samstag</small><div class="gitter">${ang('mandarine', 'Mandarinen', 'Netz 1 kg', '1,99')}${ang('kaffee', 'Kaffee', '500 g', '4,49')}${ang('brot', 'Landbrot', '750 g', '1,89')}${ang('butter', 'Butter', '250 g', '1,69')}${ang('eier', 'Eier', '10 Stück', '2,19')}${ang('glas', 'Konfitüre', '450 g', '1,59')}</div><div class="sz">Seite 2 von 8</div></div>
    </div><div class="nav" style="background:#fffdf5"></div></div>`;

  const tel = (id, x, y, s, innen) => `<div class="tel" id="${id}" style="left:${x}px;top:${y}px"><div class="glas" style="width:${392 * s}px;height:${850 * s}px"><div class="scr" style="width:392px;height:850px;transform:scale(${s})">${innen}</div></div></div>`;
  const bild = (id, n, stil = '') => `<img class="voll" id="${id}" src="assets/shots/${n}.jpg" alt="" style="width:392px;${stil}">`;
  const schritt = (n, t) => `<div class="schritt"><i>${n}</i>${t}</div>`;
  const NB = 'assets/icons/m/eigen-notizblock.png', RB = 'assets/icons/m/markt-rezeptbuch.png';

  $('#cMik').innerHTML = `
    <div class="mtxt" id="mt1" style="top:186px"><div class="chipzeile"><img src="${NB}" alt=""><b>Notizblock</b><span class="droid">Android-App</span></div>
      <h2>Das Mikrofon schwebt <em>über anderen Apps.</em></h2>
      <p>Wie eine Sekretärin: Sie schreibt im Hintergrund mit, während du in einer anderen App arbeitest.</p>
      <div style="margin-top:34px">${schritt(1, 'Mikrofon antippen')}${schritt(2, 'Sprechen')}${schritt(3, 'Der Notizblock sortiert ein')}${schritt(4, 'Der Termin steht im Kalender')}</div></div>
    <div class="mtxt" id="mt2" style="top:186px"><div class="chipzeile"><img src="${NB}" alt=""><b>Notizblock</b><span class="droid">Android-App</span></div>
      <h2>Im Prospekt blättern. <em>Die Liste einsprechen.</em></h2>
      <p>Vom Einkaufszettel aus öffnet sich die App des Ladens. Das Mikrofon bleibt darüber und schreibt auf den Zettel dieses Ladens.</p></div>
    <div class="mtxt" id="mt3" style="top:186px"><div class="chipzeile"><img src="${RB}" alt=""><b>Mein Rezeptbuch</b><span class="droid">Android-App</span></div>
      <h2>Dasselbe Mikrofon <em>in Mein Rezeptbuch.</em></h2>
      <p>Über dem Prospekt und über der App des Ladens. Dazu ein Mikrofon an jeder Abteilung der Einkaufsliste.</p></div>
    <div id="mkCam">
      ${tel('mkPhone', 1010, 52, 1.12, `${bild('mkKal1', 'nb-kalender-tag', 'opacity:0')}${bild('mkKal2', 'nb-kalender-gerollt', 'opacity:0')}<div class="marke" id="mkMarke" style="top:0;height:0;left:19px;right:31px"></div>${app2}${ladenApp}
        <div class="ebene" id="mkUeber">${leiste('mks', 'Termin am Freitag um 14 Uhr Zahnarzt', 'Termin: Zahnarzt · Fr., 8. Jan., 14:00 Uhr')}</div>
        <div class="ebene" id="mkUeber2" style="opacity:0">${leiste('mkp', 'zwei Netze Mandarinen und Kaffee', '+ 2 Netze Mandarinen · Mustermarkt, + Kaffee · Mustermarkt')}<div class="tipp" id="pWisch"></div></div>`)}
    </div>
    ${tel('mkPhoneB', 1408, 150, 0.92, `${bild('mkB1', 'nb-einkauf-vorher')}${bild('mkB2', 'nb-einkauf-gerollt', 'opacity:0')}${bild('mkB3', 'rezept-4', 'opacity:0')}
        <div class="marke" id="mkMarkeB1" style="top:0;height:0"></div><div class="marke" id="mkMarkeB2" style="top:0;height:0"></div>
        <div class="mik" id="mkBM" style="opacity:0">${MIC}</div>`)}
    <div class="telname" id="mkNameB1" style="left:1408px;top:84px"><img src="${NB}" alt="">Einkaufszettel im Notizblock</div>
    <div class="telname" id="mkNameB2" style="left:1408px;top:84px"><img src="${RB}" alt="">Einkaufsliste in Mein Rezeptbuch</div>
    <div class="mkchip" id="mkChip1">2 Netze Mandarinen</div><div class="mkchip" id="mkChip2">Kaffee</div>
    <svg id="mkFaden" viewBox="0 0 1920 1080"><defs><linearGradient id="mkFg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6ee7d3"/><stop offset="1" stop-color="#ffb35c"/></linearGradient></defs>
      <path id="mkPfad" class="draw" pathLength="1" d="M1296 868 C1370 1010 1600 1040 1740 842" fill="none" stroke="url(#mkFg)" stroke-width="5" stroke-linecap="round" opacity="0"/></svg>
    <div id="mkFunke">${MIC}</div>
    <div class="cap" id="capMik" style="left:120px;top:934px;opacity:0;line-height:1.5">Leiste nachgezeichnet nach der Android-App 1.0.3<br>andere App und Angaben erfunden</div>
    <div class="cap" id="capPro" style="left:120px;top:934px;opacity:0;line-height:1.5">Laden und Prospekt erfunden · Leiste nachgezeichnet<br>Einkaufszettel und -liste: Bildschirmfotos, Beispiel-Daten</div>`;

  /* ---------- Bausteine der Bewegung (nur reine Eigenschafts-Tweens, damit jedes Einzelbild stimmt) ---------- */
  const tipp = (id, t) => { // Fingertipp auf das Mikrofon: Punkt und Ring
    tl.fromTo(`#${id}T`, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .16, ease: 'power2.out', immediateRender: false }, t - .16);
    tl.to(`#${id}T`, { opacity: 0, scale: .8, duration: .22 }, t + .06);
    tl.fromTo(`#${id}TR`, { opacity: .95, scale: .7 }, { opacity: 0, scale: 2.6, duration: .55, ease: 'power2.out', immediateRender: false }, t);
  };
  const ort = (id, right, bottom) => { for (const s of ['T', 'TR']) { const e = $(`#${id}${s}`); e.style.right = right + 'px'; e.style.bottom = bottom + 'px'; e.style.left = 'auto'; e.style.top = 'auto'; e.style.margin = '0 -22px -22px 0'; } };
  ort('mks', 28, 132); ort('mkp', 28, 132);
  /** Leiste aufklappen (schmal → breit), Knopf rot = hört zu */
  const auf = (id, t) => {
    tl.to(`#${id}L`, { width: 372, right: 10, backgroundColor: 'rgba(11,49,84,0.6)', duration: .28, ease: 'power2.out' }, t);
    tl.to(`#${id}M`, { right: 10, duration: .28, ease: 'power2.out' }, t);
    tl.to(`#${id}R`, { opacity: 1, duration: .15 }, t + .05);
    tl.to(`#${id}a`, { opacity: 1, duration: .15 }, t + .12);
    for (const [w, d] of [['W1', 0], ['W2', .55]]) tl.fromTo(`#${id}${w}`, { opacity: .85, scale: .75, right: -2 }, { opacity: 0, scale: 2.1, duration: 1.1, ease: 'power1.out', repeat: 1, immediateRender: false }, t + .2 + d);
  };
  /** gesprochene Wörter erscheinen einzeln */
  const sprich = (id, t, dt) => { tl.to(`#${id}a`, { opacity: 0, duration: .1 }, t - .08); $$(`.w${id}`).forEach((w, i) => tl.set(w, { opacity: 1 }, t + i * dt)); };
  /** So hoch wird die Leiste mit der Antwort (gemessen am Inhalt, in dp) */
  const hoehe = (id) => { const b = $(`#${id}b`), c = $(`#${id}c`), A = $(`#${id}A`); b.style.display = 'none'; c.style.display = 'block'; A.style.display = 'flex'; const h = Math.max(56, $(`#${id}Mi`).offsetHeight + 6); b.style.display = ''; c.style.display = 'none'; A.style.display = 'none'; return h; };
  const HOCH = { mks: hoehe('mks'), mkp: hoehe('mkp') };
  /** Antwort der App: Text wechselt, „Rückgängig“ und Haken erscheinen, die Leiste wird höher, der Knopf wieder grün */
  const antwort = (id, t) => { const hoch = HOCH[id];
    tl.to(`#${id}b`, { opacity: 0, duration: .1 }, t - .1); tl.set(`#${id}b`, { display: 'none' }, t); tl.set(`#${id}c`, { display: 'block' }, t); tl.set(`#${id}A`, { display: 'flex' }, t);
    tl.to(`#${id}c`, { opacity: 1, duration: .18 }, t + .06); tl.to(`#${id}A`, { opacity: 1, duration: .2 }, t + .14);
    tl.to(`#${id}L`, { height: hoch, duration: .2, ease: 'power2.out' }, t); tl.to(`#${id}M`, { bottom: 104 + (hoch - 56) / 2, duration: .2, ease: 'power2.out' }, t);
    tl.to(`#${id}R`, { opacity: 0, duration: .2 }, t);
  };
  /** Haken getippt: die Leiste wird wieder zum Knopf */
  const zu = (id, t) => {
    tl.to([`#${id}c`, `#${id}A`], { opacity: 0, duration: .12 }, t);
    tl.to(`#${id}L`, { width: 56, right: 0, height: 56, backgroundColor: 'rgba(11,49,84,0)', duration: .26, ease: 'power2.in' }, t + .05);
    tl.to(`#${id}M`, { right: 0, bottom: 104, duration: .26, ease: 'power2.in' }, t + .05);
  };
  /** wo der Haken sitzt (Abstand von rechts und unten in dp), für den Fingertipp */
  const hakenOrt = (id) => ({ right: 146, bottom: 104 + 3 + 2 + 22 });

  /* ================= 1 · Das schwebende Mikrofon (Z.MIK … Z.PRO) ================= */
  const M = Z.MIK, P = Z.PRO, S1 = '#mt1 .schritt';
  tl.set('#mkPhoneB', { opacity: 0 }, 0); tl.set(['#mkNameB1', '#mkNameB2'], { opacity: 0 }, 0);
  tl.fromTo('#mt1', { opacity: 0 }, { opacity: 1, duration: .01, immediateRender: false }, M - .24);
  tl.fromTo('#mt1 .chipzeile', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'power3.out' }, M - .12);
  tl.fromTo('#mt1 h2', { y: 40, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .65, ease: 'power3.out' }, M + .03);
  tl.fromTo('#mt1 p', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power2.out' }, M + .75);
  tl.fromTo(S1, { x: -40, opacity: 0 }, { x: 0, opacity: .28, duration: .4, stagger: .1, ease: 'power3.out' }, M + 1.3);
  tl.fromTo('#capMik', { opacity: 0 }, { opacity: 1, duration: .5 }, M + 1.6);
  tl.fromTo('#mkPhone', { y: 1000, rotation: 6, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: .9, ease: 'power3.out' }, M - .2);
  // in der anderen App wird weitergeschrieben
  const tz = $$('#mkTipp .tz'); tz.forEach((c, i) => tl.set(c, { opacity: 1 }, M + .5 + (i < 30 ? i * .055 : 5.9 + (i - 30) * .05)));
  // Fahrt auf die untere Hälfte, damit das Mikrofon groß im Bild steht
  tl.fromTo('#mkCam', { scale: 1, y: 0 }, { scale: 1.9, y: -82, duration: 1.05, ease: 'power2.inOut', immediateRender: false }, M + 1.25);
  tl.to(`${S1}:nth-child(1)`, { opacity: 1, duration: .25 }, M + 2.4);
  tipp('mks', M + 2.45); auf('mks', M + 2.5);
  tl.to(`${S1}:nth-child(2)`, { opacity: 1, duration: .25 }, M + 3.25);
  sprich('mks', M + 3.3, .26);
  tl.to(`${S1}:nth-child(3)`, { opacity: 1, duration: .25 }, M + 5.45);
  antwort('mks', M + 5.45);
  tl.set(['#mksT', '#mksTR'], hakenOrt('mks'), M + 6.5); tipp('mks', M + 6.9);
  zu('mks', M + 6.95);
  // zurück in den Notizblock: die andere App geht weg, der Knopf auch (in der eigenen App steht er nicht)
  tl.to('#mkCam', { scale: 1, y: 0, duration: .8, ease: 'power2.inOut' }, M + 7.3);
  tl.to('#mkApp2', { yPercent: 6, opacity: 0, duration: .4, ease: 'power2.in' }, M + 7.65);
  tl.to('#mkUeber', { opacity: 0, duration: .25 }, M + 7.6);
  tl.fromTo('#mkKal1', { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: .45, ease: 'power2.out', immediateRender: false }, M + 7.8);
  tl.fromTo('#mkKal2', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.inOut', immediateRender: false }, M + 8.45);
  tl.to('#mkKal1', { y: -40, duration: .5, ease: 'power2.inOut' }, M + 8.45);
  tl.to(`${S1}:nth-child(4)`, { opacity: 1, duration: .25 }, M + 8.9);
  tl.set('#mkMarke', { top: 504, height: 126 }, M + 8.8);
  tl.fromTo('#mkMarke', { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)', immediateRender: false }, M + 8.95);
  tl.to('#mkCam', { scale: 1.32, y: -40, duration: .9, ease: 'power2.inOut' }, M + 9.0);
  tl.to('#mkMarke', { opacity: .55, duration: .3, yoyo: true, repeat: 1 }, M + 9.8);

  /* ================= 2 · Prospekt (Z.PRO … Z.N3) ================= */
  tl.to(['#mt1', '#capMik'], { opacity: 0, x: -60, duration: .4, ease: 'power2.in' }, P - .5);
  tl.to('#mkCam', { scale: 1, y: 0, duration: .6, ease: 'power2.inOut' }, P - .5);
  tl.to('#mkPhone', { x: -130, duration: .6, ease: 'power2.inOut' }, P - .5);
  tl.to(['#mkKal1', '#mkKal2', '#mkMarke'], { opacity: 0, duration: .3 }, P - .3);
  tl.fromTo('#mkLaden', { opacity: 0, yPercent: 5 }, { opacity: 1, yPercent: 0, duration: .4, ease: 'power2.out', immediateRender: false }, P - .25);
  tl.fromTo('#mkUeber2', { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, P + .05);
  tl.set('#mkCam', { transformOrigin: '1112px 868px' }, P + .1);
  tl.fromTo('#mt2', { opacity: 0, x: 0 }, { opacity: 1, duration: .01, immediateRender: false }, P);
  tl.fromTo('#mt2 .chipzeile', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'power3.out' }, P + .05);
  tl.fromTo('#mt2 h2', { y: 40, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .65, ease: 'power3.out' }, P + .15);
  tl.fromTo('#mt2 p', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power2.out' }, P + .6);
  tl.fromTo('#capPro', { opacity: 0 }, { opacity: 1, duration: .5 }, P + 1.0);
  tl.fromTo('#mkPhoneB', { y: 900, rotation: -5, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: .85, ease: 'power3.out', immediateRender: false }, P + .2);
  tl.fromTo('#mkNameB1', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power2.out', immediateRender: false }, P + .75);
  // blättern: der Finger wischt, die Seite wechselt
  const pw = $('#pWisch'); pw.style.left = 'auto'; pw.style.top = 'auto'; pw.style.margin = '0'; pw.style.right = '60px'; pw.style.bottom = '420px';
  tl.fromTo('#pWisch', { opacity: 0, x: 0 }, { opacity: .9, duration: .15, immediateRender: false }, P + .85);
  tl.to('#pWisch', { x: -230, duration: .5, ease: 'power2.inOut' }, P + 1.0); tl.to('#pWisch', { opacity: 0, duration: .15 }, P + 1.45);
  tl.to('#mkBlatt', { x: -360, duration: .55, ease: 'power2.inOut' }, P + 1.0);
  // heran an die Leiste, antippen, sprechen
  tl.to('#mkCam', { scale: 1.34, y: -70, duration: .7, ease: 'power2.inOut' }, P + 1.55);
  tipp('mkp', P + 2.2); auf('mkp', P + 2.25);
  sprich('mkp', P + 2.65, .2);
  antwort('mkp', P + 3.9);
  // die zwei Sachen fliegen auf den Einkaufszettel daneben
  [['#mkChip1', 0, 306], ['#mkChip2', .12, 710]].forEach(([c, d, yb]) => {
    tl.fromTo(c, { x: 920 + d * 1900, y: 632, scale: .6, opacity: 0 }, { opacity: 1, scale: 1, duration: .22, ease: 'back.out(2)', immediateRender: false }, P + 4.12 + d);
    tl.to(c, { x: 1470, y: 150 + 12 + yb * .92, duration: .55, ease: 'power2.inOut' }, P + 4.4 + d);
    tl.to(c, { opacity: 0, scale: .7, duration: .2 }, P + 4.95 + d);
  });
  tl.to('#mkCam', { scale: 1, y: 0, duration: .65, ease: 'power2.inOut' }, P + 4.4);
  tl.fromTo('#mkB2', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.inOut', immediateRender: false }, P + 4.55);
  tl.to('#mkB1', { y: -30, duration: .45, ease: 'power2.inOut' }, P + 4.55);
  [['#mkMarkeB1', 0, 299, 68], ['#mkMarkeB2', .12, 704, 68]].forEach(([m, d, top, h]) => { tl.set(m, { top, height: h }, P + 4.6);
    tl.fromTo(m, { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2)', immediateRender: false }, P + 4.95 + d); tl.to(m, { opacity: 0, duration: .25 }, P + 5.4); });
  tl.set(['#mkpT', '#mkpTR'], hakenOrt('mkp'), P + 4.6); tipp('mkp', P + 5.0); zu('mkp', P + 5.05);

  /* ================= 3 · dasselbe Mikrofon in Mein Rezeptbuch ================= */
  tl.to(['#mt2'], { opacity: 0, x: -60, duration: .35, ease: 'power2.in' }, P + 5.1);
  tl.fromTo('#mt3', { opacity: 0, x: 0 }, { opacity: 1, duration: .01, immediateRender: false }, P + 5.4);
  tl.fromTo('#mt3 .chipzeile', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: .45, ease: 'power3.out' }, P + 5.4);
  tl.fromTo('#mt3 h2', { y: 40, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .6, ease: 'power3.out' }, P + 5.5);
  tl.fromTo('#mt3 p', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power2.out' }, P + 5.9);
  // das zweite Telefon dreht sich: aus dem Notizblock wird Mein Rezeptbuch
  tl.to('#mkPhoneB', { rotationY: 90, duration: .26, ease: 'power2.in', transformPerspective: 1400 }, P + 5.42);
  tl.set(['#mkB1', '#mkB2'], { opacity: 0 }, P + 5.69); tl.set('#mkB3', { opacity: 1 }, P + 5.69);
  tl.set('#mkNameB1', { opacity: 0 }, P + 5.69); tl.set('#mkNameB2', { opacity: 1 }, P + 5.69);
  tl.fromTo('#mkPhoneB', { rotationY: -90 }, { rotationY: 0, duration: .32, ease: 'power2.out', transformPerspective: 1400, immediateRender: false }, P + 5.7);
  // der Faden: dasselbe Mikrofon wandert hinüber
  tl.fromTo('#mkPfad', { opacity: 0, strokeDashoffset: 1 }, { opacity: .9, strokeDashoffset: 0, duration: .7, ease: 'power2.inOut', immediateRender: false }, P + 5.85);
  tl.fromTo('#mkFunke', { x: 1296, y: 868, opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .2, immediateRender: false }, P + 5.85);
  tl.to('#mkFunke', { keyframes: [{ x: 1400, y: 982, duration: .25, ease: 'none' }, { x: 1560, y: 1012, duration: .25, ease: 'none' }, { x: 1740, y: 842, duration: .3, ease: 'power1.out' }] }, P + 5.9);
  tl.to('#mkFunke', { opacity: 0, scale: 1.6, duration: .25 }, P + 6.7);
  tl.fromTo('#mkBM', { opacity: 0, scale: .2 }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2.6)', immediateRender: false }, P + 6.65);
  tl.to('#mkPfad', { opacity: 0, duration: .35 }, P + 6.85);
  // Abgang: Platz für die drei Telefone von Mein Rezeptbuch
  tl.to(['#mt3', '#capPro'], { opacity: 0, x: -80, duration: .4, ease: 'power2.in' }, Z.N3 - .4);
  tl.to('#mkPhone', { x: -700, rotation: -12, opacity: 0, duration: .5, ease: 'power3.in' }, Z.N3 - .43);
  tl.to(['#mkPhoneB', '#mkNameB2'], { x: 500, opacity: 0, duration: .45, ease: 'power3.in' }, Z.N3 - .38);
};
