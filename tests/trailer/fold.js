// foldable screenshots: node fold.js -> scratch fold/<scene>_<w>x<h>.png
const {chromium}=require('playwright');const fs=require('fs');
const OUT='/tmp/claude-0/s/385024587255/scratchpad/fold';fs.mkdirSync(OUT,{recursive:true});
const VP=[[720,720],[960,720]],SCN=['night','water','depot','build'];
(async()=>{const b=await chromium.launch();
for(const[w,h]of VP){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-11T10:00:00')});
await p.goto('file:///home/user/laststation/assets/index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_inf_best','42');localStorage.setItem('ls_gfx','2');});
await p.reload();await p.clock.runFor(1500);
await p.addStyleTag({content:`body.trl #prompt,body.trl #achO,body.trl #bKeep{display:none!important}body.trl:not(.showb) #banner{visibility:hidden}#cap,#card{display:none}`});
await p.evaluate(()=>{for(const id of['cap','card']){const d=document.createElement('div');d.id=id;document.body.append(d);}document.body.classList.add('trl');});
await p.evaluate(fs.readFileSync(__dirname+'/scenes.js','utf8'));
for(const n of SCN){const info=await p.evaluate(n=>window.SC[n].setup(),n);await p.clock.runFor(info.pre||0);
 const N=Math.round((info.dur||3)*30*.6);for(let i=0;i<N;i++){await p.evaluate(([n,i,N])=>{const s=window.SC[n];if(s.tick)s.tick(i/30,N/30);},[n,i,N]);await p.clock.runFor(1000/30);}
 await p.screenshot({path:`${OUT}/${n}_${w*2}x${h*2}.png`});}
console.log(w,h,errs.slice(0,3));await p.close();}
await b.close();})();
