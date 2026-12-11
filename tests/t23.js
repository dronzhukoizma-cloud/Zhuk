const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const lang of ['en','uk']){const p=await b.newPage({viewport:{width:1200,height:540},deviceScaleFactor:lang==='uk'?2:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>localStorage.setItem('laststation_journal','{"p":1}'));await p.evaluate(l=>localStorage.setItem('ls_lang',l),lang);await p.reload();await p.waitForTimeout(1200);
const D='/tmp/claude-0/s/385024587255/scratchpad/';
await p.click('#bStart');await p.waitForTimeout(300);if(lang==='en')await p.screenshot({path:D+'en_map.png'});
await p.evaluate(()=>{document.querySelector('.st[data-i="1"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))});
const st=async(n)=>p.evaluate(n=>{const g=window.__g;for(let i=0;i<n;i++)g.update(1/30);g.render();},n);
await p.evaluate(()=>__g.endTut());await st(10);
await p.evaluate(()=>{const G=__g.G;G.player.x=-20;G.phase='day';G.t=20});for(let i=0;i<4;i++)await st(30);
await p.waitForTimeout(3500);await st(3);await p.screenshot({path:D+lang+'_l2_day.png'});
await p.evaluate(()=>{const G=__g.G;G.player.x=-470;});for(let i=0;i<3;i++)await st(30);await p.screenshot({path:D+lang+'_l2_far.png'});
console.log(lang,errs);await p.close();}
await b.close();})();
