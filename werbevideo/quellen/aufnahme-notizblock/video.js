const { chromium } = require('playwright');
const fs = require('fs');
const URL='https://lausiklauskn-png.github.io/Notizblock/';
const dir = __dirname + '/profil', vdir = __dirname + '/video';
fs.rmSync(dir,{recursive:true,force:true}); fs.rmSync(vdir,{recursive:true,force:true});
const opt = v => Object.assign({ proxy:{server:process.env.HTTPS_PROXY}, viewport:{width:390,height:844}, deviceScaleFactor:2, locale:'de-DE', timezoneId:'Europe/Berlin', isMobile:true, hasTouch:true }, v?{recordVideo:{dir:vdir,size:{width:390,height:844}}}:{});
const geh = async (p,z) => { await p.locator(`[data-a="geh"][data-ziel="${z}"]:visible`).first().click(); };
(async()=>{
 // 1. füllen, ohne Aufnahme
 let c = await chromium.launchPersistentContext(dir, opt(false)); let p = c.pages()[0] || await c.newPage();
 await p.goto(URL,{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
 for (const t of ['Am 5. Januar um 18 Uhr Elternabend','Geschenk für Oma besorgen','Max Mustermann anrufen','Idee: Gartenbank neu streichen']) {
   if(!(await p.$('#suchfeld'))) { await p.click('.logoknopf'); await p.waitForTimeout(600); }
   await p.fill('#suchfeld', t); await p.click('button:has-text("Notieren")'); await p.waitForTimeout(900); }
 await p.click('.logoknopf'); await p.waitForTimeout(600); await geh(p,'einkauf'); await p.waitForTimeout(800);
 const ei = p.locator('input[aria-label="Für Supermarkt notieren"]');
 for (const t of ['Milch','Brot','Äpfel','Butter','Tomaten','Kaffee']) { await ei.fill(t); await ei.press('Enter'); await p.waitForTimeout(450); }
 await p.click('.logoknopf'); await p.waitForTimeout(600); await geh(p,'geld'); await p.waitForTimeout(800);
 for (const [ein,t,b] of [[1,'Gehalt','1800,00'],[0,'Supermarkt','42,80'],[0,'Tanken','55,00']]) { await p.locator('[data-a="eintragen"]:visible').first().click(); await p.waitForTimeout(600);
   if (ein) await p.locator('form[data-form="geld"] label:has-text("Einnahme")').click();
   await p.fill('form[data-form="geld"] [name="t"]', t); await p.fill('form[data-form="geld"] [name="c"]', b); await p.click('form[data-form="geld"] button:has-text("Speichern")'); await p.waitForTimeout(800); }
 await p.click('.logoknopf'); await p.waitForTimeout(600); await geh(p,'blatt'); await p.waitForTimeout(800);
 await p.locator('[data-a="blneu"]:visible').first().click(); await p.waitForTimeout(1500);
 await p.click('.bt'); await p.keyboard.type('Ideen für den Garten\n\nGartenbank neu streichen\nKräuterbeet anlegen'); await p.waitForTimeout(800);
 await p.mouse.click(100,150); await p.waitForTimeout(800);
 await p.click('.logoknopf'); await p.waitForTimeout(2500);
 console.log((await p.evaluate(()=>document.querySelector('main').innerText)).replace(/\n+/g,' | ').slice(0,300)); await c.close();
 // 2. Aufnahme
 c = await chromium.launchPersistentContext(dir, opt(true)); p = c.pages()[0] || await c.newPage();
 const t0 = Date.now(), T = n => console.log(((Date.now()-t0)/1000).toFixed(1)+' s', n);
 await p.goto(URL,{waitUntil:'networkidle'}); await p.waitForSelector('#suchfeld'); await p.waitForTimeout(1200); T('Startseite steht');
 await p.click('#suchfeld'); await p.waitForTimeout(500);
 await p.type('#suchfeld','Morgen 9 Uhr Zahnarzt',{delay:65}); T('getippt'); await p.waitForTimeout(800);
 await p.click('button:has-text("Notieren")'); T('Notieren'); await p.waitForTimeout(1900);
 await p.click('.logoknopf'); T('Startseite'); await p.mouse.move(5,600); await p.waitForTimeout(1500);
 await geh(p,'einkauf'); T('Einkauf'); await p.mouse.move(5,600); await p.waitForTimeout(1200);
 await p.locator('xpath=//button[@aria-label="Milch ändern"]/preceding::input[1]').click(); T('Milch'); await p.waitForTimeout(800);
 await p.locator('xpath=//button[@aria-label="Brot ändern"]/preceding::input[1]').click(); T('Brot'); await p.waitForTimeout(1100); T('Ende');
 const v = p.video(); await c.close(); const pf = await v.path(); fs.copyFileSync(pf, __dirname+'/notizblock_aufnahme.webm'); console.log(pf);
})();
