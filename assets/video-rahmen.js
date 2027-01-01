/* Erklärvideo auf der Detailseite: ein Tipp auf das Vorschaubild (oder die Kurzfassung) holt den Abspieler
 * der Video-Seite in den Rahmen. Vorher lädt nichts vom Video. Ohne dieses Skript bleibt der Link ein Link.
 * Byte-gleich in pwa-toolpoint und family-project; das Markup baut tools/lib/erklaervideo.mjs. */
(function () {
  "use strict";
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-video-rahmen]");
    if (!a || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    var buehne = document.querySelector("[data-video-buehne]");
    if (!buehne) return;
    ev.preventDefault();
    var f = document.createElement("iframe");
    f.title = "Erklärvideo";
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    /* Der Anker überspringt im Rahmen Kopf und Beschreibung der Video-Seite. */
    f.src = a.href + "#ab-meldung";
    buehne.replaceChildren(f);
    f.focus({ preventScroll: true });
    if (buehne.getBoundingClientRect().top < 0 || a.parentNode !== buehne) buehne.scrollIntoView({ block: "start" });
  });
})();
