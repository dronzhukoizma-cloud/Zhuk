const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(4);const G=__g.G,U=__g.update;const out=[];for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();G.cine=null;
 const tr=[];const step=n=>{for(let i=0;i<n;i++){G.muts=[];G.spawnL=G.spawnR=0;U(.05);const k=G.cart.state;if(tr[tr.length-1]?.k!==k)tr.push({k,d:G.day,ph:G.phase,t:G.t|0,w:+G.water.toFixed(1)});}};
 // day 1 real: water 1.5, no pumps -> train must stay
 step(20*130);out.push('day1 no pumps: '+tr.map(o=>o.k+'(d'+o.d+o.ph[0]+o.t+' w'+o.w+')').join(' > '));
 // now fix pumps -> water drains -> leaves
 const C=__g.core();C.dead=false;C.hp=200;for(const o of G.structs)if(o.type==='pump'){o.level=1;o.brkDay=99;}tr.length=0;const ws=[];for(let k=0;k<12;k++){step(20*20);ws.push('d'+G.day+G.phase[0]+(G.t|0)+':w'+G.water.toFixed(1)+':'+G.cart.state);}out.push(ws.join(' '));
 out.push('pumps on: '+tr.map(o=>o.k+'(d'+o.d+o.ph[0]+o.t+' w'+o.w+')').join(' > '));
 return out.join('\n');}));
console.log(errs.slice(0,3));await b.close();})();
