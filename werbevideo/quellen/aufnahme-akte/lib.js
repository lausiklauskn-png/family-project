const { chromium } = require('playwright');
exports.D = __dirname;
exports.start = async (prof='prof', opt={}) => {
  const c = await chromium.launchPersistentContext(__dirname+'/'+prof, Object.assign({ proxy: { server: process.env.HTTPS_PROXY }, viewport:{width:390,height:844}, deviceScaleFactor:2, locale:'de-DE', timezoneId:'Europe/Berlin', isMobile:true, hasTouch:true }, opt));
  const p = c.pages()[0] || await c.newPage();
  p.on('dialog', d => { console.log('DIALOG', d.type(), d.message().slice(0,200)); d.accept().catch(()=>{}); });
  return {c,p};
};
exports.dump = async (p, n=2500) => {
  console.log(await p.evaluate((n)=>document.body.innerText.slice(0,n), n));
  console.log('--- actions');
  console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-a],input,select,textarea,button:not([data-a])')].filter(e=>e.checkVisibility()).map(e=>(e.dataset.a||e.tagName+':'+(e.name||e.id||e.type))+'|'+(e.innerText||e.title||e.getAttribute('aria-label')||e.placeholder||'').slice(0,40).replace(/\n/g,' ')).join('\n')));
};
exports.URL='https://lausiklauskn-png.github.io/Private-Akte/';
