const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');
await p.evaluate(()=>{__g.start();const G=__g.G;G.structs[0].level=2;G.structs[5].level=2;G.structs[5].hp=110;G.player.x=-150;
 const s1=G.surv.find(s=>s.role==='wander');s1.role='guard';s1.side=-1;s1.x=-170; const s2=G.surv.filter(s=>s.role==='wander')[0];s2.role='eng';s2.x=-120;
 G.t=74.9;for(let i=0;i<400;i++)__g.update(0.05);});
await p.waitForTimeout(500);
await p.screenshot({path:'ls_night.png'});
console.log(errs);await b.close();})();
