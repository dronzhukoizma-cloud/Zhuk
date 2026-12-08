const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++){g.update(1/30);if(g.G.cine)g.G.cine=null;}g.render(performance.now());},n);
await p.evaluate(()=>{__g.start(5);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;const C=__g.core();C.dead=false;C.hp=100;G.day=2;G.phase='night';G.t=49.95;G.muts=[];G.spawnL=G.spawnR=0;});
await st(2);console.log(await p.evaluate(()=>JSON.stringify([__g.G.day,__g.G.dlv&&{x0:__g.G.dlv.x0,x1:__g.G.dlv.x1},__g.G.cart.x,__g.G.cart.state])));
await p.evaluate(()=>{const G=__g.G;G.player.x=60;G.player.dir=1;});
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const shots=[[2.0,'dlv0'],[2.4,'dlv1'],[3.0,'dlv2'],[2.0,'dlv3'],[2.0,'dlv4'],[0.6,'dlv5'],[1.4,'dlv6']];
for(const[s,n]of shots){await st(Math.round(s*30));await p.screenshot({path:D+n+'.png'});console.log(n,await p.evaluate(()=>__g.G.dlv?__g.G.dlv.t.toFixed(1):'none'));}
console.log(errs.slice(0,3));await b.close();})();
