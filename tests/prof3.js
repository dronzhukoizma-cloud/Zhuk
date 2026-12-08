const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:915,height:412}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
await p.evaluate(()=>{__g.start(5);const G=__g.G;G.t=1;G.night=true;for(let i=0;i<60;i++)__g.update(1/30);});
for(const sc of [12,4]){const r=await p.evaluate((sc)=>{__setSC(sc);const cv=document.getElementById('cv'),c=cv.getContext('2d');const fl=()=>c.getImageData(0,0,1,1);const out={};
 for(const q of [0,2]){__setFX(q);fl();let t=performance.now();for(let i=0;i<20;i++){__g.render();if(q)__g.postFX();fl();}out['fx'+q]=((performance.now()-t)/20).toFixed(1);}
 // calibrate
 c.setTransform(1,0,0,1,0,0);fl();let t=performance.now();for(let i=0;i<20;i++){c.fillStyle='#123';c.fillRect(0,0,cv.width,cv.height);fl();}out.fill=((performance.now()-t)/20).toFixed(1);
 t=performance.now();for(let i=0;i<20;i++){c.globalCompositeOperation='soft-light';c.fillStyle='#123';c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over';fl();}out.soft=((performance.now()-t)/20).toFixed(1);
 return JSON.stringify(out)+' '+cv.width+'x'+cv.height;},sc);console.log('SC',sc,r);
 await p.evaluate(()=>{__setFX(2);__g.render();__g.postFX();});await p.screenshot({path:'sc'+sc+'.png',clip:{x:300,y:150,width:300,height:200}});}
await b.close();})();
