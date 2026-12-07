const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1900,height:560}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
console.log('ms',await p.evaluate(()=>window.ms),errs);await p.screenshot({path:process.argv[3]});await b.close();})();
