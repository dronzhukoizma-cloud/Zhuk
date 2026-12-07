const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.evaluate(()=>{__g.start(1);__g.endTut();});
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await st(5);await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=10;});await st(3);await p.screenshot({path:D+'l2_night_dead.png'});
await p.evaluate(()=>{const G=__g.G;G.phase='day';G.t=5;for(const r of['eng','eng','guard'])G.surv.push(Object.assign({x:0,role:r,tx:0,dir:1,walk:0,timer:0,paid:{m:0,g:0,j:0},side:1,claim:null,dig:0,ph:0,xp:0,lvl:1}));G.structs[0].dead=false;G.player.m=30;G.player.g=30;G.player.x=125;__g.keys.a=true});
await st(150);await p.evaluate(()=>{__g.keys.a=false});
console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,p:__g.G.cart.pending})));
for(let i=0;i<10;i++){await st(100);}
console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,p:__g.G.cart.pending,ret:__g.G.cart.ret,day:__g.G.day})));
// skip to ret day
await p.evaluate(()=>{const G=__g.G;G.day=G.cart.ret;G.phase='day';G.t=2;G.muts=[];});await st(30);
console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,bring:__g.G.cart.bring})));
for(let i=0;i<6;i++)await st(100);
console.log('arr',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,n:__g.G.surv.length,roles:__g.G.surv.map(s=>s.role).join()})));
await p.evaluate(()=>{__g.G.player.x=110});await st(5);await p.screenshot({path:D+'l2_return.png'});
// next day normal arrival
await p.evaluate(()=>{const G=__g.G;G.phase='night';G.t=49.9;});await st(5);for(let i=0;i<5;i++)await st(100);
console.log('next',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,day:__g.G.day,rec:__g.G.surv.filter(s=>s.role==='recruit').length})));
// save/load
await p.evaluate(()=>{__g.save();__g.loadSave();});await st(10);console.log('loaded',await p.evaluate(()=>__g.G.lvl+' '+__g.G.day));
// win
await p.evaluate(()=>{const G=__g.G;G.day=15;G.phase='night';G.t=49.9;G.muts=[];});await st(5);
for(let i=0;i<25;i++){await st(60);}
await p.screenshot({path:D+'l2_end.png'});
console.log('end',await p.evaluate(()=>[document.getElementById('endT').textContent,document.getElementById('bNext').textContent,localStorage.getItem('laststation_progress')]));
console.log(errs);await b.close();})();
