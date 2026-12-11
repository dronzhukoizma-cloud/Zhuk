const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:540}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>localStorage.setItem('laststation_journal','{"p":1}'));await p.evaluate(()=>localStorage.removeItem('laststation_progress'));await p.reload();await p.waitForTimeout(1200);
const tryL2=async()=>{await p.click('#bStart');await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('.st[data-i="1"]').dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(200);
 return p.evaluate(()=>[document.getElementById('map').classList.contains('on'),document.getElementById('mapSub').textContent,__g.G.lvl]);};
console.log('locked',await tryL2());await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/map_locked.png'});
await p.click('#bMapBack');await p.evaluate(()=>localStorage.setItem('laststation_progress','{"unlocked":1}'));
console.log('open',await tryL2());console.log(e);await b.close();})();
