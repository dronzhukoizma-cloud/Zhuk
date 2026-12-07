const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>{__g.start(2);__g.endTut();const G=__g.G;G.structs[0].dead=false;G.day=14;G.phase='day';G.t=79.9;});await st(3);for(let i=0;i<12;i++)await st(30);
await p.evaluate(()=>{const G=__g.G;G.muts=G.muts.filter(m=>m.boss);const m=G.muts[0];m.x=G.player.x+50;m.hp=.2;G.player.dir=1;__g.keys.f=true});
for(let k=0;k<20&&await p.evaluate(()=>!__g.G.cmdrFall);k++)await st(1);await p.evaluate(()=>{__g.keys.f=false});
const fr=[];for(let i=0;i<8;i++){await st(i==0?28:4);const box=await p.evaluate(()=>{const G=__g.G,F=G.cmdrFall;return F?F.x:null});fr.push(await p.screenshot({clip:{x:400,y:150,width:700,height:300}}));}
const fs=require('fs');fr.forEach((b,i)=>fs.writeFileSync(`/tmp/claude-0/s/385024587255/scratchpad/ff${i}.png`,b));await b.close();})();
