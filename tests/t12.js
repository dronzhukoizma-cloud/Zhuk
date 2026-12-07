const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();
const e=[];p.on('pageerror',x=>e.push(x.message+x.stack));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(200);
await p.evaluate(()=>{__g.start(0);for(let i=0;i<30;i++)__g.update(.05);});await p.waitForTimeout(50);await p.screenshot({path:'v7_intro.png'});
await p.evaluate(()=>{const g=__g;g.endTut();const G=g.G;G.cart.state='waiting';G.cart.x=125;G.player.x=60;G.player.dir=1;
 G.structs[0].level=4;G.structs[0].hp=170;G.structs[0].armor=80;G.structs.find(o=>o.type==='lab').built=true;G.structs.find(o=>o.type==='barracks').level=3;G.structs.find(o=>o.type==='farm').level=2;G.player.j=5;
 const mk=(role,x,lvl)=>{const s={x,role,tx:x,dir:-1,walk:0,timer:5,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl};G.surv.push(s);return s;};
 mk('eng',60,2);mk('guard',50,1);mk('scav',40,1);for(let i=0;i<60;i++)g.update(.05);});
await p.waitForTimeout(50);await p.screenshot({path:'v7_day.png'});
await p.evaluate(()=>{const g=__g,G=g.G;G.player.x=0;G.player.dir=-1;for(let i=0;i<10;i++)g.update(.05);});await p.screenshot({path:'v7_gen.png'});
await p.evaluate(()=>{const g=__g,G=g.G;G.player.x=300;G.surv.find(s=>s.role==='scav').x=300;for(let i=0;i<10;i++)g.update(.05);});await p.screenshot({path:'v7_depot.png'});
// follow cmd test
const r=await p.evaluate(()=>{const g=__g,G=g.G;G.player.x=50;for(const s of G.surv)if(s.role!=='recruit')s.x=50;g.update(.05);
  document.getElementById('bc').dispatchEvent(new PointerEvent('pointerdown'));const f=G.surv.filter(s=>s.follow).length;
  G.player.x=170;for(let i=0;i<80;i++)g.update(.05);document.getElementById('bc').dispatchEvent(new PointerEvent('pointerdown'));
  for(let i=0;i<60;i++)g.update(.05);return {f,guards:G.surv.filter(s=>s.role==='guard').map(s=>[s.postWall,Math.round(s.x)])};});
console.log(JSON.stringify(r));
// research card
await p.evaluate(()=>{const g=__g,G=g.G;G.player.x=74;G.player.j=5;g.keys.a=true;for(let i=0;i<30;i++)g.update(.05);g.keys.a=false;});
await p.waitForTimeout(50);await p.screenshot({path:'v7_cards.png'});
console.log(e);await b.close();})();
