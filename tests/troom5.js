const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const lv=+process.argv[2];
await p.evaluate(lv=>{__g.start(lv);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;},lv);
const snap=()=>p.evaluate(()=>{const G=__g.G;return JSON.stringify({in:G.inside,s:G.structs.length,p:G.surv.length,inner:G.inner&&G.inner.surv.map(q=>q.role+(q.joined?'+':'-')),px:G.player.x|0,tr:G.trans})});
console.log('start',await snap());
for(let k=0;k<16;k++){
 await p.evaluate(()=>{const G=__g.G;G.player.x=-70;});await p.waitForTimeout(150);
 await p.keyboard.down('Space').catch(()=>{});await p.waitForTimeout(80);await p.keyboard.up('Space').catch(()=>{});
 await p.evaluate(()=>{const G=__g.G;if(!G.inside){const k=__g.keys;}});
 // use game functions directly if key failed
 await p.evaluate(()=>{const G=__g.G;if(!G.inside){const d=G.structs.find(o=>o.type==='door');}});
 await p.waitForTimeout(250);const a=await snap();if(k===0||k===14)await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/in_'+lv+'_'+k+'.png'});
 await p.evaluate(()=>{const G=__g.G;G.player.ix=16;});await p.waitForTimeout(150);
 await p.keyboard.down('Space').catch(()=>{});await p.waitForTimeout(80);await p.keyboard.up('Space').catch(()=>{});await p.waitForTimeout(250);
 console.log(k,a,await snap());
 if(k===14){await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/room_'+lv+'.png'});}
}
console.log(errs.slice(0,5));await b.close();})();
