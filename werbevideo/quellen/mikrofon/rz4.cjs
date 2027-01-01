const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});
for (const [laden,vor] of [['Muster-Markt','rz-10'],['Edeka','rz-20']]) {
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,locale:'de-DE',timezoneId:'Europe/Berlin',isMobile:true,hasTouch:true});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle'});await p.waitForTimeout(3000);
await p.click('[data-a=erste-behalten]');await p.waitForTimeout(600);await p.click('[data-a=ja]');await p.waitForTimeout(1500);
await p.click('[data-a=leiste-auf]');await p.waitForTimeout(700);await p.click('[data-zu=einkauf]');await p.waitForTimeout(6500);
await p.click('[data-a=ek-laden-neu]');await p.waitForTimeout(500);await p.fill('input[name=n]',laden);await p.keyboard.press('Enter');await p.waitForTimeout(900);
const felder=await p.locator('#ek-feld, input[id^=ek-feld]').count();console.log('felder',felder, await p.evaluate(()=>[...document.querySelectorAll('input')].filter(e=>e.offsetParent).map(e=>e.id+'|'+e.placeholder).join(' ; ')));
const f=p.locator(`input[aria-label$="${laden}"]`).first();
for (const t of ['Mandarinen für 1,99 €','Vollmilch für 0,89 €','2 Butter','10 Eier','Kaffee für 4,99 €']) { const g=p.locator(`input[aria-label$="${laden}"]`).first(); await g.fill(t); await g.press("Enter"); await p.waitForTimeout(600); }
await p.evaluate(()=>document.activeElement?.blur());await p.waitForTimeout(7000);
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400);
await p.screenshot({path:vor+'-einkaufsliste.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('.ek-prospekt')].map(e=>e.tagName+'|'+e.getAttribute('aria-label')+'|'+(e.getAttribute('href')||'')).join('\n')));
const el=p.locator(`text=${laden}`).first();await el.scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,-120));await p.waitForTimeout(500);await p.screenshot({path:vor+'-einkaufsliste-laden.png'});
await c.close(); }
await b.close();})();
