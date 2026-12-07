const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.evaluate(()=>{__g.start(2);__g.endTut();const G=__g.G;G.structs[0].dead=false;G.inner.surv[0].joined=true;G.surv.push({x:-10,role:'kasper',tx:-10,dir:1,walk:0,timer:9,paid:{m:0,g:0,j:0},side:0,claim:null,dig:0,ph:0,xp:0,lvl:1});G.kasp={told:0,n:0};
 G.day=14;G.phase='day';G.t=79.9;});await st(3);for(let i=0;i<12;i++)await st(30);
await p.evaluate(()=>{const G=__g.G;const m=G.muts.find(m=>m.boss);m.x=G.player.x+40;m.hp=.2;G.player.dir=1;__g.keys.f=true});await st(8);await p.evaluate(()=>{__g.keys.f=false});
const shots=[];for(let i=0;i<14;i++){await st(4);if(i%3==1)await p.screenshot({path:D+`fall${i}.png`});}
for(let i=0;i<4;i++)await st(30);
console.log('cine',await p.evaluate(()=>JSON.stringify({c:!!__g.G.cine,i:__g.G.cine&&__g.G.cine.i,cls:document.body.className})));
await st(60);await p.waitForTimeout(400);await p.screenshot({path:D+'cine1.png'});
for(let k=0;k<6;k++){await p.click('#dlgN').catch(()=>{});await st(50);}
console.log('after',await p.evaluate(()=>JSON.stringify({c:!!__g.G.cine,ap:__g.G.kasp.afterPetro,cls:document.body.className,nm:document.querySelector('#dlg .nm').textContent})));
await p.evaluate(()=>{const G=__g.G;const k=G.surv.find(s=>s.role==='kasper');G.player.x=k.x-2;});await st(3);
console.log(await p.evaluate(()=>{const G=__g.G;const k=G.surv.find(s=>s.role==='kasper');return JSON.stringify({px:G.player.x,kx:k.x,b:G.structs.find(o=>o.type==='barracks').x,ending:!!G.ending,ap:G.kasp.afterPetro})}),await p.evaluate(()=>document.getElementById('prompt').textContent));
await p.evaluate(()=>{__g.keys.a=true});await st(2);await p.evaluate(()=>{__g.keys.a=false});await st(60);await p.waitForTimeout(400);await p.screenshot({path:D+'cine2.png'});
for(let k=0;k<5;k++){await p.click('#dlgN').catch(()=>{});await st(50);}
console.log('end',await p.evaluate(()=>JSON.stringify({c:!!__g.G.cine,ap:__g.G.kasp.afterPetro,fol:__g.G.surv.find(s=>s.role==='kasper').follow})));
await p.evaluate(()=>{const G=__g.G;G.muts=[];G.t=49.9;});await st(5);for(let i=0;i<25;i++)await st(60);
console.log(await p.evaluate(()=>document.getElementById('endT').textContent));
console.log(errs);await b.close();})();
