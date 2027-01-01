/* Die vier Haupt-Apps auf der Mittelachse (Sichttest 01.01.2027). Je App 6 Takte = 24 Schläge, alles mittig:
 *   Schlag 0   Zeichen und Name groß in der Mitte, darunter ein kurzer Satz.
 *   Schlag 4   Name und Satz gehen. Das Zeichen öffnet sich zur App: sie steht abgedunkelt in der Mitte.
 *              Davor leuchten nacheinander die Stichworte auf (Schlag 4, 7, 10, 13), immer nur eines und immer an
 *              derselben Stelle; das Bild dahinter wechselt zur passenden Ansicht.
 *   Schlag 16  Das letzte Stichwort geht. Die App wird hell und kommt nah heran (das Telefon läuft oben und unten
 *              aus dem Bild), die Kamera steht auf dem Teil, um den es geht. Freier Blick bis zum Ende der Szene.
 *
 * Jedes Stichwort gehört zu einer Ansicht, die es in der App gibt (Bildschirmfotos der Web-Apps, erfundene Daten).
 * Die Sätze unter den Namen: „Alles an einem Ort.“ steht so auf der Startseite der Privaten Akte („Alles Wichtige an einem Ort“),
 * „Was kochen wir heute?“ und „Was mixen wir heute?“ sind die Überschriften der Startseiten von Mein Rezeptbuch und Mein Mixarium.
 *
 * Freier Blick: z = wie nah (1 = ganzes Telefon), f = welche Höhe des Schirms in der Bildmitte steht (0 oben, 1 unten), von → bis.
 * Der Notizblock zeigt dort, wie ein gesprochener Satz zum Termin wird: fünf Bildschirmfotos desselben Fensters, in dem der Satz
 * Stück für Stück steht (werkzeug/aufnahme/notizblock-bilder.mjs), dann der Kalender mit dem Eintrag. */
