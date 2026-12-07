const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
const e=[];p.on('pageerror',x=>e.push(x.message+x.stack));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(200);
await p.evaluate(()=>{const g=__g;g.start(0);g.endTut();const G=g.G;G.cart.state='away';
 for(const w of G.structs)if(w.type==='wall'&&w.x>0&&w.x<300){w.level=w.x<200?1:2;w.hp=999;}
 const mk=(role,x,lvl)=>{const s={x,role,tx:x,dir:1,walk:0,timer:5,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl};G.surv.push(s);return s;};
 mk('guard',150,1);mk('guard',140,1);
 G.phase='night';G.t=10;G.player.x=150;G.player.dir=1;
 G.muts.push({x:200,side:1,hp:5,max:5,speed:0,atk:0,walk:.3,flee:false,lunge:0},{x:215,side:1,hp:9,max:9,big:true,speed:0,atk:0,walk:.6,flee:false,lunge:0},{x:245,side:1,hp:40,max:40,boss:true,big:true,speed:0,atk:0,walk:.1,flee:false,lunge:0});
 for(let i=0;i<80;i++){g.update(.02);for(const m of G.muts){m.x=m.x0||(m.x0=m.x);}}});
await p.waitForTimeout(50);await p.screenshot({path:'v8_night.png'});
console.log(e);await b.close();})();
