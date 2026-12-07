const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>(localStorage.setItem('laststation_progress',JSON.stringify({unlocked:3})),localStorage.setItem('laststation_journal','{"p":1}')));await p.reload();await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.click('#bStart');await p.waitForTimeout(300);await p.screenshot({path:D+'l4_map.png'});
await p.click('.st[data-i="3"]');await p.waitForTimeout(500);
for(let i=0;i<10;i++)await st(30);
console.log('tut',await p.evaluate(()=>[__g.G.tut&&__g.G.tut.step,__g.G.cart.state,__g.G.player.riding,document.getElementById('dlgT').textContent.slice(0,60)]));
await p.screenshot({path:D+'l4_tut.png'});
await p.evaluate(()=>__g.endTut());await st(60);
console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,stay:__g.G.cart.stay,surv:__g.G.surv.map(s=>s.role)})));
await p.evaluate(()=>{__g.G.player.x=-200});await st(60);await p.screenshot({path:D+'l4_plat.png'});
await p.evaluate(()=>{__g.G.player.x=1040});await st(60);await p.screenshot({path:D+'l4_hatch.png'});
// room
await p.evaluate(()=>{__g.G.player.x=-70});await st(30);await p.evaluate(()=>{__g.keys.a=true});await st(3);await p.evaluate(()=>{__g.keys.a=false});await st(20);
console.log('inside',await p.evaluate(()=>__g.G.inside));await p.screenshot({path:D+'l4_room.png'});
await p.evaluate(()=>{__g.G.player.ix=__g.G.player.ix+0;});
// walk to beret
for(let k=0;k<60&&await p.evaluate(()=>__g.G.player.ix<1200*0.86/ (1200/ (1200/ 12))) ;k++){}
const Wv=await p.evaluate(()=>{const G=__g.G;return [G.player.ix]});
await p.evaluate(()=>{__g.keys.r=true});for(let i=0;i<40;i++){await st(5);const near=await p.evaluate(()=>document.getElementById('prompt').textContent);if(/берет|beret/i.test(near))break;}
await p.evaluate(()=>{__g.keys.r=false});console.log('prompt',await p.evaluate(()=>document.getElementById('prompt').textContent));
await p.evaluate(()=>{__g.keys.a=true});await st(3);await p.evaluate(()=>{__g.keys.a=false});await st(70);await p.waitForTimeout(300);
console.log('cine',await p.evaluate(()=>[!!__g.G.cine,__g.G.inside,document.querySelector('#dlg .nm').textContent]));await p.screenshot({path:D+'l4_cine.png'});
for(let k=0;k<7;k++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(50);}
console.log('after cine',await p.evaluate(()=>JSON.stringify({c:!!__g.G.cine,b:__g.G.surv.filter(s=>s.beret).length})));
// day 4: door + blueprint
await p.evaluate(()=>{const G=__g.G;G.structs[0].dead=false;for(let i=0;i<2;i++){const s={x:0,role:'eng',tx:0,dir:1,walk:0,timer:0,paid:{m:0,g:0,j:0},side:0,claim:null,dig:0,ph:0,xp:0,lvl:1};G.surv.push(s);}G.day=3;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
await p.waitForTimeout(4500);for(let i=0;i<5;i++)await st(20);
console.log('d4',await p.evaluate(()=>JSON.stringify({day:__g.G.day,cine:!!__g.G.cine,snipe:__g.G.snipe,h:__g.G.structs.filter(o=>o.type==='hatch').map(o=>[o.pending,o.open])})));
await p.screenshot({path:D+'l4_blue.png'});
for(let k=0;k<5;k++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(50);}
for(let i=0;i<40;i++)await st(60);
console.log('door',await p.evaluate(()=>JSON.stringify(__g.G.structs.filter(o=>o.type==='hatch').map(o=>[o.pending,o.open,o.prog]))));
await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
console.log('d5',await p.evaluate(()=>JSON.stringify({day:__g.G.day,c:__g.G.cart.state,ret:__g.G.cart.ret})));
for(let d=5;d<7;d++){await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);}
for(let i=0;i<40&&await p.evaluate(()=>__g.G.cart.state!=='waiting');i++)await st(30);await st(5);
console.log('d7',await p.evaluate(()=>JSON.stringify({day:__g.G.day,c:__g.G.cart.state,n:__g.G.surv.length,items:__g.G.items.length})));
await p.evaluate(()=>{__g.G.player.x=__g.G.cart.x+2});await st(2);console.log('prompt7',await p.evaluate(()=>document.getElementById('prompt').textContent));
console.log('btn',await p.evaluate(()=>document.getElementById('bKeep').style.display));await p.screenshot({path:D+'l4_keepbtn.png'});await p.click('#bKeep');await st(5);console.log('kept',await p.evaluate(()=>[__g.G.cart.state,__g.G.cart.kept]));
await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);console.log('d8',await p.evaluate(()=>[__g.G.day,__g.G.cart.state,__g.G.cart.noKeep]));
// sniper rack buy
await p.evaluate(()=>{const G=__g.G;G.player.x=140;G.player.m=30;G.player.g=30;});await st(5);console.log('rack',await p.evaluate(()=>document.getElementById('prompt').textContent));
// to end
await p.evaluate(()=>{const G=__g.G;G.day=10;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending&&__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(5);}
let t=0;while(!(await p.evaluate(()=>document.getElementById('map').classList.contains('on')))&&t<200){await st(10);t++;}
await p.waitForTimeout(2500);await p.screenshot({path:D+'l4_trip.png'});await p.waitForTimeout(4500);
console.log('end',await p.evaluate(()=>[document.getElementById('endT').textContent,document.getElementById('bNext').textContent]));
console.log(errs);await b.close();})();
