const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>localStorage.setItem('laststation_progress',JSON.stringify({unlocked:2})));await p.reload();await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.click('#bEnd');await p.waitForTimeout(300);await p.screenshot({path:D+'v164_finales.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('#lvList button')].map(b=>b.textContent+(b.disabled?' X':''))));
await p.click('#lvList button:nth-child(2)');await p.waitForTimeout(300);
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await p.waitForTimeout(50);}
console.log('ph',await p.evaluate(()=>__g.G.ending.ph));
let t=0;while(!(await p.evaluate(()=>document.getElementById('map').classList.contains('on')))&&t<200){await st(10);t++;}
console.log('map on after',t);await p.waitForTimeout(2600);await p.screenshot({path:D+'v164_trip.png'});
await p.waitForTimeout(4500);console.log('end',await p.evaluate(()=>[document.getElementById('end').classList.contains('on'),document.getElementById('endT').textContent,document.getElementById('map').classList.contains('on')]));
// L3 ending replay
await p.click('#bMenu');await p.click('#bEnd');await p.waitForTimeout(200);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#lvList button')].map(b=>b.textContent+(b.disabled?' X':''))));
await p.evaluate(()=>localStorage.setItem('laststation_progress',JSON.stringify({unlocked:3})));await p.click('#bLvBack');await p.click('#bEnd');await p.waitForTimeout(200);
await p.click('#lvList button:nth-child(3)');await p.waitForTimeout(300);
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await p.waitForTimeout(50);}
t=0;while(!(await p.evaluate(()=>document.getElementById('end').classList.contains('on')))&&t<200){await st(10);t++;}
console.log('L3 end',await p.evaluate(()=>document.getElementById('endT').textContent));
// L1 replay
await p.click('#bMenu');await p.click('#bEnd');await p.click('#lvList button:nth-child(1)');await p.waitForTimeout(300);console.log('L1 ending',await p.evaluate(()=>!!__g.G.ending));
// L3 train in front of grass
await p.click('#pause').catch(()=>{});await p.evaluate(()=>{document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));__g.start(2);__g.endTut();const G=__g.G;G.player.x=G.cart.x+10;});await st(20);await p.screenshot({path:D+'v164_l3train.png'});
console.log(errs);await b.close();})();
