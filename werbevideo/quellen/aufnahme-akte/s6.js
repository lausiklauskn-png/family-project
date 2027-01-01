module.exports=async(p)=>{ await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500);
 await p.click('[data-a="pm-monat"] >> nth=0'); await p.waitForTimeout(800);
 await p.click('[data-a="hb-eintragen"]'); await p.waitForTimeout(800);
 console.log(await p.evaluate(()=>document.querySelector('form[data-form=posten]').outerHTML));
};
