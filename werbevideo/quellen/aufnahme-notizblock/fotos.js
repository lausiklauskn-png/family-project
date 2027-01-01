const { start } = require('./lib.js');
(async()=>{ const {b,p}=await start();
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('https://lausiklauskn-png.github.io/Notizblock/',{waitUntil:'networkidle'});
 await p.waitForTimeout(1500);
 const geh = async z => { await p.locator(`[data-a="geh"][data-ziel="${z}"]:visible`).first().click(); await p.waitForTimeout(1000); };
 const heim = async () => { await p.click('.logoknopf'); await p.waitForTimeout(700); };
 const ruhe = async () => { await p.mouse.move(5, 500); await p.evaluate(()=>document.activeElement&&document.activeElement.blur()); await p.waitForFunction(()=>!document.querySelector('#toast').innerText.trim(),null,{timeout:8000}).catch(()=>console.log('toast bleibt')); await p.waitForTimeout(800); };
 const foto = async n => { await ruhe(); await p.screenshot({path:n+'.png'}); console.log('foto',n, (await p.evaluate(()=>document.querySelector('main').innerText)).replace(/\n+/g,' | ').slice(0,400)); };
 const nt = async t => { if(!(await p.$('#suchfeld'))) await heim(); await p.fill('#suchfeld', t); await p.click('button:has-text("Notieren")'); await p.waitForTimeout(900);
   console.log('>>',t,'=>',await p.evaluate(()=>document.querySelector('#fensterort').innerText+' || '+document.querySelector('#toast').innerText)); };
 await nt('Morgen 9 Uhr Zahnarzt');
 await nt('Am 5. Januar um 18 Uhr Elternabend');
 await nt('Erinnere mich am 8. Januar um 10 Uhr an die Mülltonnen');
 await nt('Am 12. Januar um 15 Uhr Friseur');
 await nt('Geschenk für Oma besorgen');
 await nt('Max Mustermann anrufen');
 await nt('Idee: Gartenbank neu streichen');
 // Einkauf
 await heim(); await geh('einkauf');
 const ei = p.locator('input[aria-label="Für Supermarkt notieren"]');
 for (const t of ['Milch','Brot','Äpfel','Butter','Tomaten','Kaffee','3 Küchenrollen']) { await ei.fill(t); await ei.press('Enter'); await p.waitForTimeout(450); }
 // Geld
 await heim(); await geh('geld');
 const bu = async (ein, t, c) => { await p.locator('[data-a="eintragen"]:visible').first().click(); await p.waitForTimeout(600);
   if (ein) await p.locator('form[data-form="geld"] label:has-text("Einnahme")').click();
   await p.fill('form[data-form="geld"] [name="t"]', t); await p.fill('form[data-form="geld"] [name="c"]', c);
   await p.click('form[data-form="geld"] button:has-text("Speichern")'); await p.waitForTimeout(800);
   console.log('geld',t, await p.evaluate(()=>document.querySelector('#fensterort').innerText.slice(0,80)+' || '+document.querySelector('#toast').innerText)); };
 await bu(true,'Gehalt','1800,00'); await bu(false,'Supermarkt','42,80'); await bu(false,'Bäckerei','6,40'); await bu(false,'Blumen','12,50'); await bu(false,'Tanken','55,00'); await bu(false,'Kino','18,00');
 await foto('04_portemonnaie');
 await p.locator('[data-a="geldsicht"]:has-text("Buchungen")').click(); await p.waitForTimeout(800);
 await foto('x_buchungen');
 // Blatt
 await heim(); await geh('blatt'); await p.locator('[data-a="blneu"]:visible').first().click(); await p.waitForTimeout(1500);
 await p.click('.bt'); await p.keyboard.type('Ideen für den Garten\n\nGartenbank neu streichen\nKräuterbeet anlegen\nVogelhaus aufhängen\nRasen mähen am Samstag');
 await p.waitForTimeout(600);
 await p.locator('[data-a="markieren"]:visible').first().click(); await p.waitForTimeout(900);
 const zug = async (x1,y1,x2,y2,pts) => { await p.mouse.move(x1,y1); await p.mouse.down(); const P = pts||[[x2,y2]]; for (const [x,y] of P) await p.mouse.move(x,y,{steps:6}); await p.mouse.up(); await p.waitForTimeout(500); };
 await zug(42,264,158,264);           // Textmarker: Überschrift
 await p.locator('[data-a="mkfarbe"][aria-label="Grün"]').click(); await zug(42,311,186,311);
 await p.locator('[data-a="mkwerk"][data-w="u"]').click(); await p.locator('[data-a="mkfarbe"][aria-label="Blau"]').click(); await zug(42,343,190,343);
 await p.locator('[data-a="mkwerk"][data-w="z"]').click(); await p.locator('[data-a="mkfarbe"][aria-label="Orange"]').click();
 // Sonne malen
 const kreis=[]; for(let i=0;i<=24;i++){const a=i/24*2*Math.PI; kreis.push([230+26*Math.cos(a),470+26*Math.sin(a)]);}
 await zug(256,470,0,0,kreis);
 for (let i=0;i<8;i++){const a=i/8*2*Math.PI; await zug(230+34*Math.cos(a),470+34*Math.sin(a),230+50*Math.cos(a),470+50*Math.sin(a));}
 await p.locator('[data-a="mkfarbe"][aria-label="Grün"]').click();
 await zug(60,560,0,0,[[90,545],[120,562],[150,545],[180,562],[210,545],[240,562],[270,548]]);
 await foto('05_notizblatt_markieren');
 console.log(await p.evaluate(()=>document.querySelector('#papier').innerHTML.replace(/<svg.*?<\/svg>/gs,'[svg]').slice(0,800)));
 await p.locator('[data-a="mkfertig"]').click(); await p.waitForTimeout(800);
 await foto('x_blatt_fertig');
 await heim(); await foto('01_start');
 await geh('kalender'); await foto('02_kalender');
 await p.evaluate(()=>window.scrollTo(0,520)); await foto('x_kalender_unten');
 await heim(); await geh('notizen'); await foto('06_notizen');
 await heim(); await geh('einkauf');
 for (const n of ['Milch','Brot']) { await p.locator(`xpath=//button[@aria-label="${n} ändern"]/preceding::input[1]`).click(); await p.waitForTimeout(600); }
 await foto('03_einkauf');
 await b.close(); })();
