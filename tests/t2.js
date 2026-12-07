const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2.6,isMobile:true,hasTouch:true})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+e.stack));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(300);
await p.screenshot({path:'ls_menu.png'});
await p.evaluate(()=>__g.start());await p.waitForTimeout(400);
await p.screenshot({path:'ls_start.png'});
// bot sim
const res=await p.evaluate(()=>{
 const g=__g,K=g.keys;let log=[];
 function goal(G){
   const P=G.player,S=G.structs,core=S[0];
   const wander=G.surv.filter(s=>s.role==='wander').sort((a,b)=>Math.abs(a.x)-Math.abs(b.x))[0];
   const cnt=r=>G.surv.filter(s=>s.role===r).length;
   const loose=G.toks.filter(t=>t.rest).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];
   if(loose&&P.tok<30&&G.phase==='day'&&Math.abs(loose.x)<450)return{x:loose.x,pay:false};
   const ch=G.chests.find(c=>!c.open&&Math.abs(c.x)<700);if(ch&&G.phase==='day')return{x:ch.x,pay:false};
   if(P.tok<=0)return{x:0,pay:false};
   if(G.phase==='night')return{x:0,pay:false};
   const idle=cnt('idle');
   const crew=G.surv.filter(s=>s.role!=='wander').length;
   if(wander&&crew<3+G.day)return{x:wander.x,pay:true};
   const racks=S.filter(s=>s.tool).reduce((a,s)=>a+s.rack,0);
   if(idle>racks){ if(cnt('eng')<2)return{x:S[1].x,pay:true}; if(cnt('scav')<3)return{x:S[3].x,pay:true}; if(cnt('eng')<3)return{x:S[1].x,pay:true}; return{x:S[2].x,pay:true}; }
   const walls=S.filter(s=>s.type==='wall'&&!s.pending);
   for(const w of walls){const m=w.ring===2?(core.level>=2?core.level:0):core.level;if(w.level<m&&cnt('eng')>0)return{x:w.x,pay:true};}
   if(!core.pending&&core.level<3&&P.tok>=4)return{x:0,pay:true};
   
   if(wander&&G.surv.length<14)return{x:wander.x,pay:true};
   return{x:0,pay:false};
 }
 let steps=0;
 for(;steps<20*60*45;steps++){
   const G=g.G;if(G.over)break;
   const t=goal(G);const d=t.x-G.player.x;
   K.l=d<-3;K.r=d>3;K.a=t.pay&&Math.abs(d)<=6;K.f=G.muts.some(m=>!m.flee&&Math.abs(m.x-G.player.x)<120&&(m.x-G.player.x)*G.player.dir>0);
   g.update(0.05);
   if(steps%(20*60)===0)log.push({min:steps/1200,day:G.day,ph:G.phase,tok:G.player.tok,surv:G.surv.filter(s=>s.role!=='wander').map(s=>s.role).join(','),core:G.structs[0].level,walls:G.structs.filter(s=>s.type==='wall').map(w=>w.level+':'+Math.round(w.hp)).join(' '),muts:G.muts.length});
 }
 const G=g.G;K.l=K.r=K.a=false;
 return {steps,over:G.over,day:G.day,px:G.player.x,crew:G.surv.filter(s=>s.role!=="wander").length,wand:G.surv.filter(s=>s.role==="wander").map(s=>Math.round(s.x)),ammo:G.player.ammo,log:log.filter((x,i)=>i%5==0||i>log.length-3)};
});
console.log(JSON.stringify(res,null,0).replace(/\},\{/g,'},\n{'));
await p.waitForTimeout(300);
await p.screenshot({path:'ls_end.png'});
console.log('errors:',errs);
await b.close();})();
