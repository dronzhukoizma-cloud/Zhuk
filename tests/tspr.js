const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1200,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/laststation/assets/index.html');await p.waitForTimeout(800);
await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1200;c.height=400;c.style.cssText='position:fixed;inset:0;z-index:9999;background:#1a2430';document.body.appendChild(c);const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const S=ART.build(3);const fr=[S.boss5.stand,S.boss5.walk[0],S.boss5.walk[2],S.boss5.walk[4],S.boss5.atk,S.boss2.stand];let X=10;for(const f of fr){const im=f.r||f.c||f;const w=im.width,h=im.height,sc=190/w;x.drawImage(im,X,380-h*sc,w*sc,h*sc);X+=198;}});
await p.screenshot({path:'/tmp/claude-0/s/385024587255/scratchpad/spr5.png'});console.log(errs);await b.close();})();
