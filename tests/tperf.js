const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const f of ['_before','index']){const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});
await p.goto('file:///home/user/laststation/assets/'+f+'.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
await p.evaluate(()=>__g.start(5));for(let i=0;i<30;i++)await p.evaluate(()=>__g.update(1/30));
const r=await p.evaluate(()=>{const t=performance.now();for(let i=0;i<60;i++){__g.render();if(__g.postFX)__g.postFX();}return (performance.now()-t)/60;});
console.log(f,'ms/frame render(+fx)',r.toFixed(2));await p.close();}
await b.close();})();
