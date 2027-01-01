const { chromium } = require('playwright');
exports.start = async (dir, video) => {
  const c = await chromium.launchPersistentContext(dir, { proxy: { server: process.env.HTTPS_PROXY }, viewport:{width:390,height:844}, deviceScaleFactor:2, locale:'de-DE', isMobile:true, hasTouch:true, ...(video?{recordVideo:{dir:video,size:{width:390,height:844}}}:{}) });
  const p = c.pages()[0] || await c.newPage();
  return { c, p };
};
exports.dump = async (p, n=60) => {
  const btns = await p.evaluate((n)=>[...document.querySelectorAll('button,a,[role=button],input,select')].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().top<900&&e.getBoundingClientRect().bottom>0).map(e=>[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name.slice(5)+'='+a.value).join(',')+'|'+(e.className||'').toString().slice(0,30)+'|'+(e.innerText||e.getAttribute('aria-label')||e.placeholder||'').trim().replace(/\n/g,' ').slice(0,50)).slice(0,n), n);
  console.log(btns.join('\n'));
};
// wartet bis alle sichtbaren Bilder fertig geladen sind
exports.scharf = async (p) => {
  await p.waitForFunction(()=>[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0}).every(i=>i.complete&&i.naturalWidth>0),null,{timeout:20000}).catch(()=>console.log('scharf: timeout'));
  await p.waitForTimeout(1200);
};
exports.scharf = async (p) => {
  await p.waitForFunction(()=>[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0}).every(i=>i.complete&&i.naturalWidth>0&&!getComputedStyle(i).filter.includes('blur')&&!i.classList.contains('vorschau')),null,{timeout:30000}).catch(()=>console.log('scharf: timeout'));
  await p.waitForTimeout(800);
};
