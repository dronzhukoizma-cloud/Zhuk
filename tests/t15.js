const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
const e=[];p.on('pageerror',x=>e.push(x.message+x.stack));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const g=__g;g.start(0);g.endTut();const G=g.G;G.cart.state='away';G.day=8;
 const C=G.structs[0];C.level=3;C.armorLv=2;C.armor=60;
 const mk=(role,x,lvl)=>{const s={x,role,tx:x,dir:1,walk:0,timer:5,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl};G.surv.push(s);return s;};
 for(const w of G.structs)if(w.type==='wall'&&w.ring===1){w.level=2;w.hp=999;}
 const T=G.structs.filter(o=>o.type==='turret'&&o.ring===1);T[0].built=true;T[0].lv=1;T[1].built=true;T[1].lv=2;
 mk('eng',0,1);mk('eng',10,1);mk('guard',-50,1);mk('guard',-60,1);
 G.phase='night';G.t=10;G.player.x=150;
 G.muts.push({x:260,side:1,hp:50,max:50,speed:0,atk:0,walk:.3,flee:false,lunge:0});
 for(let i=0;i<400;i++)g.update(.02);
 const out={ops:T.map(o=>!!o.op&&Math.abs(o.op.x-(o.x-o.side*6))<2.5),mhp:G.muts[0]&&G.muts[0].hp};
 // armor absorbs
 const h0=C.hp;G.muts.push({x:5,side:1,hp:500,max:500,speed:0,atk:0,walk:0,flee:false,lunge:0});for(let i=0;i<60;i++)g.update(.02);out.armor=C.armor;out.hpLost=h0-C.hp;
 G.muts=[];return out;});
console.log(JSON.stringify(r));
await p.evaluate(()=>{const g=__g,G=g.G;G.player.x=150;g.update(.02);});await p.waitForTimeout(50);await p.screenshot({path:'v12_tur.png'});
// damaged generator
await p.evaluate(()=>{const g=__g,G=g.G;const C=G.structs[0];C.hp=coreMaxX=20;G.player.x=20;G.phase='day';for(let i=0;i<120;i++)g.update(.02);});await p.waitForTimeout(50);await p.screenshot({path:'v12_dmg.png'});
// sortie
const s2=await p.evaluate(()=>{const g=__g,G=g.G;G.phase='day';G.t=5;G.muts=[];const post=G.structs.find(o=>o.type==='post');G.player.x=post.x;
 const gs=G.surv.filter(s=>s.role==='guard').slice(0,2);gs.forEach(s=>{s.role='away';s.gone=false;s.climb=0;});G.sortie={members:gs,day:G.day};
 const tr=[];for(let i=0;i<520;i++){g.update(.02);if(i%60==0)tr.push(gs[0].x|0);}window.dbg=[tr,G.paused,G.over,gs.map(s=>s.role+s.dead),typeof G.sortie];return gs.map(s=>[Math.round(s.x),+(s.climb||0).toFixed(2),!!s.gone]);});
console.log(JSON.stringify(s2),await p.evaluate(()=>JSON.stringify(window.dbg)));await p.waitForTimeout(50);await p.screenshot({path:'v12_sortie.png'});
console.log(e);await b.close();})();
