const E=[['Kfz-Versicherung Musterauto','Beitrag Kfz-Versicherung zahlen','2027-01-04','','deadline'],['Zahnarzt Heil- und Kostenplan','Zahnarzttermin Max','2027-01-08','10:00','task'],['Nebenkostenabrechnung 2025','Nebenkosten nachzahlen','2027-01-15','','deadline'],['Privathaftpflicht Police','Beitrag Haftpflicht fällig','2027-02-01','','deadline'],['TÜV-Bericht Musterauto','Hauptuntersuchung Musterauto','2027-02-12','09:30','task']];
module.exports=async(p,L)=>{ if(!await p.locator('[data-a="echt-auf"].ezeile').filter({visible:true}).count()){await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1500);}
 for(const [doc,t,tag,zeit,art] of E.slice(+process.env.FROM||0)){
  await p.locator('[data-a="echt-auf"]',{hasText:doc}).first().click(); await p.waitForTimeout(1200);
  if(doc===E[0][0]) {await p.screenshot({path:L.D+'/x9.png'}); console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-a]')].filter(e=>e.checkVisibility()&&/echt-/.test(e.dataset.a)).map(e=>e.dataset.a+'|'+(e.innerText||e.title||'').slice(0,30)).filter((v,i,a)=>a.indexOf(v)===i).join('\n')));}
  await p.locator('[data-a="echt-termin"]').filter({visible:true}).first().click();
  const f=p.locator('form[data-form="termin-echt"]'); await f.waitFor({timeout:5000});
  await f.locator('[name=titel]').fill(t); await f.locator('[name=tag]').fill(tag); if(zeit) await f.locator('[name=zeit]').fill(zeit); await f.locator('[name=art]').selectOption(art);
  await f.locator('button[type=submit]').click(); await p.waitForTimeout(2000); console.log('ok',t);
  await p.screenshot({path:L.D+'/x10.png'});
  const z=p.locator('[data-a="zu"]').filter({visible:true}); if(await z.count()) {await z.first().click(); await p.waitForTimeout(600);}
 } };
