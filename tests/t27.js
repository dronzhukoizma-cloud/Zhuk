const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>{__g.start(2);__g.endTut();const G=__g.G;G.day=2;G.phase='day';G.t=79.9;});await st(3);
await p.evaluate(()=>{const G=__g.G;if(!G.spore)G.spore={x:200,side:1,t:0};G.player.x=G.spore.x-10;const s={x:G.spore.x,role:'eng',tx:0,dir:1,walk:0,timer:0,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl:1};G.surv.push(s);G.spawnL=G.spawnR=0;});
for(let i=0;i<4;i++)await st(30);
console.log(await p.evaluate(()=>__g.G.surv.filter(s=>s.role==='eng').map(s=>s.daze.toFixed(1)+'@'+s.x.toFixed(0)+' spore '+__g.G.spore.x.toFixed(0))));
await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/l3_spore.png'});console.log(errs);await b.close();})();
