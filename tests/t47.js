const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>{__g.start(3);});for(let i=0;i<12;i++)await st(15);await p.evaluate(()=>__g.endTut());for(let i=0;i<6;i++)await st(30);
await p.evaluate(()=>{const G=__g.G;G.day=9;G.phase='day';G.t=30;});await st(2);console.log('hud9',await p.evaluate(()=>document.getElementById('hWave').textContent));
await p.evaluate(()=>{const G=__g.G;G.day=10;G.phase='day';G.t=79.9;G.structs[0].dead=false;G.structs[0].hp=9999;G.player.hp=999;});await st(3);await p.waitForTimeout(100);
console.log('n10',await p.evaluate(()=>[__g.G.horde,__g.G.wave,__g.G.spawnL+__g.G.spawnR,!!__g.G.bossPending,document.getElementById('banner').textContent]));
let mx=0;for(let i=0;i<30;i++){await st(50);const k=await p.evaluate(()=>[__g.G.muts.length,__g.G.spawnL+__g.G.spawnR,__g.G.phase]);mx=Math.max(mx,k[0]);if(k[2]!=='night')break;}
console.log('max on field',mx,await p.evaluate(()=>[__g.G.spawnL+__g.G.spawnR,__g.G.phase,__g.G.muts.some(m=>m.boss)]));
await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/l4_horde.png'});
console.log(errs);await b.close();})();
