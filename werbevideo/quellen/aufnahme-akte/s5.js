module.exports=async(p)=>{ await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500);
 await p.fill('[placeholder="z. B. 80"]','80'); await p.fill('[placeholder="z. B. 1.200"]','1200'); await p.click('text=Los geht’s'); await p.waitForTimeout(2000);
 console.log(await p.evaluate(()=>{const e=[...document.querySelectorAll('.fenster,dialog,[class*=stadt],[class*=pm]')].filter(x=>x.checkVisibility())[0];return e?e.outerHTML.slice(0,200):'-'}));
};
