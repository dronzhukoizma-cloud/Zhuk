const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const r=await p.evaluate(()=>{__g.start(0);const G=__g.G;for(let i=0;i<400&&G.player.riding;i++)__g.update(1/30);for(let i=0;i<60;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');
 return [G.cart.state,G.cart.x,G.surv.map(s=>s.role+':'+Math.round(s.x)),G.player.x,G.tut&&G.tut.step];});console.log(r);
await p.screenshot({path:'rc.png'});console.log(errs);await b.close();})();
