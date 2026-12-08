const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{__g.start(0);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();
 G.day=7;G.phase="day";G.t=79.9;__g.update(.2);for(let i=0;i<30*14;i++){G.player.hp=99;__g.core().hp=__g.coreMax();__g.update(1/30);}const bm=G.muts.find(m=>m.boss);G.player.x=bm.x-40;for(let i=0;i<20;i++)__g.update(1/30);
 document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');return JSON.stringify([bm.x|0,G.phase,document.getElementById('boss').style.display,document.getElementById('boss').className]);}));
await p.screenshot({path:'boss1.png'});console.log(errs.slice(0,3));await b.close();})();
