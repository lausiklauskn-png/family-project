const L=require('./lib.js'); const fs=require('fs');
(async()=>{ 
 // Vorbereitung: Unterlagen-Feld zuklappen
 { const {c,p}=await L.start('prof'); await p.goto(L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
   if(await p.locator('[data-a="echt-knoten"]').filter({visible:true}).count()){await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(800);} await c.close(); }
 const dir=L.D+'/vidtmp'; fs.rmSync(dir,{recursive:true,force:true});
 const t0=Date.now(); const {c,p}=await L.start('prof',{recordVideo:{dir,size:{width:390,height:844}}});
 const t=()=>((Date.now()-t0)/1000).toFixed(1);
 await p.goto(L.URL,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(1500);
 console.log('Q',JSON.stringify(await p.inputValue('input[name=q]')));
 const start=+t(); console.log('bereit ab',start);
 await p.waitForTimeout(1600);
 await p.tap('input[name=q]'); await p.waitForTimeout(700);
 await p.keyboard.type('Versicherung',{delay:130}); await p.waitForTimeout(1600); console.log('getippt',t());
 await p.locator('text=Kfz-Versicherung Musterauto').first().tap(); await p.waitForTimeout(3600); const ende=+t(); console.log('ende',ende);
 fs.writeFileSync(L.D+'/vid-zeiten.json',JSON.stringify({start,ende}));
 await p.screenshot({path:L.D+'/v_end.png'});
 const v=p.video(); await c.close(); const pth=await v.path(); fs.copyFileSync(pth,L.D+'/out/pa-aufnahme-roh.webm'); console.log(pth, fs.statSync(pth).size);
})();
