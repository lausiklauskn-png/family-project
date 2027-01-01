/* Das Erklärvideo einer App auf ihrer Detailseite (Klaus 2027-01-01).
 * Diese Datei liegt byte-gleich in pwa-toolpoint und family-project, ebenso assets/video-rahmen.js.
 *
 * Zwei Formen im Feld `video` einer Karte (assets/config/listings.js):
 *   { id, dauer, poster?, zeigt?, kurz?: { id, dauer } }   ein Video der Video-Seite, abgespielt in deren Abspieler
 *   { quer, hoch?, poster?, dauer? }                       eine mp4-Datei auf der Webseite der App (ältere Form)
 * `zeigt` nennt die App im Video, wenn es nicht die App der Karte ist (Beispiel: die Pro-Fassung).
 *
 * Kopiert wird nie etwas. Beim Öffnen der Seite kommt nur das Vorschaubild; vom Video lädt erst etwas nach
 * einem Tipp. Ohne Skript führt derselbe Tipp als Link auf die Video-Seite.
 * Eine Kennung mit „entwurf“ ist nicht freigegeben und wird hier verworfen, statt verlinkt. */

export const VIDEO_SEITE = "https://lausiklauskn-png.github.io/Family-Projekt.de-Video/";

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const adresse = (t) => (/^https:\/\/[^\s"'<>]+$/.test(String(t || "")) ? String(t) : "");

export const freigegeben = (id) => /^[a-z0-9][a-z0-9-]{1,59}$/.test(String(id || "")) && !/entwurf/.test(id);
export const abspielAdresse = (id) => `${VIDEO_SEITE}abspielen.html?id=${id}`;

/* Nur, was stimmt; alles andere fällt weg, statt halb dazustehen. */
export function videoVon(x) {
  const v = x && x.video;
  if (!v || typeof v !== "object") return null;
  const dauer = String(v.dauer || "");
  if (freigegeben(v.id)) {
    const k = v.kurz;
    return {
      id: v.id, dauer, poster: adresse(v.poster) || `${VIDEO_SEITE}videos/${v.id}/vorschau.jpg`,
      zeigt: String(v.zeigt || ""),
      kurz: k && freigegeben(k.id) ? { id: k.id, dauer: String(k.dauer || "") } : null
    };
  }
  const quer = adresse(v.quer);
  if (!quer) return null;
  return { quer, hoch: adresse(v.hoch), poster: adresse(v.poster), dauer };
}

/* Stil und Skript für den Kopf der Seite, nur wo es ein Video der Video-Seite gibt. */
export function videoKopf(e, v, hoch = "../../") {
  const vid = videoVon(e);
  if (!vid || !vid.id) return "";
  return `
<style>
#video,.vt-buehne{scroll-margin-top:134px}
.vt-buehne{margin:14px 0 12px}
.vt-tafel{position:relative;display:block;max-width:860px;margin:0 auto;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#10151c;border:1px solid var(--line)}
.vt-tafel img{display:block;width:100%;height:100%;object-fit:cover}
.vt-start{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:rgba(12,16,22,.82);border:2px solid #fff;box-shadow:0 6px 22px rgba(0,0,0,.45);display:grid;place-items:center}
.vt-start svg{width:32px;height:32px;margin-left:5px;fill:#fff}
.vt-tafel:hover .vt-start,.vt-tafel:focus-visible .vt-start{background:#0c1016}
.vt-dauer{position:absolute;right:10px;bottom:10px;padding:3px 9px;border-radius:7px;background:rgba(12,16,22,.85);color:#fff;font-size:.85rem}
.vt-buehne iframe{display:block;width:100%;max-width:860px;margin:0 auto;height:min(calc(min(100vw,860px)*.5625 + 330px),86vh);min-height:400px;border:1px solid var(--line);border-radius:14px;background:#eef3f4}
.vt-wege{display:flex;flex-wrap:wrap;gap:10px;margin:0}
</style>
<script src="${hoch}assets/video-rahmen.js?v=${v}" defer></script>`;
}

/* Der Abschnitt #video. `i18n`: die Seite übersetzt über data-i18n (nur PWA Toolpoint). */
export function videoAbschnitt(e, { klasse = "glass", klein = "klein", i18n = false, hoch = "../../" } = {}) {
  const vid = videoVon(e);
  if (!vid) return [];
  const t = (k) => (i18n ? ` data-i18n="${k}"` : "");
  const min = (d) => (d ? ` <span class="${klein}">${esc(d)} min</span>` : "");
  const Z = [`  <section class="${klasse}" id="video">`,
    `    <h2><span${t("det_video")}>Erklärvideo</span>${min(vid.dauer)}</h2>`];
  if (vid.id) {
    const weg = (id, rest) => `<a href="${abspielAdresse(id)}" target="_blank" rel="noopener"${rest}`;
    if (vid.zeigt) {
      Z.push(`    <p><b><span${t("det_video_zeigt")}>Zu sehen ist:</span> <span translate="no">${esc(vid.zeigt)}</span>.</b>` +
        ` <span${t("det_video_pro")}>Das ist die Pro-Fassung zum Installieren. Die Browser-App auf dieser Seite kann anders aussehen und hat vielleicht nicht alles, was das Video zeigt.</span>` +
        ` <a href="${hoch}markt-spezial.html"${t("det_video_spezial")}>Zur Pro-Fassung im Marktplatz Spezial →</a></p>`);
    }
    Z.push(`    <div class="vt-buehne" data-video-buehne>`,
      `      ${weg(vid.id, ` class="vt-tafel" data-video-rahmen="${vid.id}"`)} aria-label="Erklärvideo abspielen: ${esc(vid.zeigt || e.label || "")}">` +
      `<img src="${esc(vid.poster)}" alt="" width="1280" height="720" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
      `<span class="vt-start" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3.5v17l14-8.5z"/></svg></span>` +
      (vid.dauer ? `<span class="vt-dauer">${esc(vid.dauer)}</span>` : "") + `</a>`,
      `    </div>`,
      `    <p class="vt-wege">` +
      (vid.kurz ? weg(vid.kurz.id, ` class="btn slim ghost" data-video-rahmen="${vid.kurz.id}"`) +
        `>▶ <span${t("det_video_kurz")}>Kurzfassung</span>${vid.kurz.dauer ? ` ${esc(vid.kurz.dauer)}` : ""}</a>` : "") +
      weg(vid.id, ` class="btn slim ghost"${t("det_video_seite")}`) + `>Auf der Video-Seite öffnen ↗</a></p>`,
      `    <p class="${klein}"${t("det_video_lade")}>Vom Video lädt erst etwas, wenn du auf ▶ tippst. Es kommt von unserer Video-Seite; dort wählst du Kapitel und Qualität und kannst es herunterladen.</p>`);
  } else {
    Z.push(`    <p class="${klein}"${t("det_video_text")}>Das Video zeigt die App bei der Arbeit. Es lädt erst, wenn du auf ▶ tippst, und kommt von der Webseite der App. Auf dem Handy hochkant läuft die Hochformat-Fassung.</p>`,
      `    <video controls preload="none" playsinline width="1280" height="720" style="width:100%;height:auto;max-height:78vh;border-radius:12px;background:#000;display:block"` +
      (vid.poster ? ` poster="${esc(vid.poster)}"` : "") + ">");
    if (vid.hoch) Z.push(`      <source src="${esc(vid.hoch)}" type="video/mp4" media="(orientation: portrait)">`);
    Z.push(`      <source src="${esc(vid.quer)}" type="video/mp4">`, "    </video>");
  }
  Z.push("  </section>");
  return Z;
}
