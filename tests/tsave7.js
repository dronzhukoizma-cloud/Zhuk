const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const lv=+(process.argv[2]||4);
console.log(await p.evaluate(lv=>{__g.start(lv);let G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;const r=[];
 const C0=__g.core();C0.dead=false;C0.hp=200;for(const o of G.structs)if(o.type==='pump')o.level=1;
 const rep=(k,v)=>{if(['claim','job','item','room','payObj','pile','op','opT'].includes(k))return undefined;if(k==='members')return v.map(m=>G.surv.indexOf(m));if(['fly','fx','trac','flash'].includes(k))return [];return v;};
 for(let i=0;i<20*130*12;i++){G=__g.G;G.player.hp=9;const C=__g.core();if(C.hp<30)C.hp=80;if(G.water>6)G.water=4;const ph=G.phase,d=G.day;__g.update(.05);if(__g.G.cine)__g.G.cine=null;if(__g.G.over){r.push('OVER d'+__g.G.day);break;}
  G=__g.G;if(G.phase!==ph&&G.phase==='day'){const ok=__g.loadSave();if(!ok)r.push('LOADFAIL d'+G.day);G=__g.G;}if(G.phase!==ph||i%400===0){try{JSON.stringify(G,rep);}catch(e){const m=e.message.split('\n').slice(0,6).join(' / ');r.push('d'+G.day+G.phase[0]+': '+m);if(r.length>6)break;}}
  if(G.ending)break;}
 r.push('end day '+__g.G.day+' save len '+(localStorage.getItem('laststation_save_v8')||'').length+' saved day '+(()=>{try{return JSON.parse(localStorage.getItem('laststation_save_v8')).day}catch(e){return 'none'}})());
 return r.join('\n');},lv));
console.log(errs.slice(0,5));await b.close();})();
