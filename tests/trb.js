const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
// частота випадкових босів
for(const lv of [0,1,2,3,4,5]){console.log('L'+(lv+1),await p.evaluate(lv=>{__g.start(lv);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();let n=0,tot=0;
  const orig=Math.random;for(let d=4;d<__g.LEVELS[lv].days;d++){if(__g.LEVELS[lv].boss.includes(d))continue;for(let k=0;k<50;k++){G.muts=[];G.day=d;G.phase='day';G.t=79.99;G.bossPending=false;G.bossRand=0;__g.update(.05);tot++;if(G.bossRand)n++;G.phase='day';G.t=1;}}return n+'/'+tot;},lv));}
// L2 15-та ніч з утриманням світанку
console.log(await p.evaluate(()=>{__g.start(1);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.day=15;G.phase='day';G.t=79.95;__g.update(.1);const a=[G.phase,G.bossPending,G.bossHp];
 for(let i=0;i<30*65;i++){G.player.hp=99;__g.core().hp=__g.coreMax();__g.update(1/30);}const bm=G.muts.find(m=>m.boss);a.push(G.day,G.phase,!!bm,document.getElementById('banner').textContent);return JSON.stringify(a);}));
// L4 випадковий бос із нори
console.log(await p.evaluate(()=>{__g.start(3);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.day=5;G.bossPending=true;G.bossSide=1;G.bossHp=80;G.phase='night';G.t=4.5;__g.update(.05);const bm=G.muts.find(m=>m.boss);return JSON.stringify(bm&&[bm.x|0,bm.emerge]);}));
console.log(errs.slice(0,3));await b.close();})();
