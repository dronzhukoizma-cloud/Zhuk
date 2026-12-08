const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const res=[];
for(let run=0;run<6;run++)res.push(await p.evaluate(run=>{__g.start(5);const G=__g.G,U=__g.update;for(let i=0;i<300&&G.player.riding;i++)U(1/30);__g.endTut();G.cine=null;
 const C=__g.core();C.dead=false;C.level=2;C.hp=__g.coreMax(2);
 // типова оборона на 7-й день: стіни рів.2, турелі, вартові
 for(const o of G.structs){if(o.type==='wall'){o.level=2;o.hp=110;}if(o.type==='turret'){o.built=true;o.lv=o.ring===1?2:1;}if(o.type==='trap')o.armed=true;}C.armorLv=1;C.armor=40;
 for(const s of G.surv)if(s.role==='idle')s.role='guard';
 G.day=6;G.phase='night';G.t=49.95;G.muts=[];G.spawnL=G.spawnR=0;for(let i=0;i<3;i++)U(1/30);G.t=79.95;for(let i=0;i<3;i++)U(1/30);
 let maxDmg=0,bossHp=null,hit=0;const hp0=C.hp;let php=G.player.hp=5;
 let pd=0;for(let i=0;i<30*60;i++){const P=G.player;const tg=G.muts.filter(m=>!m.dead&&!m.flee&&!(m.emerge>0)).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(tg){const d=tg.x-P.x;P.dir=Math.sign(d)||1;__g.keys.l=d<-60;__g.keys.r=d>60;__g.keys.f=Math.abs(d)<150;}else{__g.keys.l=__g.keys.r=__g.keys.f=false;}if(P.hp<=1){P.hp=5;pd++;}if(G.cine)G.cine=null;U(1/30);const bm=G.muts.find(m=>m.boss);if(bm&&bossHp==null)bossHp=bm.max;if(G.over)return 'LOSE gen='+(__g.core().hp|0)+' pdeaths='+pd;if(G.phase==='day')break;}
 const bm=G.muts.find(m=>m.boss);
 return `run${run}: bossHP ${bossHp} -> ${bm?bm.dead?'dead':(bm.hp|0)+(bm.flee?' fled':''):'killed'}, gen ${C.hp|0}/${__g.coreMax(2)}, walls ${G.structs.filter(o=>o.type==='wall').map(o=>o.hp|0).join('/')}, near-deaths ${pd}, day ${G.day}`;},run));
console.log(res.join('\n'));console.log(errs.slice(0,3));await b.close();})();
