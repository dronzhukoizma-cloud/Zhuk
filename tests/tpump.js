const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(4);const G=__g.G,U=__g.update;for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();G.cine=null;
 const out=[];const C=__g.core();C.dead=false;C.hp=200;const pumps=G.structs.filter(o=>o.type==='pump');
 // repair pump L to lv1 via job completion simulation
 for(const o of pumps){o.level=1;o.hp=2;o.brkDay=G.day+2;}
 // run nights: track breakdowns
 const log=[];for(let d=0;d<6;d++){G.phase='day';G.t=79.99;U(.05);G.muts=[];G.spawnL=G.spawnR=0;for(let i=0;i<60*20;i++){G.muts=[];G.spawnL=G.spawnR=0;U(.05);if(G.phase!=='night')break;}
   log.push('d'+G.day+':'+pumps.map(o=>o.down?'X':'ok').join(','));for(const o of pumps)if(o.down){o.down=false;o.hp=2;o.brkDay=G.day+2;}}
 out.push(log.join(' '));
 // monster hits pump
 for(const o of pumps){o.down=false;o.hp=2;o.brkT=null;}G.phase='night';G.t=10;G.muts=[];G.spawnL=G.spawnR=0;
 for(const w of G.structs)if(w.type==='wall')w.level=0;
 G.muts.push({x:330,side:1,hp:5,max:5,speed:20,walk:0,atk:0,dv:5});const mm=G.muts[0];
 let t=0;for(;t<20&&!pumps[1].down;t+=.05){G.spawnL=G.spawnR=0;U(.05);}
 out.push('pump hit down after '+t.toFixed(1)+'s hp='+pumps[1].hp+' mut x='+(mm.x|0)+' fix label='+JSON.stringify(__g.TM?0:0));
 // morning surge with lv2
 G.muts=[];pumps[0].level=2;pumps[0].down=false;pumps[1].down=true;G.water=9;G.phase='night';G.t=999;U(.05);
 const w0=G.water;for(let i=0;i<80;i++)U(.05);out.push('surge: water '+w0.toFixed(1)+' -> '+G.water.toFixed(1)+' at t='+G.t.toFixed(1)+' cart='+G.cart.state);
 return out.join('\n');}));
console.log(errs.slice(0,3));await b.close();})();
