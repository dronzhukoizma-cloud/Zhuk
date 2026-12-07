const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:915,height:412}});const p=await ctx.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(500);
const v1=await p.evaluate(()=>getComputedStyle(document.getElementById('bEnd')).display);
await p.evaluate(()=>localStorage.setItem('laststation_progress',JSON.stringify({unlocked:1})));await p.reload();await p.waitForTimeout(500);
const v2=await p.evaluate(()=>getComputedStyle(document.getElementById('bEnd')).display);
console.log(v1,v2,e);await b.close();})();
