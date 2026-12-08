const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const lv of [0,1,2,3,4,5]){await p.evaluate(l=>{__g.start(l);for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const G=__g.G;G.player.x=30;G.player.riding=false;for(let i=0;i<60;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');},lv);
 for(const q of [2,0]){await p.evaluate(q=>{__setFX(q);__g.render();__g.postFX();__g.render();__g.postFX();__g.render();__g.postFX();},q);await p.screenshot({path:`gl${lv}_${q}.png`});}}
await b.close();})();
