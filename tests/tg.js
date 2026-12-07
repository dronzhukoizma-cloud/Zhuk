const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:380},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(800);
await p.click('#bStart');await p.waitForTimeout(800);await p.screenshot({path:'g0.png'});
const lv=await p.$('#levels.on button, #map.on');if(lv){await p.evaluate(()=>{document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));__g.start(3);});}
await p.waitForTimeout(1500);await p.screenshot({path:'g1.png'});
await p.evaluate(()=>{__g.endTut&&__g.endTut();});await p.waitForTimeout(500);await p.screenshot({path:'g2.png'});
console.log(errs);await b.close();})();
