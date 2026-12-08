const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(0);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.player.hp=99;
 const log=[];for(let i=0;i<30*60*30;i++){G.player.hp=99;__g.core().hp=__g.coreMax();__g.update(1/30);if(G.day===7&&G.phase==='night'&&!log.length)log.push(['n7',G.bossPending,G.bossHp]);{const bm=G.muts.find(m=>m.boss);if(bm&&i%150==0)log.push(['b',G.day,G.phase[0],G.t|0,bm.x|0,bm.hp,bm.flee?1:0,bm.dead?1:0]);}if(G.over){log.push(['over',G.day]);break;}if(G.day>=8&&G.t>40)break;}
 log.push([G.day,G.phase]);return JSON.stringify(log);}));
console.log(errs.slice(0,3));await b.close();})();
