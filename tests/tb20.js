const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(0);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();
 G.day=20;G.phase='day';G.t=79.9;__g.update(.2);const log=[['n20',G.phase,G.bossPending,G.bossHp]];
 for(let i=0;i<30*70;i++){G.player.hp=99;__g.core().hp=__g.coreMax();__g.update(1/30);}
 const bm=G.muts.find(m=>m.boss);log.push(['after70s',G.day,G.phase,G.t|0,!!bm,bm&&bm.hp,document.getElementById('banner').textContent]);
 if(bm){bm.hp=0;__g.hurtMut(bm,1,1,null);}for(let i=0;i<30*5;i++){G.player.hp=99;__g.update(1/30);}
 log.push(['killed',G.day,G.phase,G.over,!!document.querySelector('#end.on,#endS')]);return JSON.stringify(log);}));
console.log(errs.slice(0,3));await b.close();})();
