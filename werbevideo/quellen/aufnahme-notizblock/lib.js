const { chromium } = require('playwright');
exports.start = async (video) => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const o = { viewport:{width:390,height:844}, deviceScaleFactor:2, locale:'de-DE', timezoneId:'Europe/Berlin', isMobile:true, hasTouch:true };
  if (video) o.recordVideo = { dir: video, size:{width:390,height:844} };
  const c = await b.newContext(o);
  const p = await c.newPage();
  return { b, c, p };
};
exports.dump = async (p) => p.evaluate(() => [...document.querySelectorAll('button,input,textarea,select,a,[data-a]')].filter(e=>e.checkVisibility()).map(e=>`${e.tagName} a=${e.dataset.a||''} z=${e.dataset.ziel||''} id=${e.id} ph=${e.placeholder||''} al=${e.getAttribute('aria-label')||''} t=${(e.innerText||'').trim().slice(0,40).replace(/\n/g,' | ')}`).join('\n'));
