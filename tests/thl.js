const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
await p.evaluate(()=>{__g.start(0);const G=__g.G;for(let i=0;i<400&&G.player.riding;i++)__g.update(1/30);});
for(let st=1;st<=8;st++){await p.evaluate(st=>{const G=__g.G;G.tut.step=st;const tx={1:0,2:110,3:-46,4:-95,5:-200,6:60,7:-150,8:-150}[st];G.player.x=tx;for(let i=0;i<20;i++)__g.update(1/30);},st);
 await p.screenshot({path:`hl${st}.png`});}
// після навчання: нові будівлі
const r=await p.evaluate(()=>{__g.endTut();const G=__g.G;G.day=6;G.structs[0].level=2;G.player.m=50;G.player.g=50;G.player.x=-110;for(let i=0;i<30;i++)__g.update(1/30);return [JSON.parse(localStorage.getItem('ls_seen')),G.structs.filter(o=>o.type==='plate'||o.type==='turret').map(o=>o.type+o.x)];});console.log(JSON.stringify(r));
await p.screenshot({path:'hl_new.png'});
console.log(errs);await b.close();})();
