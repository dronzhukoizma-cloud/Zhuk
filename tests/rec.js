const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:1,recordVideo:{dir:'vid',size:{width:915,height:412}}});
const p=await ctx.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(1500);
await p.click('#bEnd');
for(let i=0;i<56;i++){await p.waitForTimeout(1000);if(i==20||i==34)await p.screenshot({path:'end_'+i+'.png'});}
await p.screenshot({path:'end_final.png'});
console.log(e);await ctx.close();await b.close();})();
