const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(700);
console.log('locked label:',await p.textContent('#bInf'));await p.click('#bInf');console.log('menu still on:',await p.evaluate(()=>document.getElementById('menu').classList.contains('on')),await p.textContent('#menuSub'));
// campaign save present to verify isolation
await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));});await p.reload();await p.waitForTimeout(700);
await p.evaluate(()=>{__g.start(1);__g.save();});const camp=await p.evaluate(()=>localStorage.getItem('laststation_save_v8').length);
await p.reload();await p.waitForTimeout(700);console.log('unlocked label:',await p.textContent('#bInf'));
await p.click('#bInf');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const G=__g.G,U=__g.update;const out=[];out.push('endless='+G.endless+' lvl='+G.lvl+' name='+__g.LEVELS.length+' goal='+document.getElementById('goal').textContent);
 for(let i=0;i<600&&G.player.riding;i++)U(1/30);
 const kinds=[];
 for(let day=1;day<=26;day++){G.player.hp=5;const C=__g.core();C.hp=__g.coreMax(C.level);C.dead=false;
   G.phase='day';G.t=__g.DAY_LEN?__g.DAY_LEN-0.01:999;G.t=200;U(1/30); // -> night
   if(G.phase!=='night'){out.push('nonight d'+G.day);break;}
   for(let k=0;k<30*12;k++){G.player.hp=5;U(1/30);}
   const bs=G.muts.find(m=>m.boss);if(bs){kinds.push(G.day+':'+(bs.bk)+':'+bs.hp+'/'+bs.max+':'+(bs.matka?'M':''));__g.render&&__g.render();for(const m of G.muts)if(m.boss||m.root){m.hp=0.1;__g.hurtMut(m,5,1);}}
   for(const m of G.muts)m.dead=true;G.muts=G.muts.filter(m=>!m.dead);G.bossPending=false;
   G.t=999;U(1/30);if(G.phase!=='day'){out.push('stuck night d'+G.day+' t'+G.t.toFixed(1));G.muts=[];G.t=999;U(1/30);}
   if(G.over){out.push('over d'+G.day);break;}}
 out.push('kinds '+kinds.join(' '));out.push('day '+G.day+' goal='+document.getElementById('goal').textContent);__g.save();return out.join('\n');});
console.log(r);
console.log('inf save:',await p.evaluate(()=>!!localStorage.getItem('laststation_save_v8_inf')),'camp:',await p.evaluate(()=>{const g=JSON.parse(localStorage.getItem('laststation_save_v8'));return 'lvl'+g.lvl+' endless'+g.endless;}));
await p.reload();await p.waitForTimeout(700);await p.click('#bInf');await p.waitForTimeout(300);
console.log('reload endless:',await p.evaluate(()=>__g.G.endless+' day '+__g.G.day));
await p.evaluate(()=>__g.lose('gen'));await p.waitForTimeout(1200);
console.log('end:',await p.textContent('#endS'),'best=',await p.evaluate(()=>localStorage.getItem('laststation_inf_best')),'inf save after lose:',await p.evaluate(()=>!!localStorage.getItem('laststation_save_v8_inf')));
console.log(errs.slice(0,5));await b.close();})();
