const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++){g.update(1/30);if(g.G.cine)g.G.cine=null;}g.render(performance.now());},n);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.evaluate(()=>{__g.start(5);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;const C=__g.core();C.dead=false;C.hp=100;G.player.x=-20;G.player.dir=-1;});
await st(60);
console.log('structs',await p.evaluate(()=>__g.G.structs.filter(o=>['crane','trap','spdock'].includes(o.type)).map(o=>o.type+'@'+o.x).join(' ')),'spiders',await p.evaluate(()=>__g.G.spiders));
// buy spiders via pay loop
await p.evaluate(()=>{const G=__g.G;G.player.x=-27;G.player.m=20;G.player.g=20;});
await p.keyboard.down('Space');await p.waitForTimeout(4500);await p.keyboard.up('Space');
console.log('after buy',await p.evaluate(()=>[__g.G.spiders,__g.G.player.m,__g.G.player.g,document.getElementById('prompt').textContent]));
await p.evaluate(()=>{const G=__g.G;__g.G.player.x=30;for(const q of G.surv)if(Math.abs(q.x+27)<14)q.x+=40;});await st(2);await p.screenshot({path:D+'spdock.png'});
// night: monsters approach
await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=10;G.spawnL=G.spawnR=0;G.muts=[];for(const x of[-260,-300,240,280])G.muts.push({x,side:Math.sign(x),hp:4,max:4,speed:18,walk:0,atk:0,flee:false,lunge:0});G.player.x=-40;});
let shot=false;for(let i=0;i<30;i++){await st(10);const st2=await p.evaluate(()=>({sp:__g.G.spid.length,left:__g.G.spiders,muts:__g.G.muts.filter(m=>!m.dead).map(m=>m.x|0+':'+m.hp)}));if(!shot&&st2.sp>=1&&i>=3){await p.evaluate(()=>{const s=__g.G.spid[0];__g.G.player.x=s.x+40;__g.G.player.dir=-1;});await p.evaluate(()=>{__g.render(performance.now())});await p.screenshot({path:D+'spiders_run.png'});shot=true;}if(i%5===0)console.log(i,JSON.stringify(st2));}
// morning with perk
await p.evaluate(()=>{const G=__g.G;G.perks=G.perks||{};});
console.log(errs.slice(0,3));await b.close();})();
