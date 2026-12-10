const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const fl=+(process.argv[2]||0);
console.log(await p.evaluate(fl=>{__g.start(5);const G=__g.G,U=__g.update;for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();G.cine=null;const C=__g.core();C.dead=false;C.level=3;C.hp=__g.coreMax(3);
 for(const o of G.structs){if(o.type==='wall'){o.level=2;o.hp=110;}if(o.type==='turret'){o.built=true;o.lv=2;}}
 if(fl){const rk=G.structs.find(o=>o.type==='flrack');for(const s of G.surv.filter(s=>s.role==='idle'||s.role==='guard').slice(0,2)){s.role='guard';s.fl=true;}}
 G.day=13;G.phase='night';G.t=49.99;G.muts=[];G.spawnL=G.spawnR=0;U(.05);G.t=79.99;U(.05);G.bossSide=1;
 const log=[];let m=null;for(let i=0;i<30*240;i++){const P=G.player;P.hp=5;if(G.cine)G.cine=null;
  m=G.muts.find(q=>q.matka);const rr=G.muts.find(q=>q.root&&!q.dead&&!(q.emerge>0)&&Math.abs(q.x)<34);const T=rr||m;if(T&&!(T.emerge>0)){const d=T.x-P.x;P.dir=Math.sign(d);__g.keys.r=d>70;__g.keys.l=d<40;__g.keys.f=true;}
  U(1/30);if(i%15===0&&G.t>34)log.push('t'+(G.t|0)+G.phase[0]+' gen'+(C.hp|0)+'a'+(C.armor|0)+' rootsNear'+G.muts.filter(q=>q.root&&!q.dead&&Math.abs(q.x)<40).length+' near:'+G.muts.filter(q=>!q.dead&&Math.abs(q.x)<40).map(q=>(q.root?'R':q.boss?'B':q.big?'G':q.dog?'D':'m')+(q.x|0)).join(',')+' wave'+(G.muts.find(q=>q.matka)?.wave?1:0)+' '+(m?':hp'+(m.hp|0)+'/'+m.max+' ph'+(m.ph||1)+(m.shield?'S':'')+(m.flee?'F':''):':-'));if(G.over||G.ending){log.push('END gen='+(C.hp|0)+' php='+G.player.hp+' over='+G.over+' ending='+!!G.ending+' day='+G.day);break;}}
 return log.join(' ');},fl));console.log(errs.slice(0,3));await b.close();})();
