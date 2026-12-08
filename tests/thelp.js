const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420}});
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('ls_lang','en');});await p.reload();await p.waitForTimeout(800);
await p.click('#bHelp');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/help_en.png'});
console.log(await p.evaluate(()=>{const r=document.getElementById('rules');const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n,o=[];while(n=w.nextNode())if(/[А-Яа-яІі]/.test(n.nodeValue))o.push(n.parentNode.nodeName+':'+n.nodeValue.slice(0,40));return o.slice(0,5);}));await b.close();})();
