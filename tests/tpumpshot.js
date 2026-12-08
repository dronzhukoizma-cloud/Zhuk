const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
await p.evaluate(()=>{__g.start(4);const G=__g.G,U=__g.update;for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();const C=__g.core();C.dead=false;C.hp=200;
 const pu=G.structs.filter(o=>o.type==='pump');pu[1].level=1;pu[1].down=true;G.player.x=250;G.water=3;for(let i=0;i<60;i++)U(1/30);});
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/pump_down.png'});
console.log(await p.evaluate(()=>document.getElementById('prompt').textContent));console.log(errs);await b.close();})();
