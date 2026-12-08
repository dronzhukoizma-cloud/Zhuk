const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const D='/tmp/claude-0/s/385024587255/scratchpad/';
const which=process.argv[2]||'index';
const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/'+which+'.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(1000);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);},n);
for(const [lv,x,night] of [[0,-60,false],[2,40,true],[4,-120,false],[5,60,true]]){
  await p.evaluate(l=>__g.start(l),lv);await st(30);for(let i=0;i<40&&await p.evaluate(()=>__g.G.player.riding);i++)await st(15);await p.evaluate(()=>__g.endTut());
  await p.evaluate(([x,n])=>{const G=__g.G;G.player.x=x;if(n){G.phase='night';G.t=10;}document.getElementById('banner').style.opacity=0;},[x,night]);await st(60);await p.evaluate(()=>{document.getElementById('banner').style.opacity=0});await p.waitForTimeout(600);
  await p.screenshot({path:D+'gfx_'+which+'_'+lv+'.png'});}
console.log(which,errs);await b.close();})();
