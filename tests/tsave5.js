const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const lv of [0,1,2,3,4,5]){
console.log('L'+(lv+1),await p.evaluate(lv=>{localStorage.removeItem('laststation_save_v8');__g.start(lv);let G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.cine=null;
 const r=[];for(let k=0;k<15;k++){for(let i=0;i<20*30;i++){__g.update(.05);if(__g.G.cine)__g.G.cine=null;if(__g.G.over)break;}G=__g.G;if(G.over){r.push('over');break;}
  let err='';try{JSON.stringify(G,(kk,v)=>v);}catch(e){err=e.message.slice(0,80);}
  __g.save();const t=localStorage.getItem('laststation_save_v8');const ok=__g.loadSave();G=__g.G;
  r.push((ok?'':'LOADFAIL ')+(err?'ERR '+err:'')+' d'+G.day+' s'+G.structs.length+' p'+G.surv.length+' len'+(t?t.length:0));}
 return r.join(' | ');},lv));}
console.log(errs.slice(0,5));await b.close();})();
