const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
// (a) немає місця
const a=await p.evaluate(async()=>{__g.start(0);const G=__g.G;for(let i=0;i<200&&G.player.riding;i++)__g.update(1/30);__g.endTut();
  for(let i=0;i<8;i++)__g.G.surv.push({...G.surv[0],role:'idle',x:-20,dead:false});G.surv.forEach(s=>{if(s.role==='recruit')s.role='idle'});
  G.cart.state='away';G.cartDay=0;G.day=3;G.phase='day';G.t=3.5;__g.update(1/30);await new Promise(r=>setTimeout(r,3000));
  return {recruits:G.surv.filter(s=>s.role==='recruit').length,banner:document.getElementById('banner').textContent};});
console.log('noroom',JSON.stringify(a));
// (b) Кеша
const k=await p.evaluate(()=>{__g.start(4);const G=__g.G;for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const pre=G.surv.filter(s=>s.beret).length;
  const b=G.surv.find(s=>s.beret)||(()=>{const q={...G.surv[0],role:'guard',beret:true,sn:true,lvl:3,x:-100,side:-1,dead:false,gone:false,inside:false};G.surv.push(q);return q;})();
  b.x=-100;G.phase='night';G.t=1;G.muts.push({x:-140,side:-1,hp:500,speed:20,atk:0,walk:0,flee:false,lunge:0});const log=[];for(let i=0;i<120;i++){__g.update(1/30);if(i%20==0)log.push([Math.round(b.x),Math.round(G.muts[0]&&G.muts[0].x),b.hurt|0]);}
  return {pre,hurt:b.hurt,dead:!!b.dead,x:Math.round(b.x),log,daze:b.daze,down:b.down,role:b.role,fol:b.follow};});
console.log('kesha',JSON.stringify(k));
// (d) кількість потвор уночі, день 10
const n=await p.evaluate(()=>{__g.start(0);const G=__g.G;__g.endTut();G.day=10;G.phase='day';G.t=79.99;__g.update(.05);return [G.phase,G.spawnL+G.spawnR];});
console.log('night10',n);
console.log(errs);await b.close();})();
