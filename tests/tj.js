const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:800,height:380},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(500);
await p.click('#bStart');for(let i=0;i<7;i++){await p.waitForTimeout(i==0?2600:i==2?5000:2200);await p.screenshot({path:'i'+i+'.png'});await p.click('#bIntroN');}
await p.waitForTimeout(400);console.log('map',await p.evaluate(()=>document.getElementById('map').classList.contains('on')));
await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:3}));localStorage.setItem('laststation_journal',JSON.stringify({p:1,n1_0:1,n1_2:1,k0:1,k3:1,cp:1,n2_1:1}));});
await p.reload();await p.waitForTimeout(400);await p.screenshot({path:'j0.png'});await p.evaluate(()=>document.getElementById('bJour').click());await p.waitForTimeout(300);await p.screenshot({path:'j1.png'});
await p.click('#jList button:nth-of-type(1) >> nth=2').catch(()=>{});
const bs=await p.$$('#jList button');await bs[2].click();await p.waitForTimeout(300);await p.screenshot({path:'j2.png'});await p.click('#bNoteClose');await p.waitForTimeout(200);
console.log('back',await p.evaluate(()=>document.getElementById('journal').classList.contains('on')));
// real recording: level 2 note read
console.log(errs);await b.close();})();
