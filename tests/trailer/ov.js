const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(600);
const C=JSON.parse(fs.readFileSync('clips.json','utf8'));
const css=`*{margin:0}html,body{background:transparent!important;width:1080px;height:1920px;overflow:hidden}
.zcap{position:absolute;left:40px;right:40px;top:230px;text-align:center;font-family:Russo,sans-serif;color:#fde68a;font-size:84px;line-height:1.12;letter-spacing:2px;text-shadow:0 0 30px rgba(245,158,11,.55),0 6px 0 #000,0 0 8px #000}
.zcap b{color:#f87171;font-weight:normal}
.zlogo{position:absolute;left:0;right:0;top:1500px;text-align:center;font-family:Russo,sans-serif}
.zlogo .a{font-size:40px;letter-spacing:16px;color:#fde68a}.zlogo .b{font-size:120px;letter-spacing:6px;background:linear-gradient(#fde68a,#f59e0b 60%,#92400e);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 5px 0 #000) drop-shadow(0 0 26px rgba(245,158,11,.45))}
.zlogo .c{font-size:38px;color:#e7e5e4;margin-top:16px;letter-spacing:3px;text-shadow:0 3px 4px #000}
.zcard{position:fixed;left:0;top:0;width:1080px;height:1920px;background:#050403;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Russo,sans-serif}
.zcard .a{font-size:52px;letter-spacing:18px;color:#fde68a}.zcard .b{font-size:170px;letter-spacing:8px;background:linear-gradient(#fde68a,#f59e0b 60%,#92400e);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 0 #000) drop-shadow(0 0 30px rgba(245,158,11,.5))}
.zcard .c{font-size:46px;color:#e7e5e4;margin-top:40px;letter-spacing:3px}.zcard .d{font-size:40px;color:#fbbf24;margin-top:24px}`;
const shot=async(html,f,omit)=>{await p.evaluate(([css,html])=>{document.head.innerHTML='<style>'+css+'</style>'+[...document.querySelectorAll('style')].filter(s=>s.textContent.includes('@font-face')).map(s=>s.outerHTML).join('');document.body.className='';document.body.innerHTML=html;},[css,html]);await p.waitForTimeout(150);await p.screenshot({path:f,omitBackground:!!omit});};
const fonts=await p.evaluate(()=>[...document.querySelectorAll('style')].filter(s=>s.textContent.includes('@font-face')).map(s=>s.outerHTML).join(''));
for(const[k,c]of Object.entries(C))for(let i=0;i<c.segs.length;i++){
  await p.evaluate(([css,fonts,html])=>{document.head.innerHTML='<style>'+css+'</style>'+fonts;document.body.className='';document.body.innerHTML=html;},[css,fonts,`<div class="zcap">${c.segs[i][3]}</div><div class="zlogo"><div class="a">ОСТАННЯ</div><div class="b">СТАНЦІЯ</div></div>`]);
  await p.waitForTimeout(200);await p.screenshot({path:`ov_${k}_${i}.png`,omitBackground:true});}
await p.evaluate(([css,fonts])=>{document.head.innerHTML='<style>'+css+'</style>'+fonts;document.body.innerHTML='<div class="zcard"><div class="a">ОСТАННЯ</div><div class="b">СТАНЦІЯ</div><div class="c">Протримайся до світанку</div><div class="d">Скоро в Google Play</div></div>';},[css,fonts]);
await p.waitForTimeout(200);await p.screenshot({path:'card.png'});await b.close();})();
