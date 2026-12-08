const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const lv of [0,1,3,4]){console.log('L'+(lv+1),await p.evaluate(lv=>{__g.start(lv);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();const d=__g.LEVELS[lv].boss[0]||7;const r={L:0,R:0,xs:[]};
 for(let k=0;k<12;k++){G.muts=[];G.day=d;G.phase='day';G.t=79.99;__g.update(.05);G.t=4.5;__g.update(.05);const bm=G.muts.find(m=>m.boss);if(bm){bm.x<0?r.L++:r.R++;if(r.xs.length<4)r.xs.push(bm.x|0);}G.phase='day';G.t=1;}
 return JSON.stringify(r);},lv));}
console.log(errs.slice(0,3));await b.close();})();
