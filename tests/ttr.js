const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const [lv,n] of [[3,0],[4,1],[0,1]]){await p.evaluate(([l,n])=>{__g.start(l);for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const G=__g.G;G.player.riding=false;G.cart.train=true;G.player.x=G.cart.x+5;if(n){G.phase='night';G.t=10;}G.patches.push({x:G.cart.x-40,rem:3});for(let i=0;i<40;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');},[lv,n]);
 for(const q of [2,0]){await p.evaluate(q=>{__setFX(q);for(let i=0;i<3;i++){__g.render();__g.postFX();}},q);await p.screenshot({path:`tr${lv}_${q}.png`});}}
await b.close();})();
