const { start, dump, scharf } = require('./lib.js');
const fs=require('fs');
(async()=>{
const D=__dirname+'/rezeptbuch/';
fs.rmSync(D+'profil2',{recursive:true,force:true});
const { c, p } = await start(D+'profil2');
const ruhe = async()=>{ await p.mouse.move(2,2); await p.evaluate(()=>document.activeElement?.blur()); await p.waitForFunction(()=>!document.querySelector('#toast')?.checkVisibility() || !document.querySelector('#toast').innerText.trim(),null,{timeout:12000}).catch(()=>console.log('toast bleibt')); await scharf(p); };
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
await p.locator('[data-a=erste-behalten]').click(); await p.waitForTimeout(1000); await p.locator('#fensterort [data-a=ja]').click(); await p.waitForTimeout(1500);
if (await p.locator('[data-a=erste-weg]').count()) { await p.locator('[data-a=erste-weg]').click(); }
await p.waitForTimeout(800); await ruhe();
await p.screenshot({path:D+'01-start.png'});
const geh = async (zu)=>{ await p.locator('[data-a=leiste-auf]').click(); await p.waitForTimeout(500); await p.locator(`[data-a=geh][data-zu=${zu}]`).click(); await p.waitForTimeout(1500); };
const auf = async (name)=>{ await geh('start'); await p.locator('[data-a=rezept]', {hasText:name}).first().click(); await p.waitForTimeout(1200); };
// Rezept
await auf('Linsen-Curry'); await ruhe();
await p.screenshot({path:D+'02-rezept.png'});
await p.evaluate(()=>{const h=[...document.querySelectorAll('h2,h3')].find(e=>/Zubereitung/.test(e.innerText)); h&&h.scrollIntoView({block:'center'});}); await p.waitForTimeout(700);
await p.screenshot({path:D+'02b-rezept-zubereitung.png'});
await p.evaluate(()=>scrollTo(0,0));
await p.locator('[data-a=auf-liste]').click(); await p.waitForTimeout(1000);
// Kochmodus
await p.locator('[data-a=kochen]').click(); await p.waitForTimeout(1200);
await p.locator('[data-a=k-schritt][data-d="1"]').click(); await p.waitForTimeout(900);
await p.locator('[data-a=k-schritt][data-d="1"]').click(); await p.waitForTimeout(900); await ruhe();
await p.screenshot({path:D+'05-kochmodus.png'});
await p.locator('[data-a=zurueck].rund').click(); await p.waitForTimeout(800);
// Planen: nächste Woche
const plan=[['Linsen-Curry','2027-01-04'],['Bandnudeln mit Lachs','2027-01-05'],['Gemüsesuppe mit Fleisch','2027-01-06'],['Ratatouille','2027-01-07'],['Rotbarschfilet','2027-01-08'],['Szegediner Gulasch','2027-01-09'],['Klassischer Kartoffelgratin','2027-01-10']];
for (const [n,t] of plan){ await auf(n); await p.locator('[data-a=planen]').click(); await p.waitForTimeout(700); await p.locator(`[data-a=plan-setzen][data-tag="${t}"]`).click(); await p.waitForTimeout(900); }
await auf('Bandnudeln mit Lachs'); await p.locator('[data-a=auf-liste]').click(); await p.waitForTimeout(800);
await geh('plan'); await p.locator('[data-a=plan-woche][data-d="7"]').click(); await p.waitForTimeout(1200); await ruhe();
await p.screenshot({path:D+'03-wochenplan.png'}); await dump(p,40);
// Einkauf
await geh('einkauf'); 
for (const k of ['ingwer','kirschtomat']) { const h=p.locator(`[data-a=ek-haken][data-k="${k}"]`); if(await h.count()){ await h.first().click(); await p.waitForTimeout(500);} }
await p.evaluate(()=>scrollTo(0,0)); await ruhe();
await p.screenshot({path:D+'04-einkaufszettel.png'});
// Suche
await geh('start'); await p.locator('#suchfeld').fill('suppe'); await p.waitForTimeout(1500); await ruhe();
await p.screenshot({path:D+'06-suche.png'}); await dump(p,25);
await p.locator('#suchfeld').fill(''); await p.waitForTimeout(800);
await c.close();
})();
