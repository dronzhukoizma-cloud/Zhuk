const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:360}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(4);const G=__g.G;for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const k=G.surv.find(s=>s.beret);k.x=120;G.phase='night';G.t=1;
 G.muts.push({x:200,side:1,hp:500,speed:22,atk:0,walk:0,flee:false,lunge:0});const log=[];for(let i=0;i<300;i++){__g.update(1/30);if(i%30==0)log.push([Math.round(k.x),Math.round(G.muts[0]?G.muts[0].x:0),Math.round(k.hurt||0)]);}return JSON.stringify(log);}));
await b.close();})();
