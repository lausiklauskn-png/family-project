/* Marktplatz Spezial — die Käufer-Seite (Klaus 2026-11-26, Weg B).
 * Byte-gleich in family-project und PWA-Toolpoint; die Seite gibt nur window.SPEZIAL mit:
 *   { markt: "fp"|"tp", dienst: "https://spezial.…", apps: [{id, name, bild, text, text_en}] }
 * Die Datei selbst hält keine Download-Adresse. Erst der Server gibt gegen einen gültigen
 * Passkey einen Link heraus, der 10 Minuten gilt.
 * Der Passkey bleibt nur in diesem Browser (localStorage), damit man ihn nicht jedes Mal tippt. */
(function () {
  "use strict";
  var C = window.SPEZIAL || {};
  var LS = "spezial_passkey_" + C.markt;
  var W = {
    de: {
      feld: "Passkey", pruefen: "Freischalten", vergessen: "Passkey von diesem Gerät entfernen", vergessenFrage: "Den Passkey von diesem Gerät entfernen? Zum Laden brauchst du ihn danach wieder (Link oder QR-Code).", laeuft: "Wird geprüft …",
      ok: "✓ Freigeschaltet für {n}", nichtfrei: "nicht in deinem Passkey", ohne: "Noch keinen Passkey? Du bekommst ihn vom Anbieter als Link oder QR-Code. Ein Tipp darauf öffnet diese Seite freigeschaltet, du musst nichts abtippen.",
      android: "Android (APK)", windows: "Windows (Installer)", video: "Erklärvideo", kurz: "Kurzfassung", keine: "noch keine Datei", holt: "Link wird geholt …",
      offline: "Der Server antwortet gerade nicht. Bitte später noch einmal.", fassung: "Fassung",
      winHin: "Windows warnt beim ersten Start („Der Computer wurde durch Windows geschützt“), weil der Installer noch nicht signiert ist. Tippe auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.",
      zuTitel: "🔒 Dein Passkey ist mit einem Code verschlossen.", zuHin: "Gib den Code ein, den du getrennt bekommen hast (z. B. am Telefon).",
      zuFeld: "Code, z. B. K7M4-P9XR", zuOeffnen: "Öffnen", zuLaeuft: "Wird geöffnet …", zuFalsch: "Der Code passt nicht. Bitte noch einmal genau eingeben.",
      warum: { form: "Das ist kein Passkey dieser Seite. Er beginnt mit „{p}.“ — bitte genau so einfügen, wie du ihn bekommen hast.",
        unterschrift: "Dieser Passkey passt nicht. Bitte genau so einfügen, wie du ihn bekommen hast.",
        markt: "Dieser Passkey gehört zu einer anderen Seite. Hier gelten Passkeys, die mit „{p}.“ beginnen.", anderer_markt: "Dieser Passkey gehört zu einer anderen Seite.",
        keinschluessel: "Die Freischaltung ist hier noch nicht eingerichtet.", gesperrt: "Dieser Passkey ist gesperrt.",
        abgelaufen: "Dieser Passkey ist abgelaufen.", zu_oft: "Zu viele Versuche. Bitte in zehn Minuten noch einmal.",
        app_nicht_frei: "Diese App ist nicht in deinem Passkey.", keine_datei: "Für diese App liegt gerade keine Datei bereit.",
        geraete_voll: "Dieser Passkey ist schon auf {max} Geräten in Gebrauch. Bitte beim Anbieter melden, er kann die Geräte zurücksetzen.",
        geraet: "Dieses Gerät ließ sich nicht erkennen. Bitte die Seite neu laden." }
    },
    en: {
      feld: "Passkey", pruefen: "Unlock", vergessen: "Remove the passkey from this device", vergessenFrage: "Remove the passkey from this device? You will need it again to download (link or QR code).", laeuft: "Checking …",
      ok: "✓ Unlocked for {n}", nichtfrei: "not in your passkey", ohne: "No passkey yet? You get it from the provider as a link or QR code. Tapping it opens this page unlocked, nothing to type.",
      android: "Android (APK)", windows: "Windows (installer)", video: "Explainer video (German)", kurz: "Short version", keine: "no file yet", holt: "Fetching link …",
      offline: "The server is not answering right now. Please try again later.", fassung: "Version",
      winHin: "Windows warns on the first start („Windows protected your PC“) because the installer is not signed yet. Choose „More info“ and then „Run anyway“.",
      zuTitel: "🔒 Your passkey is locked with a code.", zuHin: "Enter the code you received separately (e.g. by phone).",
      zuFeld: "Code, e.g. K7M4-P9XR", zuOeffnen: "Open", zuLaeuft: "Opening …", zuFalsch: "The code does not fit. Please enter it again exactly.",
      warum: { form: "This is not a passkey for this site. It starts with “{p}.” — please paste it exactly as you received it.",
        unterschrift: "This passkey does not fit. Please paste it exactly as you received it.",
        markt: "This passkey belongs to another site. Passkeys here start with “{p}.”.", anderer_markt: "This passkey belongs to another site.",
        keinschluessel: "Unlocking is not set up here yet.", gesperrt: "This passkey has been blocked.",
        abgelaufen: "This passkey has expired.", zu_oft: "Too many attempts. Please try again in ten minutes.",
        app_nicht_frei: "This app is not in your passkey.", keine_datei: "No file is ready for this app right now.",
        geraete_voll: "This passkey is already in use on {max} devices. Please contact the provider, who can reset the devices.",
        geraet: "This device could not be recognised. Please reload the page." }
    }
  };
  function sp() { return String(document.documentElement.lang || "de").slice(0, 2) === "en" ? "en" : "de"; }
  function t(k) { return W[sp()][k]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mb(n) { return n ? (n / 1048576).toLocaleString(sp() === "en" ? "en" : "de", { maximumFractionDigits: 0 }) + " MB" : ""; }
  function praefix() { return C.markt === "tp" ? "TPK1" : "FPK1"; }
  function warum(w, max) { return (W[sp()].warum[w] || W[sp()].warum.unterschrift).replace("{p}", praefix()).replace("{max}", max || 2); }
  function holen(pfad, body) {
    var o = body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {};
    return fetch(C.dienst + pfad, o).then(function (r) { return r.json(); });
  }

  var KATALOG = { apps: [] }, FREI = null, el = {};
  function lies() { try { return localStorage.getItem(LS) || ""; } catch (e) { return ""; } }
  // Gerätebindung (Klaus 2026-11-27): eine Zufallskennung dieses Browsers. Sie sagt nichts über das Gerät aus,
  // sie zählt nur mit: ein Passkey gilt auf höchstens zwei Geräten. Ohne Speicher gilt jede Sitzung als neues Gerät.
  var GERAET = "";
  function geraet() {
    if (GERAET) return GERAET;
    var k = "spezial_geraet_" + C.markt;
    try { GERAET = localStorage.getItem(k) || ""; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{16,40}$/.test(GERAET)) {
      var b = new Uint8Array(16); crypto.getRandomValues(b);
      GERAET = btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      try { localStorage.setItem(k, GERAET); } catch (e) {}
    }
    return GERAET;
  }
  function merke(v) { try { if (v) localStorage.setItem(LS, v); else localStorage.removeItem(LS); } catch (e) {} }

  function zeichne() {
    var stand = {}; (KATALOG.apps || []).forEach(function (a) { stand[a.id] = a; });
    // „bald“: die nächsten Pro-Fassungen erscheinen erst, wenn der Server eine Datei für sie hat.
    // Ein Hinweis für die ganze Seite, sobald es einen Windows-Installer gibt (Klaus 2026-12-07: die Installer sind nicht signiert).
    var mitWindows = (C.apps || []).some(function (a) { return stand[a.id] && stand[a.id].windows; });
    el.liste.innerHTML = (mitWindows ? '<p class="sp-win-hin" data-sp-win-hin>🪟 ' + esc(t("winHin")) + "</p>" : "") + (C.apps || []).filter(function (a) { var s = stand[a.id]; return !a.bald || (s && (s.android || s.windows)); }).map(function (a) {
      var s = stand[a.id] || {}, frei = FREI && FREI.indexOf(a.id) >= 0;
      var knoepfe = ["android", "windows"].map(function (art) {
        var d = s[art];
        if (!d) return '<span class="sp-keine">' + esc(t(art)) + " · " + esc(t("keine")) + "</span>";
        var titel = esc(t("fassung") + " " + d.version + (d.groesse ? " · " + mb(d.groesse) : "") + (d.sha256 ? " · SHA-256 " + d.sha256 : ""));
        return '<button type="button" class="btn ' + (frei ? "primary" : "ghost") + '" data-app="' + esc(a.id) + '" data-art="' + art + '"' +
          (frei ? "" : " disabled") + ' title="' + titel + '">' + esc(t(art)) + ' <small>' + esc(d.version) + "</small></button>";
      }).join("");
      return '<div class="glass listing sp-karte" data-sp-app="' + esc(a.id) + '">' +
        '<div class="body"><h3 translate="no">' + (a.bild ? '<img class="sp-sym" src="' + esc(a.bild) + '" alt="" width="40" height="40" loading="lazy">' : "") + esc(a.name) + "</h3>" +
        "<p>" + esc(sp() === "en" && a.text_en ? a.text_en : a.text) + "</p>" + videoZeile(a.video) +
        '<div class="listing-actions"><div class="listing-foot">' + knoepfe + "</div></div>" +
        (FREI && !frei ? '<p class="sp-hin">🔒 ' + esc(t("nichtfrei")) + "</p>" : "") +
        "</div></div>";
    }).join("");
  }

  // Erklärvideo auf der Video-Seite (Klaus 2027-01-01): { id, dauer, kurz?: { id, dauer } }. Entwürfe werden nie verlinkt.
  function videoZeile(v) {
    var l = [[v, "video"], [v && v.kurz, "kurz"]].filter(function (p) { return p[0] && /^[a-z0-9][a-z0-9-]{1,59}$/.test(p[0].id || "") && !/entwurf/.test(p[0].id); });
    return !l.length ? "" : '<p class="sp-video">🎬 ' + l.map(function (p) {
      return '<a href="https://lausiklauskn-png.github.io/Family-Projekt.de-Video/abspielen.html?id=' + p[0].id + '" target="_blank" rel="noopener">' + esc(t(p[1])) + (p[0].dauer ? " " + esc(p[0].dauer) : "") + "</a>";
    }).join(" · ") + "</p>";
  }

  function melde(text, gut) { el.meldung.textContent = text; el.meldung.className = "sp-meldung" + (gut ? " sp-gut" : text ? " sp-schlecht" : ""); }

  // Ein geschickter Link (…#k=FPK1.… oder …#z=FPZ1.…) oder sein Inhalt, ins Feld eingefügt.
  function ausLink(v) {
    v = String(v || "").replace(/\s+/g, "");
    var m = /[#&]([kz])=([A-Za-z0-9._-]+)/.exec(v);
    if (m) return { art: m[1], wert: m[2] };
    var K = window.SpezialKern, zu = K && K.MAERKTE[C.markt] && K.MAERKTE[C.markt].zu;
    if (zu && v.indexOf(zu + ".") === 0) return { art: "z", wert: v };
    return null;
  }
  var ZU = null;
  function verschlossen(z) {
    ZU = z; el.zu.hidden = false; el.form.hidden = true; melde("");
    setTimeout(function () { try { el.code.focus(); } catch (e) {} }, 0);
  }
  function entriegeln() {
    var K = window.SpezialKern; if (!K || !ZU) return;
    el.zuMeld.textContent = t("zuLaeuft"); el.zuMeld.className = "sp-meldung";
    K.auswickeln(ZU, el.code.value, C.markt).then(function (text) {
      ZU = null; el.zu.hidden = true; el.form.hidden = false; el.code.value = ""; el.zuMeld.textContent = "";
      el.feld.value = text; pruefen(false);
    }, function (e) {
      el.zuMeld.textContent = e && e.message === "form" ? warum("form") : t("zuFalsch"); el.zuMeld.className = "sp-meldung sp-schlecht";
    });
  }
  function ausAdresse() {
    var l = ausLink(location.hash); if (!l) return false;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (l.art === "z") verschlossen(l.wert); else { el.feld.value = l.wert; pruefen(false); }
    return true;
  }

  function pruefen(leise) {
    var v = String(el.feld.value || "").replace(/\s+/g, "");
    var l = ausLink(v);
    if (l) { if (l.art === "z") { el.feld.value = ""; return verschlossen(l.wert); } v = l.wert; el.feld.value = v; }
    if (!v) { FREI = null; melde(""); zeichne(); return; }
    // Das Präfix verrät die Seite: ein Passkey der anderen Seite geht gar nicht erst hinaus.
    if (v.slice(0, 5) !== praefix() + ".") { FREI = null; melde(warum(/^[A-Z]{3}1\./.test(v) ? "markt" : "form")); zeichne(); return; }
    if (!leise) melde(t("laeuft"));
    holen("/pruefen", { passkey: v, geraet: geraet() }).then(function (j) {
      if (j && j.ok) { FREI = j.apps || []; merke(v); melde(t("ok").replace("{n}", j.n || ""), true); zeige(el.vergessen, true); }
      else { FREI = null; melde(warum(j && j.warum, j && j.max)); if (j && (j.warum === "gesperrt" || j.warum === "abgelaufen")) merke(""); }
      zeichne();
    }).catch(function () { melde(t("offline")); });
  }

  function laden(app, art, knopf) {
    var v = String(el.feld.value || "").replace(/\s+/g, ""), alt = knopf.innerHTML;
    knopf.disabled = true; knopf.textContent = t("holt");
    holen("/link", { passkey: v, app: app, art: art, geraet: geraet() }).then(function (j) {
      knopf.disabled = false; knopf.innerHTML = alt;
      if (j && j.ok && /^https:\/\//.test(j.url)) { location.href = j.url; return; }
      melde(warum(j && j.warum, j && j.max));
    }).catch(function () { knopf.disabled = false; knopf.innerHTML = alt; melde(t("offline")); });
  }

  // „hidden“ allein verliert gegen .btn{display:…} – der Knopf stand sonst auch ohne Passkey da (Klaus 2026-11-27).
  function zeige(e, an) { if (e) e.style.display = an ? "" : "none"; }

  function start() {
    var wurzel = document.getElementById("spezial"); if (!wurzel) return;
    wurzel.innerHTML =
      '<form class="searchrow sp-form" id="spForm" data-noocr autocomplete="off">' +
        '<div class="field"><input id="spPasskey" type="text" spellcheck="false" autocapitalize="off" placeholder="' + esc(praefix()) + '.…" aria-label="' + esc(t("feld")) + '"></div>' +
        '<button class="btn primary" type="submit">' + esc(t("pruefen")) + "</button>" +
      "</form>" +
      '<div class="glass sp-zu" id="spZu" hidden><p><strong>' + esc(t("zuTitel")) + "</strong><br>" + esc(t("zuHin")) + "</p>" +
        '<form class="searchrow" id="spZuForm" autocomplete="off"><div class="field"><input id="spCode" type="text" spellcheck="false" autocapitalize="characters" placeholder="' + esc(t("zuFeld")) + '" aria-label="' + esc(t("zuFeld")) + '"></div>' +
        '<button class="btn primary" type="submit">' + esc(t("zuOeffnen")) + "</button></form>" +
        '<p class="sp-meldung" id="spZuMeld" role="status" aria-live="polite"></p></div>' +
      '<p class="sp-meldung" id="spMeldung" role="status" aria-live="polite">' + esc(t("ohne")) + "</p>" +
      '<p><button type="button" class="btn ghost sp-vergessen" id="spVergessen" style="display:none">' + esc(t("vergessen")) + "</button></p>" +
      '<div class="grid listings sp-liste" id="spListe"></div>';
    el = { feld: document.getElementById("spPasskey"), meldung: document.getElementById("spMeldung"), liste: document.getElementById("spListe"), vergessen: document.getElementById("spVergessen"),
      form: document.getElementById("spForm"), zu: document.getElementById("spZu"), code: document.getElementById("spCode"), zuMeld: document.getElementById("spZuMeld") };
    document.getElementById("spZuForm").addEventListener("submit", function (e) { e.preventDefault(); entriegeln(); });
    window.addEventListener("hashchange", ausAdresse);
    document.getElementById("spForm").addEventListener("submit", function (e) { e.preventDefault(); pruefen(false); });
    el.vergessen.addEventListener("click", function () { if (!window.confirm(t("vergessenFrage"))) return; merke(""); el.feld.value = ""; FREI = null; zeige(el.vergessen, false); melde(t("ohne")); zeichne(); });
    el.liste.addEventListener("click", function (e) { var b = e.target.closest("button[data-app]"); if (b && !b.disabled) laden(b.getAttribute("data-app"), b.getAttribute("data-art"), b); });
    zeichne();
    holen("/apps").then(function (j) { KATALOG = j || { apps: [] }; zeichne(); }).catch(function () { melde(t("offline")); });
    if (!ausAdresse()) { var alt = lies(); if (alt) { el.feld.value = alt; pruefen(true); } }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.SpezialSeite = { _neu: start };
})();
