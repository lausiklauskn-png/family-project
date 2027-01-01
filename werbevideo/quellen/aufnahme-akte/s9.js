module.exports=async(p,L)=>{ const S=n=>p.screenshot({path:L.D+'/t_'+n+'.png'});
 const vis=s=>p.locator(s).filter({visible:true});
 if(await vis('[data-a="echt-auf"].ezeile').count()){await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1000);}
 await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(800); await S('home');
 await p.click('[data-a="ak"]:has-text("Termine")'); await p.waitForTimeout(1500); await S('termine');
 await p.click('[data-a="ak"]:has-text("Termine")'); await p.waitForTimeout(800);
 await p.click('[data-a="echt-bereich"]:has-text("Haus & Wohnung")'); await p.waitForTimeout(1800); await S('bereich'); console.log('URL',p.url());
 console.log(await p.evaluate(()=>document.body.innerText.slice(0,1500)));
 await p.goto(L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
 await p.fill('input[name=q]','Versicherung'); await p.click('button:has-text("Finden")'); await p.waitForTimeout(3000); await S('suche');
 console.log('=====',await p.evaluate(()=>document.body.innerText.slice(0,1500)));
 await p.goto(L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
 await p.click('[data-a="export"]'); await p.waitForTimeout(1500); await S('tresor');
 await p.goto(L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);
 await p.click('[data-a="kalender"]'); await p.waitForTimeout(5000); await S('kal');
};
