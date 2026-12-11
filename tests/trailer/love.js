const {chromium}=require('playwright');const fs=require('fs');const OUT='/tmp/claude-0/s/385024587255/scratchpad/love';
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-11T10:00:00')});
await p.goto('file:///home/user/laststation/assets/index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('ls_gfx','2');});
await p.reload();await p.clock.runFor(1500);
await p.addStyleTag({content:`body.trl .ctl,body.trl #prompt,body.trl #achO,body.trl #hTime,body.trl #bKeep,body.trl #pause{display:none!important}body.trl #banner{visibility:hidden}#cap,#card{display:none}`});
await p.evaluate(()=>{for(const id of['cap','card']){const d=document.createElement('div');d.id=id;document.body.append(d);}document.body.classList.add('trl');});
await p.evaluate(fs.readFileSync(__dirname+'/scenes.js','utf8'));
await p.evaluate(()=>{window.SC.depot.setup();const G=__g.G;G.muts=[];G.bossPending=false;G.phase='day';G.t=10;G.spiders=0;
 const k=G.surv.find(s=>s.beret);const P=G.player;P.x=60;P.dir=1;if(k){k.x=k.tx=76;k.dir=-1;k.role='guard';k.timer=99;k.walk=0;}
 window.__k=k;Object.defineProperty(k,'dir',{get(){return -1},set(v){},configurable:true});for(const s of G.surv)if(s!==k&&Math.abs(s.x-68)<70){s.x=s.tx=s.x<68?-40:170;}});
for(let i=0;i<20;i++){await p.evaluate(()=>{const k=window.__k,P=__g.G.player;if(k){k.x=k.tx=P.x+12;k.dir=-1;k.lvl=1;}P.dir=1;document.body.classList.add('cine');__g.keys.f=false;});await p.clock.runFor(1000/30);}
await p.evaluate(kd=>{const k=window.__k,P=__g.G.player;k.dir=kd;P.dir=1;__g.render();},+(process.env.KD||-1));
console.log(await p.evaluate(()=>[window.__k.dir,__g.G.player.dir]));await p.screenshot({path:OUT+'/raw.png'});console.log(errs.slice(0,3),await p.evaluate(()=>!!window.__k));await b.close();})();
