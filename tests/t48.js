const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>localStorage.setItem('laststation_progress',JSON.stringify({unlocked:4})));await p.reload();await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
// keep button position
await p.evaluate(()=>{__g.start(3);});for(let i=0;i<12;i++)await st(15);await p.evaluate(()=>__g.endTut());for(let i=0;i<6;i++)await st(30);
await p.evaluate(()=>{const C=__g.G.cart;C.state='waiting';C.t=0;C.stay=false;__g.G.day=7;__g.G.player.x=C.x+5;});await st(3);await p.waitForTimeout(300);
await p.screenshot({path:D+'keep_pos.png'});
// L4 finale replay
await p.click('#pause');await p.waitForTimeout(200);await p.click('#bEnd');await p.waitForTimeout(200);await p.click('#lvList button:nth-child(4)');await p.waitForTimeout(400);
await st(60);await p.waitForTimeout(1500);await p.screenshot({path:D+'beret_roof1.png'});
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(4);}
await st(70);await p.screenshot({path:D+'beret_roof2.png'});
console.log(errs);await b.close();})();
