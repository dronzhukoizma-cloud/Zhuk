const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:360}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const lv of [0,1]){console.log(lv,await p.evaluate(lv=>{__g.start(lv);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();
 G.day=5;G.phase='day';G.t=79.95;__g.update(.1);let spawned=0,reached=0,maxN=0;const seen=new Set();
 for(let i=0;i<30*52;i++){G.player.hp=99;__g.core().hp=__g.coreMax();__g.update(1/30);for(const m of G.muts){if(!seen.has(m)){seen.add(m);spawned++;}if(!m.r&&Math.abs(m.x)<200){m.r=1;reached++;}}maxN=Math.max(maxN,G.muts.length);if(G.phase==='day')break;}
 return JSON.stringify({spawned,reached,maxN,left:G.spawnL+G.spawnR,phase:G.phase});},lv));}
await b.close();})();
