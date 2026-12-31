/* Das Zeichen im Reiter des Browsers: jede Detailseite zeigt das ihrer App
 * (Klaus 2026-12-31: „die Favicons … entsprechend anpasst an die jeweilige App“).
 * Eine Karte ohne eigenes Bild behält das Zeichen des Marktplatzes.
 * Diese Datei liegt gleich in pwa-toolpoint und family-project. */

/* Karten, deren Bild kein Quadrat ist, taugen nicht als Zeichen. Hier steht das der App. */
export const EIGENES = {
  "markt-bookledgerpro": "https://lausiklauskn-png.github.io/BookLedgerPro/assets/icons/apple-touch-icon.png",
  "markt-mein-tresor": "https://lausiklauskn-png.github.io/Mein-Tresor/icons/icon-192.png",
  "markt-jasons-tresor": "https://lausiklauskn-png.github.io/Jasons-Tresor/icons/icon-192.png"
};

const sicher = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* `hoch`: der Weg zur Wurzel, für Bilder, die im Marktplatz selbst liegen. */
export function zeichenAdresse(e, hoch = "../../") {
  const bild = String(EIGENES[e.anchorId] || e.img || "").trim();
  if (!bild) return "";
  return /^https:\/\//.test(bild) ? bild : hoch + bild;
}

export function zeichenZeilen(e, markt, hoch = "../../") {
  const a = zeichenAdresse(e || {}, hoch);
  if (!a) return markt;
  return `<link rel="icon" href="${sicher(a)}" referrerpolicy="no-referrer">\n` +
         `<link rel="apple-touch-icon" href="${sicher(a)}" referrerpolicy="no-referrer">`;
}
