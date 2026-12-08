const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const [lv,t] of [[3,'snrack'],[5,'flrack']]){await p.evaluate(([l,t])=>{__g.start(l);for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const G=__g.G;G.player.riding=false;const o=G.structs.find(o=>o.type===t);G.player.x=o.x+8;for(let i=0;i<40;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');},[lv,t]);
 await p.screenshot({path:`sn${lv}.png`});}
console.log(errs);await b.close();})();
