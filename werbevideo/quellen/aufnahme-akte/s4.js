module.exports=async(p)=>{ await p.click('[data-a="ak"]:has-text("Portemonnaie")'); await p.waitForTimeout(2500); };
