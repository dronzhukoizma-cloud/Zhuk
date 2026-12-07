const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>{__g.start(2);__g.endTut();__g.G.player.x=-180;});await st(40);await p.waitForTimeout(600);await p.screenshot({path:D+'l3_font.png'});
await p.evaluate(()=>{const G=__g.G;G.structs[0].dead=false;G.inner.surv[0].joined=true;G.surv.push({x:-10,role:'kasper',tx:-10,dir:1,walk:0,timer:9,paid:{m:0,g:0,j:0},side:0,claim:null,dig:0,ph:0,xp:0,lvl:1});G.kasp={told:0,n:0};G.day=4;G.phase='day';G.t=79.9;});
let sides=[];for(let r=0;r<1;r++){await st(3);for(let i=0;i<10;i++)await st(30);sides.push(await p.evaluate(()=>JSON.stringify(__g.G.muts.filter(m=>m.boss).map(m=>[m.side,m.x|0]))));}
console.log('boss',sides,await p.evaluate(()=>document.getElementById('banner').textContent));
await p.evaluate(()=>{const G=__g.G;__g.startCine(G.player.x+10,[['cmd','Перевірка: командир добре видно? Шрифт атмосферний.'],['kasper','Хі-хі, гриби шепочуть.']]);});await st(60);await p.waitForTimeout(1500);await p.screenshot({path:D+'l3_dlg.png'});
console.log(errs);await b.close();})();
