module.exports=async(p,L)=>{ const S=n=>p.screenshot({path:L.D+'/t_'+n+'.png'});
 const vis=s=>p.locator(s).filter({visible:true});
 const home=async()=>{await p.goto(L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);};
 try{ await vis('[data-a="export"]').first().click(); await p.waitForTimeout(1500); await S('tresor'); console.log('TRESOR',await p.evaluate(()=>{const f=[...document.querySelectorAll('.fenster, dialog, #fenster')].find(e=>e.checkVisibility());return (f||document.body).innerText.slice(0,1200)})); }catch(e){console.log('E1',e.message.slice(0,200))}
 await home();
 try{ await p.click('[data-a="kalender"]'); await p.waitForTimeout(6000); await S('kal'); console.log('FRAMES',p.frames().map(f=>f.url()).join('\n')); const fr=p.frames().find(f=>/kalender/.test(f.url())); if(fr) console.log(await fr.evaluate(()=>document.body.innerText.slice(0,1200))); }catch(e){console.log('E2',e.message.slice(0,200))}
 await home();
 try{ if(!await vis('[data-a="echt-auf"].ezeile').count()){await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1200);}
  await p.locator('[data-a="ak"]:has-text("Unterlagen")').evaluate(e=>{const y=e.getBoundingClientRect().top+scrollY-130; scrollTo({top:y,behavior:'instant'})}); await p.waitForTimeout(800); await S('unterlagen');
  await vis('[data-a="echt-knoten"]:has-text("Versicherungen")').first().click(); await p.waitForTimeout(1200); await S('knoten');
  await vis('[data-a="echt-auge"]').first().click(); await p.waitForTimeout(4000); await S('auge');
 }catch(e){console.log('E3',e.message.slice(0,200))}
};
