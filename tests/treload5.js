const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const lv=+(process.argv[2]||4);
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
await p.evaluate(lv=>{__g.start(lv);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;},lv);
for(let k=0;k<15;k++){
 const st=await p.evaluate(()=>{const P=__g.G.player;const d0=__g.G.day;for(let i=0;i<20*140&&__g.G.day===d0;i++){P.hp=9;const C=__g.core();if(C.hp<20)C.hp=60;if(__g.G.water>5)__g.G.water=3;__g.G.muts.forEach(m=>{if(Math.abs(m.x)<200)m.dead=true});__g.update(.05);if(__g.G.cine)__g.G.cine=null;if(__g.G.over)return 'OVER';}
   const G=__g.G;return {day:G.day,ph:G.phase,sv:(localStorage.getItem('laststation_save_v8')||'').length};});
 await p.reload();await p.waitForTimeout(700);
 const vis=await p.evaluate(()=>getComputedStyle(document.getElementById('bLoad')).display);
 await p.click('#bLoad').catch(e=>errs.push('click '+e.message.slice(0,60)));await p.waitForTimeout(300);
 const af=await p.evaluate(()=>{const G=__g.G;return G?{lvl:G.lvl,day:G.day,menu:document.getElementById('menu').classList.contains('on'),s:G.structs.length,p:G.surv.length}:null});
 console.log(k,JSON.stringify(st),'load btn:'+vis,JSON.stringify(af));
}
console.log(errs.slice(0,5));await b.close();})();
