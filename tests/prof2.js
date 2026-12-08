const {chromium}=require('playwright');const F=process.argv[2]||'index';
(async()=>{const b=await chromium.launch({args:process.argv[3]?['--enable-gpu','--use-angle=swiftshader']:[]});
const p=await b.newPage({viewport:{width:915,height:412}});
await p.goto('file:///home/user/laststation/assets/'+F+'.html');await p.evaluate(()=>{localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
for(const lv of [0,4,5]){
await p.evaluate((lv)=>{__g.start(lv);const G=__g.G;G.t=1;G.night=true;for(let i=0;i<60;i++)__g.update(1/30);},lv);
const r=await p.evaluate(()=>{const cv=document.getElementById('cv'),c=cv.getContext('2d');const fl=()=>c.getImageData(0,0,1,1);const out={};
 for(const q of [0,1,2]){localStorage;const set=window.__setFX;if(set)set(q);fl();let t=performance.now();for(let i=0;i<20;i++){__g.render();if(q)__g.postFX();fl();}out['fx'+q]=((performance.now()-t)/20).toFixed(1);}
 return JSON.stringify(out)+' canvas '+cv.width+'x'+cv.height;});
console.log('L'+(lv+1),r);}
await b.close();})();
