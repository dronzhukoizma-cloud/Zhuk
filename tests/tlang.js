const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:900,height:420}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.evaluate(()=>{localStorage.setItem('ls_lang','en');localStorage.setItem('laststation_progress',JSON.stringify({unlocked:6}));localStorage.setItem('laststation_journal','{"p":1}');});await p.reload();await p.waitForTimeout(800);
const dump=async(tag)=>{const r=await p.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(/[А-Яа-яІіЇїЄєҐґ]/.test(t)){let e=n.parentElement,path=[];while(e&&e!==document.body){path.unshift((e.id?'#'+e.id:e.tagName.toLowerCase()));e=e.parentElement;}out.push(path.slice(-3).join('>')+' :: '+t.slice(0,90));}}
 for(const el of document.querySelectorAll('[title],[placeholder]'))for(const a of['title','placeholder'])if(/[А-Яа-яІіЇї]/.test(el.getAttribute(a)||''))out.push('@'+a+' '+el.getAttribute(a));return out;});console.log('== '+tag);for(const x of [...new Set(r)])console.log(x);};
await dump('menu');
await p.evaluate(()=>{__g.start(5)});await p.waitForTimeout(1500);await dump('game L6');
await p.evaluate(()=>__g.playCredits(true,()=>{}));await p.waitForTimeout(1000);await dump('credits');
await p.evaluate(()=>document.getElementById('crSkip').click());
await p.click('#pause').catch(()=>{});await p.waitForTimeout(300);await p.click('#bAch').catch(()=>{});await p.waitForTimeout(300);await dump('ach');
console.log(errs);await b.close();})();
