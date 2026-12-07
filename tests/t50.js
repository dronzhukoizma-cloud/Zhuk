const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:4}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
const info=()=>p.evaluate(()=>{const G=__g.G;return JSON.stringify({day:G.day,ph:G.phase,w:+G.water.toFixed(2),core:[__g.core().dead,Math.round(__g.core().hp)],pumps:G.structs.filter(o=>o.type==='pump').map(o=>[o.level,o.pending]),cart:G.cart.state,muts:G.muts.length,surv:G.surv.length,boss:G.muts.filter(m=>m.boss).map(m=>[Math.round(m.x),m.hp,m.sub>0,m.flee])})});
await p.evaluate(()=>__g.start(4));await st(30);await p.screenshot({path:D+'l5_tut.png'});
// ride in
for(let i=0;i<40&&await p.evaluate(()=>__g.G.player.riding);i++)await st(15);
await p.evaluate(()=>__g.endTut());await st(10);console.log('start',await info());await p.screenshot({path:D+'l5_day1.png'});
// room: keeper
await p.evaluate(()=>{__g.G.player.x=-70;});await st(3);console.log('prompt',await p.evaluate(()=>document.getElementById('prompt').textContent));
await p.evaluate(()=>{const G=__g.G;G.inside=true;G.player.ix=26;});await st(3);await p.screenshot({path:D+'l5_room.png'});
await p.evaluate(()=>{const G=__g.G;G.player.ix=900*.72*0+G.player.ix;});
for(let ix=40;ix<400;ix+=3){await p.evaluate(ix=>{__g.G.player.ix=ix;},ix);await st(1);if((await p.evaluate(()=>document.getElementById('prompt').textContent)).includes('плащі'))break;}console.log('inner',await p.evaluate(()=>document.getElementById('prompt').textContent));
await p.evaluate(()=>{__g.keys.a=true;});await st(2);await p.evaluate(()=>{__g.keys.a=false;});await st(40);console.log('cine',await p.evaluate(()=>!!__g.G.cine));await p.screenshot({path:D+'l5_cine.png'});
for(let i=0;i<8;i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(45);}
console.log('after',await info(),await p.evaluate(()=>__g.G.surv.filter(s=>s.keeper).length));
// revive gen + fix pumps manually
await p.evaluate(()=>{const G=__g.G;__g.core().dead=false;__g.core().hp=__g.coreMax(1);for(const o of G.structs)if(o.type==='pump')o.level=1;});
// night 1
await p.evaluate(()=>{const G=__g.G;G.t=79.9;});await st(5);console.log('n1',await info());
for(let i=0;i<10;i++)await st(50);await p.screenshot({path:D+'l5_night.png'});console.log('n1 mid',await info());
// boss night 6
await p.evaluate(()=>{const G=__g.G;G.day=5;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
await p.evaluate(()=>{const G=__g.G;G.water=6;G.t=79.9;});await st(5);console.log('n6',await info());
for(let i=0;i<12;i++){await st(30);}console.log('boss',await info());await p.screenshot({path:D+'l5_boss.png'});
for(let i=0;i<20;i++){await st(15);const s=await p.evaluate(()=>__g.G.muts.some(m=>m.sub>0));if(s){await p.screenshot({path:D+'l5_sub.png'});console.log('sub seen');break;}}
// hurt boss to 50%
await p.evaluate(()=>{const m=__g.G.muts.find(m=>m.boss);if(m){m.sub=0;m.hp=m.max*.5+1;}});await p.evaluate(()=>{const m=__g.G.muts.find(m=>m.boss);if(m)__g.hurtMut(m,5,1);});await st(5);console.log('retreat',await info());
// end
await p.evaluate(()=>{const G=__g.G;G.muts=[];G.day=12;G.phase='night';G.t=49.9;G.spawnL=G.spawnR=0;G.bossPending=false;});await st(3);
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending&&__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(5);}
await st(200);await p.screenshot({path:D+'l5_end.png'});
let t=0;while(!(await p.evaluate(()=>document.getElementById('map').classList.contains('on')))&&t<200){await st(10);t++;}
await p.waitForTimeout(2500);await p.screenshot({path:D+'l5_trip.png'});await p.waitForTimeout(4500);
console.log('end',await p.evaluate(()=>[document.getElementById('endT').textContent,document.getElementById('bNext').textContent]));
console.log(errs);await b.close();})();
