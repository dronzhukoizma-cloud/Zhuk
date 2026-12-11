// records the final ending (Depot) frame by frame: node ending.js [open|seal]
const {chromium}=require('playwright');const fs=require('fs');
const K=process.argv[2]||'open',OUT='/tmp/claude-0/s/385024587255/scratchpad/end_'+K;fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-11T10:00:00')});
await p.goto('file:///home/user/laststation/assets/index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('ls_gfx','2');});
await p.reload();await p.clock.runFor(1500);
await p.addStyleTag({content:`#crSkip,#achO,#cap,#card{display:none!important}`});
await p.evaluate(()=>{for(const id of['cap','card']){const d=document.createElement('div');d.id=id;document.body.append(d);}});
await p.evaluate(fs.readFileSync(__dirname+'/scenes.js','utf8'));
await p.evaluate(()=>{window.SC.depot.setup();const G=__g.G;G.muts=[];G.bossPending=false;G.phase='day';G.t=12;G.day=__g.LEVELS[5].days;__g.TM().run=3*3600+12*60+40;__g.keys.f=false;__g.win();});
let fi=0,chose=0,endT=-1;
for(;fi<9000;fi++){
  const st=await p.evaluate(()=>({ch:document.getElementById('choice').classList.contains('on'),end:document.getElementById('end').classList.contains('on')}));
  if(st.ch&&!chose){chose=fi;}
  if(chose&&st.ch&&fi-chose>110)await p.evaluate(k=>document.getElementById(k==='open'?'chA':'chB').click(),K);
  if(st.end&&endT<0)endT=fi;if(endT>=0&&fi-endT>90)break;
  await p.clock.runFor(1000/30);
  await p.screenshot({path:`${OUT}/${String(fi).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});
  if(fi%300===0)console.log(fi);}
console.log('frames',fi,'choice@',chose,'end@',endT,'errs',errs.slice(0,5));await b.close();})();
