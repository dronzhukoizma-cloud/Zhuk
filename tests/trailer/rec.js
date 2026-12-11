// trailer frame recorder: node rec.js [onlyScene] [stepEvery]; CAPONLY=1 -> captions only on green
const {chromium}=require('playwright');const fs=require('fs');
const CO=!!process.env.CAPONLY;const OUT='/tmp/claude-0/s/385024587255/scratchpad/tr/'+(CO?'capframes':'frames');
const only=process.argv[2]&&process.argv[2]!=='all'?process.argv[2].split(','):null,probe=+(process.argv[3]||0);
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-11T10:00:00')});
await p.goto('file:///home/user/laststation/assets/index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('laststation_journal','{"p":1}');localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_inf_best','42');localStorage.setItem('ls_gfx','2');});
await p.reload();await p.clock.runFor(1500);
await p.addStyleTag({content:`#cap{position:fixed;left:0;right:0;bottom:16%;text-align:center;font-family:'Russo',sans-serif;color:#fde68a;font-size:44px;letter-spacing:4px;text-shadow:0 0 18px rgba(245,158,11,.6),0 3px 0 #000,0 0 4px #000;opacity:0;z-index:99999;pointer-events:none}
body.trl .ctl,body.trl #prompt,body.trl #achO,body.trl #hTime,body.trl #bKeep,body.trl #pause{display:none!important}body.trl:not(.showb) #banner{visibility:hidden}
#cap small{display:block;font-size:20px;color:#e7e5e4;letter-spacing:2px;margin-top:6px}
#card{position:fixed;inset:0;background:#000;z-index:99998;opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Russo',sans-serif;color:#fbbf24;pointer-events:none}
#card .a{font-size:30px;letter-spacing:12px;color:#fde68a}#card .b{font-size:110px;letter-spacing:8px;background:linear-gradient(#fde68a,#f59e0b 60%,#92400e);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #000) drop-shadow(0 0 24px rgba(245,158,11,.45))}#card .c{font-size:22px;color:#d6d3d1;margin-top:18px;letter-spacing:3px}`});
await p.evaluate(()=>{const d=document.createElement('div');d.id='cap';document.body.append(d);document.body.classList.add('trl');const c=document.createElement('div');c.id='card';document.body.append(c);});
if(CO)await p.addStyleTag({content:`html,body{background:#00b140!important}body>*:not(#cap):not(#card){visibility:hidden!important}#card{background:transparent!important}`});
const S=fs.readFileSync(__dirname+'/scenes.js','utf8');await p.evaluate(S);
const scenes=await p.evaluate(()=>Object.keys(window.SC));let fi=0;fs.mkdirSync(OUT,{recursive:true});
for(const name of scenes){if(only&&!only.includes(name))continue;
  const info=await p.evaluate(n=>window.SC[n].setup(),name);await p.clock.runFor(info.pre||0);
  const N=Math.round((info.dur||3)*30);
  for(let i=0;i<N;i++){await p.evaluate(([n,i,N])=>{const s=window.SC[n];if(s.tick)s.tick(i/30,N/30);const cap=document.getElementById('cap'),t=i/30,T=N/30;cap.style.opacity=s.cap?Math.max(0,Math.min(1,(t-.3)/.4,(T-t-.2)/.4)):0;},[name,i,N]);
    await p.clock.runFor(1000/30);
    if(!probe||i%probe===0){await p.screenshot({path:`${OUT}/${only?name+'_':''}${String(fi).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}fi++;}
  console.log(name,N,'frames');}
console.log('errs',errs.slice(0,5));await b.close();})();
