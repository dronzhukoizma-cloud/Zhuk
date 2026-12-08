const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:800,height:360}});
await ctx.addInitScript(()=>{const M=JSON.parse(window.name||'{}');window.AndroidStore={put:(k,v)=>{M[k]=v;window.name=JSON.stringify(M);},get:k=>M[k]??null,del:k=>{delete M[k];window.name=JSON.stringify(M);}};});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));});await p.reload();await p.waitForTimeout(600);
await p.evaluate(()=>{__g.start(4);const G=__g.G;for(let i=0;i<300&&G.player.riding;i++)__g.update(1/30);__g.endTut();G.day=5;__g.save();});
await p.evaluate(()=>localStorage.removeItem('laststation_save_v8'));await p.reload();await p.waitForTimeout(600);
const vis=await p.evaluate(()=>getComputedStyle(document.getElementById('bLoad')).display);await p.click('#bLoad');await p.waitForTimeout(200);
console.log('lost localStorage -> load btn',vis,'loaded',await p.evaluate(()=>__g.G&&[__g.G.lvl,__g.G.day]));
// corrupted native copy -> falls back to localStorage
await p.evaluate(()=>{__g.G.day=7;__g.save();AndroidStore.put('laststation_save_v8','{broken');});await p.reload();await p.waitForTimeout(600);await p.click('#bLoad');await p.waitForTimeout(200);
console.log('broken native -> loaded',await p.evaluate(()=>__g.G&&[__g.G.lvl,__g.G.day]));
await p.evaluate(()=>{__g.G.over=false;__g.save();});
console.log('cleared both after clearSave?',await p.evaluate(()=>{const G=__g.G;G.player.hp=0;G.over=false;
 // lose path
 return 'n/a'}));
console.log(errs);await b.close();})();
