const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:4}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
const info=()=>p.evaluate(()=>{const G=__g.G;return JSON.stringify({day:G.day,ph:G.phase,w:+G.water.toFixed(2),core:[__g.core().dead,Math.round(__g.core().hp)],pumps:G.structs.filter(o=>o.type==='pump').map(o=>[o.level,o.pending]),cart:G.cart.state,muts:G.muts.length,surv:G.surv.length,boss:G.muts.filter(m=>m.boss).map(m=>[Math.round(m.x),m.hp,m.sub>0,m.flee])})});
await p.evaluate(()=>__g.start(4));await st(30);await p.screenshot({path:D+'l5_tut.png'});
// ride in
for(let i=0;i<40&&await p.evaluate(()=>__g.G.player.riding);i++)await st(15);
await p.evaluate(()=>__g.start(4));await st(30);
for(let i=0;i<40&&await p.evaluate(()=>__g.G.player.riding);i++)await st(15);
await p.evaluate(()=>__g.endTut());await st(30);
await p.evaluate(()=>{const G=__g.G;G.player.hp=99;G.day=5;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);await p.evaluate(()=>{__g.G.t=79.9;});await st(5);await p.evaluate(()=>{__g.G.bossSide=1;});
for(let i=0;i<60&&!(await p.evaluate(()=>__g.G.muts.some(m=>m.boss)));i++)await st(15);
await p.evaluate(()=>{const G=__g.G;G.water=1;G.wd=1;const m=G.muts.find(m=>m.boss);if(m){m.x=215;G.player.x=150;}});await st(40);await p.screenshot({path:D+'l5_newboss.png'});
console.log(await p.evaluate(()=>__g.G.muts.filter(m=>m.boss).map(m=>[m.x|0,m.sub])));await b.close();})();
