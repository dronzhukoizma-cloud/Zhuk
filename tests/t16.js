const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const g=__g;g.start(0);g.endTut();const G=g.G;G.cart.state='away';G.structs[0].level=3;
 const mk=(role,x)=>{const s={x,role,tx:x,dir:1,walk:0,timer:5,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl:1};G.surv.push(s);return s;};
 const a=mk('away',-30),b2=mk('away',-40);G.sortie={members:[a,b2],day:1};const out=[];
 for(let i=0;i<400;i++){g.update(.02);if(i%50==0)out.push([a.x|0,(a.climb||0).toFixed(2),b2.x|0,a.gone]);}return out;});
console.log(JSON.stringify(r),e);await b.close();})();
