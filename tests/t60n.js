const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
const prompt=()=>p.evaluate(()=>document.getElementById('prompt').textContent);
const info=()=>p.evaluate(()=>{const G=__g.G;return JSON.stringify({day:G.day,ph:G.phase,trust:G.trust,core:Math.round(__g.core().hp),cart:G.cart.state,surv:G.surv.length,fl:G.surv.filter(s=>s.fl).length,roots:G.muts.filter(m=>m.root).length,matka:G.muts.filter(m=>m.matka).map(m=>[Math.round(m.x),Math.round(m.hp),m.flee]),muts:G.muts.length,P:[G.player.m,G.player.g]})});
await p.evaluate(()=>{document.getElementById('bNGP').click();document.getElementById('map').classList.remove('on');__g.start(5)});await st(30);console.log('ngp',await p.evaluate(()=>[__g.G.ngp,__g.G.player.hp,__g.G.player.m,__g.G.player.g,!!__g.G.tut,document.getElementById('bNGP').style.display]));
for(let i=0;i<40&&await p.evaluate(()=>__g.G.player.riding);i++)await st(15);
await p.evaluate(()=>__g.endTut());await st(30);console.log('start',await info());await p.screenshot({path:D+'l6_day1.png'});
// gate
await p.evaluate(()=>{__g.G.player.x=-258;});await st(3);console.log('gate',await prompt());
await p.evaluate(()=>{__g.keys.a=true;});await st(2);await p.evaluate(()=>{__g.keys.a=false;});await st(40);await p.screenshot({path:D+'l6_cine.png'});
for(let i=0;i<10;i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(45);}
await p.evaluate(()=>{__g.G.player.x=-258;});await st(5);console.log('gate2',await prompt());
await p.evaluate(()=>{__g.keys.a=true;});await st(2);await p.evaluate(()=>{__g.keys.a=false;});await st(2);
console.log('choice',await p.evaluate(()=>document.getElementById('choice').classList.contains('on')));await p.screenshot({path:D+'l6_choice.png'});
await p.click('#chA');await st(30);console.log('deal A',await info());
// day 4 workshop (trust 1)
for(let d=1;d<4;d++){await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);}
await p.waitForTimeout(4000);console.log('rack',await p.evaluate(()=>__g.G.structs.find(o=>o.type==='flrack').hidden),await info());
// buy flamethrower: set resources and pay
await p.evaluate(()=>{const G=__g.G;G.player.x=-140;G.player.m=40;G.player.g=40;});await st(3);console.log('rackp',await prompt());
// convert two guards to flamers directly
await p.evaluate(()=>{const G=__g.G;for(const s of G.surv.filter(s=>s.role==='idle').slice(0,2)){s.role='guard';s.fl=true;s.side=1;}});
// boss night 7
await p.evaluate(()=>{const G=__g.G;G.day=6;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
await p.evaluate(()=>{const G=__g.G;G.t=79.9;});await st(5);
await p.evaluate(()=>{__g.G.bossSide=1;__g.G.player.hp=99;});for(let i=0;i<12;i++)await st(30);console.log('n7',await info());
await p.evaluate(()=>{const G=__g.G;const m=G.muts.find(m=>m.matka);if(m)G.player.x=m.x-40;});await st(40);await p.screenshot({path:D+'l6_matka.png'});
// crane
await p.evaluate(()=>{const G=__g.G;G.player.x=290;G.player.g=30;});await st(3);console.log('crane',await prompt());
await p.evaluate(()=>{__g.keys.a=true;});await st(60);await p.evaluate(()=>{__g.keys.a=false;});await st(10);await p.screenshot({path:D+'l6_crane.png'});await st(30);console.log('after crane',await info());
// flamers to matka
await p.evaluate(()=>{const G=__g.G;const m=G.muts.find(m=>m.matka);if(m)for(const s of G.surv.filter(s=>s.fl)){s.x=m.x-30;s.postX=m.x-30;}});for(let i=0;i<10;i++)await st(30);console.log('flame',await info());await p.screenshot({path:D+'l6_flame.png'});
console.log('pre',await p.evaluate(()=>[__g.G.over,!!__g.G.ending,__g.core().dead]));await p.evaluate(()=>{__g.core().hp=__g.coreMax();});
// final
await p.evaluate(()=>{const G=__g.G;G.muts=[];G.day=14;G.phase='night';G.t=49.9;G.spawnL=G.spawnR=0;G.bossPending=false;});await st(3);console.log('fin',await p.evaluate(()=>[__g.G.day,__g.G.phase,__g.G.t,__g.G.over,!!__g.G.ending]));
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending&&__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(5);console.log('L',i,await p.evaluate(()=>__g.G.ending&&[__g.G.ending.ph,__g.G.ending.line]),errs);}
await p.waitForTimeout(300);console.log('chk',await p.evaluate(()=>[!!__g.G,__g.G&&!!__g.G.ending,__g.G&&__g.G.lvl,document.getElementById('menu')&&document.getElementById('menu').className]),errs);await p.screenshot({path:D+'l6_choice2.png'});console.log('endchoice',await p.evaluate(()=>[__g.G.ending.ph,document.getElementById('choice').classList.contains('on')]));await p.screenshot({path:D+'l6_endchoice.png'});
await p.click('#chA');await st(5);
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending&&__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(5);}
let t=0;while(!(await p.evaluate(()=>document.getElementById('end').classList.contains('on')))&&t<300){await st(10);if(await p.evaluate(()=>document.getElementById('credits').classList.contains('on'))){if(!globalThis.shotC){globalThis.shotC=1;await p.waitForTimeout(3000);await p.screenshot({path:D+'l6_credits.png'});}await p.waitForTimeout(300);}t++;}
await p.waitForTimeout(500);await p.screenshot({path:D+'l6_final.png'});
console.log('end',await p.evaluate(()=>[document.getElementById('endT').textContent,document.getElementById('endS').textContent.slice(-120),JSON.stringify(__g.aGet())]));
console.log(errs);await b.close();})();