window.baueApps = function ({ tl, Z, ic, fxStreak }) {
  const $ = (s) => document.querySelector(s);
  const BEAT = 60 / 128;
  const LISTE = [
    { t: Z.N1, bis: Z.N2, farbe: '110,231,211', ic: 'm/eigen-private-akte', name: 'Private Akte', satz: 'Alles an einem Ort.',
      worte: [['Unterlagen', 'akte-2'], ['Fristen', 'akte-3'], ['Portemonnaie', 'akte-4'], ['Suche', 'akte-5']],
      blick: { bilder: ['akte-1'], film: { src: 'akte.mp4', von: 1.5 }, z: 1.6, f: [0.33, 0.36] } },          // die Suche: Wort tippen, Treffer erscheinen
    { t: Z.N2, bis: Z.MIK, farbe: '124,156,255', ic: 'm/eigen-notizblock', name: 'Notizblock', satz: 'Kein normaler Notizblock.',
      worte: [['Einfach sprechen', 'nb-start'], ['Wird sofort zum Termin', 'nb-kalender-tag'], ['Einkauf', 'nb-einkauf'], ['Prospekte', 'nb-prospekt-markiert']],
      blick: { bilder: ['nb-sprechen-0', 'nb-sprechen-1', 'nb-sprechen-2', 'nb-sprechen-3', 'nb-sprechen-4', 'nb-kalender-liste'], satz: 1, z: 1.6, f: [0.67, 0.61] }, ende: 'mikro', farbeBis: Z.N3 },
    { t: Z.N3, bis: Z.N4, tisch: 1, farbe: '255,160,90', ic: 'm/markt-rezeptbuch', name: 'Mein Rezeptbuch', satz: 'Was kochen wir heute?',
      worte: [['Rezepte', 'rezept-1'], ['Wochenplan', 'rezept-3'], ['Einkaufsliste', 'rezept-4'], ['Kochen', 'rezept-5']],
      blick: { bilder: ['rezept-1'], film: { src: 'rezeptbuch.mp4', von: 0.9 }, z: 1.5, f: [0.36, 0.5] } },
    { t: Z.N4, bis: Z.K, ende: 'wasser', farbe: '90,170,255', ic: 'm/markt-mixarium', name: 'Mein Mixarium', satz: 'Was mixen wir heute?',
      worte: [['Cocktails', 'mix-1'], ['Mengen', 'mix-3'], ['Mixen', 'mix-4'], ['Alkoholfrei', 'mix-2']],
      blick: { bilder: ['mix-1'], film: { src: 'mixarium.mp4', von: 0.7 }, z: 1.5, f: [0.36, 0.5] } },
  ];
  const phones = $('#phones'), cN = $('#cN');
  const gross = (w) => (w.length > 18 ? 108 : w.length > 12 ? 124 : 140);   // lange Stichworte etwas kleiner, damit sie in eine Zeile passen
  LISTE.forEach((A, i) => {
    const seg = document.createElement('div'); seg.className = 'mseg'; seg.id = 'mseg' + i;
    seg.innerHTML = `<div class="mscrim"></div><div class="micon">${ic(A.ic)}</div>` +
      `<div class="mtitel"><div class="mname">${A.name}</div><div class="msatz">${A.satz}</div></div>` +
      A.worte.map(([w], k) => `<div class="mwort" id="mw${i}_${k}" style="font-size:${gross(w)}px">${w}</div>`).join('');
    cN.appendChild(seg);
    const t3 = A.t + 16 * BEAT, b = document.createElement('div'); b.className = 'mbuehne'; b.id = 'mb' + i;
    const bilder = A.worte.map(([, n], k) => `<img class="mv" id="mv${i}_${k}" src="assets/shots/${n}.jpg" alt=""${k ? ' style="opacity:0"' : ''}>`).join('')
      + A.blick.bilder.map((n, k) => `<img class="mv" id="mbl${i}_${k}" src="assets/shots/${n}.jpg" alt="" style="opacity:0">`).join('')
      + (A.blick.film ? `<video id="mf${i}" src="assets/clips/${A.blick.film.src}" muted playsinline data-start="${(t3 - 0.1).toFixed(3)}" data-duration="${(A.bis - t3 + 0.1 + (A.ende === 'wasser' ? 0.3 : -0.05)).toFixed(3)}" data-media-start="${A.blick.film.von}" data-track-index="${i % 2 ? 4 : 1}" style="opacity:0"></video>` : '')
      + (A.blick.satz ? '<div class="mtring" id="mtr' + i + '"></div><div class="marke" id="mmk' + i + '"></div>' : '');
    b.innerHTML = `<div class="mglut" id="mgl${i}" style="--f:${A.farbe}"></div><div class="tel mtel" id="mtel${i}"><div class="glas">${bilder}<div class="glare"></div></div></div>`;
    phones.appendChild(b);
  });

  const DUNKEL = 'brightness(0.55) saturate(0.9) blur(1.5px)', HELL = 'brightness(1) saturate(1) blur(0px)';
  const GLUT = '0px 0px 70px rgba(110,231,211,1), 0px 6px 40px rgba(0,0,0,0.9)', RUHE = '0px 0px 18px rgba(110,231,211,0), 0px 6px 40px rgba(0,0,0,0.9)';
  LISTE.forEach((A, i) => {
    const t = A.t, e = A.bis, te = t - 0.2, bt = (n) => t + n * BEAT, t2 = bt(4), t3 = bt(16);   // te: der Auftritt beginnt kurz vor dem Takt, damit kein leeres Bild steht
    const S = '#mseg' + i, T = '#mtel' + i, B = '#mb' + i, K = A.blick, dy = (f) => K.z * (476 - 952 * f);   // dy: so weit rückt das Telefon, damit die Höhe f des Schirms in der Bildmitte steht
    // Hintergrundfarbe je App; der Küchentisch liegt unter den beiden Küchen-Apps
    tl.to('#nb' + i, { opacity: 1, duration: 0.8, ease: 'sine.inOut' }, t - 0.3);
    if (A.ende !== 'wasser') tl.to('#nb' + i, { opacity: 0, duration: 0.8, ease: 'sine.inOut' }, (A.farbeBis || e) - 0.4);
    if (A.tisch) tl.to('#tisch', { opacity: 0.5, duration: 0.9, ease: 'sine.inOut' }, t - 0.3);

    // 1 · Zeichen und Name groß in der Mitte, darunter der kurze Satz
    tl.fromTo(S, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, te - 0.02);
    tl.fromTo(S + ' .micon', { scale: 0, rotation: -20, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: 'back.out(2)' }, te);
    tl.fromTo(S + ' .mname', { y: 50, opacity: 0, filter: 'blur(12px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, te + 0.16);
    tl.fromTo(S + ' .msatz', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, te + 0.5);

    // 2 · Name und Satz gehen; das Zeichen öffnet sich zur App (abgedunkelt, mittig)
    tl.to(S + ' .mtitel', { opacity: 0, y: -40, filter: 'blur(8px)', duration: 0.32, ease: 'power2.in' }, t2 - 0.5);
    tl.to(S + ' .micon', { scale: 1.9, y: 130, opacity: 0, duration: 0.4, ease: 'power2.in' }, t2 - 0.42);
    tl.fromTo(B, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, t2 - 0.5);
    tl.fromTo(T, { scale: 0.16, y: -150, opacity: 0, filter: DUNKEL }, { scale: 0.93, y: 0, opacity: 1, filter: DUNKEL, duration: 0.62, ease: 'power3.out' }, t2 - 0.42);
    tl.fromTo(S + ' .mscrim', { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'sine.out' }, t2 - 0.2);
    // die Stichworte: immer nur eines, an derselben Stelle; dahinter wechselt die Ansicht
    A.worte.forEach((_, k) => {
      const tk = bt(4 + 3 * k), W = `#mw${i}_${k}`;
      if (k) tl.fromTo(`#mv${i}_${k}`, { opacity: 0, yPercent: 5 }, { opacity: 1, yPercent: 0, duration: 0.34, ease: 'power2.out' }, tk - 0.14);
      tl.fromTo(W, { opacity: 0, scale: 1.14, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.26, ease: 'power3.out' }, tk - 0.02);
      tl.fromTo(W, { textShadow: GLUT, color: '#aef6e9' }, { textShadow: RUHE, color: '#ffffff', duration: 0.6, ease: 'power2.out' }, tk - 0.02);
      tl.to(W, { opacity: 0, y: -26, filter: 'blur(8px)', duration: 0.18, ease: 'power2.in' }, tk + 3 * BEAT - 0.22);
    });

    // 3 · freier Blick: die App wird hell und kommt nah heran
    tl.to(S + ' .mscrim', { opacity: 0, duration: 0.35 }, t3 - 0.25);
    tl.fromTo(`#mbl${i}_0`, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'sine.inOut' }, t3 - 0.15);
    if (K.film) tl.fromTo('#mf' + i, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t3 + 0.15);
    tl.to(T, { filter: HELL, duration: 0.5, ease: 'power2.out' }, t3 - 0.1);
    tl.fromTo('#mgl' + i, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, t3 - 0.1);
    tl.to('#mgl' + i, { scale: 1.08, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, t3 + 0.7);
    tl.to(T, { scale: K.z, y: dy(K.f[0]), duration: 0.9, ease: 'power3.out' }, t3 - 0.1);
    // sie wiegt sich leicht; ein Lichtstreifen zieht über das Glas
    tl.to(T, { keyframes: [{ rotationY: -5, duration: 0.9, ease: 'sine.inOut' }, { rotationY: 4, duration: 1.2, ease: 'sine.inOut' }, { rotationY: 0, duration: 0.6, ease: 'sine.inOut' }] }, t3 + 0.25);
    tl.fromTo(T + ' .glare', { xPercent: 0, opacity: 0 }, { keyframes: [{ xPercent: 160, opacity: 1, duration: 0.45, ease: 'power1.in' }, { xPercent: 340, opacity: 0, duration: 0.45, ease: 'power1.out' }], immediateRender: false }, t3 + 0.45);

    if (K.satz) {
      // Notizblock: der Satz erscheint Stück für Stück im Fenster „Festhalten“, ein Tipp auf den Haken, und er steht als Termin im Kalender
      const n = K.bilder.length - 1, tH = t3 + 1.85, tK = tH + 0.12;
      for (let k = 1; k < n; k++) tl.set(`#mbl${i}_${k}`, { opacity: 1 }, t3 + 0.55 + (k - 1) * 0.3);
      tl.fromTo('#mtr' + i, { opacity: 0.95, scale: 0.6 }, { opacity: 0, scale: 2.4, duration: 0.5, ease: 'power2.out', immediateRender: false }, tH);
      tl.fromTo(`#mbl${i}_${n}`, { opacity: 1, yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'power3.inOut', immediateRender: false }, tK);
      tl.to(T, { y: dy(K.f[1]), duration: 0.6, ease: 'power2.inOut' }, tK);
      tl.fromTo('#mmk' + i, { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, tK + 0.55);
      tl.to('#mmk' + i, { opacity: 0, duration: 0.2 }, e - 0.85);
    } else tl.to(T, { y: dy(K.f[1]), duration: e - t3 - 1.45, ease: 'sine.inOut' }, t3 + 0.85);   // langsame Fahrt über den Schirm

    // Abgang
    if (A.ende === 'wasser') tl.set([B, S, '#bgN'], { opacity: 0 }, e + 0.02);            // das Wasser steigt über die Szene (js/fx.mjs); ist es oben, wird darunter gewechselt
    else if (A.ende === 'mikro') {
      // die Kamera geht zurück aufs ganze Telefon; dort übernimmt das Telefon der Mikrofon-Geschichte, es steht an derselben Stelle und zeigt dasselbe Bild (js/mikro.js)
      tl.to(T, { scale: 1, y: 0, duration: 0.45, ease: 'power2.inOut' }, e - 0.78);
      tl.to('#mgl' + i, { opacity: 0, duration: 0.4 }, e - 0.7);
      tl.set(B, { opacity: 0 }, e - 0.28); tl.set(S, { opacity: 0 }, e);
    } else {
      tl.to(T, { x: i % 2 ? 1500 : -1500, rotation: i % 2 ? 10 : -10, opacity: 0, duration: 0.5, ease: 'power3.in' }, e - 0.5);
      tl.to('#mgl' + i, { opacity: 0, duration: 0.4 }, e - 0.45);
      tl.set([B, S], { opacity: 0 }, e + 0.02); fxStreak(e, 540, 0.7);
    }
  });
};
