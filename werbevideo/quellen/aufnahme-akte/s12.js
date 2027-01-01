module.exports=async(p,L)=>{ await p.fill('input[name=q]','Versicherung'); await p.click('button:has-text("Finden")'); await p.waitForTimeout(2500);
 const n=p.locator('[data-a="bed-nein"]').filter({visible:true}); if(await n.count()){await n.first().click();}
 await p.mouse.move(200,800); await p.evaluate(()=>document.activeElement&&document.activeElement.blur()); await p.waitForTimeout(1500);
 await p.screenshot({path:L.D+'/out/pa-5-suche.png'}); };
