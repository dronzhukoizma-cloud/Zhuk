const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:380}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>{localStorage.setItem('laststation_journal','{"p":1}');__g.start(1);__g.endTut();});
await p.evaluate(()=>{const G=__g.G;const n=(G.notes||[])[0];G.player.x=n?n.x:0;});
for(let i=0;i<10;i++)await p.evaluate(()=>{const g=__g;g.keys.a=true;g.update(1/30);g.keys.a=false;g.update(1/30);});
console.log(await p.evaluate(()=>[localStorage.getItem('laststation_journal'),document.getElementById('note').classList.contains('on')]),errs);await b.close();})();
