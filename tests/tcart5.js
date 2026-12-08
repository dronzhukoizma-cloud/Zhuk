const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(4);const G=__g.G,U=__g.update;for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();const C=__g.core();C.dead=false;C.hp=200;
 const pu=G.structs.filter(o=>o.type==='pump');const out=[];
 const run=(lv,w)=>{for(const o of pu){o.level=lv;o.down=false;o.brkDay=99;}G.cart.state='away';G.cart.ret=0;G.phase='night';G.t=999;G.muts=[];U(.05);G.water=w;let arr=null;
   for(let i=0;i<80*20;i++){G.muts=[];G.spawnL=G.spawnR=0;U(.05);if(arr==null&&G.cart.state==='arriving')arr=G.t.toFixed(0)+'s (w='+G.water.toFixed(1)+')';if(G.phase!=='day')break;}
   return 'pumps lv'+lv+' morning water '+w+': arrived '+(arr||'NO');};
 out.push(run(1,6));out.push(run(1,9));out.push(run(0,6));out.push(run(2,9));out.push(run(1,2));
 return out.join('\n');}));
console.log(errs.slice(0,3));await b.close();})();
