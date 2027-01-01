const { chromium } = require('playwright');
(async()=>{
const [,, url, out] = process.argv;
const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
const c = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, locale:'de-DE', isMobile:true, hasTouch:true });
const p = await c.newPage();
p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(0,200))});
await p.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log('goto',e.message));
await p.waitForTimeout(3000);
await p.screenshot({path:out+'/probe0.png'});
console.log(await p.title(), p.url());
const t = await p.evaluate(()=>document.body.innerText.slice(0,2500));
console.log(t);
const btns = await p.evaluate(()=>[...document.querySelectorAll('button,a,[role=button]')].filter(e=>e.checkVisibility()).map(e=>(e.id||'')+'|'+(e.className||'').toString().slice(0,40)+'|'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,40)).slice(0,80));
console.log(btns.join('\n'));
await b.close();
})();
