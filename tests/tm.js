const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[900,420,'m1'],[740,360,'m2'],[800,600,'m4']]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(2500);await p.screenshot({path:n+'.png'});
if(n=='m1'){await p.click('#bLang');await p.waitForTimeout(300);await p.screenshot({path:'m3.png'});}
console.log(n,errs);await p.close();}
await b.close();})();
