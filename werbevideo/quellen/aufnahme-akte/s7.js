const E=[['Gehalt Musterfirma','2145,30','2026-12-01','k','','ein'],['Miete Musterstraße 1','990,00','2026-12-03','k','wohnen','aus'],['Supermarkt Musterstadt','64,80','2026-12-05','bar','lebensmittel','aus'],['Autowerkstatt Muster','268,40','2026-12-10','k','auto','aus'],['Drogerie Muster','23,45','2026-12-12','bar','haushalt','aus'],['Musterversicherung Haftpflicht','68,00','2026-12-15','k','vertraege','aus'],['Restaurant Musterhof','48,50','2026-12-19','bar','freizeit','aus'],['Wochenmarkt Musterstadt','31,20','2026-12-22','bar','lebensmittel','aus']];
module.exports=async(p)=>{ await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500);
 await p.click('[data-a="pm-monat"] >> nth=0'); await p.waitForTimeout(800);
 for(const [t,b,am,wo,fach,art] of E){
  if(!await p.locator('form[data-form=posten]').count()) await p.click('[data-a="hb-eintragen"]');
  const f=p.locator('form[data-form=posten]'); await f.waitFor();
  await f.locator('[name=t]').fill(t); await f.locator('[name=b]').fill(b); await f.locator('[name=am]').fill(am);
  await f.locator('[name=wo]').selectOption(wo==='k'?{index:1}:'bar'); if(fach) await f.locator('[name=fach]').selectOption(fach);
  await f.locator(`button[value=${art}]`).click(); await p.waitForTimeout(1500); console.log('ok',t);
 }
};
