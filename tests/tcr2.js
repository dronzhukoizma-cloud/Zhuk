const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:5}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>__g.start(5));await st(30);await p.evaluate(()=>__g.endTut());
const kx=+process.argv[2]||10,ky=+process.argv[3]||14;await p.evaluate(([a,b,c2,d,e])=>{CRK.x=a;CRK.y=b;if(c2!=null){CRK.cx=c2;CRK.cy=d;CRK.hy=e;}},[kx,ky,process.argv[4]!=null?+process.argv[4]:null,+process.argv[5],+process.argv[6]]);
await p.evaluate(()=>__g.playCredits(true,()=>{}));await p.waitForTimeout(6000);await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/cr1.png'});console.log(errs);await b.close();})();
