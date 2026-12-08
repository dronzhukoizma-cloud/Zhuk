const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const LV=+(process.argv[2]||0),tag=process.argv[3]||'';
await p.evaluate(l=>{__g.start(l);for(let i=0;i<90;i++)__g.update(1/30);__g.endTut();const G=__g.G;G.player.riding=false;for(let i=0;i<30;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');},LV);
for(const x of (process.argv[4]?JSON.parse(process.argv[4]):[-100,40,(await p.evaluate(()=>__g.G.cart.x-10))])){await p.evaluate(x=>{const G=__g.G;G.player.x=x;for(let i=0;i<40;i++)__g.update(1/30);document.querySelectorAll('#banner,#dlg,#tip').forEach(e=>e.style.display='none');},x);await p.screenshot({path:`st${LV}_${Math.round(x)}${tag}.png`});}
console.log(errs);await b.close();})();
