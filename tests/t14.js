const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
const e=[];p.on('pageerror',x=>e.push(x.message+x.stack));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(200);
await p.evaluate(()=>{const g=__g;g.start(0);g.endTut();const G=g.G;G.cart.state='waiting';G.cart.x=60;G.player.x=40;G.player.riding=false;for(let i=0;i<60;i++)g.update(.05);});
await p.screenshot({path:'v10_cart.png'});
const r=await p.evaluate(()=>{const g=__g,G=g.G;G.cart.state='away';G.player.x=-600;G.phase='night';G.t=5;
 G.muts.push({x:300,side:1,hp:5,max:5,speed:30,atk:0,walk:0,flee:false,lunge:0},{x:-500,side:-1,hp:90,max:90,boss:true,big:true,speed:26,atk:0,walk:0,flee:false,lunge:0});
 const out=[];for(let i=0;i<600;i++){g.update(.05);G.phase='night';G.t=5;if(i%100==0)out.push([Math.round(G.muts[0]&&G.muts[0].x),Math.round(G.muts[1]&&G.muts[1].x),Math.round(G.structs[0].hp),G.over]);}
 return out;});
console.log(JSON.stringify(r));await p.waitForTimeout(1200);await p.screenshot({path:'v10_lose.png'});
console.log(e);await b.close();})();
