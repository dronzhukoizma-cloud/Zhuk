const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const lv=+(process.argv[2]||4),seed=+(process.argv[3]||1);
console.log(await p.evaluate(([lv,seed])=>{__g.start(lv);let G=__g.G;const r=[];
 const C0=__g.core();C0.dead=false;C0.hp=200;for(const o of G.structs)if(o.type==='pump')o.level=1;
 let next=40+seed*13;let n=0;
 for(let i=0;i<20*130*12;i++){G=__g.G;G.player.hp=9;const C=__g.core();if(C.hp<30)C.hp=80;if(G.water>6)G.water=4;
  try{__g.update(.05);}catch(e){r.push('EXC d'+G.day+' '+e.message);break;}
  if(i===next){next+=15+((i*7919+seed)%40);__g.save();const t=localStorage.getItem('laststation_save_v8');const info='d'+__g.G.day+__g.G.phase[0]+(__g.G.t|0)+(__g.G.cine?'C':'')+(__g.G.inside?'I':'');
    if(!t){r.push('NOSAVE at '+info);break;}const ok=__g.loadSave();n++;try{__g.render(performance.now());}catch(e){r.push('RENDER EXC '+info+' '+e.message);break;}if(!ok){r.push('LOADFAIL at '+info);break;}}
  if(__g.G.cine&&Math.random()<.02)__g.G.cine=null;
  if(__g.G.over){r.push('OVER d'+__g.G.day);break;}if(__g.G.ending)break;}
 r.push('reloads '+n+' end day '+__g.G.day+' save '+(localStorage.getItem('laststation_save_v8')||'').length);
 return r.join('\n');},[lv,seed]));
console.log(errs.slice(0,5));await b.close();})();
