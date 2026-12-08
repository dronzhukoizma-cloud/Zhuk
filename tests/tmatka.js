const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++){g.update(1/30);if(g.G.cine)g.G.cine=null;}g.render(performance.now());},n);
await p.evaluate(()=>{__g.start(5);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;G.day=6;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
await p.evaluate(()=>{const G=__g.G;G.t=79.9;});await st(5);
await p.evaluate(()=>{__g.G.bossSide=1;__g.G.player.hp=99;});for(let i=0;i<10;i++){await st(30);console.log(await p.evaluate(()=>__g.G.t.toFixed(1)+' '+__g.G.bossPending+' '+__g.G.muts.filter(m=>m.matka).map(m=>m.hp|0+'/'+m.dead+'/'+m.flee)));}
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.evaluate(()=>{const G=__g.G;const m=G.muts.find(m=>m.matka);if(m){G.player.x=m.x-50;G.player.dir=1;}G.muts=G.muts.filter(q=>q.matka);G.player.hp=3;document.querySelectorAll('#ach,.ach,#banner').forEach(e=>e.style.display='none');});await st(150);
console.log(await p.evaluate(()=>JSON.stringify([__g.G.day,__g.G.phase,__g.G.t|0,__g.G.bossPending,__g.LEVELS[5].boss,__g.G.over])));console.log(await p.evaluate(()=>JSON.stringify(__g.G.muts.filter(m=>m.matka).map(m=>[m.x|0,m.hp|0,m.max,m.ph]))));
await p.screenshot({path:D+'matka1.png'});
await p.evaluate(()=>{const m=__g.G.muts.find(m=>m.matka);if(m)m.hp=m.max*.6;});await st(4);await p.screenshot({path:D+'matka_break.png'});await st(60);await p.screenshot({path:D+'matka2.png'});
console.log(errs.slice(0,3));await b.close();})();
