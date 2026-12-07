const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:380},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(500);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>{__g.start(3);__g.endTut();});await st(10);
await p.evaluate(()=>{const G=__g.G;G.cine=null;G.day=10;G.phase='night';G.t=49.9;G.muts=[];G.spawnL=G.spawnR=0;});await st(3);
await st(80);await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/b1.png',clip:{x:520,y:200,width:200,height:120}});
for(let i=0;i<20&&await p.evaluate(()=>__g.G.ending&&__g.G.ending.ph==='talk');i++){await p.evaluate(()=>document.getElementById('dlgN').click());await st(5);}
const ph=[];for(let i=0;i<24;i++){await st(15);ph.push(await p.evaluate(()=>{const E=__g.G.ending;return E&&[E.ph,+(E.v||0).toFixed(1),E.lt.toFixed(1)]}));if(i==2||i==10||i==16)await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/b'+i+'.png'});}
console.log(JSON.stringify(ph),errs);await b.close();})();
