const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>localStorage.setItem('laststation_journal','{"p":1}'));await p.evaluate(()=>localStorage.setItem('laststation_progress','{"unlocked":1}'));await p.reload();await p.waitForTimeout(1500);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.click('#bStart');await p.waitForTimeout(400);await p.screenshot({path:D+'l2_map.png'});
await p.evaluate(()=>{document.querySelector('.st[data-i="1"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))});
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await st(60);await p.screenshot({path:D+'l2_arrive.png'});
for(let k=0;k<30&&await p.evaluate(()=>__g.G.player.riding);k++)await st(30);await st(10);console.log(await p.evaluate(()=>{const G=__g.G;return [G.cart.state,G.player.riding,G.tut&&G.tut.step]}));
await p.screenshot({path:D+'l2_broken.png'});
await p.evaluate(()=>{__g.nextTut();__g.nextTut();});console.log('tut',await p.evaluate(()=>!!__g.G.tut));
await p.evaluate(()=>{const G=__g.G;G.player.x=-70;});await st(5);
console.log(await p.evaluate(()=>document.getElementById('prompt').textContent));
await p.evaluate(()=>{__g.keys.a=true});await st(2);await p.evaluate(()=>{__g.keys.a=false});await st(30);
console.log('inside',await p.evaluate(()=>__g.G.inside));await p.screenshot({path:D+'l2_inside.png'});
// join all
for(const f of [.36,.56,.66,.76,.86]){await p.evaluate(f=>{const G=__g.G;G.player.ix=innerWidth? f*0+0:0;},f);
  await p.evaluate(f=>{const G=__g.G;G.player.ix=f*G.player.ix;},f);}
const W=await p.evaluate(()=>{let w=0;const G=__g.G;G.player.ix=9999;__g.update(1/30);return G.player.ix+12;});
for(const f of [.56,.66,.76,.86]){await p.evaluate(x=>{__g.G.player.ix=x},W*f);await st(1);await p.evaluate(()=>{__g.keys.a=true});await st(2);await p.evaluate(()=>{__g.keys.a=false});await st(3);}
await p.evaluate(x=>{__g.G.player.ix=x},W*.36);await st(1);await p.evaluate(()=>{__g.keys.a=true});await st(2);await p.evaluate(()=>{__g.keys.a=false});
await p.waitForTimeout(500);await p.screenshot({path:D+'l2_note.png'});
await p.click('#bNoteClose');
console.log('surv',await p.evaluate(()=>__g.G.surv.map(s=>s.role).join()));
await p.evaluate(()=>{__g.G.player.ix=16});await st(1);await p.evaluate(()=>{__g.keys.a=true});await st(2);await p.evaluate(()=>{__g.keys.a=false});await st(40);
console.log('inside',await p.evaluate(()=>__g.G.inside));await p.screenshot({path:D+'l2_out.png'});
// pay gen
await p.evaluate(()=>{const G=__g.G;G.player.x=0;__g.keys.a=true});await st(60);await p.evaluate(()=>{__g.keys.a=false});
console.log('core',await p.evaluate(()=>JSON.stringify({d:__g.G.structs[0].dead,p:__g.G.structs[0].pending})));
await st(600);console.log('core',await p.evaluate(()=>JSON.stringify({d:__g.G.structs[0].dead,p:__g.G.structs[0].pending,t:__g.G.t,ph:__g.G.phase})));
await p.screenshot({path:D+'l2_alive.png'});
await p.evaluate(()=>{const G=__g.G;G.player.m=20;G.player.g=20;G.player.x=125;__g.keys.a=true});await st(80);await p.evaluate(()=>{__g.keys.a=false});
console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,p:__g.G.cart.pending,pr:__g.G.cart.prog})));
await st(500);console.log('cart',await p.evaluate(()=>JSON.stringify({s:__g.G.cart.state,p:__g.G.cart.pending,pr:__g.G.cart.prog,ret:__g.G.cart.ret,day:__g.G.day})));
// boss
await p.evaluate(()=>{const G=__g.G;G.muts.push({x:G.player.x+60,side:1,hp:90,max:90,boss:true,big:true,speed:16,atk:0,walk:0,flee:false,lunge:0});});await st(30);await p.screenshot({path:D+'l2_boss.png'});
console.log(errs);await b.close();})();
