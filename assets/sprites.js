/* =====================================================================
   ГРАФИКА ИГРЫ «Последняя станция» (v5, детализированная)
   ---------------------------------------------------------------------
   Все спрайты рисуются кодом при запуске на пиксельной сетке с объёмным
   освещением: 1 пиксель = 0.25 игровой единицы (U=4).
   Механика про это ничего не знает: она получает готовые canvas'ы
   через ART.build(). Чтобы подставить свои PNG, замени нужный кадр в
   объекте, который возвращает build(): {r: canvas/img смотрит вправо,
   l: зеркальный, w,h: размер в пикселях, ax,ay: точка опоры (ноги)}.
   Цвета персонажей задаются в ROLES, тварей в MUTS.
   ===================================================================== */
(function(){
'use strict';
const U=4;
function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
const HXC=new Map();
let hxS=null,hxV=null;
function hx(c){if(typeof c!=='string')return c;if(c===hxS)return hxV;let r=HXC.get(c);if(r){hxS=c;hxV=r;return r;}if(r)return r;r=hx0(c);HXC.set(c,r);return r;}
function hx0(c){c=c.replace('#','');if(c.length===3)c=c.replace(/./g,'$&$&');const n=parseInt(c,16);return[n>>16&255,n>>8&255,n&255];}
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function tone(c,k){c=hx(c);return k>=0?mix(c,[255,238,200],k):mix(c,[10,8,18],-k);}
function rng(seed){let a=(seed*2654435761)>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const LD=(()=>{const v=[-.5,-.75,.5],n=Math.hypot(...v);return v.map(x=>x/n);})();
const RAMP=6,R0=-.46,RS=.13;
const cache=new Map();
function ramp(c){const h=hx(c),key=(h[0]&255)<<16|(h[1]&255)<<8|(h[2]&255);let r=cache.get(key);if(!r){r=[];for(let i=0;i<RAMP;i++)r.push(tone(h,R0+i*RS));cache.set(key,r);}return r;}

/* ---------- Painter: пиксельный холст с объёмной заливкой ----------
   Координаты задаются в «дизайн-пикселях» (U=4 на игровую единицу), а холст
   может быть детальнее в k раз (HK=2 для персонажей, тварей и построек). */
let HK=1;const HS=1.25;let PIXK=1,PIXEL=true;
class Pn{
  constructor(w,h,k){this.k=k||HK;this.w=w;this.h=h;this.W=Math.ceil(w*this.k);this.H=Math.ceil(h*this.k);this.d=new Uint8ClampedArray(this.W*this.H*4);this.dim=0;this.amb=0;}
  fp(X,Y,c,a){if(X<0||Y<0||X>=this.W||Y>=this.H)return;const i=(Y*this.W+X)*4;c=hx(c);
    if(a===undefined||a>=1){this.d[i]=c[0];this.d[i+1]=c[1];this.d[i+2]=c[2];this.d[i+3]=255;}
    else{const d=this.d,oa=d[i+3]/255,na=a+oa*(1-a);if(na<=0)return;
      for(let q=0;q<3;q++)d[i+q]=(c[q]*a+d[i+q]*oa*(1-a))/na;d[i+3]=na*255;}}
  px(x,y,c,a){const k=this.k,fx=Math.floor(x),fy=Math.floor(y),X0=Math.floor(fx*k),Y0=Math.floor(fy*k),X1=Math.floor((fx+1)*k),Y1=Math.floor((fy+1)*k);for(let Y=Y0;Y<Y1;Y++)for(let X=X0;X<X1;X++)this.fp(X,Y,c,a);}
  dot(x,y,c,a){this.fp(Math.floor(x*this.k),Math.floor(y*this.k),c,a);}
  get(x,y){const X=Math.floor(x*this.k),Y=Math.floor(y*this.k);if(X<0||Y<0||X>=this.W||Y>=this.H)return 0;return this.d[(Y*this.W+X)*4+3];}
  lit(c,X,Y,nx,ny,nz,amb){return this.litR(ramp(c),X,Y,nx,ny,nz,amb);}
  litR(rc,X,Y,nx,ny,nz,amb){
    let v=(nx*LD[0]+ny*LD[1]+nz*LD[2])*.55+(amb||0)+this.amb+this.dim-.05;
    let f=(v-R0)/RS;f=Math.max(0,Math.min(RAMP-1,f));let i=Math.floor(f);if(f-i>(BY[(Y&3)*4+(X&3)]+.5)/16)i++;
    return rc[Math.min(RAMP-1,i)];}
  flat(c,x,y,k){return tone(c,k+this.dim);}
  ell(cx,cy,rx,ry,c,o){o=o||{};const rc=ramp(c),k=this.k,rot=o.rot||0,cs=Math.cos(rot),sn=Math.sin(rot),R=Math.max(rx,ry)+1;
    for(let Y=Math.floor((cy-R)*k);Y<=(cy+R)*k;Y++)for(let X=Math.floor((cx-R)*k);X<=(cx+R)*k;X++){
      const x=(X+.5)/k,y=(Y+.5)/k,dx=x-cx,dy=y-cy,u=(dx*cs+dy*sn)/rx,v=(-dx*sn+dy*cs)/ry,d=u*u+v*v;if(d>1)continue;
      if(o.ymax!==undefined&&y>o.ymax+1)continue;if(o.ymin!==undefined&&y<o.ymin)continue;
      if(o.xmax!==undefined&&x>o.xmax+1)continue;if(o.xmin!==undefined&&x<o.xmin)continue;
      if(o.emit){this.fp(X,Y,c);continue;}
      const nz=Math.sqrt(1-d)*(o.fz||1),nx=(u*cs-v*sn),ny=(u*sn+v*cs);
      this.fp(X,Y,this.litR(rc,X,Y,nx,ny,nz,o.amb));}}
  cap(x1,y1,x2,y2,r1,r2,c,o){o=o||{};const rc=ramp(c),k=this.k,R=Math.max(r1,r2)+1,dx=x2-x1,dy=y2-y1,L2=dx*dx+dy*dy||1e-6;
    for(let Y=Math.floor((Math.min(y1,y2)-R)*k);Y<=(Math.max(y1,y2)+R)*k;Y++)for(let X=Math.floor((Math.min(x1,x2)-R)*k);X<=(Math.max(x1,x2)+R)*k;X++){
      const px=(X+.5)/k,py=(Y+.5)/k;let t=((px-x1)*dx+(py-y1)*dy)/L2;t=Math.max(0,Math.min(1,t));
      const ox=px-(x1+dx*t),oy=py-(y1+dy*t),r=r1+(r2-r1)*t,d=Math.hypot(ox,oy);if(d>r)continue;
      if(o.emit){this.fp(X,Y,c);continue;}
      const q=d/r;this.fp(X,Y,this.litR(rc,X,Y,ox/r*.95,oy/r*.95,Math.sqrt(Math.max(0,1-q*q)),o.amb));}}
  box(x,y,w,h,c,o){o=o||{};const k=this.k,b=(o.bev===undefined?1:o.bev),R=o.n?rng(o.seed||(x*31+y*17+w)):null;
    const X0=Math.floor(x*k),Y0=Math.floor(y*k),X1=Math.ceil((x+w)*k),Y1=Math.ceil((y+h)*k),bk=b*k,
      nsz=o.fine?1:k;let lastCell=-1,col=c;
    for(let Y=Y0;Y<Y1;Y++)for(let X=X0;X<X1;X++){
      let nx=0,ny=0;if(Y<Y0+bk)ny=-.85;else if(Y>=Y1-bk)ny=.85;if(X<X0+bk)nx=-.85;else if(X>=X1-bk)nx=.85;
      if(R){col=tone(c,(R()-.5)*o.n);}
      if(o.emit){this.fp(X,Y,col);continue;}
      this.fp(X,Y,this.lit(col,X,Y,nx,ny,Math.sqrt(Math.max(.1,1-nx*nx-ny*ny)),o.amb));}}
  poly(pts,c,o){o=o||{};const k=this.k;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
    x0=Math.floor(x0*k);y0=Math.floor(y0*k);const W=Math.ceil(x1*k)-x0+1,H=Math.ceil(y1*k)-y0+1,m=new Uint8Array(W*H);
    const inside=(px,py)=>{let r=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];
      if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)r=!r;}return r;};
    for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(inside((x0+i+.5)/k,(y0+j+.5)/k))m[j*W+i]=1;
    const n=o.n||[0,-.15,1],R=o.noise?rng(o.seed||x0*7+y0):null;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(!m[j*W+i])continue;const X=x0+i,Y=y0+j;
      let nx=n[0],ny=n[1],nz=n[2];
      if(!o.noedge){const up=j<k||!m[(j-k)*W+i],dn=j>=H-k||!m[(j+k)*W+i],lf=i<k||!m[j*W+i-k],rt=i>=W-k||!m[j*W+i+k];
        if(up)ny-=.9;else if(dn)ny+=.7;if(lf)nx-=.5;else if(rt)nx+=.5;}
      let col=c;if(R)col=tone(c,(R()-.5)*o.noise);
      if(o.emit){this.fp(X,Y,col);continue;}
      const l=Math.hypot(nx,ny,nz);this.fp(X,Y,this.lit(col,X,Y,nx/l,ny/l,nz/l,o.amb));}}
  rpoly(ox,oy,a,pts,c,o){const cs=Math.cos(a),sn=Math.sin(a);this.poly(pts.map(([x,y])=>[ox+x*cs-y*sn,oy+x*sn+y*cs]),c,o);}
  line(x1,y1,x2,y2,c,a,wd){const k=this.k,t=wd||(k>1?Math.max(1,k-1):1),n=Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))*k)*2+1;
    for(let i=0;i<=n;i++){const q=i/n,X=Math.floor((x1+(x2-x1)*q)*k),Y=Math.floor((y1+(y2-y1)*q)*k);
      for(let j=0;j<t;j++)for(let e=0;e<t;e++)this.fp(X+e,Y+j,c,a);}}
  noise(amt,seed,x0,y0,w,h){const R=rng(seed||7),k=this.k;x0=Math.floor((x0||0)*k);y0=Math.floor((y0||0)*k);w=Math.ceil((w||this.w)*k);h=Math.ceil((h||this.h)*k);
    for(let Y=y0;Y<y0+h;Y++)for(let X=x0;X<x0+w;X++){if(X<0||Y<0||X>=this.W||Y>=this.H)continue;const i=(Y*this.W+X)*4;if(!this.d[i+3])continue;
      const q=(R()-.5)*amt,c=tone([this.d[i],this.d[i+1],this.d[i+2]],q);this.d[i]=c[0];this.d[i+1]=c[1];this.d[i+2]=c[2];}}
  tint(c,a,x0,y0,w,h){const k=this.k;for(let Y=Math.floor(y0*k);Y<(y0+h)*k;Y++)for(let X=Math.floor(x0*k);X<(x0+w)*k;X++){if(X>=0&&Y>=0&&X<this.W&&Y<this.H&&this.d[(Y*this.W+X)*4+3])this.fp(X,Y,c,a);}}
  // вертикальний градієнт: низ темніший (затінення від підлоги)
  vgrad(y0,y1,amt){const k=this.k,d=this.d;for(let Y=Math.max(0,Math.floor(y0*k));Y<Math.min(this.H,y1*k);Y++){const t=(Y/k-y0)/(y1-y0)*amt;
    for(let X=0;X<this.W;X++){const i=(Y*this.W+X)*4;if(!d[i+3])continue;const c=tone([d[i],d[i+1],d[i+2]],t);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];}}}
  // мягкий контровой свет по верхне-левому краю и тень по нижне-правому: даёт объём
  rim(a){const w=this.W,h=this.H,d=this.d,s=new Uint8Array(w*h);for(let i=0;i<w*h;i++)s[i]=d[i*4+3]>40?1:0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!s[y*w+x])continue;const i=(y*w+x)*4;
      const tl=(x>0&&!s[y*w+x-1])||(y>0&&!s[(y-1)*w+x]),br=(x<w-1&&!s[y*w+x+1])||(y<h-1&&!s[(y+1)*w+x]);
      if(tl&&!br){const c=tone([d[i],d[i+1],d[i+2]],a);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];}
      else if(br&&!tl){const c=tone([d[i],d[i+1],d[i+2]],-a*.9);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];}}}
  // контур: тёмный оттенок соседнего цвета (sel-out), а не чистый чёрный
  outline(c,plain){c=hx(c);const w=this.W,h=this.H,d=this.d,s=new Uint8Array(w*h);
    for(let i=0;i<w*h;i++)if(d[i*4+3]>40)s[i]=1;
    const out=[];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(s[y*w+x])continue;let n=-1;
      if(x>0&&s[y*w+x-1])n=y*w+x-1;else if(x<w-1&&s[y*w+x+1])n=y*w+x+1;else if(y>0&&s[(y-1)*w+x])n=(y-1)*w+x;else if(y<h-1&&s[(y+1)*w+x])n=(y+1)*w+x;
      if(n<0)continue;out.push(y*w+x,n);}
    for(let q=0;q<out.length;q+=2){const i=out[q]*4,j=out[q+1]*4;const col=this.k>1&&!plain?mix(c,[d[j],d[j+1],d[j+2]],.28):c;
      d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255;}}
  done(o){o=o||{};
    if(PIXEL||this.pop){const d=this.d,sa=this.pop?1.28:1.16,co=this.pop?1.08:1.06;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],L=.3*r+.59*g+.11*b;
      d[i]=(L+(r-L)*sa-128)*co+132;d[i+1]=(L+(g-L)*sa-128)*co+132;d[i+2]=(L+(b-L)*sa-128)*co+132;}}if((this.k>1||PIXEL)&&o.rim!==false&&o.outline!==false)this.rim(o.rimA===undefined?(PIXEL?.22:.16):o.rimA);
    if(o.outline!==false){this.outline(o.oc||'#0a090c');if(this.k>1&&o.bold!==false)this.outline(o.oc||'#0a090c',true);}
    const a=mkc(this.W,this.H);a.getContext('2d').putImageData(new ImageData(this.d,this.W,this.H),0,0);this.d=null;
    const f=this.f||1,s={r:a,w:this.w*f,h:this.h*f,k:this.k,f,ax:(o.ax===undefined?this.w/2:o.ax)*f,ay:(o.ay===undefined?this.h:o.ay)*f};
    // дзеркальна та біла копії створюються лише коли знадобляться: економимо пам'ять телефона
    lazy(s,'l',()=>mirrorOf(s.r));if(o.white){lazy(s,'wr',()=>whiteOf(s.r));lazy(s,'wl',()=>mirrorOf(s.wr));}
    return s;}
}
function lazy(o,k,f){let v=null;Object.defineProperty(o,k,{get(){return v||(v=f());},set(x){v=x;},configurable:true,enumerable:true});}
function mirrorOf(c){const b=mkc(c.width,c.height),g=b.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return b;}
function whiteOf(c){const w=mkc(c.width,c.height),g=w.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,w.width,w.height);return w;}
function ik(sx,sy,tx,ty,l1,l2,bend){let dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy)||.01;const mx=l1+l2-.05;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}
  const a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),e=a+bend*b;
  return[sx+Math.cos(e)*l1,sy+Math.sin(e)*l1,sx+dx,sy+dy];}
const lerp=(a,b,t)=>a+(b-a)*t;

/* ======================= ЛЮДИ ======================= */
// Компактные «круглые» человечки: крупная голова, плотное тело, короткие ноги.
const SKIN_C='#c99470';
const ROLES={
  leader: {coat:'#55603a',pants:'#3a3d30',boots:'#2b231c',head:'mask',hood:'#434b2c',scarf:'#8e2323',long:true,pack:'#4a3b2a',belt:'#3a2a1c',weap:'pistol'},
  recruit:{coat:'#6a5440',pants:'#45403a',boots:'#2a221b',head:'hood',hood:'#56463a',pack:'#75603f',belt:'#2e2318',rag:true},
  idle:   {coat:'#6e6a62',pants:'#3f3e3c',boots:'#26221e',head:'beanie',hat:'#4d4a45',belt:'#2e2318'},
  eng:    {coat:'#a85424',pants:'#7c4019',boots:'#2a221b',head:'hardhat',hat:'#d9a521',belt:'#3a2a1c',weap:'hammer',vis:'#d8d24a',beard:'#5a3a22'},
  guard:  {coat:'#475266',pants:'#343b47',boots:'#1e1a17',head:'helmet',hat:'#4c5a41',belt:'#2a2018',weap:'rifle',vest:'#5a6849'},
  scav:   {coat:'#566f2c',pants:'#4d4535',boots:'#2a221b',head:'cap',hat:'#6e5536',pack:'#7a5a33',belt:'#3a2a1c',weap:'pick',lamp:true},
  kasper: {coat:'#4a4458',pants:'#3a3530',boots:'#221c18',head:'shroom',hood:'#3a3448',belt:'#2a2018',beard:'#9a968a',rag:true,shrooms:true},
  beret:  {coat:'#4f5a38',pants:'#363b2a',boots:'#1e1a17',head:'beret',hat:'#c0222c',hair:'#2e1c14',belt:'#2a2018',weap:'rifle',vest:'#5f6b45',scarf:'#3d4a2c'},
  keeper: {coat:'#c9a227',pants:'#2f3b3a',boots:'#1d2a2a',head:'beanie',hat:'#2f4a5a',belt:'#3a2a1c',weap:'hammer',beard:'#d6d3c8',long:true},
  overseer:{coat:'#7a8088',pants:'#4a4f56',boots:'#1e1a17',head:'cap',hat:'#3a4048',belt:'#2a2018',beard:'#bdbdbd',scarf:'#c0222c',long:true},
  driver: {coat:'#40526d',pants:'#2e3542',boots:'#1e1a17',head:'cap',hat:'#2a2f3a',belt:'#2a2018',beard:'#cfcac0',scarf:'#a8a294'}
};
const sc=(pts,k)=>pts.map(([x,y])=>[x*k,y*k]);
const WK=.72;
function pistol(p,x,y,a){const k=WK;p.rpoly(x,y,a,sc([[-1.5,-3.5],[7.5,-3.5],[7.5,-1],[-1.5,-1]],k),'#3a3d44');
  p.rpoly(x,y,a,sc([[-1.5,-1.2],[1.8,-1.2],[1,3],[-2.2,3]],k),'#4a3020');}
function rifle(p,x,y,a,k){k=k||WK;
  p.rpoly(x,y,a,sc([[-12,-1.5],[-3,-2.5],[-3,1.5],[-12,3.2]],k),'#6b4426',{noise:.1});
  p.rpoly(x,y,a,sc([[-3,-3],[8,-3],[8,1],[-3,1]],k),'#33363c');
  p.rpoly(x,y,a,sc([[2,1],[5,1],[4.6,6],[2.6,6]],k),'#2a2c31');
  p.rpoly(x,y,a,sc([[8,-.6],[13,-.6],[13,1.4],[8,1.4]],k),'#5a3a20');
  p.rpoly(x,y,a,sc([[8,-2.4],[21,-2.4],[21,-.9],[8,-.9]],k),'#26282d');}
function hammer(p,x,y,a,k){k=k||WK;p.rpoly(x,y,a,sc([[-3,-1],[11,-1],[11,1],[-3,1]],k),'#7a4a24');
  p.rpoly(x,y,a,sc([[9,-4],[13.5,-4],[13.5,3],[9,3]],k),'#8d939c');}
function pick(p,x,y,a,k){k=k||WK;p.rpoly(x,y,a,sc([[-4,-1],[13,-1],[13,1],[-4,1]],k),'#7a4a24');
  p.rpoly(x,y,a,sc([[11,-1.5],[14,-1.5],[14,1.5],[11,1.5]],k),'#55585e');
  p.rpoly(x,y,a,sc([[12,-1.4],[13.5,-1.4],[11.5,-7],[10.5,-8]],k),'#9aa0a8');p.rpoly(x,y,a,sc([[12,1.4],[13.5,1.4],[12,7],[10.8,8]],k),'#9aa0a8');}
function human(o,leg,up,seed,ex){ex=ex||0;
  const W=48,H=64,cx=24,G=62,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;
  let fa,fb,la=0,lb=0,bob=0;
  if(leg===0){fa=1.8;fb=-1.8;}
  else{const ph=(leg-1)/8*Math.PI*2;const foot=t=>{const s=Math.sin(t);return Math.cos(t)>0?[s*4.5,0]:[s*4.5,Math.abs(Math.cos(t))*3];};
    [fa,la]=foot(ph);[fb,lb]=foot(ph+Math.PI);bob=Math.round(.5-.5*Math.cos(2*ph));}
  if(up==='pump')bob+=Math.round(Math.max(0,ex)/4);
  const hipY=G-16-bob,hipX=cx,shY=hipY-13,lean=.8,shX=cx+lean;
  const S=[shX-1,shY+3];
  const legD=(fx,lift,dim)=>{p.dim=dim;const ax=hipX+fx,ay=G-3-lift;const[kx,ky]=ik(hipX,hipY,ax,ay,7.1,7.1,-1);
    p.cap(hipX,hipY,kx,ky,3.4,3,o.pants);p.cap(kx,ky,ax,ay,3,2.7,o.pants);
    p.ell(ax+1.4,ay+.8,4,2.6,o.boots,{ymax:ay+3});p.box(ax-2.4,ay+2.6,7.6,1,'#120e0c',{bev:0});
    p.dot(ax+1,ay-.6,tone(o.boots,.35));p.dot(ax+2.2,ay-.2,tone(o.boots,.35));p.line(ax-1.6,ay-1.4,ax+2.6,ay-1.4,tone(o.boots,-.3),1,1);
    if(o.rag||o.lamp)p.ell(kx+.6,ky,1.8,1.6,tone(o.pants,.12));p.dim=0;};
  const arm=(tx,ty,dim)=>{p.dim=dim;const[ex,ey,hx2,hy2]=ik(S[0],S[1],tx,ty,6,6,1);
    p.cap(S[0],S[1],ex,ey,3,2.7,o.coat);p.cap(ex,ey,hx2,hy2,2.7,2.3,o.coat);p.ell(hx2,hy2,2.1,2.1,o.weap?'#3a3029':SKIN_C);p.dim=0;return[hx2,hy2];};
  const sw=leg===0?0:-fa/4.5;
  let fr,bk,wp=null,muz=null;
  const hang=s=>[S[0]+Math.sin(s)*5,S[1]+10.5];
  const at=(ox,oy,a,lx,ly)=>[ox+lx*Math.cos(a)-ly*Math.sin(a),oy+lx*Math.sin(a)+ly*Math.cos(a)];
  switch(up){
    case 'low':fr=[S[0]+4,S[1]+9];bk=hang(-sw*.6);wp=()=>pistol(p,fr[0]+.5,fr[1]+.5,1.15);break;
    case 'aim':case 'recoil':{const r=up==='recoil',a=r?-.35:0;fr=[S[0]+(r?9:10.5),S[1]+(r?-1:.5)];bk=[S[0]+8,S[1]+2];wp=()=>pistol(p,fr[0],fr[1]+.5,a);muz=at(fr[0],fr[1]+.5,a,7.5*WK,-2.2*WK);break;}
    case 'hold':{const ox=S[0]+3,oy=S[1]+7,a=-.62;bk=[ox,oy+1];fr=at(ox,oy,a,6.5,.8);wp=()=>rifle(p,ox,oy,a);break;}
    case 'raim':case 'rrec':{const k=up==='rrec',ox=S[0]+5-(k?1:0),oy=S[1]+1.5,a=k?-.14:0;bk=[ox,oy+1];fr=at(ox,oy,a,6.5,.8);wp=()=>rifle(p,ox,oy,a);muz=at(ox,oy,a,21*WK,-1.6*WK);break;}
    case 'hhold':fr=[S[0]+3,S[1]+9];bk=hang(-sw*.6);wp=()=>hammer(p,fr[0],fr[1],-1.25);break;
    case 'hsw1':fr=[S[0]+1,S[1]-4];bk=hang(.2);wp=()=>hammer(p,fr[0],fr[1],-2.7);break;
    case 'hsw2':fr=[S[0]+8,S[1]+6];bk=hang(.3);wp=()=>hammer(p,fr[0],fr[1],.75);break;
    case 'pshl':fr=[S[0]+3,S[1]+4];bk=hang(-sw*.6);wp=()=>pick(p,fr[0],fr[1],-2.45);break;
    case 'psw1':fr=[S[0]+1,S[1]-4];bk=[S[0]+3,S[1]-3];wp=()=>pick(p,fr[0],fr[1],-2.0);break;
    case 'psw2':fr=[S[0]+8,S[1]+9];bk=[S[0]+6,S[1]+8];wp=()=>pick(p,fr[0],fr[1],.95);break;
    case 'carry':fr=[S[0]+4,S[1]-7];bk=[S[0]+1,S[1]-7];break;
    case 'pump':fr=[S[0]+6,S[1]+5+ex];bk=[S[0]+4.5,S[1]+5.5+ex];break;
    case 'guitar':fr=[S[0]+5.5,S[1]+8.5+ex*1.6];bk=[S[0]+10.5,S[1]+3.5];wp=()=>{const gx=shX+4.5,gy=hipY-2.5;
      p.cap(gx+3,gy-1,shX+16,shY+1.5,.9,.8,'#3a2414');p.box(shX+15,shY,2.6,2,'#2a1a0e',{bev:0});
      p.ell(gx,gy,5,4,'#a0601e');p.ell(gx+3.2,gy-1.2,3.4,2.8,'#a0601e');p.ell(gx+1.6,gy-.6,1.4,1.4,'#1a0e06',{emit:true});
      p.line(gx-2,gy+.4,shX+16,shY+1,'#e8e0c8',.7,1);};break;
    case 'lever':case 'lever2':{const d=up==='lever'?-2:2;fr=[S[0]+6,S[1]+5+d];bk=[S[0]+4,S[1]+5+d];break;}
    default:fr=hang(sw*.6);bk=hang(-sw*.6);
  }
  const isRifle=up==='hold'||up==='raim'||up==='rrec'||up==='guitar';
  arm(bk[0],bk[1],-.22);
  legD(fb,lb,-.22);
  if(o.pack){p.ell(shX-7,shY+6,4.5,6,o.pack);p.box(shX-10,shY+.5,6,2,tone(o.pack,-.2),{bev:0});
    if(o.rag)p.ell(shX-7,shY-.5,3.8,2.8,'#8a7354');}
  legD(fa,la,0);
  if(o.long){const s2=sw*1.4;p.poly([[hipX-6.5,hipY-2],[hipX+6.5,hipY-2],[hipX+7.5+s2,hipY+8],[hipX+.5+s2*.6,hipY+7],[hipX-1+s2*.4,hipY+8.5],[hipX-7.5+s2*.4,hipY+7.5]],o.coat,{noise:.08,n:[-.1,-.1,1]});}
  // круглое тело
  for(let y=Math.floor(shY-1);y<=hipY+1;y++){const t=(y-shY+1)/(hipY-shY+2),hw=6.6+1.1*Math.sin(Math.PI*Math.min(1,t*1.05)),c0=shX-lean*t;
    for(let x=Math.floor(c0-hw);x<=c0+hw;x++){const nx=(x+.5-c0)/hw;if(Math.abs(nx)>1)continue;const ny=t<.1?-.6:(t-.5)*.5;
      const q=nx*nx*.8+ny*ny*.5;p.px(x,y,p.lit(o.coat,x,y,nx*.9,ny*.7,Math.sqrt(Math.max(.05,1-q))));}}
  p.noise(.06,seed+3,Math.floor(shX-10),Math.floor(shY-1),20,15);
  {const dk=tone(o.coat,-.3),hl=tone(o.coat,.22);
    p.line(shX-3,shY+3,shX-3.6,hipY-3,dk,.5,1);p.line(shX+1,shY+6,shX+.4,hipY-3,dk,.35,1);
    p.line(shX-5,shY+1.5,shX-1,shY+1,hl,.6,1);
    if(!o.vest&&!o.vis){p.box(shX+1.3,shY+3.4,3.6,2.8,tone(o.coat,-.12),{bev:.5});p.box(shX+1.3,shY+3.4,3.6,.8,tone(o.coat,-.25),{bev:0});p.dot(shX+3,shY+4.4,'#c8b070');
      for(let i=0;i<3;i++)p.dot(shX+.2,shY+5+i*2.6,tone(o.coat,-.45));}}
  if(o.vest){p.ell(shX+.5,shY+6,7,6,o.vest,{ymin:shY+1});for(let i=0;i<2;i++)p.box(shX+1+i*3,shY+6,2.6,3.2,tone(o.vest,-.12),{bev:1});}
  if(o.vis){p.box(shX-6.5,shY+6,13.5,1.6,o.vis,{emit:true});p.box(shX-6,shY+9.5,12.5,1.2,o.vis,{emit:true});}
  if(!o.vest&&!o.vis)p.line(shX+3.5,shY+2,shX+3,hipY-2,tone(o.coat,-.28));
  p.box(hipX-6.5,hipY-2.5,13,2.2,o.belt,{bev:.5});p.box(hipX+2.5,hipY-2.6,2,2.4,'#a68c38',{bev:.5});p.dot(hipX+3,hipY-2.2,'#f0dc90');
  p.box(hipX-5.5,hipY-1.5,3.4,3.6,tone(o.belt,.12),{bev:.6});p.box(hipX-5.5,hipY-1.5,3.4,1,tone(o.belt,-.1),{bev:0});
  if(o.scarf){p.ell(shX+.5,shY,6,2.6,o.scarf);}
  // большая круглая голова
  const hcx=shX+1.2,hcy=shY-5.6;
  if(o.head==='hood'||o.head==='mask'){
    p.ell(hcx-.8,hcy,7,6.9,o.hood);
    if(o.head==='hood'){p.ell(hcx+2.6,hcy+1.2,4.2,4.6,SKIN_C,{amb:.03});p.px(hcx+4,hcy+.5,'#1a1210');p.px(hcx+4,hcy+1.5,'#1a1210');
      p.ell(hcx+2,hcy-3.2,5,1.5,tone(o.hood,-.25),{ymax:hcy-2.4});}
    else{p.ell(hcx+2.6,hcy+1.2,4.6,4.8,'#2b2e2a');p.ell(hcx+4,hcy-.2,2.4,2.4,'#6d7378');p.ell(hcx+4.2,hcy-.2,1.6,1.6,'#7ee8fa',{emit:true});p.px(hcx+3.8,hcy-1,'#e6fdff');
      p.cap(hcx+4.2,hcy+3.6,hcx+6.4,hcy+5.6,2,1.8,'#4a5446');p.ell(hcx+1,hcy-3.8,6,1.8,tone(o.hood,-.22),{ymax:hcy-3});}
  }else{
    p.ell(hcx-.6,hcy+.4,5.8,6,SKIN_C,{amb:.02});
    p.ell(hcx+2.6,hcy+1.3,3.2,4.4,SKIN_C,{amb:.03});
    p.poly([[hcx+5.2,hcy-.4],[hcx+6.3,hcy+2],[hcx+5.1,hcy+2.3]],tone(SKIN_C,-.05),{noedge:true});
    p.box(hcx+3.4,hcy-.1,.9,1.3,'#1a1210',{bev:0,emit:true});
    p.box(hcx+2.6,hcy-1.3,2.4,.6,o.beard||'#3a2618',{bev:0,emit:true});
    p.box(hcx+3.7,hcy+3.5,1.4,.45,tone(SKIN_C,-.38),{bev:0,emit:true});
    p.ell(hcx-2,hcy+1.2,1,1.4,tone(SKIN_C,-.14));
    if(o.beard){p.ell(hcx+2.2,hcy+4.4,4.4,2.8,o.beard,{ymin:hcy+3});p.ell(hcx-1.4,hcy+3,2.4,3,o.beard);}
    if(o.head==='helmet'){p.ell(hcx-.4,hcy-.6,7.6,6.8,o.hat,{ymax:hcy});p.ell(hcx-.2,hcy+.2,8.2,1.3,tone(o.hat,-.18));
      p.box(hcx+1.5,hcy-3.6,4,2,'#2a2f33',{bev:1});p.box(hcx+2.5,hcy-3.2,1.5,1,'#9fd8e8',{emit:true});p.cap(hcx-5,hcy+.5,hcx-3,hcy+5,.8,.8,'#2a2a22');}
    if(o.head==='hardhat'){p.ell(hcx-.2,hcy-1,7.1,6.4,o.hat,{ymax:hcy-.6});p.ell(hcx+.8,hcy-.2,8.4,1.3,tone(o.hat,-.12));
      p.box(hcx+3.6,hcy-4.6,2.6,2.2,'#3a3a3a',{bev:0});p.box(hcx+5.4,hcy-4.2,1.1,1.3,'#fff7c2',{emit:true});}
    if(o.head==='cap'){p.ell(hcx-.5,hcy-1.2,6.6,5.6,o.hat,{ymax:hcy-1});p.ell(hcx+5.5,hcy-1,3.6,1.1,tone(o.hat,-.2));
      if(o.lamp){p.box(hcx-1,hcy-4.5,2.6,1.8,'#3a3a3a',{bev:0});p.px(hcx+1.2,hcy-3.8,'#fff7c2');}}
    if(o.head==='beret'){// темне волосся до плечей, червоний берет набік
      p.ell(hcx-4.2,hcy+.4,3.4,5.6,o.hair,{ymax:hcy+6});p.box(hcx-7.6,hcy,3.2,8.4,o.hair,{bev:1});p.ell(hcx+1.6,hcy-2.6,4.6,1.6,o.hair,{ymax:hcy-1.6});
      p.ell(hcx-1.6,hcy-4,7.4,3.2,o.hat,{ymax:hcy-1.8});p.ell(hcx-5.8,hcy-3.4,3.2,2.6,tone(o.hat,-.1));p.ell(hcx-.6,hcy-2.2,7.6,1,tone(o.hat,-.3));
      p.box(hcx+1.6,hcy-4.8,1.4,1.4,'#e8c547',{bev:0,emit:true});p.px(hcx+4.4,hcy+3.2,'#a83a3a');}
    if(o.head==='beanie'){p.ell(hcx-.5,hcy-1.2,6.6,6,o.hat,{ymax:hcy-.8});p.box(hcx-7,hcy-1.6,13.5,1.6,tone(o.hat,-.12),{bev:0});}
    if(o.shrooms){// скуйовджене сиве волосся і гриби, що проросли крізь голову та плечі
      for(let i=0;i<7;i++)p.cap(hcx-5+i*1.4,hcy-3.5,hcx-6+i*1.6+Math.sin(i*2.1)*1.5,hcy-7-Math.cos(i*1.7)*1.5,1,.6,'#b8b4a6');
      p.ell(hcx+3.6,hcy-.1,1.5,1.6,'#f0f0e0',{emit:true});p.box(hcx+3.9,hcy-.2,.8,.8,'#1a1210',{bev:0,emit:true});
      for(const[x,y,r,c]of[[hcx-3,hcy-7.5,3.4,'#7c4dd6'],[hcx+2,hcy-6.4,2.4,'#3fd0c0'],[hcx-7.5,hcy-1,2,'#9b5de5'],[hcx-6,hcy+9,2.6,'#3fd0c0'],[hcx-9,hcy+12,1.8,'#7c4dd6'],[hcx+5,hcy+11,1.6,'#9b5de5']]){
        p.cap(x,y+r*.4,x-.3,y+r*1.5,.7,.7,'#d8d0bc');p.ell(x,y,r,r*.6,c,{emit:true,ymax:y+r*.2});p.ell(x-r*.3,y-r*.25,r*.35,r*.18,'#ffffff',{emit:true});}}
  }
  if(isRifle){wp();arm(fr[0],fr[1],0);}else{arm(fr[0],fr[1],0);if(wp)wp();}
  if(/^[hp]/.test(up)&&up!=='hang')p.ell(fr[0],fr[1],2.1,2.1,'#3a3029');
  const s=p.done({ax:cx,ay:G+1,oc:'#120d0e'});
  s.carryY=(G+1-(fr[1]-4))/U*HS;s.topY=(G+1-(hcy-8))/U*HS;
  if(muz)s.muz=[(muz[0]-cx)/U*HS,(G+1-muz[1])/U*HS];
  return s;
}

// вигляд зі спини: людина лізе драбиною, руки й ноги по черзі перехоплюють щаблі (f=0..3)
function climbSpr(o,f){const W=48,H=64,cx=24,G=62,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;
  const up=f<2,mid=f%2===1,la=up?(mid?4:7):(mid?2:0),lb=up?(mid?2:0):(mid?4:7),ha=up?10:16,hb=up?16:10;
  const hipY=G-17;
  for(const[x,lift]of[[20,la],[28,lb]]){const fy=G-1-lift,ky=hipY+7-lift*.6;p.cap(x,hipY,x+(x<24?-1:1),ky,3.2,2.9,o.pants);p.cap(x+(x<24?-1:1),ky,x,fy,2.9,2.6,tone(o.pants,-.06));p.ell(x,fy+1,3,2,o.boots);}
  const sy=hipY-13;
  p.ell(cx,sy+7,9.2,10,o.coat,{amb:.02});p.box(cx-9,hipY-2,18,2.2,o.belt,{bev:0});
  for(const[sx,hx,hy]of[[cx-7,cx-10,ha],[cx+7,cx+10,hb]]){const ex=(sx+hx)/2+(sx<cx?-2:2),ey=(sy+3+hy)/2;p.cap(sx,sy+2,ex,ey,3,2.6,o.coat);p.cap(ex,ey,hx,hy+2,2.6,2.2,tone(o.coat,-.05));p.ell(hx,hy,2.1,2.1,'#3a3029');}
  if(o.weap==='rifle'){p.line(cx-8,hipY,cx+8,sy-1,'#3a2a1c',1,1.6);p.line(cx+6,sy+1,cx+10,sy-5,'#2a2d31',1,1.1);}
  if(o.pack||o.vest)p.box(cx-6,sy+1,12,12,o.pack||o.vest,{bev:2,n:.1});
  if(o.pack){p.line(cx-5,sy,cx-6,sy+12,tone(o.pack,-.35),1,.8);p.line(cx+5,sy,cx+6,sy+12,tone(o.pack,-.35),1,.8);}
  p.box(cx-1.6,sy-2.4,3.2,2.2,SKIN_C,{bev:0});
  const hc=o.hat||o.hood||'#3a2a1c';p.ell(cx,sy-6,6.2,6.2,hc,{amb:.02});
  if(o.head==='helmet')p.ell(cx,sy-4.4,7.4,1.6,tone(hc,-.18));
  if(o.head==='hardhat')p.ell(cx,sy-4.6,7.6,1.4,tone(hc,-.12));
  p.ell(cx-6.2,sy-4.4,1,1.4,tone(SKIN_C,-.1));p.ell(cx+6.2,sy-4.4,1,1.4,tone(SKIN_C,-.1));
  const s2=p.done({ax:cx,ay:G+1,oc:'#120d0e'});s2.topY=(G+1-(sy-13))/U*HS;return s2;}
/* ======================= ТВАРИ ======================= */
const MUTS={
  mut: {skin:'#7f8c6a',belly:'#a8ad8e',dark:'#3e4834',s:.9,   eyes:1,seed:11},
  big: {skin:'#9c7f60',belly:'#c2a682',dark:'#553f2c',s:1.4,eyes:1,seed:23,fat:true},
  boss:{skin:'#634d78',belly:'#8e7aa0',dark:'#2c1f36',s:2.2, eyes:3,seed:37,fat:true,spikes:true,glow:'#ffcf4a'}
};
function mutant(v,leg,atk){
  const s=v.s,W=Math.ceil(84*s),H=Math.ceil(62*s),cx=W/2-4*s,G=H-2,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(v.seed+leg*13+(atk?99:0));
  let fa=3*s,fb=-3*s,la=0,lb=0,sw=0,bob=0;
  if(leg>0){const ph=(leg-1)/6*Math.PI*2,foot=t=>{const q=Math.sin(t);return Math.cos(t)>0?[q*7*s,0]:[q*7*s,Math.abs(Math.cos(t))*4*s];};
    [fa,la]=foot(ph);[fb,lb]=foot(ph+Math.PI);sw=Math.sin(ph);bob=Math.round((.5-.5*Math.cos(2*ph))*1.5*s);}
  const hipX=cx-7*s,hipY=G-17*s-bob,leg1=10*s;
  const legD=(fx,lift,dim)=>{p.dim=dim;const ax=hipX+fx,ay=G-2*s-lift;const[kx,ky]=ik(hipX,hipY,ax,ay,leg1,leg1,1);
    p.cap(hipX,hipY,kx,ky,4.2*s,3*s,v.skin);p.cap(kx,ky,ax,ay,3*s,2*s,v.skin);
    for(let i=0;i<3;i++)p.cap(ax,ay,ax+(2.5+i*1.2)*s,ay+(1.2+i*.3)*s,1.1*s,.6*s,v.dark);p.dim=0;};
  const shX=cx+7*s,shY=G-29*s-bob;
  const arm=(tx,ty,dim)=>{p.dim=dim;const[ex,ey,hx2,hy2]=ik(shX,shY,tx,ty,11*s,12*s,1);
    p.cap(shX,shY,ex,ey,3.8*s,2.8*s,v.skin);p.cap(ex,ey,hx2,hy2,2.8*s,2*s,v.skin);
    for(let i=-1;i<=1;i++)p.cap(hx2,hy2,hx2+(3.5)*s,hy2+(1.5+i*1.6)*s,1*s,.4*s,'#e8e2cc');p.dim=0;};
  const fT=atk?[shX+20*s,shY-4*s]:[shX+6*s+sw*7*s,G-3*s],bT=atk?[shX+16*s,shY+2*s]:[shX+4*s-sw*7*s,G-3*s];
  arm(bT[0],bT[1],-.25);
  legD(fb,lb,-.25);
  // туловище
  const tx=cx-1*s,ty=G-26*s-bob,rx=(v.fat?18:15)*s,ry=(v.fat?13:10)*s;
  p.ell(tx,ty,rx,ry,v.skin,{rot:.22});
  p.ell(tx+2*s,ty+4*s,rx*.72,ry*.55,v.belly,{rot:.22,amb:.04});
  if(v.fat)for(let i=0;i<4;i++)p.ell(tx-8*s+R()*14*s,ty-7*s-R()*4*s,(3+R()*3)*s,(2.5+R()*2.5)*s,tone(v.skin,.05));
  for(let i=0;i<4;i++){const rx2=tx-4*s+i*4*s;p.cap(rx2,ty-2*s,rx2+1.5*s,ty+5*s,.7*s,.5*s,v.dark,{amb:-.05});}
  for(let i=0;i<5;i++){const a=-2.4+i*.32,bx=tx+Math.cos(a)*rx*.92,by=ty+Math.sin(a)*ry*.92;
    if(v.spikes)p.poly([[bx-2.4*s,by+1*s],[bx+2.4*s,by+1*s],[bx-1*s,by-8*s]],'#d9cfb8',{n:[-.2,-.3,1]});
    else p.ell(bx,by,2*s,1.6*s,tone(v.skin,.1));}
  legD(fa,la,0);
  // голова
  const hx=cx+14*s,hy=G-24*s-bob+(atk?-3*s:0);
  p.ell(hx,hy,7.2*s,6*s,v.skin,{rot:.15});
  const jo=atk?4*s:1*s;
  p.ell(hx+2*s,hy+3.5*s+jo*.5,6*s,2.6*s+jo*.5,'#3a0e10',{emit:true});
  p.ell(hx+1.5*s,hy+5*s+jo,6.2*s,2.6*s,v.skin,{rot:.1});
  for(let i=0;i<4;i++){const x=hx+i*2.1*s+R()*.6*s,l=(1.6+R()*1.4)*s;p.poly([[x,hy+2.4*s],[x+1.4*s,hy+2.4*s],[x+.6*s,hy+2.4*s+l]],'#ece6d0',{emit:true});
    const y2=hy+4.4*s+jo;p.poly([[x+1*s,y2],[x+2.4*s,y2],[x+1.6*s,y2-l*.8]],'#d8d0b4',{emit:true});}
  p.cap(hx-2*s,hy-4.6*s,hx+5*s,hy-3.4*s,1.3*s,1*s,v.dark);
  const eyes=[];
  for(let i=0;i<v.eyes;i++){const ex=hx+(3.2+i*1.6)*s-(i===2?3.6*s:0),ey=hy-2.2*s-(i===1?1.6*s:0)+(i===2?-.6*s:0);p.ell(ex,ey,1.5*s,1.2*s,'#1a0606',{emit:true});eyes.push([ex,ey]);}
  arm(fT[0],fT[1],0);
  // кожа: шум, вены, гнойники
  p.noise(.16,v.seed+leg);
  for(let i=0;i<Math.round(6*s);i++){let x=tx-rx*.6+R()*rx*1.2,y=ty-ry*.4+R()*ry,a=R()*6.28;for(let k=0;k<6*s;k++){x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.9;if(p.get(x|0,y|0))p.px(x,y,v.dark,.55);}}
  for(let i=0;i<Math.round(4*s);i++){const x=tx-rx*.5+R()*rx,y=ty-ry*.5+R()*ry*.8;if(p.get(x|0,y|0)){if(v.glow){p.ell(x,y,1.2*s,1.2*s,v.glow,{emit:true});p.px(x,y,'#fff7d0');}else p.ell(x,y,1*s,1*s,tone(v.belly,.15));}}
  for(let i=0;i<Math.round(14*s);i++){const x=tx-rx*.7+R()*rx*1.3,y=ty-ry*.95+R()*ry*.5;if(p.get(x,y)&&!p.get(x,y-1.5))p.dot(x,y+.6,'#f4f0e0',.8);}
  p.vgrad(ty-ry*.2,G,-.38);
  const sp=p.done({ax:Math.round(cx),ay:G+1,white:true,rimA:.26});
  sp.eyes=eyes.map(([x,y])=>[(x-cx)/U*HS,(G+1-y)/U*HS]);sp.eyeR=1.2*s/U*HS;
  return sp;
}

// собака-мутант: лиса шкіра, ребра, довга паща; бігає галопом
function dogSpr(leg,atk){const W=76,H=46,cx=36,G=44,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(51+leg*7+(atk?40:0));
  const SK='#6f5a50',DK='#3a2622',BL='#94806f';
  const ph=leg>0?(leg-1)/6*Math.PI*2:0,bob=leg>0?Math.round(1+Math.sin(ph*2)):0;
  const by=G-17-bob+(atk?-2:0),lean=atk?-.12:0;
  const legL=(hx,hy,ang,len,dim)=>{p.dim=dim;const kx=hx+Math.sin(ang)*len*.55,ky=hy+Math.cos(ang)*len*.55,fx=kx+Math.sin(ang*.4-.3)*len*.5,fy=Math.min(G-1,ky+len*.5);
    p.cap(hx,hy,kx,ky,3,2,SK);p.cap(kx,ky,fx,fy,2,1.3,SK);for(let i=0;i<3;i++)p.cap(fx,fy,fx+1.8+i*.7,fy+.6,.7,.4,DK);p.dim=0;};
  const sw=leg>0?Math.sin(ph):0,sw2=leg>0?Math.sin(ph+1.2):0;
  legL(24,by+2,-sw*.8,15,-.28);legL(48,by+1,sw2*.8,15,-.28);
  p.cap(21,by-2,8,by-8+Math.sin(ph)*2,1.6,.6,SK);
  p.ell(35,by,17,7,SK,{rot:lean});p.ell(37,by+3,12,3.5,BL,{rot:lean,amb:.04});
  for(let i=0;i<5;i++){const x=32+i*3.2;p.cap(x,by-3,x+1,by+4,.6,.4,DK,{amb:-.05});}
  for(let i=0;i<6;i++)p.ell(22+i*5,by-6.4+Math.abs(i-2.5)*.3,1.4,1.2,tone(SK,.12));
  legL(22,by+3,sw*.8,15,0);legL(46,by+2,-sw2*.8,15,0);
  const hx=55,hy=by-3+(atk?-2:0);
  p.cap(46,by-2,hx,hy,5,4,SK);
  p.ell(hx+1,hy,5.5,4.4,SK,{rot:.1});
  const jo=atk?3.5:.8;
  p.cap(hx+2,hy+.5,hx+12,hy+1.5,3,2.2,SK);
  p.ell(hx+7,hy+3+jo*.5,5,1.5+jo*.5,'#3a0e10',{emit:true});
  p.cap(hx+2,hy+3.2+jo,hx+11,hy+3.6+jo,1.8,1.3,tone(SK,-.06));
  for(let i=0;i<4;i++){const x=hx+4+i*2;p.poly([[x,hy+2.6],[x+1.2,hy+2.6],[x+.5,hy+4.4]],'#ece6d0',{emit:true});p.poly([[x+.8,hy+3.4+jo],[x+2,hy+3.4+jo],[x+1.3,hy+1.8+jo]],'#d8d0b4',{emit:true});}
  p.poly([[hx-2,hy-3],[hx+1,hy-4],[hx-3,hy-8]],DK);
  const ex=hx+3.6,ey=hy-1.6;p.ell(ex,ey,1.3,1,'#1a0606',{emit:true});
  p.noise(.15,51+leg);
  for(let i=0;i<5;i++){let x=24+R()*22,y=by-4+R()*8,a=R()*6.28;for(let k=0;k<5;k++){x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.9;if(p.get(x|0,y|0))p.px(x,y,DK,.5);}}
  p.vgrad(by-3,G,-.35);
  const sp=p.done({ax:cx,ay:G+1,white:true,rimA:.26});
  sp.eyes=[[(ex-cx)/U*HS,(G+1-ey)/U*HS]];sp.eyeR=1.1/U*HS;return sp;}
// розлом у стіні тунелю праворуч: 0 — заріс ліанами, 1 — ліани розходяться, 2 — відкритий
function riftSpr(st){const W=120,H=150,p=new Pn(W,H),R=rng(300);
  const crack=[[60,6],[52,26],[64,40],[48,62],[58,80],[40,104],[46,124],[34,150],[92,150],[78,128],[84,106],[70,86],[80,66],[66,46],[74,28]];
  const wid=[.55,.8,1.15][st];const cr=crack.map(([x,y])=>[60+(x-60)*wid*(y>40?1:.7),y]);
  for(let i=0;i<14;i++){const a=R()*6.28,d=30+R()*22,x=60+Math.cos(a)*d*.7,y=80+Math.sin(a)*d*1.2;p.rpoly(x,y,R()*3,[[-6,-4],[7,-5],[6,5],[-5,4]],R()<.5?'#4c4842':'#5e5a54',{noise:.15});}
  p.poly(cr,'#050304');
  p.poly(cr.map(([x,y])=>[60+(x-60)*.6,y+6]),'#14080a');
  if(st>=1){for(let i=0;i<5;i++)p.ell(56+R()*10,90+R()*50,1.2,1,'#ff3b2a',{emit:true});}
  p.ell(60,148,30*wid,6,'#3a1210',{emit:st>=1});
  const nv=[26,14,6][st];
  for(let i=0;i<nv;i++){const y=14+R()*130,side=R()<.5?-1:1,spread=[0,16,30][st],x0=60-side*(18+R()*6),x1=60+side*(st?-spread+R()*6:16+R()*8);
    const c=R()<.6?'#3d5a2a':'#55482c';p.cap(x0,y,(x0+x1)/2,y+4+R()*6,1.8,1.4,c);p.cap((x0+x1)/2,y+4+R()*6,x1,y+R()*8,1.4,1,tone(c,.08));
    if(R()<.5)p.ell(x1,y+2,2.5,1.6,'#4c7a32');}
  for(let i=0;i<8;i++){const x=30+R()*60,y=R()*140;p.ell(x,y,3+R()*3,2+R()*2,'#3a5a26',{amb:-.05});}
  p.noise(.08,9);return p.done({ay:150});}
// БОС рівня 2 — «Ком»: безформна маса, п'ять лап спереду, паща зверху, гроно очей
function blobSpr(leg,atk,pal){const W=220,H=160,G=158,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(700+leg*5+(atk?50:0)+(pal?300:0));
  const SK=pal?'#3e5a5c':'#55465c',FL=pal?'#7d9c8c':'#8a5866',DK=pal?'#14262a':'#271c2c',ph=leg>0?(leg-1)/6*Math.PI*2:0,bob=leg>0?Math.sin(ph*2)*2:0;
  const cx=86,cy=G-46+bob;
  // тіло — осіла безформна маса, що розтікається по підлозі
  p.ell(cx-6,G-10,62,12,tone(SK,-.1),{amb:-.04});
  for(let i=0;i<7;i++){const x=cx-56+i*17+Math.sin(ph+i)*2;p.ell(x,G-4,7+R()*4,5,tone(SK,-.14));p.cap(x,G-6,x+Math.sin(ph*2+i)*2,G,2.2,1.6,'#3b2d40');}
  const arm=(i,dim)=>{p.dim=dim;const a0=-1.05+i*.45,sx=cx+16+Math.cos(a0)*30,sy=cy+6+Math.sin(a0)*28;
    const reach=atk?70:50+Math.sin(ph+i*1.3)*8,lift=atk?-18+i*8:Math.cos(ph+i*1.1)*9;
    const ex=sx+reach*.45,ey=sy-16+lift*.5,hx=sx+reach,hy=Math.min(G-2,sy+10+lift);
    p.cap(sx,sy,ex,ey,6.5,4.2,SK);p.cap(ex,ey,hx,hy,4.2,2.6,tone(SK,.05));p.ell(ex,ey,3.6,3,FL,{amb:-.02});
    for(let k=-1;k<=2;k++){const fx=hx+6,fy=hy+k*2.4;p.cap(hx,hy,fx,fy,1.4,.9,'#cfc4b0');p.cap(fx,fy,fx+3,fy+2.4,.9,.4,'#e8e0c8',{emit:true});}p.dim=0;};
  arm(1,-.3);arm(3,-.3);
  const lumps=[[cx-10,cy+8,46,36],[cx-30,cy+18,30,26],[cx+18,cy+16,30,28],[cx-2,cy-14,32,28],[cx-34,cy-4,20,18],[cx+26,cy-6,18,16]];
  for(const[x,y,rx,ry]of lumps)p.ell(x,y,rx,ry,SK,{amb:.02});
  for(let i=0;i<12;i++){const a=R()*6.28,d=R()*34;p.ell(cx-6+Math.cos(a)*d,cy+8+Math.sin(a)*d*.7,6+R()*9,5+R()*7,R()<.45?FL:tone(SK,(R()-.5)*.22),{amb:.03});}
  for(let i=0;i<9;i++){let x=cx-40+R()*70,y=cy-10+R()*46,a=R()*6.28;for(let k=0;k<16;k++){x+=Math.cos(a)*1.2;y+=Math.sin(a)*1.2;a+=(R()-.5)*.8;if(p.get(x|0,y|0))p.px(x,y,DK,.6);}}
  // вкраплені рештки: ребра і рука колишніх жертв
  for(let i=0;i<4;i++)p.cap(cx-40+i*5,cy+14,cx-36+i*6,cy+26,1,.8,'#d9d2bc',{amb:-.1});
  p.cap(cx-18,cy+30,cx-30,cy+38,1.6,1.2,'#a88a74');
  for(let i=0;i<9;i++){const x=cx-40+R()*66,y=cy-6+R()*40;if(p.get(x|0,y|0)){const r=1.4+R()*1.6;p.ell(x,y,r,r,'#ffcf4a',{emit:true});p.dot(x,y,'#120404');}}
  if(pal){// утопленик: іржаві труби, ланцюг і водорості
    for(const[x0,y0,x1,y1]of[[cx-30,cy-6,cx-52,cy-34],[cx+20,cy-2,cx+44,cy-26],[cx-6,cy-20,cx-14,cy-52]]){p.cap(x0,y0,x1,y1,3.2,3,'#7a4a2a');p.cap(x0,y0,x1,y1,1.2,1,'#a8683a');p.ell(x1,y1,4,4,'#5a3420');p.ell(x1,y1,2,2,'#140c08');}
    for(let i=0;i<8;i++){let x=cx-44+i*11+R()*4,y=cy-24+R()*10;for(let k=0;k<10;k++){p.ell(x,y,1.6,1.4,i%3?'#3f6b3a':'#5a8a3e');x+=Math.sin(ph+k*.7+i)*1.2;y+=2;}}
    for(let i=0;i<6;i++)p.ell(cx-34+i*12,cy+30+Math.sin(i)*3,2.4,1.8,'#6b6f70');
    for(let i=0;i<10;i++){const x=cx-44+R()*80,y=cy-14+R()*50;if(p.get(x|0,y|0))p.ell(x,y,1.2,1.2,'#7ee8d8',{emit:true});}}
  // паща зверху
  const mo=atk?15:7+Math.sin(ph)*1.5,mx=cx-2,my=cy-40;
  p.ell(mx,my+2,26,10+mo*.6,tone(SK,-.08));p.ell(mx,my+1,20,4+mo*.7,'#3a0a10',{emit:true});p.ell(mx,my+2+mo*.3,10,2+mo*.4,'#7a1a20',{emit:true});
  for(let i=0;i<11;i++){const a=Math.PI+i/10*Math.PI,tx=mx+Math.cos(a)*18,ty=my+1+Math.sin(a)*(3+mo*.6);p.poly([[tx-1.4,ty],[tx+1.4,ty],[tx,ty+3.5]],'#ece6d0',{emit:true});
    const b=i/10*Math.PI,bx=mx+Math.cos(b)*18,by=my+1+Math.sin(b)*(3+mo*.6);p.poly([[bx-1.4,by],[bx+1.4,by],[bx,by-3.5]],'#d8d0b4',{emit:true});}
  if(atk)for(let i=0;i<3;i++)p.cap(mx-6+i*6,my,mx-10+i*10,my-14-i*3,1.4,.6,'#b0505a');
  const eyes=[];for(const[dx,dy]of[[-22,-28],[-14,-34],[16,-30],[22,-24],[8,-36]]){const ex=mx+dx,ey=my+dy*.3+4;p.ell(ex,ey,2,1.8,'#120404',{emit:true});eyes.push([ex,ey]);}
  // передні лапи
  arm(0,0);arm(2,0);arm(4,0);
  p.noise(.14,700+leg);p.vgrad(cy-10,G,-.35);
  const sp=p.done({ax:cx,ay:G+1,white:true,rimA:.24});
  sp.eyes=eyes.map(([x,y])=>[(x-cx)/U*HS,(G+1-y)/U*HS]);sp.eyeR=1.6/U*HS;return sp;}
// Утопленик: велетенський водолаз у латунному шолом, розбухла рука-клешня, тягне якір на ланцюгу
function diverSpr(leg,atk){const W=220,H=160,G=158,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(1300+leg*7+(atk?40:0));
  const SU='#4d5e57',SD='#33423d',BR='#b5843c',PT='#4f8a70',ph=leg>0?(leg-1)/6*Math.PI*2:0,bob=leg>0?Math.abs(Math.sin(ph))*2.5:0,cx=92;
  const hipY=G-46-bob;
  // шланг повітря зі спини — волочиться по підлозі
  {let x=cx-14,y=G-104-bob;for(let k=0;k<14;k++){const nx=x-4-k*.6,ny=Math.min(G-3,y+7);p.cap(x,y,nx,ny,2.6,2.6,'#3a3632');p.cap(x,y,nx,ny,1,1,'#55504a');x=nx;y=ny;}p.ell(x-2,G-3,3,2,'#2a2622');}
  // ноги в свинцевих чоботях
  const legF=(t,dim)=>{p.dim=dim;const hx=cx-2+(dim?-8:6),fx=hx+Math.sin(t)*13,lift=leg>0?Math.max(0,Math.cos(t))*6:0,kx=(hx+fx)/2+5,ky=(hipY+G-8-lift)/2;
    p.cap(hx,hipY,kx,ky,10,8.5,dim?SD:SU);p.cap(kx,ky,fx,G-10-lift,8.5,7.5,dim?SD:SU);p.ell(kx,ky,6,5,tone(SU,-.12));
    p.ell(fx+3,G-6-lift,13,6.5,'#2c2b29',{amb:-.05});p.ell(fx+3,G-1.5-lift,13,2,'#6a655c');for(let k=0;k<3;k++)p.dot(fx-5+k*6,G-7-lift,'#8a8478');p.dim=0;};
  legF(ph+Math.PI,-.3);legF(ph,0);
  // задня рука тримає ланцюг, якір волочиться
  p.dim=-.3;const sb=[cx-10,G-94-bob],hb=[cx-26,G-58-bob];p.cap(sb[0],sb[1],cx-20,G-76-bob,8,7,SD);p.cap(cx-20,G-76-bob,hb[0],hb[1],7,6,SD);p.ell(hb[0],hb[1],6,5,'#6b7d73');p.dim=0;
  {let x=hb[0],y=hb[1];const ax=cx-62-(leg>0?Math.sin(ph)*2:0),ay=G-10;for(let k=0;k<9;k++){const nx=x+(ax-x)/(9-k),ny=y+(ay-y)/(9-k)+(k<5?2.4:-1);p.ell(nx,ny,k%2?2.6:1.8,k%2?1.6:2.4,'#7a7468');p.dot(nx,ny,'#2a2622');x=nx;y=ny;}
    p.cap(ax,ay-22,ax,ay+4,2.6,2.6,'#6e3e22');p.cap(ax-12,ay-16,ax+12,ay-16,2,2,'#6e3e22');p.ell(ax,ay-25,4,4,'#6e3e22');p.ell(ax,ay-25,1.8,1.8,'#140c08');
    p.cap(ax,ay+4,ax-14,ay-4,2.6,2,'#7a4626');p.cap(ax,ay+4,ax+14,ay-4,2.6,2,'#7a4626');p.poly([[ax-17,ay-8],[ax-12,ay-3],[ax-18,ay-2]],'#7a4626');p.poly([[ax+17,ay-8],[ax+12,ay-3],[ax+18,ay-2]],'#7a4626');
    for(let k=0;k<5;k++)p.px(ax-8+R()*16,ay-18+R()*20,'#a8683a',.8);}
  // тулуб: розбухлий костюм, вантажний пояс
  const ty=G-72-bob;p.ell(cx+2,ty,27,30,SU,{amb:.02});p.ell(cx+8,ty-18,30,19,SU,{amb:.03});
  for(const[x,y,r]of[[cx-8,ty+6,9],[cx+14,ty-6,8],[cx+2,ty+16,7]])p.ell(x,y,r,r*.8,tone(SU,.06));
  for(let i=0;i<5;i++){const x=cx-16+i*9,y=ty+8+R()*14;p.cap(x,y,x+3,y+6,2.2,1.4,'#5c6e48');}
  p.ell(cx+2,hipY-2,27,6,'#3a2a1e');for(let i=0;i<5;i++)p.ell(cx-16+i*9,hipY-2,3.6,4,'#5a5a58',{amb:-.05});
  for(let i=0;i<10;i++){const x=cx-18+R()*44,y=ty-28+R()*50;if(p.get(x|0,y|0)){p.ell(x,y,1.6,1.4,'#b8b8a8');p.dot(x,y,'#55574f');}}
  for(let i=0;i<8;i++){let x=cx-14+R()*36,y=ty-26+R()*40,a=1.4+R()*.4;for(let k=0;k<10;k++){x+=Math.cos(a)*1.3;y+=Math.sin(a)*1.3;if(p.get(x|0,y|0))p.px(x,y,SD,.7);}}
  // латунний комір і шолом
  const hx=cx+14,hy=G-112-bob;p.ell(cx+10,G-97-bob,25,8,BR,{amb:.05});for(let i=0;i<8;i++)p.ell(cx-12+i*6.3,G-97-bob+Math.sin(i/7*Math.PI)*-4,1.4,1.4,'#e8c070',{emit:true});
  p.ell(hx,hy,19,19,BR,{amb:.08});
  for(let i=0;i<9;i++){const a=R()*6.28,d=R()*15;p.ell(hx+Math.cos(a)*d,hy+Math.sin(a)*d,3+R()*4,2+R()*3,PT,{amb:.02});}
  p.ell(hx-12,hy-3,4,4,'#7a5a28');p.ell(hx-12,hy-3,2.4,2.4,'#0c1a1c');p.ell(hx+2,hy-17,5,2.5,'#7a5a28');
  // передній ілюмінатор — тріснуте скло, два холодні вогні
  p.ell(hx+9,hy+1,10.5,10.5,'#7a5a28');p.ell(hx+9,hy+1,8,8,'#0b1719');
  for(let k=0;k<4;k++){const a=k*1.57+.4;p.cap(hx+9+Math.cos(a)*9.2,hy+1+Math.sin(a)*9.2,hx+9+Math.cos(a)*11,hy+1+Math.sin(a)*11,1.4,1.4,'#e0b060');}
  {let x=hx+5,y=hy-5;for(let k=0;k<8;k++){x+=1;y+=1.4-(k>4?2:0);p.px(x,y,'#9fd8d0',.7);}}
  const eyes=[[hx+6,hy+1],[hx+12,hy+2]];for(const[x,y]of eyes){p.ell(x,y,2,1.7,'#7ee8d8',{emit:true});p.dot(x,y,'#effffc');}
  // водорості звисають з шолома і плечей
  for(let i=0;i<7;i++){let x=hx-14+i*5+R()*3,y=hy+6+R()*6;const L=8+R()*14;for(let k=0;k<L;k++){p.ell(x,y,1.3,1.2,i%3?'#3f6b3a':'#5a8a3e');x+=Math.sin(ph+k*.6+i)*.9;y+=1.6;}}
  // передня рука — розбухла, з кістяною клешнею
  const sf=[cx+24,G-92-bob],ex=atk?cx+52:cx+40,ey=atk?G-110:G-70-bob,hx2=atk?cx+80:cx+58,hy2=atk?G-120:G-44-bob;
  p.cap(sf[0],sf[1],ex,ey,10,9,SU);p.ell(ex,ey,9,8,tone(SU,-.06));p.cap(ex,ey,hx2,hy2,13,10,'#5f7a6c',{amb:.03});
  for(let i=0;i<6;i++){const t=R(),x=ex+(hx2-ex)*t+(R()-.5)*14,y=ey+(hy2-ey)*t+(R()-.5)*12;p.ell(x,y,3+R()*3,2.6+R()*2,i%2?'#8fae96':'#47645a');}
  for(let i=0;i<4;i++){const x=ex+(hx2-ex)*R(),y=ey+(hy2-ey)*R();if(p.get(x|0,y|0))p.ell(x,y,1.2,1.2,'#7ee8d8',{emit:true});}
  const cl=atk?[[1,-.3],[1,0],[1,.3]]:[[.4,1],[.7,.8],[.9,.5]];for(const[dx,dy]of cl){const L=atk?20:16;p.cap(hx2,hy2,hx2+dx*L,hy2+dy*L,2.4,1,'#d9d2bc',{amb:-.05});p.cap(hx2+dx*L,hy2+dy*L,hx2+dx*(L+5)+dy*3,hy2+dy*(L+5)-dx*3,1,.4,'#efe8d4',{emit:true});}
  // крапля води
  for(let i=0;i<6;i++){const x=cx-20+R()*60,y=G-110+R()*80;if(p.get(x|0,y|0))p.px(x,y,'#a6e2ea',.6);}
  p.noise(.12,1300+leg);p.vgrad(G-80,G,-.3);
  const sp=p.done({ax:cx,ay:G+1,white:true,rimA:.24});
  sp.eyes=eyes.map(([x,y])=>[(x-cx)/U*HS,(G+1-y)/U*HS]);sp.eyeR=1.6/U*HS;return sp;}
// Обхідник (Депо): колійний обхідник, якого зжерли спори Матки — сигнальний ліхтар замість голови, кувалда, зчіпка на ланцюгу
function linerSpr(leg,atk){const W=220,H=160,G=158,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(1700+leg*7+(atk?40:0));
  const SK='#4a4550',SKD='#332f38',VE='#c8682a',VED='#8f4a20',TR='#2c3036',FU='#7a3f8f',ph=leg>0?(leg-1)/6*Math.PI*2:0,bob=leg>0?Math.abs(Math.sin(ph))*2.2:0,cx=90;
  const hipY=G-50-bob;
  // зчіпка на ланцюгу волочиться позаду
  {let x=cx-16,y=hipY-10;const ax=cx-70-(leg>0?Math.sin(ph)*2:0),ay=G-8;for(let k=0;k<10;k++){const nx=x+(ax-x)/(10-k),ny=y+(ay-y)/(10-k)+(k<6?2:-1);p.ell(nx,ny,k%2?2.4:1.7,k%2?1.5:2.2,'#6b6b6b');p.dot(nx,ny,'#262626');x=nx;y=ny;}
    p.ell(ax,ay,9,5.5,'#3d3f44',{amb:-.04});p.ell(ax+5,ay-1,4,3,'#2a2c30');p.cap(ax-9,ay-1,ax-15,ay-6,2.4,2,'#3d3f44');p.ell(ax-16,ay-7,3,3,'#55575c');for(let k=0;k<4;k++)p.px(ax-6+R()*12,ay-3+R()*5,'#7a4a2a',.8);}
  // ноги в робочих штанях, одна — в шині з рейки
  const legF=(t,dim,splint)=>{p.dim=dim;const hx=cx+(dim?-7:5),fx=hx+Math.sin(t)*15,lift=leg>0?Math.max(0,Math.cos(t))*7:0,kx=(hx+fx)/2+4,ky=(hipY+G-8-lift)/2;
    p.cap(hx,hipY,kx,ky,7.5,6.5,dim?'#22262b':TR);p.cap(kx,ky,fx,G-9-lift,6.5,5.5,dim?'#22262b':TR);p.ell(kx,ky,5,4.4,tone(TR,.08));
    if(splint){p.cap(kx-5,ky-12,fx-4,G-12-lift,1.6,1.6,'#8a8f96');p.cap(kx-3,ky-6,kx+5,ky-6,1.4,1.4,'#5a3a24');p.cap(fx-6,G-20-lift,fx+4,G-20-lift,1.4,1.4,'#5a3a24');}
    p.ell(fx+3,G-5-lift,10,5,'#1f1c1a',{amb:-.05});p.ell(fx+3,G-1.5-lift,10,1.6,'#4a443c');p.dim=0;};
  legF(ph+Math.PI,-.3,false);legF(ph,0,true);
  // задня рука звисає, пальці-корені тягнуться до підлоги
  p.dim=-.3;{const sx0=cx-8,sy0=G-100-bob,ex=cx-18,ey=G-74-bob,hx2=cx-20,hy2=G-50-bob;p.cap(sx0,sy0,ex,ey,6,5,SKD);p.cap(ex,ey,hx2,hy2,5,4,SKD);
    for(let k=0;k<4;k++){let x=hx2-3+k*2,y=hy2+2;for(let q=0;q<7;q++){p.ell(x,y,.9,.9,'#4a2a5a');x+=Math.sin(k+q)*.8;y+=2.2;}}}p.dim=0;
  // тулуб, згорблений уперед; рвана сигнальна жилетка зі світловідбивними смугами
  const ty=G-80-bob;p.ell(cx+4,ty,22,27,SK,{amb:.02});p.ell(cx+12,ty-16,24,16,SK,{amb:.03});
  // жилетка повторює тулуб: два еліпси трохи менші за тіло, низ — рваний
  p.ell(cx+5,ty+2,20,22,VE,{amb:.04});p.ell(cx+13,ty-15,21,13,VE,{amb:.06});
  for(let x=cx-18;x<cx+36;x+=.5)for(let y=ty+18;y<ty+30;y+=.5){if(y>ty+18+((x*1.7)%5)&&p.get(x|0,y|0))p.px(x,y,SK);}
  for(let i=0;i<7;i++){const x=cx-12+i*6.5+R()*2,y=ty+17+R()*3;p.poly([[x,y],[x+4,y],[x+1.5,y+5+R()*5]],VED);}
  // світловідбивні смуги — лише там, де є жилетка, з нахилом уперед
  for(const y0 of[ty-8,ty+7])for(let x=cx-16;x<cx+34;x+=.5){const y=y0-(x-cx)*.14;for(let d=0;d<2.4;d+=.5)if(p.get(x|0,(y+d)|0))p.px(x,y+d,'#efe9cf',1);}
  // темна смуга-плече: ремінь сумки обхідника
  p.cap(cx+24,ty-24,cx-10,ty+16,1.6,1.6,'#3a2a1c');p.ell(cx-12,ty+19,6,5,'#5a3e26',{amb:-.03});p.ell(cx-12,ty+16,6,1.4,'#6e4e32');
  for(let i=0;i<5;i++){const x=cx-10+R()*36,y=ty-22+R()*40;p.ell(x,y,2+R()*2,1.5+R()*1.5,SKD);}
  // грибні нарости проривають жилетку — як у Матки
  for(const[x,y,r]of[[cx+20,ty-14,7],[cx-6,ty+4,6],[cx+10,ty+14,5],[cx+26,ty+6,4]]){p.ell(x,y,r,r*.85,FU,{amb:.05});p.ell(x-r*.3,y-r*.3,r*.45,r*.4,tone(FU,.15));
    for(let k=0;k<3;k++){const a=R()*6.28,d=R()*r*.7;p.ell(x+Math.cos(a)*d,y+Math.sin(a)*d,1,1,'#e9a8ff',{emit:true});}}
  // костилі, що стирчать зі спини
  for(let i=0;i<4;i++){const bx=cx-10+i*8,by=ty-26-i*1.5;p.cap(bx,by,bx-6-i,by-12,1.6,1,'#6e737a');p.cap(bx-7-i,by-13,bx-3-i,by-14,1.2,1.2,'#8a8f96');}
  // голова: іржавий сигнальний ліхтар, обплетений коренями
  const hx=cx+30,hy=G-122-bob;p.cap(cx+18,G-106-bob,hx-4,hy+10,6,5,SK);
  p.ell(hx,hy,13,14,'#5a3a28',{amb:.06});p.ell(hx,hy-14,8,3,'#3a2a20');p.cap(hx-4,hy-20,hx+4,hy-20,1.6,1.6,'#3a2a20');p.cap(hx,hy-20,hx,hy-15,1.2,1.2,'#3a2a20');
  p.ell(hx+5,hy+1,8.5,8.5,'#2a1a14');p.ell(hx+5,hy+1,6.8,6.8,'#e23a2a',{emit:true});p.ell(hx+3,hy-1.5,2.4,2,'#ffd2c4',{emit:true});
  for(let k=0;k<3;k++)p.cap(hx-2+k*3.5,hy-6,hx-2+k*3.5,hy+8,.7,.7,'#1a1210');
  for(let i=0;i<7;i++){let x=hx-12+R()*8,y=hy-10+R()*20,a=R()*6.28;for(let k=0;k<9;k++){p.ell(x,y,1.1,1.1,i%2?'#4a2a5a':'#5f3570');x+=Math.cos(a)*1.6;y+=Math.sin(a)*1.6;a+=(R()-.5)*.9;}}
  const eyes=[[hx-7,hy-4],[hx-9,hy+4]];for(const[x,y]of eyes){p.ell(x,y,1.6,1.4,'#f0abfc',{emit:true});p.dot(x,y,'#fff0ff');}
  // передня рука з колійною кувалдою
  const sf=[cx+26,G-102-bob],ex=atk?cx+44:cx+40,ey=atk?G-128:G-80-bob,gx=atk?cx+60:cx+52,gy=atk?G-142:G-58-bob;
  p.cap(sf[0],sf[1],ex,ey,8,7,VED);p.ell(ex,ey,6.5,5.5,tone(SK,-.06));p.cap(ex,ey,gx,gy,6.5,5,SK);for(let k=0;k<3;k++)p.ell(ex+(gx-ex)*(.3+k*.25),ey+(gy-ey)*(.3+k*.25),1.2,1.2,'#c084fc',{emit:true});p.ell(gx,gy,5,4.5,SKD);
  const hd=atk?[gx+30,gy+8]:[gx+8,G-6],hb=atk?[gx-20,gy-4]:[gx-6,gy-40];p.cap(hb[0],hb[1],hd[0],hd[1],1.8,1.8,'#6e4a2c');
  {const ang=Math.atan2(hd[1]-hb[1],hd[0]-hb[0]),nx=-Math.sin(ang),ny=Math.cos(ang);p.cap(hd[0]-nx*10,hd[1]-ny*10,hd[0]+nx*10,hd[1]+ny*10,5,5,'#4b5056',{amb:-.03});p.cap(hd[0]-nx*10,hd[1]-ny*10,hd[0]+nx*10,hd[1]+ny*10,1.4,1.4,'#7c838b');}
  for(let i=0;i<5;i++){const x=cx-10+R()*50,y=G-120+R()*70;if(p.get(x|0,y|0))p.px(x,y,'#c084fc',.5);}
  p.noise(.12,1700+leg);p.vgrad(G-80,G,-.3);
  const sp=p.done({ax:cx,ay:G+1,white:true,rimA:.24});
  sp.eyes=eyes.map(([x,y])=>[(x-cx)/U*HS,(G+1-y)/U*HS]);sp.eyeR=1.4/U*HS;return sp;}
// Каспер під білим простирадлом (думає, що так потвори його не бачать)
function ghostSpr(leg){const W=48,H=64,cx=24,G=62,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(950);
  let fa=1.5,fb=-1.5,la=0,lb=0,bob=0;
  if(leg>0){const ph=(leg-1)/8*Math.PI*2,foot=t=>{const s=Math.sin(t);return Math.cos(t)>0?[s*3.5,0]:[s*3.5,Math.abs(Math.cos(t))*2.5];};[fa,la]=foot(ph);[fb,lb]=foot(ph+Math.PI);bob=Math.round(.5-.5*Math.cos(2*ph));}
  const SH='#e9e6da',SD='#b9b4a4';
  // ноги з-під простирадла
  for(const[f,l,d]of[[fb,lb,-.25],[fa,la,0]]){p.dim=d;p.cap(cx-1+f*.4,G-13,cx-1+f,G-3-l,2.2,2,'#3a3530');p.ell(cx+f+1.2,G-1.6-l,3,1.8,'#221c18');p.dim=0;}
  const top=G-52+bob,hem=G-11+bob;
  // голова і тіло під тканиною
  p.ell(cx+1,top+8,8.6,8.4,SH,{amb:.06});
  p.poly([[cx-6.5,top+10],[cx+8.5,top+10],[cx+12,hem-4],[cx-11,hem-4]],SH,{n:[-.15,-.2,1]});
  // рваний поділ
  const zz=[];for(let i=0;i<=8;i++){const x=cx-11+i*23/8;zz.push([x,hem-4+(i%2?4.5:1.5)+R()*1.5]);}
  p.poly([[cx+12,hem-5],[cx-11,hem-5],...zz],SH,{n:[0,.3,1]});
  // складки і плями бруду
  for(const x of[cx-5,cx+1,cx+6])p.line(x,top+16,x+(x-cx)*.25,hem-3,SD,1,.6);
  for(let i=0;i<6;i++)p.ell(cx-8+R()*18,hem-6-R()*10,1+R()*1.6,.8+R()*1,i%2?'#8a7a5c':'#6e6150',{amb:-.05});
  p.ell(cx+3,hem-10,2.4,1.6,'#5a2a20',{amb:-.05});
  // дірки для очей: одне око витріщене
  p.ell(cx+3.2,top+7.2,1.7,2,'#120e0c',{emit:true});p.ell(cx+7.6,top+7.6,1.5,1.8,'#120e0c',{emit:true});
  p.ell(cx+3.4,top+7.1,1,1,'#f4f4e8',{emit:true});p.px(cx+3.7,top+7.3,'#101010');p.px(cx+7.8,top+7.8,'#c8c8b8');
  // рука з грибом визирає з-під простирадла
  p.cap(cx+9,top+22,cx+13,top+24,1.6,1.4,'#d6b49a');p.cap(cx+13.5,top+24,cx+13.5,top+19,.6,.6,'#d8d0bc');
  p.ell(cx+13.5,top+18.4,2.8,1.6,'#9b5de5',{emit:true,ymax:top+18.8});p.ell(cx+12.6,top+17.8,.9,.4,'#fff',{emit:true});
  // гриби, що проросли крізь тканину на маківці
  for(const[x,y,r,c]of[[cx-2,top+.5,2.6,'#7c4dd6'],[cx+3.5,top-.2,1.8,'#3fd0c0'],[cx-6.5,top+4,1.5,'#9b5de5']]){p.cap(x,y+r*.4,x,y+r*1.5,.6,.6,'#d8d0bc');p.ell(x,y,r,r*.6,c,{emit:true,ymax:y+r*.2});p.ell(x-r*.3,y-r*.25,r*.35,r*.18,'#fff',{emit:true});}
  p.noise(.06,950+leg);
  const sp=p.done({ax:cx,ay:G+1,oc:'#120d0e'});sp.carryY=(G+1-(top+22))/U*HS;sp.topY=(G+1-(top-4))/U*HS;return sp;}
// ЕСКІЗ боса рівня 3 «Грибник»: тіло обросле грибами, на спині величезний гриб (v=0 звір, 1 згорблений велетень, 2 панцир-гриб)
function shroomBossSpr(v,atk){const W=220,H=200,G=196,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(1200+v*7);
  const SK=['#8a7a6a','#7d6e62','#6e6070'][v],DK='#2a2018',GL='#b07cf0';
  const smallShrooms=(x0,y0,rx,ry,n)=>{for(let i=0;i<n;i++){const a=R()*Math.PI*2,d=Math.sqrt(R()),x=x0+Math.cos(a)*rx*d,y=y0+Math.sin(a)*ry*d;if(!p.get(x|0,y|0)||y>y0+ry*.5)continue;
    const r=1.6+R()*3.2,c=R()<.5?'#9b5de5':R()<.5?'#c8b8a0':'#3fd0c0';p.cap(x,y,x+(R()-.5)*2,y-r*1.3,.8,.7,'#d8d0bc');p.ell(x,y-r*1.4,r,r*.55,c,{emit:c!=='#c8b8a0',ymax:y-r*1.2});p.ell(x-r*.3,y-r*1.6,r*.3,r*.14,'#fff',{emit:true});}};
  const bigCap=(bx,by,sx,sy,rx,ry)=>{p.cap(bx,by,sx,sy,9,6,'#d4c8ae',{amb:.02});for(let i=0;i<4;i++)p.cap(bx-6+i*4,by,bx-14+i*7,by+8,1.4,.8,'#cfc3a8');
    p.ell(sx,sy+ry*.35,rx*.92,ry*.45,'#5a2a6a',{emit:true});for(let i=-6;i<=6;i++)p.line(sx+i*rx/7.5,sy+ry*.15,sx+i*rx/9,sy+ry*.7,GL,.6,.6);
    p.ell(sx,sy,rx,ry,'#7a2c3a',{amb:.06,ymax:sy+ry*.25});p.ell(sx-rx*.25,sy-ry*.4,rx*.45,ry*.35,'#9a3a48',{ymax:sy+ry*.1});
    for(let i=0;i<9;i++){const a=R()*Math.PI,d=R()*.8;const x=sx+Math.cos(a)*rx*d,y=sy-Math.sin(a)*ry*d*.9;p.ell(x,y,1.6+R()*2.4,1.1+R()*1.4,'#efe4cc');}
    for(let i=0;i<5;i++){const x=sx-rx*.8+R()*rx*1.6;p.cap(x,sy+ry*.6,x+(R()-.5)*2,sy+ry*.6+4+R()*8,.7,.3,GL,{emit:true});}};
  let ax,ay;
  if(v===0){// звір на чотирьох
    const cx=96,cy=G-46;for(const[x,d]of[[60,-.3],[118,-.3],[70,0],[130,0]]){p.dim=d;p.cap(x,cy+6,x-4,G-14,9,7,SK);p.cap(x-4,G-14,x+2,G-2,6,5,tone(SK,-.08));p.ell(x+4,G-2,7,3,DK);p.dim=0;}
    p.ell(cx,cy,56,30,SK,{amb:.03});p.ell(cx+12,cy+12,40,18,tone(SK,.1),{amb:.02});
    const hx=cx+62,hy=cy+6;p.ell(hx,hy,20,15,SK);p.poly([[hx+4,hy+6],[hx+30,hy+(atk?16:8)],[hx+4,hy+16]],'#3a0a10',{emit:true});for(let i=0;i<6;i++)p.poly([[hx+6+i*4,hy+7],[hx+8+i*4,hy+7],[hx+7+i*4,hy+11]],'#ece6d0',{emit:true});
    for(const[ex,ey]of[[hx+6,hy-4],[hx+12,hy-2]])p.ell(ex,ey,1.8,1.6,'#ffcf4a',{emit:true});
    smallShrooms(cx,cy-6,52,26,40);smallShrooms(hx,hy-6,16,10,8);bigCap(cx-12,cy-22,cx-22,cy-86,50,22);ax=cx;}
  else if(v===1){// згорблений велетень (колишня людина)
    const cx=100;for(const[x,d]of[[88,-.3],[108,0]]){p.dim=d;p.cap(x,G-60,x-6,G-30,10,8,'#3a3530');p.cap(x-6,G-30,x,G-4,8,7,'#332e2a');p.ell(x+4,G-3,9,4,DK);p.dim=0;}
    p.ell(cx+4,G-80,38,30,SK,{amb:.03});p.ell(cx-6,G-96,34,24,SK);
    p.box(cx-26,G-90,50,3,'#4a3c2c',{bev:0});p.box(cx-6,G-92,8,7,'#9a8a50',{bev:1});// рештки ременя з пряжкою
    const hx=cx+48,hy=G-74;p.cap(cx+30,G-86,hx-4,hy-2,8,7,tone(SK,-.08));p.ell(hx,hy,12,10,tone(SK,-.12),{amb:.04});p.ell(hx+5,hy-2,2.4,2.2,'#ffcf4a',{emit:true});p.dot(hx+5,hy-2,'#120404');p.ell(hx+4,hy+6,6,atk?5:2.6,'#3a0a10',{emit:true});for(let i=0;i<4;i++)p.poly([[hx+i*2.4,hy+4.5],[hx+1.4+i*2.4,hy+4.5],[hx+.7+i*2.4,hy+7]],'#ece6d0',{emit:true});smallShrooms(hx-2,hy-6,11,8,10);
    for(const[d,sh]of[[-.3,-6],[0,8]]){p.dim=d;const sx=cx+18+sh,sy=G-100,ex=sx+18+(atk?14:0),ey=G-62-(atk?14:0),hx2=ex+10+(atk?20:0),hy2=atk?G-90:G-8;
      p.cap(sx,sy,ex,ey,9,7,SK);p.cap(ex,ey,hx2,hy2,7,5,tone(SK,.05));for(let k=-1;k<=1;k++)p.cap(hx2,hy2,hx2+7,hy2+k*3+(atk?-2:3),2,.8,'#e8e0c8');p.dim=0;}
    smallShrooms(cx,G-86,40,30,46);bigCap(cx-12,G-112,cx-30,G-160,46,20);ax=cx;}
  else{// панцир: величезний гриб, під ним ноги-коріння
    const cx=104,cy=G-40;for(let i=0;i<8;i++){const x=cx-46+i*13,d=i%2?-.3:0;p.dim=d;const kx=x+(i<4?-10:10),ky=G-30;p.cap(x,cy,kx,ky,5,4,SK);p.cap(kx,ky,kx+(i<4?-4:4),G-1,4,1.5,tone(SK,-.1));p.dim=0;}
    p.ell(cx,cy,48,22,SK);for(let i=0;i<7;i++)p.cap(cx+30+i*2,cy+6,cx+48+i*3+(atk?10:0),cy+18+Math.sin(i)*6,2,.8,'#b0505a');
    p.ell(cx+40,cy+4,12,8,'#3a0a10',{emit:true});for(const[ex,ey]of[[cx+30,cy-6],[cx+36,cy-8],[cx+42,cy-5]])p.ell(ex,ey,1.6,1.5,'#ffcf4a',{emit:true});
    smallShrooms(cx,cy+4,46,18,24);bigCap(cx-4,cy-14,cx-8,cy-54,82,34);smallShrooms(cx-8,cy-62,70,22,18);ax=cx;}
  p.noise(.1,1200+v);p.vgrad(G-120,G,-.3);
  return p.done({ax,ay:G+1,white:true,rimA:.24});}
// БОС рівня 3 «Грибник» — колишній командир Зарічної Петро: згорблений велетень у рештках кітеля, на спині — гриб-панцир із корінням
function boss3Spr(leg,atk){const W=240,H=220,G=216,p=new Pn(W,H,HS*PIXK);p.f=HS;p.pop=1;const R=rng(1300);
  const SK='#7a6c62',UN='#3e4a3a',GL='#b07cf0',DK='#221a14';
  const ph=leg>0?(leg-1)/6*Math.PI*2:0,bob=leg>0?Math.round(1-Math.cos(ph*2))*1.5:0,cx=104;
  const shrooms=(x0,y0,rx,ry,n)=>{for(let i=0;i<n;i++){const a=R()*Math.PI*2,d=Math.sqrt(R()),x=x0+Math.cos(a)*rx*d,y=y0+Math.sin(a)*ry*d;if(!p.get(x|0,y|0))continue;
    const r=1.6+R()*3,c=R()<.5?'#9b5de5':R()<.5?'#c8b8a0':'#3fd0c0';p.cap(x,y,x+(R()-.5)*2,y-r*1.3,.8,.7,'#d8d0bc');p.ell(x,y-r*1.4,r,r*.55,c,{emit:c!=='#c8b8a0',ymax:y-r*1.2});p.ell(x-r*.3,y-r*1.6,r*.3,r*.14,'#fff',{emit:true});}};
  // ноги в рештках галіфе
  for(const[k,d]of[[0,-.3],[Math.PI,0]]){p.dim=d;const sw=leg>0?Math.sin(ph+k)*12:(k?5:-5),lift=leg>0?Math.max(0,Math.cos(ph+k))*6:0;
    const hx=cx-6+(k?8:0),kx=hx+sw*.5+4,ky=G-34-lift*.5,fx=hx+sw,fy=G-3-lift;p.cap(hx,G-64+bob,kx,ky,11,9,'#3a3a2e');p.cap(kx,ky,fx,fy,9,7,SK);p.ell(fx+5,fy+1,10,4,DK);
    for(let i=0;i<3;i++)p.cap(fx+10,fy+1,fx+16,fy+i*1.5,1.4,.6,'#e8e0c8');p.dim=0;}
  const ty=G-92+bob;
  // тулуб, кітель і ремінь
  p.ell(cx,ty,40,32,SK,{amb:.03});p.ell(cx-8,ty-16,36,26,SK);
  p.poly([[cx-30,ty-10],[cx+28,ty-14],[cx+34,ty+20],[cx-34,ty+22]],UN,{n:[-.2,-.2,1]});
  for(let i=0;i<9;i++)p.ell(cx-28+R()*60,ty-6+R()*26,3+R()*5,2+R()*4,SK);
  p.box(cx-34,ty+14,68,4,'#2a2018',{bev:0});p.box(cx-4,ty+13,8,6,'#b89a40',{bev:1});
  p.box(cx+18,ty-18,14,4,'#8a7a30',{bev:1});for(let i=0;i<3;i++)p.px(cx+20+i*4,ty-16,'#e0c860');// погон
  for(const y of[ty-4,ty+4])p.ell(cx+26,y,1.2,1.2,'#b89a40');
  // руки до землі
  for(const[k,d,sh]of[[Math.PI,-.3,-6],[0,0,10]]){p.dim=d;const sx=cx+22+sh,sy=ty-14,swing=leg>0?Math.sin(ph+k)*10:0,ex=sx+16+swing*.4+(atk?16:0),ey=G-70-(atk?22:0),hx=ex+8+swing+(atk?26:0),hy=atk?G-110:G-6;
    p.cap(sx,sy,ex,ey,9,7,SK);p.cap(ex,ey,hx,hy,7,5,tone(SK,.05));if(!atk)p.cap(sx+2,sy,ex,ey,6,5,UN);
    for(let j=-1;j<=1;j++)p.cap(hx,hy,hx+8,hy+j*3+(atk?-3:3),2,.8,'#e8e0c8');p.dim=0;}
  shrooms(cx-4,ty-4,40,30,40);
  // голова з рештками кашкета і пащею зі щупальцями
  const hx=cx+54,hy=ty-2+(atk?-6:0);p.cap(cx+30,ty-8,hx-4,hy-2,10,9,tone(SK,-.08));p.ell(hx,hy,15,13,tone(SK,-.12),{amb:.04});
  for(let i=0;i<6;i++)p.cap(hx-10+i*3,hy-10,hx-12+i*3.2,hy-14-(i%2)*2,1,.5,'#9a968a');
  p.ell(hx+6,hy-1,2.4,2.2,'#ffcf4a',{emit:true});p.dot(hx+6,hy-1,'#120404');
  p.ell(hx+7,hy+6,6,atk?5:3,'#3a0a10',{emit:true});for(let i=0;i<5;i++)p.cap(hx+8,hy+7,hx+16+i*2+(atk?8:0),hy+10+i*2.4+Math.sin(ph+i)*2,1.6,.6,'#b0505a');
  shrooms(hx-6,hy+2,9,7,5);
  // гриб-панцир на спині з корінням
  const capX=cx-12,capY=ty-62,rx=78,ry=30;p.cap(cx-14,ty-22,capX,capY+18,12,9,'#d4c8ae',{amb:.02});
  p.ell(capX,capY+ry*.35,rx*.94,ry*.46,'#4a2258',{emit:true});for(let i=-8;i<=8;i++)p.line(capX+i*rx/9,capY+ry*.12,capX+i*rx/11,capY+ry*.72,GL,.6,.6);
  p.ell(capX,capY,rx,ry,'#7a2c3a',{amb:.06,ymax:capY+ry*.25});p.ell(capX-rx*.25,capY-ry*.4,rx*.45,ry*.35,'#9a3a48',{ymax:capY+ry*.1});
  for(let i=0;i<12;i++){const a=R()*Math.PI,d=R()*.85;p.ell(capX+Math.cos(a)*rx*d,capY-Math.sin(a)*ry*d*.9,1.6+R()*2.6,1.1+R()*1.4,'#efe4cc');}
  for(let i=0;i<7;i++){const x=capX-rx*.85+i*rx*.28,sw=Math.sin(ph+i*1.3)*4,len=18+R()*22;p.cap(x,capY+ry*.6,x+sw,capY+ry*.6+len,2.2,1,'#5a4a3e');p.cap(x+sw,capY+ry*.6+len,x+sw*1.5,capY+ry*.6+len+5,1,.4,GL,{emit:true});}
  shrooms(capX,capY-10,rx*.8,ry*.6,16);
  p.noise(.1,1300+leg);p.vgrad(G-130,G,-.3);
  const sp=p.done({ax:cx,ay:G+1,white:true,rimA:.24});sp.eyes=[[(hx+6-cx)/U*HS,(G+1-(hy-1))/U*HS]];sp.eyeR=2/U*HS;return sp;}
// труп командира Петра: кітель, кашкет поруч, з грудей проросли гриби
function cmdrCorpseSpr(){const p=new Pn(76,24),R=rng(1400);
  p.ell(38,20,28,3.4,'#2a0a0a',{emit:true});p.cap(16,15,52,15,5.6,5,'#3e4a3a');p.box(30,11,4,8,'#2a2018',{bev:0});p.box(30.6,13,2.8,3,'#b89a40',{bev:0});
  p.box(18,10.6,8,2,'#8a7a30',{bev:0});p.ell(11,13.6,5,4.4,'#b8a490');p.ell(10,11.4,5,2.6,'#8a8a80');p.ell(12,13,.8,.8,'#1a1210');
  p.cap(52,15,66,17,3.6,3,'#3a3a2e');p.cap(52,16,64,20,3.4,2.8,'#34342a');p.ell(69,17,3,2,DKc());p.ell(68,21,3,2,DKc());
  p.ell(4,19,5,2,'#2e3828');p.box(0,18,9,1.4,'#8e2323',{bev:0});
  for(let i=0;i<6;i++){const x=22+R()*24,y=10+R()*3,r=1.4+R()*2,c=i%2?'#9b5de5':'#3fd0c0';p.cap(x,y,x,y-r*1.3,.6,.5,'#d8d0bc');p.ell(x,y-r*1.4,r,r*.55,c,{emit:true,ymax:y-r*1.2});}
  return p.done({ay:22});}
function DKc(){return '#1e1a17';}
// кістяк на підлозі
function skelSpr(v){const p=new Pn(48,16),R=rng(800+v),B='#d9d2bc',BD='#9a927c';
  p.ell(8,9,4,3.4,B);p.dot(7,8.4,'#1a1410');p.dot(9.4,8.6,'#1a1410');p.box(6,11,5,1.4,BD,{bev:0});
  p.line(12,10,30,11,B,1,1.4);for(let i=0;i<5;i++)p.line(15+i*3,8,16+i*3,13,BD,1,.9);
  p.ell(32,11,3,2,B);p.line(34,11,42,9+R()*4,B,1,1.2);p.line(34,12,44,13,B,1,1.2);p.line(14,10,18,4+R()*3,B,1,1.1);p.line(14,11,20,15,B,1,1.1);
  return p.done({ay:15,outline:false});}
// загиблий оборонець: тіло в бушлаті, калюжа крові, кинута гвинтівка
function corpseSpr(v){const p=new Pn(60,18),R=rng(820+v),C=v%2?'#3e4a3a':'#4a3e34';
  p.ell(30,15,22,3,'#2a0a0a',{emit:true});
  p.cap(14,11,40,11,4.4,4,C);p.ell(10,10,4,3.6,'#a88a74');p.ell(9,8.6,4,2.4,'#2a2622');
  p.cap(40,11,52,13,2.8,2.2,'#3a3530');p.cap(40,12,50,15,2.6,2,'#34302c');p.ell(54,13,2.4,1.6,'#1e1a17');
  p.cap(22,10,18,15,2,1.6,C);p.ell(17,15.4,1.6,1.2,'#a88a74');
  if(v%2)p.line(24,16,46,15,'#2a2d31',1,1.4);
  return p.done({ay:17});}
// павутиння в кутку (sx — дзеркально)
function webSpr(v){const p=new Pn(40,40),R=rng(840+v);
  const rays=[];for(let i=0;i<6;i++){const a=i/5*Math.PI/2;rays.push(a);p.line(0,0,Math.cos(a)*38,Math.sin(a)*38,'#e8e8f0',.5,.6);}
  for(let r=6;r<38;r+=5+R()*2){let px=0,py=r;for(let i=1;i<rays.length;i++){const a=rays[i],x=Math.cos(a)*r*(.95+R()*.1),y=Math.sin(a)*r*(.95+R()*.1);p.line(px||r,py===r?0:py,x,y,'#e8e8f0',.38,.5);px=x;py=y;}}
  return p.done({ax:0,ay:0,outline:false,rim:false});}
/* ======================= ПРЕДМЕТЫ ======================= */
function icoMush(big){const p=new Pn(16,16);const k=big?1:1;
  p.cap(8,14,8,8,1.6,1.4,'#e7e2d6');p.ell(8,7.2,6,3.6,'#21b8a6',{ymax:8});p.ell(8,8,5.2,1,'#0e6b62',{emit:true});
  p.px(6,5,'#d6fff8');p.px(10,6,'#9ff3e6');p.px(7,4,'#d6fff8');return p.done();}
function icoGear(){const p=new Pn(16,16);for(let i=0;i<8;i++){const a=i/8*6.283;p.rpoly(8,8,a,[[4,-1.3],[7,-1.1],[7,1.1],[4,1.3]],'#8e959e');}
  p.ell(8,8,4.8,4.8,'#9aa1aa');p.ell(8,8,1.8,1.8,'#1e232b',{emit:true});return p.done();}
function icoJar(){const p=new Pn(16,16);p.box(4,4,8,10,'#2f5a4a',{bev:1});p.box(5,7,6,6,'#6ef0b0',{emit:true});p.px(6,8,'#e6fff0');p.box(4,2,8,2,'#8d939c',{bev:0});return p.done();}
// емблема ролі (кругла табличка над робочим місцем): колір обідка = колір ролі
function roleSign(k){const p=new Pn(36,36),rim={hammer:'#d9a521',pick:'#7fa23c',rifle:'#6b85a8',snipe:'#a9b4c4',flame:'#e0702a'}[k]||'#888';
  p.ell(18,18,16.5,16.5,'#16181c');p.ell(18,18,15.5,15.5,rim,{emit:true});p.ell(18,18,13,13,'#1d2024',{emit:true});
  p.box(16,0,4,3,'#3a3d42',{bev:0});
  if(k==='hammer'){hammer(p,9.5,26.5,-0.785,1.15);}
  else if(k==='pick'){pick(p,10,26,-0.785,1.08);p.ell(25,25,3.2,2,'#c8a06a',{emit:true});p.box(24.3,25.5,1.4,2.6,'#e8dcc0',{bev:0,emit:true});}
  else if(k==='rifle'){rifle(p,15,19,-0.35,.78);}
  else if(k==='snipe'){p.ell(18,18,8.5,8.5,'#cfd6df',{emit:true});p.ell(18,18,7,7,'#1d2024',{emit:true});p.box(17.3,7,1.4,22,'#cfd6df',{bev:0,emit:true});p.box(7,17.3,22,1.4,'#cfd6df',{bev:0,emit:true});p.box(16.8,16.8,2.4,2.4,'#ef4444',{bev:0,emit:true});}
  else if(k==='flame'){p.ell(18,21,7,9,'#c2410c',{emit:true});p.cap(18,18,19,7,5,1,'#ea580c',{emit:true});p.ell(18,23,4.5,5.5,'#f59e0b',{emit:true});p.ell(18,25,2.4,3,'#fde68a',{emit:true});}
  return p.done({rimA:.18});}
function tinyTool(k){const p=new Pn(20,28);if(k==='rifle')rifle(p,10,15,-1.5708);else if(k==='hammer')hammer(p,10,24,-1.5708);else pick(p,10,25,-1.5708);return p.done();}

/* ======================= ПОСТРОЙКИ ======================= */
const WOOD='#6b4424',WOOD2='#7d5230',METAL='#5c636c',METAL2='#7d858f',RUST='#7a4a2a',CONC='#6e6a62';
function planks(p,x,y,w,h,c,seed){const R=rng(seed);for(let i=0;i<w;i+=5){const ww=Math.min(5,w-i),hh=h-Math.floor(R()*4);
  p.box(x+i,y+(h-hh),ww,hh,tone(c,(R()-.5)*.18),{bev:1,n:.1,seed:seed+i});p.px(x+i+2,y+h-hh+2,'#3a3a3a');p.px(x+i+2,y+h-4,'#3a3a3a');}}
function rivets(p,x,y,w,step,c){for(let i=0;i<w;i+=step){p.px(x+i,y,tone(c,.35));p.px(x+i+1,y+1,tone(c,-.4));}}
function wallSpr(lv){
  if(lv===0){const p=new Pn(64,28);const R=rng(5);
    for(let i=0;i<9;i++)p.box(6+R()*44,10+R()*12,6+R()*8,4+R()*5,i%3?CONC:'#54504a',{bev:1,n:.15,seed:i});
    p.cap(12,22,40,20,1.5,1.5,'#4a3f2a');p.box(38,16,12,3,WOOD,{bev:1});return p.done({ay:27});}
  if(lv===1){// частокіл із загострених колод, перев'язаний мотузкою, з підпорою
    const p=new Pn(76,84),R=rng(31);
    p.rpoly(60,58,-.62,[[-26,-2.2],[26,-2.2],[26,2.2],[-26,2.2]],'#5a3a20',{noise:.12});
    for(let i=0;i<9;i++){const x=12+i*6.4,top=6+R()*6,c=tone('#6e4826',(R()-.5)*.2);
      p.cap(x,82,x,top+5,3.1,2.9,c);p.poly([[x-2.9,top+6],[x+2.9,top+6],[x+.3,top-1]],tone(c,.08),{n:[-.3,-.4,1]});p.dot(x+.2,top,'#d8c8a8');
      for(let k=0;k<6;k++)p.line(x-1.6+R()*3,top+10+R()*60,x-1.6+R()*3,top+14+R()*60,tone(c,-.3),.7,1);}
    for(const y of[30,62]){p.cap(8,y,68,y-1,2.2,2.2,'#7a5430');for(let x=12;x<68;x+=6.4){p.line(x-1.5,y-3,x+1.5,y+3,'#c8b080',1,1);p.line(x+1.5,y-3,x-1.5,y+3,'#a08858',1,1);}}
    p.box(4,78,68,6,'#4a4640',{bev:1,n:.2});
    p.noise(.06,9);return p.done({ay:83});}
  if(lv===2){// залізна барикада: двотаврові стояки, стос просмолених шпал на болтах, клепаний лист знизу з жовто-чорною смугою, двотавр-шапка і спіраль колючого дроту
    const p=new Pn(84,112),R=rng(22);
    const SL='#3a2a1e',ST='#5d636b';
    for(let r=0;r<7;r++){const y=24+r*11.5,c=tone(SL,(R()-.5)*.18);p.box(9,y,66,10.5,c,{bev:1,n:.16,seed:r+3});
      for(let k=0;k<5;k++)p.line(12+R()*58,y+2+R()*6,18+R()*58,y+2+R()*6,tone(c,-.35),.8,1);
      for(const bx of[20,42,64]){p.ell(bx,y+5.2,1.3,1.3,'#8a9098');p.dot(bx-.4,y+4.6,'#d0d4d8');}}
    p.box(8,82,68,28,ST,{bev:2,n:.07});p.box(8,82,68,5,'#d9a521',{bev:1});
    for(let i=0;i<9;i++)p.poly([[10+i*8,82],[14+i*8,82],[10.5+i*8,87],[6.5+i*8,87]],'#18181a',{noedge:true});
    rivets(p,11,92,62,9,ST);rivets(p,11,105,62,9,ST);
    for(let i=0;i<6;i++){const x=14+R()*56,y=90+R()*16;p.ell(x,y,2+R()*3,1.2+R()*1.5,'#7a3e1e',{amb:-.1,noise:.25});}
    for(const x of[4,73]){p.box(x,14,7,96,'#4e555e',{bev:1});p.box(x+2.2,14,2.6,96,'#363b42',{bev:0});p.box(x-1,104,9,6,'#3a3f46',{bev:1});}
    p.box(2,16,80,7,'#5a616a',{bev:1});p.box(2,19,80,1.5,'#3a3f46',{bev:0});
    for(let k=0;k<9;k++){const cx=7+k*8.6,cy=9;for(let a=0;a<6.28;a+=.12){const xx=cx+Math.cos(a)*4.6,yy=cy+Math.sin(a)*4;p.dot(xx,yy,a>3.3&&a<6?'#b8bec6':'#5b6168');}
      for(let t=0;t<4;t++){const a=t*1.6+k;p.line(cx+Math.cos(a)*4.6,cy+Math.sin(a)*4,cx+Math.cos(a)*6.2,cy+Math.sin(a)*5.4,'#d6dade',1,.6);}}
    p.noise(.05,4);return p.done({ay:111});}
  const p=new Pn(88,150);
  p.box(10,14,64,136,METAL,{bev:3,n:.06});
  for(let y=14;y<150;y+=22){p.box(10,y,64,3,tone(METAL,-.22),{bev:0});rivets(p,13,y+5,58,6,METAL);}
  p.box(10,118,64,10,'#c9a227',{bev:1});for(let i=10;i<74;i+=10)p.poly([[i,118],[i+5,118],[i+1,128],[i-4,128]],'#1c1c1c',{noedge:true});
  p.box(30,46,24,30,tone(METAL,-.1),{bev:2});p.box(34,52,16,4,'#1b1e22',{bev:0});p.box(34,60,16,4,'#1b1e22',{bev:0});
  for(let y=26;y<146;y+=14){p.rpoly(74,y,0,[[0,-1.6],[12,0],[0,1.6]],'#c4c8cc');}
  for(let k=0;k<9;k++){const cx=14+k*7,cy=9;for(let a=0;a<6.28;a+=.25)p.px(cx+Math.cos(a)*4.5,cy+Math.sin(a)*3.5,'#8a9098');p.px(cx+4,cy-3,'#c8ccd2');}
  p.box(36,4,12,10,'#3a3d42',{bev:1});p.box(38,5,8,4,'#fde68a',{emit:true});
  for(let i=0;i<8;i++){const x=14+i*8;p.cap(x,36+i*7%40,x+1,46+i*11%50,1,.6,RUST,{amb:-.1});}
  p.noise(.07,6);return p.done({ay:149});}
// генератор: 4 уровня; маховик, выхлоп и антенна анимируются в игре
// генератор: 4 рівні, з кожним рівнем конструкція помітно росте
// 1 — латаний дизель на рамі; 2 — радіаторна вежа, щит автоматики, другий вихлоп;
// 3 — турбінний кожух зверху, щогла з маяком, паропроводи й драбина; 4 — реакторний барабан і котушки з блискавками
function coreSpr(lv){const W=128,H=172,G=171,p=new Pn(W,H),R=rng(400+lv);
  const M='#4d5359',MD='#2b2f34',ML='#6b737c';
  // рама-полозок із жовто-чорною смугою
  p.box(0,G-8,90,8,'#33373c',{bev:2});p.box(0,G-8,90,2,'#c9a227',{bev:0});for(let i=0;i<90;i+=8)p.poly([[i,G-8],[i+4,G-8],[i+2,G-6],[i-2,G-6]],'#16161a',{noedge:true});
  p.ell(32,G-1,26,2.4,'#0e0d0c',{emit:true});
  // каністри
  for(let i=0;i<(lv>=2?3:2);i++){const x=2+i*9;p.box(x,G-20,8,12,i%2?'#7a2a1a':'#3f5a2a',{bev:1,n:.1});p.box(x+2,G-22,3,2,'#2a2a2a',{bev:0});}
  if(lv>=2){// радіаторна вежа ліворуч
    p.box(0,G-70,16,62,MD,{bev:2,n:.06});for(let y=G-66;y<G-12;y+=3)p.box(2,y,12,1.4,'#1a1d21',{bev:0});
    p.box(0,G-72,16,3,ML,{bev:1});p.ell(8,G-78,7,4,'#3a3f45');p.ell(8,G-79,5.5,2,'#15171a',{emit:true});
    for(let i=0;i<3;i++){const a=i*2.1;p.cap(8,G-79,8+Math.cos(a)*5,G-79+Math.sin(a)*1.6,.8,.5,'#8d939c');}
    p.box(3,G-60,4,3,'#b91c1c',{emit:true});p.box(9,G-60,4,3,'#16a34a',{emit:true});}
  // основний блок двигуна
  const bw=lv>=3?56:52;p.box(14,G-52,bw,44,M,{bev:2,n:.07});p.box(14,G-52,bw,3,ML,{bev:1});
  for(const y of[G-49,G-12])for(let x=17;x<14+bw-2;x+=6){p.dot(x,y,'#b8bfc8');p.dot(x+.6,y+.6,'#15171a');}
  for(let y=G-47;y<G-37;y+=3)p.box(16,y,bw-4,1.2,'#363b41',{bev:0});
  for(let i=0;i<7;i++){const x=18+R()*(bw-8);p.cap(x,G-50,x+.5,G-40+R()*8,.7,.4,RUST,{amb:-.12});}
  // маховик
  p.ell(40,G-25,14,14,ML);p.ell(40,G-25,12.8,12.8,'#26292e');p.ell(40,G-25,10.6,10.6,'#121417',{emit:true});
  for(let i=0;i<10;i++){const a=i/10*6.283;p.ell(40+Math.cos(a)*13.2,G-25+Math.sin(a)*13.2,.9,.9,'#5d646d');}
  // циліндри зверху
  const nc=lv>=2?4:3;for(let i=0;i<nc;i++){const x=16+i*(bw-4)/nc;p.box(x,G-62,(bw-4)/nc-2,10,'#5c636c',{bev:2});p.box(x+1,G-64,(bw-4)/nc-4,2,'#3a3f45',{bev:0});p.dot(x+2,G-59,'#c0c7d0');}
  // пульт праворуч
  const px0=14+bw;p.box(px0,G-56,22,48,MD,{bev:2,n:.05});p.box(px0,G-56,22,2,'#4a5058',{bev:0});
  p.ell(px0+6,G-48,4.3,4.3,'#8d939c');p.ell(px0+16,G-48,3.8,3.8,'#8d939c');p.ell(px0+6,G-48,3.5,3.5,'#e8e4d8',{emit:true});p.ell(px0+16,G-48,3,3,'#e8e4d8',{emit:true});
  p.line(px0+6,G-48,px0+8,G-50,'#b91c1c');p.line(px0+16,G-48,px0+14,G-50,'#1f2937');
  p.box(px0+3,G-40,16,6,'#0e1013',{bev:0,emit:true});p.box(px0+4,G-39,14,4,lv>=2?'#16a34a':'#7f1d1d',{emit:true});p.noise(.3,lv,px0+4,G-39,14,4);
  for(let i=0;i<3;i++){p.box(px0+3+i*5,G-30,3,6,'#55585e',{bev:1});p.box(px0+3.5+i*5,G-29,2,2,i===1?'#f5c542':'#9aa1aa',{bev:0,emit:true});}
  if(lv>=2){p.box(px0+3,G-21,16,8,'#1a1d21',{bev:1});for(let i=0;i<4;i++)p.box(px0+4+i*4,G-19,2,4,i<lv?'#22c55e':'#3a3f45',{emit:true});}
  // кабелі по підлозі
  p.cap(px0+20,G-12,px0+24,G-3,1.4,1.4,'#18181a');p.cap(px0+24,G-3,92,G-2,1.4,1.4,'#18181a');p.cap(px0+18,G-10,px0+10,G-2,1.1,1.1,'#7a2a1a');
  // вихлопні труби
  p.cap(24,G-62,24,G-92,2.8,2.3,'#3a3a3a');p.box(20,G-96,8,5,'#2a2a2a',{bev:1});
  if(lv>=2){p.cap(34,G-62,34,G-84,2.2,1.8,'#3a3a3a');p.box(31,G-87,6,4,'#2a2a2a',{bev:1});}
  // червоний аварійний ящик
  p.box(48,G-72,14,10,'#9b2a22',{bev:2});p.box(50,G-75,4,3,'#6b1e18',{bev:0});p.box(57,G-70,3,3,'#fde68a',{emit:true});
  if(lv>=3){// турбінний кожух, паропроводи, щогла з маяком, драбина
    p.cap(18,G-84,66,G-84,9,9,'#5a616a');p.box(18,G-93,48,2,'#7c848e',{bev:0});
    for(let x=24;x<64;x+=6){p.box(x,G-88,3,8,'#15171a',{bev:0,emit:true});p.box(x+.5,G-87,2,6,'#ff9a3a',{emit:true});}
    p.ell(66,G-84,4,9,'#3a3f45');p.ell(66,G-84,2,4,'#8d939c');
    p.cap(66,G-78,80,G-66,1.6,1.6,RUST);p.cap(80,G-66,80,G-56,1.6,1.6,RUST);p.cap(18,G-80,10,G-72,1.6,1.6,RUST);
    p.cap(86,G-56,86,G-122,1,1,'#6b7280');for(let y=G-118;y<G-58;y+=8)p.line(83,y,89,y+4,'#55585e');p.box(83,G-126,6,4,'#3a3d42',{bev:1});
    for(let y=G-50;y<G-10;y+=4)p.box(px0+21,y,4,1,'#8d939c',{bev:0});p.cap(px0+21,G-52,px0+21,G-8,.6,.6,'#6b7280');p.cap(px0+25,G-52,px0+25,G-8,.6,.6,'#6b7280');}
  if(lv>=4){// реакторний барабан і котушки з блискавками
    p.cap(20,G-110,64,G-110,11,11,'#6b7480');p.box(20,G-121,44,2,'#9aa3ad',{bev:0});
    p.ell(42,G-110,7,7,'#2a2e33');p.ell(42,G-110,5.5,5.5,'#7ee8fa',{emit:true});p.ell(41,G-111,2,2,'#e6fdff',{emit:true});
    for(let x=24;x<64;x+=8)p.box(x,G-116,2,12,'#3a3f45',{bev:0});
    for(const cx of[22,62]){p.cap(cx,G-121,cx,G-138,2.2,1.6,'#8d6a3a');for(let y=G-136;y<G-122;y+=2)p.box(cx-2.6,y,5.2,1,'#c08a3a',{bev:0});p.ell(cx,G-141,4,3,'#9aa3ad');p.ell(cx,G-141,2,1.5,'#e6fdff',{emit:true});}
    let x=26,y=G-141;for(let i=0;i<8;i++){const nx=26+(i+1)*4.5,ny=G-141+(R()-.5)*7;p.line(x,y,nx,ny,'#a5f3fc',1,.9);x=nx;y=ny;}
    p.cap(64,G-104,74,G-80,2,2,RUST);p.cap(20,G-104,12,G-82,2,2,RUST);
    for(let i=0;i<6;i++)p.poly([[18+i*8,G-99],[22+i*8,G-99],[20+i*8,G-96],[16+i*8,G-96]],i%2?'#16161a':'#c9a227',{noedge:true});}
  // бочка-костер (x центру = 107 — точка прив'язки)
  p.box(92,G-30,30,30,'#5a3b24',{bev:2,n:.12});for(let i=0;i<5;i++)p.cap(95+i*6,G-27,95.5+i*6,G-14-(i*5)%9,.8,.5,'#3a2010',{amb:-.1});p.noise(.18,77,92,G-30,30,30);p.box(92,G-22,30,3,'#3a2516',{bev:0});p.box(92,G-10,30,3,'#3a2516',{bev:0});
  p.box(92,G-30,30,3,'#2a1a10',{bev:0});for(let i=0;i<4;i++)p.ell(98+i*6,G-31,2.5,1.5,'#ff8a2a',{emit:true});
  p.noise(.04,lv+3);
  const s=p.done({ax:107,ay:G+1});s.fly=[(40-107)/U,25/U,10.6/U];s.exh=lv>=3?[(30-107)/U,(lv>=4?150:94)/U]:[(24-107)/U,96/U];s.ant=lv>=3?[(86-107)/U,126/U]:null;return s;}
function spotSpr(){const p=new Pn(104,44);for(const x of[8,94]){p.box(x,8,4,36,WOOD,{bev:1});p.poly([[x,8],[x+4,8],[x+2,3]],WOOD);}
  for(let x=12;x<94;x+=6)p.box(x,14,6,3,(x/6|0)%2?'#e8e4d8':'#b3261e',{bev:0});
  p.box(38,22,28,16,'#8a6a42',{bev:1,n:.15});p.box(50,38,4,6,WOOD,{bev:0});hammer(p,46,34,-.9,.8);
  for(let i=0;i<5;i++)p.box(16+i*16,40,10,4,'#6e6a62',{bev:1,n:.2});return p.done({ay:44});}
function barracksSpr(lv){const p=new Pn(112,104),R=rng(61);
  p.poly([[0,22],[112,8],[112,16],[0,30]],'#6a6e72',{noise:.15});for(let x=4;x<112;x+=8)p.line(x,22-x/8,x,30-x/8,'#4a4e52');
  p.box(4,28,104,76,'#3a2c22',{bev:2,n:.1});
  planks(p,4,28,10,76,'#5a3e28',3);planks(p,98,24,10,80,'#5a3e28',4);
  p.box(14,34,84,70,'#1a1512',{bev:0,emit:true});
  for(const y of[58,90]){p.box(18,y,76,6,'#6b4424',{bev:1});p.box(20,y-5,72,5,R()<.5?'#6a3b3b':'#4a5a3a',{bev:1,n:.2});p.ell(26,y-5,5,3,'#cfc6b0');}
  p.box(18,40,3,64,'#4a3220',{bev:0});p.box(91,40,3,64,'#4a3220',{bev:0});
  p.cap(56,34,56,42,.5,.5,'#222');p.ell(56,44,2.5,2.5,'#fff3c4',{emit:true});
  p.line(14,36,98,38,'#8a8070');p.box(30,37,6,8,'#7a6a90',{bev:0});p.box(64,38,5,7,'#9a8a60',{bev:0});
  p.box(80,96,8,8,'#2a221b',{bev:1});p.box(70,98,8,6,'#2a221b',{bev:1});
  if(lv>=2){// їдальня: пічка-буржуйка з казаном і трубою
    p.box(74,74,16,14,'#2a2c30',{bev:1});p.box(76,80,12,6,'#120a06',{bev:0,emit:true});p.box(77,81,10,4,'#e8641c',{emit:true});p.noise(.4,5,77,81,10,4);
    p.cap(82,74,82,40,1.6,1.6,'#3a3d42');p.cap(82,40,98,36,1.6,1.6,'#3a3d42');p.ell(82,71,6,3.5,'#4a4f55');p.ell(82,69,5,1.4,'#c8b080',{emit:true});
    p.box(24,74,22,4,'#6b4424',{bev:1});p.box(26,78,3,10,'#4a3220',{bev:0});p.box(41,78,3,10,'#4a3220',{bev:0});p.ell(30,73,3,1.4,'#8d939c');p.ell(39,73,3,1.4,'#8d939c');}
  if(lv>=3){// казарма: мішки з піском, стійка з броньовками, прапорець
    for(let i=0;i<5;i++)p.ell(10+i*9,100,6,3.4,'#8e8468');for(let i=0;i<4;i++)p.ell(14+i*9,95,6,3.4,'#9a9070');
    p.box(96,40,10,40,'#3a3f45',{bev:1});for(let i=0;i<2;i++){p.ell(101,50+i*16,4,5,'#4c5a41');p.box(98,54+i*16,6,6,'#5a6849',{bev:1});}
    p.cap(106,8,106,30,.7,.7,'#5a5a5a');p.poly([[106,8],[100,11],[106,14]],'#b3261e');}
  return p.done({ay:104});}
// стійка з броньовими листами біля генератора (0–3 листи в запасі)
function plateRackSpr(n){const p=new Pn(40,56);p.box(4,50,32,6,'#3a3632',{bev:1});p.box(6,10,3,42,'#4a3220',{bev:1});p.box(31,10,3,42,'#4a3220',{bev:1});p.box(6,10,28,3,'#4a3220',{bev:1});
  for(let i=0;i<n;i++)p.rpoly(20,32,.12-i*.1,[[-11,-17],[11,-17],[11,17],[-11,17]],['#363c45','#3f4650','#48505b'][i],{noise:.14});
  for(let i=0;i<n;i++){const a=.12-i*.1;for(let k=0;k<3;k++){const dy=-8+k*8;p.line(20-9*Math.cos(a)-dy*Math.sin(a),32-9*Math.sin(a)+dy*Math.cos(a),20+9*Math.cos(a)-dy*Math.sin(a),32+9*Math.sin(a)+dy*Math.cos(a),'#262a30',1,.8);}p.ell(20+6*Math.cos(a),40+6*Math.sin(a),3,2,'#7a3e1e',{noise:.2});}
  for(let i=0;i<n;i++){const a=.12-i*.1;for(const[dx,dy]of[[-8,-14],[8,-14],[-8,14],[8,14]])p.ell(20+dx*Math.cos(a)-dy*Math.sin(a),32+dx*Math.sin(a)+dy*Math.cos(a),.9,.9,'#646b74');}
  if(!n){p.box(10,44,20,6,'#2a2c30',{bev:1});}
  return p.done({ay:56});}
// грибна ферма: ящики з ґрунтом, гриби світяться; рів. 2 — УФ-лампи й бочка з водою
function farmSpr(lv){const p=new Pn(120,90),R=rng(91+lv);
  p.box(6,84,108,6,'#3a3632',{bev:1});
  for(const y of[50,74]){p.box(8,y,104,10,'#5a3e28',{bev:1,n:.12,seed:y});p.box(10,y+1,100,4,'#2a1e14',{bev:0});
    for(let i=0;i<9;i++){const x=16+i*11+R()*4,h=4+R()*6;p.cap(x,y+1,x,y+1-h,1,.8,'#e7e2d6');p.ell(x,y+1-h,3+R()*1.5,2.2,i%3?'#1fb3a1':'#2dd4bf',{ymax:y+1-h+1});}}
  for(const x of[10,108])p.box(x,40,4,50,'#4a3220',{bev:1});p.box(8,60,104,3,'#4a3220',{bev:1});
  p.box(6,36,108,5,'#55585e',{bev:1});
  if(lv>=2){for(let i=0;i<3;i++){const x=24+i*34;p.box(x,41,18,3,'#2a2c31',{bev:0});p.box(x+1,44,16,1.6,'#c084fc',{emit:true});}
    p.box(92,62,14,12,'#2f4a5a',{bev:1,n:.08});p.box(92,62,14,2,'#4a6a7a',{bev:0});p.cap(99,62,99,44,.6,.6,'#6b7280');}
  else{p.cap(60,36,60,28,.5,.5,'#222');p.box(56,28,8,3,'#3a3a3a',{bev:0});p.box(57,31,6,1.5,'#fff3c4',{emit:true});}
  return p.done({ay:90});}
// завал у тунелі: бетонні плити, ящики, перевернута вагонетка; 0 розібраний, 1 наполовину, 2 повний
function cacheSpr(st){const W=150,H=70,p=new Pn(W,H),R=rng(120+st);
  const n=[4,14,26][st];
  for(let i=0;i<n;i++){const x=20+R()*110,y=58-R()*(st*12),r=5+R()*8;p.ell(x,y,r,r*.65,R()<.5?'#2c2824':'#38322b',{amb:-.08});}
  for(let i=0;i<n*.6;i++){const x=24+R()*100,y=54-R()*st*13;p.rpoly(x,y,(R()-.5)*1.4,[[-7,-3],[8,-4],[8,3],[-6,4]],R()<.5?'#5e5a54':'#4c4842',{noise:.15});}
  if(st>=1){p.rpoly(48,46-st*4,-.35,[[-18,-6],[18,-6],[14,6],[-14,6]],'#5a4a3a',{noise:.15});p.ell(36,54-st*3,4,4,'#2a2a2e');p.ell(58,46-st*3,4,4,'#2a2a2e');
    for(let i=0;i<3;i++)p.cap(80+i*8,50,86+i*10,30-st*6+i*3,.7,.7,'#6a3a22');}
  if(st>=2){p.box(92,36,16,14,'#7a5a33',{bev:1,n:.15});p.box(92,36,16,2,'#5a3e20',{bev:0});p.box(108,42,12,10,'#55585e',{bev:1});
    p.box(70,22,22,8,'#6a6560',{bev:1,n:.1});p.ell(100,34,3,1.5,'#2dd4bf',{emit:true});p.ell(112,40,2,2,'#9aa1aa');}
  for(let i=0;i<40;i++)p.ell(6+R()*138,64+R()*4,.8+R()*1.6,.6,R()<.5?'#3f6e2a':'#2d5220');
  return p.done({ay:H-2,oc:'#060505'});}
function labSpr(){const p=new Pn(104,92),R=rng(71);
  p.box(4,10,96,6,'#5a3e28',{bev:1,n:.12});
  for(let i=0;i<7;i++){const x=8+i*13;p.box(x,0,8,10,'#3a6b5a',{bev:1});p.box(x+1,3+i%3,6,7-i%3,i%2?'#6ef0b0':'#7ee8fa',{emit:true});p.box(x,0,8,2,'#8d939c',{bev:0});}
  p.box(4,46,96,8,'#6b4424',{bev:1,n:.12});p.box(8,54,6,38,'#4a2f15',{bev:1});p.box(90,54,6,38,'#4a2f15',{bev:1});p.box(10,74,84,4,'#4a2f15',{bev:1});
  p.cap(22,46,22,30,1.2,1.2,'#9ab8b0');p.ell(22,26,6,6,'#3a6b5a');p.ell(22,27,4.5,4,'#4ade80',{emit:true});p.px(20,24,'#e6fff0');
  p.cap(28,26,44,34,.8,.8,'#9ab8b0');p.box(42,34,8,12,'#3a6b5a',{bev:1});p.box(43,38,6,8,'#22c55e',{emit:true});
  p.box(58,30,5,16,'#2a2c31',{bev:1});p.box(56,42,12,4,'#2a2c31',{bev:1});p.cap(60,30,64,24,1.5,1.2,'#3a3d44');
  p.box(72,38,20,8,'#e2d9bd',{bev:1,n:.1});p.line(74,40,88,40,'#555');p.line(74,42,84,42,'#555');
  for(let i=0;i<3;i++){p.cap(78+i*6,72,78+i*6,66,1,1,'#e7e2d6');p.ell(78+i*6,65,2.8,1.8,'#1fb3a1',{ymax:66});}
  p.box(18,80,14,12,'#2a6b8a',{bev:1});return p.done({ay:92});}
function depotSpr(full){const W=192,H=140,p=new Pn(W,H),R=rng(full?81:82);
  p.box(0,0,W,H,'#3b3732',{bev:3,n:.1});
  p.box(14,26,164,114,'#18130f',{bev:0,emit:true});
  for(let y=26;y<140;y+=8)for(let x=14;x<178;x+=16){const o=((y-26)/8%2)*8;p.box(x+o,y,15,7,tone('#4a2c22',(R()-.5)*.25),{bev:1,emit:false,amb:-.18});}
  p.tint('#0c0908',.45,14,26,164,114);
  p.box(14,26,164,10,'#2a2622',{bev:1});for(let x=24;x<178;x+=36)p.box(x,26,6,16,'#3a3632',{bev:1});
  // ржавая штора сверху
  for(let x=10;x<182;x++)for(let y=0;y<26;y++)p.px(x,y,p.lit('#6a4a32',x,y,0,Math.sin(y*1.1)*.8,.6));
  p.noise(.2,9,10,0,172,26);p.box(10,24,172,3,'#2a1a10',{bev:0});
  // вагонетка на рельсах
  p.box(18,132,74,3,'#6d727a',{bev:0});p.poly([[22,104],[76,104],[70,126],[28,126]],'#5a4a3a',{noise:.15});p.box(22,104,54,3,'#7a6a5a',{bev:0});
  p.ell(34,128,5,5,'#2a2a2e');p.ell(64,128,5,5,'#2a2a2e');
  // полки и ящики
  for(const y of[60,92]){p.box(112,y,60,4,'#5a3e28',{bev:1});}
  p.box(116,46,14,14,'#7a5a33',{bev:1,n:.15});p.box(134,50,10,10,'#55585e',{bev:1});p.box(150,44,16,16,'#6b4426',{bev:1,n:.15});
  p.box(118,78,12,14,'#3f4650',{bev:1});p.box(136,80,22,12,'#7a5a33',{bev:1,n:.15});
  p.box(160,112,14,28,'#2f4a3a',{bev:2});p.box(160,118,14,2,'#1c2c22',{bev:0});p.box(144,116,14,24,'#5a2a1a',{bev:2});
  p.box(96,100,10,40,'#4a2f15',{bev:1});p.box(90,98,22,4,'#6b4424',{bev:1});p.box(100,92,6,6,'#55585e',{bev:1});
  // лампа
  p.cap(96,36,96,48,.5,.5,'#222');p.box(92,48,8,4,'#3a3a3a',{bev:0});p.box(93,52,6,2,full?'#fff3c4':'#3a3a3a',{emit:true});
  if(full){p.box(118,62,10,10,'#2a5a4a',{bev:1});p.ell(123,64,3,1.6,'#2dd4bf',{emit:true});p.ell(141,86,3.5,3.5,'#9aa1aa');p.ell(141,86,1.2,1.2,'#1e232b',{emit:true});
    p.ell(48,104,8,3,'#2dd4bf',{emit:true,ymax:104});}
  for(let k=0;k<60;k++)p.px(14+R()*164,134+R()*6,R()<.5?'#3f6e2a':'#5a8a36');
  for(let y=0;y<140;y++)for(let x=0;x<14;x++){p.px(x,y,'#000',.15);p.px(W-1-x,y,'#000',.15);}
  return p.done({ay:140});}
function cartSpr(steel){const p=new Pn(176,60);
  p.box(8,34,160,8,'#3d4248',{bev:2,n:.06});rivets(p,12,37,152,8,METAL);p.box(8,34,160,2,'#5c636c',{bev:0});
  for(const x of[36,140])p.box(x-7,40,14,6,'#2a2d31',{bev:1});
  if(steel){p.box(8,28,160,6,'#474c52',{bev:1,n:.06});rivets(p,12,31,152,8,METAL);p.box(8,28,160,1,'#5c636c',{bev:0});}
  else for(let x=8;x<168;x+=10)p.box(x,28,9.5,6,tone(WOOD,((x*7)%5-2)*.04),{bev:1,n:.12,seed:x});
  for(let x=14;x<62;x+=16)p.box(x,16,3,12,'#4a4f55',{bev:1});p.box(12,15,52,3,'#5c636c',{bev:1});
  if(!steel){p.box(18,18,16,10,'#7a5a33',{bev:1,n:.15});p.ell(46,24,8,5,'#8a7354');p.box(118,20,14,8,'#6b4426',{bev:1,n:.15});}
  p.cap(80,28,88,6,1.6,1.4,'#4b5056');p.cap(96,28,88,6,1.6,1.4,'#4b5056');p.box(83,18,10,2,'#3a3d42',{bev:0});p.ell(88,6,3,3,'#6b7280');
  p.cap(162,28,162,4,1,1,'#33373c');p.box(157,0,10,8,'#2a2a2e',{bev:1});p.box(159,2,6,4,'#ffe9a0',{emit:true});
  p.box(4,30,6,5,'#2a2a2e',{bev:1});p.box(3,31,2,3,'#fff3c4',{emit:true});
  const s=p.done({ax:88,ay:40});s.piv=(40-6)/U;return s;}
// бронепоїзд для фіналу: броньована кабіна поверх дрезини і причіпний вагон
function locoSpr(){const p=new Pn(216,104),A='#56603f',R=rng(77);
  p.box(10,44,188,52,A,{bev:3,n:.07});
  p.poly([[198,44],[206,52],[212,92],[198,96]],tone(A,-.08),{n:[.3,-.3,1]});
  p.poly([[196,96],[214,96],[208,104],[190,104]],'#2a2d31',{noedge:true});for(let i=0;i<4;i++)p.line(194+i*4,98,198+i*4,104,'#c9a227',1,1.2);
  p.box(10,44,188,4,tone(A,.18),{bev:0});p.box(10,88,188,8,'#2f3439',{bev:1});
  for(let y of[56,74])rivets(p,14,y,180,14,A);
  p.box(10,80,188,6,'#c9a227',{bev:1});for(let i=0;i<24;i++)p.poly([[12+i*8,80],[16+i*8,80],[13+i*8,86],[9+i*8,86]],'#18181a',{noedge:true});
  p.box(24,14,64,32,tone(A,.06),{bev:2,n:.06});p.box(24,14,64,3,tone(A,.22),{bev:0});rivets(p,28,40,56,6,A);
  for(const x of[32,52,72]){p.box(x,24,12,5,'#16181b',{bev:0});p.box(x+1,25,10,3,'#ffd27a',{emit:true});}
  p.box(150,26,10,18,'#33373c',{bev:1});p.box(147,22,16,5,'#2a2d31',{bev:1});
  p.box(196,52,12,12,'#2a2d31',{bev:1});p.ell(204,58,4.5,4.5,'#fff3c4',{emit:true});p.ell(204,58,2,2,'#ffffff',{emit:true});
  for(let i=0;i<7;i++){const x=20+R()*170,y=50+R()*30;p.ell(x,y,1.5+R()*2.5,1+R()*1.5,'#7a3e1e',{amb:-.1,noise:.2});}
  p.box(100,30,30,14,'#2f3439',{bev:1});p.box(104,33,22,3,'#1b1d20',{bev:0});
  p.noise(.05,7);return p.done({ax:108,ay:104});}
function wagonSpr(){const p=new Pn(200,84),A='#4e5839',R=rng(78);
  p.box(6,50,188,22,A,{bev:2,n:.07});rivets(p,10,60,180,13,A);p.box(6,50,188,3,tone(A,.18),{bev:0});
  p.box(6,72,188,6,'#2a2d31',{bev:1});for(const x of[40,160])p.box(x-9,76,18,6,'#26282c',{bev:1});
  for(let r=0;r<2;r++)for(let k=0;k<11;k++){const x=16+k*17+(r%2)*8,y=44-r*9;if(x>186)continue;p.ell(x,y,9,5.4,'#8a7d5e',{amb:.02});p.ell(x,y-1.8,7,2,tone('#8a7d5e',.12));p.line(x-6,y+.8,x+6,y+.8,'#5e5644',.6,1);}
  p.box(0,62,8,4,'#2a2d31',{bev:1});p.box(192,62,8,4,'#2a2d31',{bev:1});
  for(let i=0;i<5;i++){const x=16+R()*170,y=54+R()*14;p.ell(x,y,1.5+R()*2,1+R()*1.2,'#7a3e1e',{amb:-.1,noise:.2});}
  p.noise(.05,8);return p.done({ax:100,ay:84});}
function wheelSpr(){const p=new Pn(30,30);p.ell(15,15,13,13,'#2a2a2e');p.ell(15,15,10.5,10.5,'#3f3f46');
  for(let i=0;i<6;i++){const a=i/6*6.283;p.cap(15,15,15+Math.cos(a)*10,15+Math.sin(a)*10,1,1,'#6b7280');}
  p.ell(15,15,3.5,3.5,'#8d939c');p.ell(15,15,1.4,1.4,'#2a2a2e',{emit:true});return p.done();}
function turretSpr(rec,lv){lv=lv||1;const p=new Pn(72,76),M='#4b5563';
  // основа: рів.1 — тринога, рів.2 — мішки з піском
  if(lv>=2){for(let r=0;r<2;r++)for(let k=0;k<3;k++){const x=16+k*14+(r%2)*7,y=66-r*8;p.ell(x,y,7.6,4.8,'#8a7d5e',{amb:.02});p.ell(x,y-1.6,5.8,1.8,tone('#8a7d5e',.12));p.line(x-5,y+.6,x+5,y+.6,'#5e5644',.6,1);}}
  else{p.cap(34,48,18,74,1.6,1.6,METAL);p.cap(34,48,50,74,1.6,1.6,METAL);p.cap(34,46,34,74,2,2,tone(METAL,-.2));}
  p.ell(34,48,5,3,'#2f343a');
  // кожух кулемета з ребрами охолодження
  const bx=rec?-3:0;
  p.box(22,36,26,10,'#3a3f45',{bev:2,n:.08});for(let i=0;i<5;i++)p.box(25+i*4,36,1.2,10,'#2a2e33',{bev:0});
  p.box(46+bx,38,20,4,'#26282d',{bev:1});p.box(64+bx,37,4,6,'#1b1c20',{bev:1});
  if(lv>=2){p.box(46+bx,43,18,3,'#26282d',{bev:1});p.box(62+bx,42,4,5,'#1b1c20',{bev:1});}
  p.box(14,38,9,4,'#3a2a1a',{bev:1});p.cap(16,42,14,50,.9,.9,'#2a2e33');
  // щиток
  p.poly([[40,24],[46,22],[46,58],[40,56]],lv>=2?'#59616b':'#4f5660',{n:[-.4,-.2,1]});p.box(42,38,3,3,'#121316',{bev:0});
  for(const y of[27,52])p.ell(43,y,.9,.9,'#5d646d');
  // стрічка з набоями й ящик
  p.box(24,48,10,8,'#4a5a2a',{bev:1});p.box(25,49,8,1.5,'#6a7a3a',{bev:0});
  for(let i=0;i<5;i++)p.box(27+i*1.6,44+Math.sin(i)*1,1,3,'#d4a72c',{bev:0});
  if(lv>=2){p.box(8,56,14,10,'#3d4a24',{bev:1});p.box(10,58,10,2,'#c9a227',{bev:0});p.box(28,28,6,8,'#2a2e33',{bev:1});p.ell(31,31,1.6,1.6,'#7ee8fa',{emit:true});}
  return p.done({ay:75});}
function trapSpr(armed){const p=new Pn(40,16);p.box(4,11,32,4,'#4b4f55',{bev:1});
  if(armed){for(let i=0;i<5;i++)p.poly([[6+i*6,11],[11+i*6,11],[8.5+i*6,3]],'#cfd3d8',{n:[0,-.2,1]});p.box(17,8,6,3,'#2a2d32',{bev:0});}
  else{p.box(8,9,24,2,'#3a3d42',{bev:0});}
  return p.done({ay:15});}
function lampPost(){const p=new Pn(24,168);p.cap(12,8,12,168,2.4,2.8,'#33373c');p.box(4,4,16,8,'#3a3a3f',{bev:1});p.box(6,12,12,3,'#fff3c4',{emit:true});
  p.box(8,150,8,18,'#2a2d31',{bev:1});return p.done({ay:168});}
function benchSpr(){const p=new Pn(96,48);p.box(4,20,88,7,'#7c4a22',{bev:1,n:.12});p.box(8,27,7,21,'#5a3517',{bev:1});p.box(80,27,7,21,'#5a3517',{bev:1});
  p.box(10,38,76,4,'#5a3517',{bev:1});p.box(60,12,16,8,'#71717a',{bev:1});p.box(62,10,12,3,'#9aa1aa',{bev:1});p.box(20,14,12,6,'#3f3f46',{bev:1});
  p.box(40,15,8,5,'#a16207',{bev:1});p.box(84,4,3,16,'#71717a',{bev:0});return p.done({ay:48});}
function armorySpr(){const p=new Pn(80,96);p.box(6,4,68,92,'#2b3440',{bev:2,n:.06});
  p.box(10,8,28,84,'#38424f',{bev:2});p.box(42,8,28,84,'#38424f',{bev:2});
  for(let y=14;y<30;y+=4){p.box(14,y,20,1.5,'#1e2530',{bev:0});p.box(46,y,20,1.5,'#1e2530',{bev:0});}
  p.box(34,50,2,10,'#9ca3af',{bev:0});p.box(44,50,2,10,'#9ca3af',{bev:0});p.box(20,64,10,6,'#c9a227',{bev:1});
  p.box(6,4,68,4,'#4b5563',{bev:1});return p.done({ay:96});}
function shedSpr(){const p=new Pn(88,52);p.box(4,8,80,44,'#6b4520',{bev:2,n:.12});p.box(4,8,80,4,'#8a5a2b',{bev:1});
  p.box(4,30,80,3,'#4a2f15',{bev:0});p.box(40,8,4,44,'#4a2f15',{bev:0});p.box(8,12,3,38,'#4a2f15',{bev:0});p.box(77,12,3,38,'#4a2f15',{bev:0});
  p.ell(22,26,6,3,'#7d6a4a');p.box(56,20,10,10,'#55585e',{bev:1});return p.done({ay:52});}
function postSpr(on){const p=new Pn(104,136);
  p.box(6,6,92,60,'#2a2420',{bev:2});p.box(10,10,84,52,on?'#6a6048':'#3e3a32',{bev:1,n:.15});
  const L=[[16,46],[34,26],[56,38],[80,18]];for(let i=0;i<3;i++)p.line(L[i][0],L[i][1],L[i+1][0],L[i+1][1],on?'#b91c1c':'#5a4a3a');
  for(const[x,y]of L)p.ell(x,y,1.6,1.6,on?'#ef4444':'#5a4a3a',{emit:true});
  p.box(14,96,76,7,'#4a3a2a',{bev:1});p.box(18,103,6,33,'#3a2a1a',{bev:1});p.box(80,103,6,33,'#3a2a1a',{bev:1});
  p.box(22,90,30,5,on?'#d6c9a8':'#6b6252',{bev:1});p.box(60,80,22,16,'#2a2e33',{bev:1});p.box(62,82,10,6,'#1a1d20',{bev:0});
  p.cap(80,80,82,62,.6,.6,'#6b7280');for(let i=0;i<4;i++)p.box(74,84+i*3,6,1,'#4a4f57',{bev:0});
  return p.done({ay:136});}
function stashSpr(){const p=new Pn(52,40);p.box(4,6,44,34,'#3f4650',{bev:2,n:.06});p.box(4,6,44,3,'#6b7480',{bev:1});
  p.box(18,14,16,14,'#262b32',{bev:1});p.ell(26,21,4,4,'#c9a94a');p.ell(26,21,1.5,1.5,'#3a2a10',{emit:true});rivets(p,7,34,38,6,'#5c636c');
  p.box(38,16,4,8,'#9ca3af',{bev:1});return p.done({ay:40});}
function chestSpr(open){const p=new Pn(52,44);
  if(open){p.box(4,4,44,12,'#26282c',{bev:1});}
  p.box(4,16,44,28,'#4b5059',{bev:2,n:.08});p.box(4,16,44,3,'#6b7280',{bev:1});p.box(8,20,4,22,'#33363b',{bev:0});p.box(40,20,4,22,'#33363b',{bev:0});
  if(!open){p.box(4,10,44,8,'#5f6570',{bev:2});p.box(22,18,8,8,'#facc15',{bev:1});p.px(24,20,'#fff');}
  else p.box(8,18,36,4,'#121316',{bev:0});
  return p.done({ay:44});}
function doorSpr(full){const p=new Pn(96,160);
  p.box(8,28,80,132,'#3a3530',{bev:3,n:.1});p.box(16,36,64,124,'#07060a',{bev:0,emit:true});
  if(full){p.box(16,36,64,124,'#101a12',{emit:true});p.box(20,64,26,2,'#2a2620',{bev:0});p.box(20,88,26,2,'#2a2620',{bev:0});
    p.box(24,52,8,12,'#3a332a',{bev:1});p.box(34,76,8,12,'#2f3a2f',{bev:1});p.box(56,120,20,40,'#191714',{bev:1});p.box(26,80,6,6,'#6b7280',{bev:1});p.ell(62,116,3,2,'#2dd4bf',{emit:true});}
  else{p.rpoly(48,80,.18,[[-38,-4],[38,-4],[38,4],[-38,4]],'#5c3a1e',{noise:.15});p.rpoly(48,118,-.2,[[-38,-4],[38,-4],[38,4],[-38,4]],'#5c3a1e',{noise:.15});}
  p.box(78,36,12,124,'#4a3f36',{bev:2});p.box(80,96,3,4,'#a1a1aa',{bev:0});
  p.box(4,0,88,24,'#1f2a3a',{bev:2});p.box(6,2,84,20,'#2f4560',{bev:1});
  const d=p.done({ay:160});const g=d.r.getContext('2d');g.scale(d.k,d.k);g.fillStyle='#d6d3d1';g.font="bold 12px 'Russo',monospace";g.textAlign='center';g.textBaseline='middle';let _en=false;try{_en=localStorage.getItem('ls_lang')==='en';}catch(e){}g.fillText(_en?'STAFF ONLY':'СЛУЖБОВЕ',48,13);
  d.l=d.r;return d;}
function mushSpr(i){const R=rng(50+i),p=new Pn(32,36);const h=9+R()*13,cw=7+R()*5;
  p.cap(16,35,16+R()*2-1,35-h,2,1.6,'#e7e2d6');
  p.ell(16,35-h,cw,cw*.75,'#1fb3a1',{ymax:35-h+1});p.ell(16,35-h+1,cw*.85,1.3,'#0c5f57',{emit:true});
  for(let k=0;k<4;k++)p.px(16-cw*.5+R()*cw,35-h-R()*cw*.5,'#c9fff6');return p.done({ay:36});}

/* ======================= ФОН ======================= */
// Сегмент задней стены станции: карниз, кафель, арочная ниша, гранитный цоколь.
// Варианты: 0 мозаика, 1 обвал с кирпичом, мхом и течью, 2 ниша со старой картой.
function wallPanel(v){
  const W=288,H=304,p=new Pn(W,H),R=rng(100+v*17);
  // кафель
  const TILE=['#8c9384','#858c7d','#929988','#7e8577'];
  for(let y=20;y<252;y+=8)for(let x=0;x<W;x+=8){const r=R();if(r<.025){p.box(x,y,8,8,'#5a554c',{bev:0,n:.2,seed:x+y});continue;}
    p.box(x+.5,y+.5,7.5,7.5,TILE[(r*4)|0],{bev:1,n:.05,seed:x*3+y});}
  for(let y=20;y<252;y+=8)for(let x=0;x<W;x++)p.px(x,y,'#3c3c34',.55);
  for(let x=0;x<W;x+=8)for(let y=20;y<252;y++)p.px(x,y,'#3c3c34',.45);
  // карниз
  p.box(0,0,W,8,'#9a9282',{bev:2,n:.06});p.box(0,8,W,6,'#7b7466',{bev:1,n:.06});p.box(0,14,W,6,'#a59d8c',{bev:2,n:.05});
  for(let x=2;x<W;x+=8)p.box(x,9,4,4,'#625c50',{bev:1});
  // цоколь из гранита
  p.box(0,252,W,52,'#4b3734',{bev:2,n:.1,seed:v});p.box(0,252,W,4,'#6a514c',{bev:1});
  for(let i=0;i<14;i++){let x=R()*W,y=258+R()*40;for(let k=0;k<20;k++){x+=R()*2-.5;y+=R()-.5;p.px(x,y,'#7a625c',.6);}}
  for(let x=0;x<W;x+=72)p.box(x,256,1,48,'#2a1e1c',{bev:0,emit:true});
  // арочная ниша
  const ax0=64,ax1=224,acx=144,spring=110,crown=44,bot=252,rx=(ax1-ax0)/2,ry=spring-crown;
  const inArch=(x,y,m)=>{if(x<ax0+m||x>ax1-m||y>bot)return false;if(y>=spring)return true;const dx=(x-acx)/(rx-m),dy=(y-spring)/(ry-m);return dx*dx+dy*dy<=1;};
  for(let y=crown-12;y<bot;y++)for(let x=ax0-12;x<ax1+12;x++){
    const o=inArch(x+.5,y+.5,-11),i=inArch(x+.5,y+.5,0);if(o&&!i){const e=inArch(x+.5,y+.5,-5)?1:0;p.px(x,y,p.lit(e?'#b4aa96':'#9a907d',x,y,0,e?.3:-.5,.9));}}
  for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,x=acx+Math.cos(a)*(rx+6),y=spring+Math.sin(a)*(ry+6);p.line(x,y,acx+Math.cos(a)*(rx+11),spring+Math.sin(a)*(ry+11),'#6f6656');}
  p.box(acx-7,crown-14,14,12,'#c2b79f',{bev:2});p.box(acx-3,crown-11,6,6,'#8e2c22',{bev:1});
  const fillArch=(fn)=>{for(let y=crown;y<bot;y++)for(let x=ax0;x<=ax1;x++)if(inArch(x+.5,y+.5,0))fn(x,y);};
  if(v===0){ // заколоченная ниша: ржавый лист, доски, знак, свечи
    fillArch((x,y)=>p.px(x,y,tone('#1c1a17',((x*7+y*13)%11-5)*.015)));
    for(let y=140;y<bot;y++)for(let x=ax0;x<=ax1;x++)if(inArch(x+.5,y+.5,0))p.px(x,y,p.lit('#6a4a32',x,y,Math.sin(x*.9)*.8,0,.6));
    p.noise(.2,77,ax0,140,ax1-ax0,bot-140);
    for(let i=0;i<14;i++){const x=ax0+R()*(ax1-ax0);for(let y=140;y<140+R()*90;y++)p.px(x,y,'#3a1e10',.35);}
    for(const[y,a]of[[100,.32],[100,-.3],[146,.04]])p.rpoly(acx,y,a,[[-84,-5],[84,-5],[84,5],[-84,5]],WOOD,{noise:.15});
    for(const x of[ax0+8,ax1-8,acx])p.px(x,146,'#c8ccd2');
    p.poly([[acx-15,214],[acx+15,214],[acx,188]],'#d9a521');p.box(acx-1,197,2,9,'#111',{emit:true});p.box(acx-1,209,2,2,'#111',{emit:true});
    for(let g=0;g<3;g++){for(let k=0;k<4;k++)p.line(ax0+14+g*16+k*3,166,ax0+14+g*16+k*3,180,'#d6cdb5',.75);p.line(ax0+12+g*16,178,ax0+25+g*16,168,'#d6cdb5',.75);}
    p.poly([[ax1-60,172],[ax1-30,172],[ax1-30,166],[ax1-18,176],[ax1-30,186],[ax1-30,180],[ax1-60,180]],'#8a2a20',{noise:.2});
    for(let k=0;k<5;k++){const x=ax0+92+k*7,h=8+(k%3)*3;p.box(x,bot-h,3,h,'#e2dac4',{bev:0});p.px(x+1,bot-h-1,'#3a2a1a');p.ell(x+1.5,bot-h-3,1.2,2,'#ffcc55',{emit:true});}
  }else if(v===1){ // обвал: кирпич, мох, течь
    fillArch((x,y)=>{const row=(y-crown)>>3,off=(row%2)*8,bx=(x+off)%16,by=(y-crown)%8;const c=(bx===0||by===0)?'#2e211b':tone('#7a4634',((row*31+((x+off)>>4)*17)%7-3)*.04);p.px(x,y,c);});
    p.noise(.12,v*9,ax0,crown,ax1-ax0,bot-crown);
    for(let i=0;i<40;i++){const x=ax0+R()*(ax1-ax0),y=bot-R()*60;p.ell(x,y,3+R()*5,2+R()*3,'#2f5a24');}
    for(let i=0;i<200;i++){const x=ax0+R()*(ax1-ax0),y=crown+R()*(bot-crown);if(inArch(x,y,0)&&R()<.6)p.px(x,y,'#4a8a34',.7);}
    for(let y=crown;y<bot;y++){for(let k=0;k<5;k++)p.px(acx+20+k+Math.sin(y*.1)*1.5,y,'#203040',.35);p.px(acx+22+Math.sin(y*.1)*1.5,y,'#a8d8ff',.35);}
  }else{ // старая карта линий
    fillArch((x,y)=>p.px(x,y,tone('#25221e',((x*13+y*7)%9-4)*.02)));
    p.box(ax0+22,124,116,84,'#cfc6aa',{bev:2,n:.12});p.box(ax0+26,128,108,76,'#e2d9bd',{bev:1,n:.1});
    const L=[['#b33a2c',[[0,40],[30,30],[60,38],[100,20]]],['#2c6bb3',[[10,10],[40,40],[70,60],[100,64]]],['#2f9a46',[[0,64],[50,40],[80,10]]]];
    for(const[c,pt]of L){for(let i=0;i<pt.length-1;i++){const[a,b]=pt[i],[cc,d]=pt[i+1];p.line(ax0+30+a,132+b,ax0+30+cc,132+d,c);p.line(ax0+30+a,133+b,ax0+30+cc,133+d,c);}for(const[a,b]of pt)p.ell(ax0+30+a,132.5+b,2,2,'#fff',{emit:true});}
    p.box(ax0+28,176,30,8,'#7a3020',{bev:1});
    p.box(ax0+10,226,140,6,'#6b4424',{bev:1,n:.15});p.box(ax0+16,232,5,20,'#4a2f15',{bev:1});p.box(ax0+139,232,5,20,'#4a2f15',{bev:1});
  }
  // грязь, подтёки, ржавчина
  for(let i=0;i<26;i++){const x=R()*W|0,h=20+R()*200|0,w=1+R()*4|0,c=R()<.3?'#5a3a1e':'#1a1a12';for(let y=14;y<14+h;y++)for(let k=0;k<w;k++)if(R()<.75)p.px(x+k,y,c,.18*(1-(y-14)/h));}
  for(let y=150;y<252;y++){const a=(y-150)/102*.35;for(let x=0;x<W;x++)if(R()<.7)p.px(x,y,'#16140f',a*R());}
  // мох у пола и на карнизе
  const moss=(x,y,r)=>{for(let k=0;k<r*r*1.6;k++){const a=R()*6.283,d=Math.sqrt(R())*r;const xx=x+Math.cos(a)*d*1.6,yy=y+Math.sin(a)*d*.6;if(p.get(xx|0,yy|0))p.px(xx,yy,R()<.5?'#3f6e2a':R()<.5?'#2d5220':'#5a8a36');}};
  for(let i=0;i<7;i++)moss(R()*W,250+R()*4,6+R()*8);
  for(let i=0;i<5;i++)moss(R()*W,19,4+R()*6);
  // течь (v 1,2)
  if(v>0){const lx=v===1?36:250;for(let y=14;y<H;y++){const w=y<40?2:3;for(let k=0;k<w;k++)p.px(lx+k+Math.sin(y*.07)*1.5,y,'#162030',.45);p.px(lx+1+Math.sin(y*.07)*1.5,y,'#9fd0f0',.3);}
    moss(lx+2,H-40,9);moss(lx,22,5);}
  const s=p.done({outline:false,ay:H});s.leak=v===1?36/U:v===2?250/U:null;return s;
}
function pillarSpr(v){const W=64,H=340,p=new Pn(W,H),R=rng(9+v*5);
  p.box(6,30,52,H-30,'#a39985',{bev:4,n:.05});
  for(let i=0;i<10;i++){let x=10+R()*44,y=40+R()*260;for(let k=0;k<60;k++){x+=R()*2-1;y+=R()*3;if(x>8&&x<56)p.px(x,y,'#7d7464',.5);}}
  p.box(6,30,52,4,'#c4bba6',{bev:1});
  p.box(0,6,64,26,'#b3aa95',{bev:3,n:.05});p.box(2,0,60,8,'#8f8774',{bev:2});for(let x=4;x<60;x+=6)p.box(x,16,3,8,'#7d7464',{bev:1});
  p.box(0,H-30,64,30,'#4b3734',{bev:3,n:.1});p.box(0,H-30,64,3,'#6a514c',{bev:1});
  if(v===1){p.ell(40,170,12,24,'#4a2e24',{xmax:57});for(let y=150;y<192;y+=6)for(let x=30;x<52;x+=10)if(Math.hypot((x+4-40)/12,(y-170)/24)<.9)p.box(x+((y/6)%2)*5,y,8,5,'#7a4634',{bev:1});
    p.cap(40,148,44,196,.8,.8,'#4a3a2a');p.cap(50,150,48,194,.8,.8,'#4a3a2a');}
  for(let i=0;i<4;i++){const x=10+R()*44;for(let y=34;y<34+R()*140;y++)p.px(x,y,'#3a2a1a',.22);}
  for(let k=0;k<90;k++){const x=4+R()*56,y=H-30-R()*R()*40;p.px(x,y,R()<.5?'#3f6e2a':'#5a8a36');}
  for(let y=30;y<H;y++)for(let x=6;x<58;x++)p.px(x,y,'#000',.18*(x-6)/52);
  return p.done({outline:false,ay:H});}
function vineSpr(v){const R=rng(300+v),W=48,H=200,p=new Pn(W,H);
  for(let s=0;s<4+v;s++){let x=8+R()*32,len=60+R()*130;for(let y=0;y<len;y++){x+=Math.sin(y*.08+s)*.35+(R()-.5)*.3;p.px(x,y,'#2b4a1f');
    if(R()<.22){const d=R()<.5?-1:1;p.ell(x+d*2,y,2,1.3,R()<.5?'#3f6e2a':'#5a8a36');}}}
  return p.done({outline:false,ay:0,ax:24});}
function weedSpr(v){const R=rng(400+v),p=new Pn(32,24);for(let i=0;i<7;i++){let x=8+R()*16,y=24,a=-1.57+(R()-.5)*1.2,l=8+R()*14;
  for(let k=0;k<l;k++){x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.15;p.px(x,y,k<l*.6?'#36602a':'#5a8f3a');}}
  return p.done({ay:24});}
function signSpr(txt){const p=new Pn(320,60);p.box(0,0,320,60,'#1a2433',{bev:3});p.box(6,6,308,48,'#e6e1d3',{bev:2,n:.04});
  p.ell(32,30,17,17,'#2a5f8a');p.ell(32,30,13,13,'#e6e1d3',{emit:true});
  const s=p.done({outline:false});const g=s.r.getContext('2d');g.fillStyle='#2a5f8a';g.font="bold 22px 'Russo',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('7',32,31);
  g.fillStyle='#1c1917';g.font="bold 30px 'Russo',monospace";g.fillText(txt,180,31);return s;}
function ceilSpr(){const W=320,H=36,p=new Pn(W,H),R=rng(55);p.box(0,0,W,H,'#18161b',{bev:0,n:.15});
  for(let x=0;x<W;x+=80){p.box(x,0,10,H,'#24212a',{bev:2});}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)p.px(x,y,'#000',.5*(1-y/H));
  for(let i=0;i<5;i++){const x=R()*W;for(let y=0;y<H;y++)if(R()<.6)p.px(x+Math.sin(y*.3)*1,y,'#2a4a1f',.6);}
  return p.done({outline:false,ay:0});}
function platformTile(){const W=128,H=96,p=new Pn(W,H),R=rng(4);
  p.box(0,0,W,H,'#14110f',{bev:0,emit:true});
  // верх платформы: гранитные плиты
  for(let x=0;x<W;x+=32)p.box(x,0,32,6,'#7d7468',{bev:1,n:.08,seed:x});
  p.box(0,4,W,1.5,'#b59a3a',{bev:0});
  // лицевая стенка платформы
  p.box(0,6,W,26,'#4a463f',{bev:1,n:.12});p.box(0,6,W,2,'#2a2622',{bev:0});
  for(let x=0;x<W;x+=32){p.box(x,8,1,24,'#2e2b26',{bev:0});p.box(x+12,22,6,3,'#1a1816',{bev:0});}
  for(let i=0;i<8;i++){const x=R()*W|0;for(let y=8;y<32;y++)if(R()<.7)p.px(x,y,'#1e1c14',.3);}
  for(let k=0;k<70;k++){const x=R()*W,y=26+R()*6;p.px(x,y,R()<.5?'#3f6e2a':'#2d5220');}
  // путевое полотно
  p.box(0,32,W,4,'#0a0908',{bev:0,emit:true});
  for(let i=0;i<1100;i++){const x=R()*W,y=36+R()*60;p.ell(x,y,.7+R()*1.4,.5+R()*1,R()<.5?'#3a322a':'#2a241e',{amb:-.08});}
  for(let x=6;x<W;x+=32){p.box(x,52,20,16,'#3b2e24',{bev:2,n:.15,seed:x});p.box(x,52,20,2,'#55432f',{bev:0});}
  for(const y of[46,62]){p.box(0,y,W,4,'#6d727a',{bev:1});p.box(0,y,W,1,'#c5cad1',{emit:true});p.box(0,y+4,W,2,'#2a2c30',{bev:0});}
  p.ell(86,82,18,4,'#203040');p.ell(86,81.5,15,2.2,'#4a6a88',{emit:true});
  for(let y=70;y<H;y++)for(let x=0;x<W;x++)if(R()<.4)p.px(x,y,'#060505',.35*(y-70)/26);
  return p.done({outline:false});}



// коріння, що звисає зі стелі: товсті темні жгути, які розгалужуються й звужуються
function rootSpr(v,col,hl){const W=140,H=240,p=new Pn(W,H),R=rng(700+v*13);
  const grow=(x,y,a,r,len,d)=>{for(let i=0;i<len&&r>.45;i++){const nx=x+Math.cos(a)*1.6,ny=y+Math.sin(a)*1.6;p.cap(x,y,nx,ny,r,r*.985,col,{amb:-.05});
      x=nx;y=ny;r*=.985;a+=(R()-.5)*.28+(1.5708-a)*.04+Math.sin(i*.15+v)*.03;
      if(d<3&&R()<.035){grow(x,y,a+(R()<.5?-1:1)*(.5+R()*.6),r*.62,len*.5,d+1);}
      if(R()<.03&&r>2)p.ell(x+(R()-.5)*r,y,r*.9,r*.7,tone(col,.06));}
    if(r>.6)p.ell(x,y+r*.4,r*1.2,r*1.5,col);
    if(R()<.5){p.ell(x,y+2,1.1,1.4,hl,{emit:true});}};
  const n=2+v%2;for(let k=0;k<n;k++){grow(30+R()*80,0,1.5708+(R()-.5)*.6,5.5+R()*3.5,60+R()*80,0);}
  for(let k=0;k<4;k++){let x=10+R()*120,y=0;for(let i=0;i<30+R()*60;i++){x+=Math.sin(i*.2+k)*.4;y+=1;p.cap(x,y,x,y+1,.5,.5,tone(col,-.1));}}
  return p.done({ay:0,ax:W/2,oc:'#020203',rimA:.22});}
// мох, трава й дрібні квіти вздовж переднього краю платформи
function mossStrip(v){const W=128,H=22,p=new Pn(W,H),R=rng(800+v);
  for(let x=0;x<W;){const w=6+R()*16;if(R()<.7){for(let i=0;i<w/2.2;i++){const xx=x+R()*w,y=15+R()*4,r=1.6+R()*2.4;p.ell(xx,y,r,r*.7,R()<.5?'#1c3016':'#243a1a',{amb:-.08});}
      for(let i=0;i<w/2;i++){const xx=x+R()*w,y=13.5+R()*4,r=.8+R()*1.2;p.ell(xx,y,r,r*.8,R()<.6?'#33562a':'#4a7034');}
      for(let i=0;i<w/5;i++){let xx=x+R()*w,y=17,a=-1.57+(R()-.5)*1.1,l=3+R()*6;for(let q=0;q<l;q++){xx+=Math.cos(a)*.7;y+=Math.sin(a)*.7;p.dot(xx,y,q<l*.5?'#2a4a20':'#5a8038');}}
      if(R()<.35){const xx=x+R()*w,c=R()<.5?'#8a5ab8':'#c8b060';p.ell(xx,13.5,.8,.8,c,{emit:true});}}
    x+=w+R()*6;}
  return p.done({ay:H-4,ax:0,oc:'#070c07',rimA:.1});}
// купа уламків під стіною: бетон, арматура, мішки, дошки
function rubbleSpr(v){const W=110,H=46,p=new Pn(W,H),R=rng(900+v*7);
  for(let i=0;i<26;i++){const x=10+R()*90,y=26+R()*16,r=4+R()*7;p.ell(x,y,r,r*.7,R()<.5?'#2a2622':'#35302a',{amb:-.08});}
  for(let i=0;i<14;i++){const x=12+R()*84,y=20+R()*18;p.rpoly(x,y,(R()-.5)*1.2,[[-5,-3],[5,-3.5],[6,3],[-4,3.5]],R()<.5?'#5a5650':'#4a4640',{noise:.15});}
  for(let i=0;i<3;i++){const x=20+R()*70,y=18+R()*14,a=(R()-.5)*.8;p.rpoly(x,y,a,[[-14,-1.6],[14,-1.6],[14,1.6],[-14,1.6]],'#5a3e28',{noise:.12});}
  for(let i=0;i<4;i++){const x=15+R()*80,y=24+R()*10;p.cap(x,y,x+(R()-.5)*20,y-8-R()*10,.6,.6,'#6a3a22');}
  if(v%2)p.ell(70,30,9,6,'#6a5a40');
  for(let i=0;i<30;i++)p.ell(4+R()*102,40+R()*5,.8+R()*1.5,.6,R()<.5?'#3f6e2a':'#2d5220');
  return p.done({ay:H-2,oc:'#060505',rimA:.14});}
/* ======================= ИКОНКИ ИНТЕРФЕЙСА ======================= */
function icons(S){const out={},url=c=>c.toDataURL();
  const P=f=>{const p=new Pn(16,16);f(p);return p.done({oc:'#0d0b0c'}).r;};
  out.m=url(S.ico.m.r);out.g=url(S.ico.g.r);
  out.cal=url(P(p=>{p.box(2,3,12,11,'#d8d2c2',{bev:1});p.box(2,3,12,3,'#b3261e',{bev:1});p.box(4,1,2,4,'#666',{bev:0});p.box(10,1,2,4,'#666',{bev:0});
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)p.box(4+i*3,8+j*3,2,2,'#555',{bev:0,emit:true});}));
  const man=(p,x,c)=>{p.ell(x,5,2.8,2.8,SKIN_C);p.ell(x,12,4,4,c,{ymax:15});};
  out.ppl=url(P(p=>{man(p,10.5,'#475266');man(p,5.5,'#566f2c');}));
  out.idle=url(P(p=>man(p,8,'#6e6a62')));
  out.eng=url(P(p=>hammer(p,4,13,-.8,.85)));
  out.guard=url(P(p=>rifle(p,8,9,-.7,.55)));
  out.scav=url(P(p=>pick(p,4,13,-.85,.85)));
  const star=(p,c,r1,r2,n)=>{const pt=[];for(let k=0;k<n*2;k++){const a=-Math.PI/2+k/(n*2)*6.283,r=k%2?r2:r1;pt.push([8+Math.cos(a)*r,8+Math.sin(a)*r]);}p.poly(pt,c);};
  out.star=url(P(p=>star(p,'#f5c542',7,3,5)));
  out.boom=url(P(p=>{star(p,'#e8641c',7.5,3.5,7);p.ell(8,8,2.5,2.5,'#ffe27a',{emit:true});}));
  out.moon=url(P(p=>{p.ell(8,8,6,6,'#d8e2f0');for(let y=0;y<16;y++)for(let x=0;x<16;x++)if((x-11)*(x-11)+(y-6)*(y-6)<26){const i=(y*16+x)*4;p.d[i+3]=0;}}));
  out.sun=url(P(p=>{p.ell(8,7,4.5,4.5,'#ffe9a0',{emit:true});p.ell(8,7,3,3,'#fff8dc',{emit:true});p.box(6,11,4,3,'#7d858f',{bev:1});}));
  out.tur=url(P(p=>{p.box(4,5,7,6,'#4b5563',{bev:1});p.box(10,6,5,2,'#26282d',{bev:0});p.cap(7,11,4,15,.8,.8,'#5c636c');p.cap(7,11,10,15,.8,.8,'#5c636c');}));
  out.jar=url(P(p=>{p.box(4,4,8,10,'#2f5a4a',{bev:1});p.box(5,7,6,6,'#6ef0b0',{emit:true});p.px(6,8,'#e6fff0');p.box(4,2,8,2,'#8d939c',{bev:0});}));
  out.heart=url(P(p=>{p.ell(5.5,6,3.5,3.5,'#d62f2f');p.ell(10.5,6,3.5,3.5,'#d62f2f');p.poly([[2.2,7],[13.8,7],[8,14]],'#d62f2f',{n:[0,0,1]});p.px(4,4,'#ffb0b0');}));
  out.heart0=url(P(p=>{p.ell(5.5,6,3.5,3.5,'#3a2a2a');p.ell(10.5,6,3.5,3.5,'#3a2a2a');p.poly([[2.2,7],[13.8,7],[8,14]],'#3a2a2a',{n:[0,0,1]});}));
  out.call=url(P(p=>{p.cap(3,9,10,9,2.4,2.4,'#c9a227');p.ell(11,9,3.4,3.4,'#c9a227');p.ell(11,9,1.4,1.4,'#3a2a10',{emit:true});p.box(1,7,3,4,'#8d939c',{bev:0});p.line(13,4,15,2,'#fff7c2');p.line(14,6,16,5,'#fff7c2');}));
  out.lab=url(P(p=>{p.box(6,2,4,5,'#9ab8b0',{bev:0});p.poly([[6,6],[10,6],[14,14],[2,14]],'#3a6b5a');p.poly([[5,10],[11,10],[13.5,14],[2.5,14]],'#4ade80',{emit:true});}));
  out.house=url(P(p=>{p.poly([[1,8],[8,2],[15,8]],'#6a6e72');p.box(3,8,10,7,'#5a3e28',{bev:1});p.box(6,10,4,5,'#1a1512',{bev:0,emit:true});}));
  out.wave=url(P(p=>{p.ell(8,9,6,5,'#97a487');p.ell(6,8,1.2,1.2,'#ff4a3a',{emit:true});p.ell(10,8,1.2,1.2,'#ff4a3a',{emit:true});p.box(5,11,6,1,'#3a0e10',{emit:true});}));
  out.lock=url(P(p=>{p.cap(5,7,5,4,1,1,'#9aa1aa');p.cap(11,7,11,4,1,1,'#9aa1aa');p.cap(5,3.5,11,3.5,1,1,'#9aa1aa');p.box(3,7,10,8,'#c9a227',{bev:1});p.box(7,9,2,3,'#3a2a10',{bev:0,emit:true});}));
  const f=mkc(64,64),g=f.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2420';g.fillRect(0,0,64,64);{const h=S.driver.hang[0],k=h.k;g.drawImage(h.r,17*k,19*k,18*k,18*k,0,0,64,64);};out.face=url(f);
  return out;}
/* ======================= СБОРКА ======================= */
function build(q){q=q||2;
  const t0=performance.now(),S={},PQ=PIXEL?1:q;
  HK=PQ;
  const H=(role,ups,legs)=>{const o=ROLES[role],r={};for(const u of ups){r[u]=[];for(let l=0;l<9;l++)r[u].push(legs||l===0?human(o,l,u,7+l):null);}return r;};
  S.leader=H('leader',['low','aim','recoil'],true);
  S.guard=H('guard',['hold','raim','rrec'],true);S.guard.climb=[0,1,2,3].map(f=>climbSpr(ROLES.guard,f));
  S.eng=H('eng',['hhold'],true);S.eng.hsw1=[human(ROLES.eng,0,'hsw1')];S.eng.hsw2=[human(ROLES.eng,0,'hsw2')];
  S.scav=H('scav',['pshl','carry'],true);S.scav.psw1=[human(ROLES.scav,0,'psw1')];S.scav.psw2=[human(ROLES.scav,0,'psw2')];
  S.recruit=H('recruit',['hang'],true);S.boss3={walk:[1,2,3,4,5,6].map(l=>boss3Spr(l,false)),stand:boss3Spr(0,false),atk:boss3Spr(0,true)};S.cmdr=[cmdrCorpseSpr()];S.kasper={hang:[0,1,2,3,4,5,6,7,8].map(ghostSpr)};S.idle=H('idle',['hang'],true);
  S.beret=H('beret',['hold','raim','rrec','hang'],true);
  S.keeper=H('keeper',['hhold','hang'],true);S.keeper.hsw1=[human(ROLES.keeper,0,'hsw1')];S.keeper.hsw2=[human(ROLES.keeper,0,'hsw2')];
  S.overseer=H('overseer',['hang'],true);
  S.boss5={walk:[1,2,3,4,5,6].map(l=>diverSpr(l,false)),stand:diverSpr(0,false),atk:diverSpr(0,true)};
  S.boss6={walk:[1,2,3,4,5,6].map(l=>linerSpr(l,false)),stand:linerSpr(0,false),atk:linerSpr(0,true)};
  S.driver={pump:[-8,-5.3,-2.7,0,2.7,5.3,8].map(e=>human(ROLES.driver,0,'pump',5,e)),hang:[human(ROLES.driver,0,'hang')],guitar:[0,1].map(e=>human(ROLES.driver,0,'guitar',5,e))};
  S.rift=[0,1,2].map(riftSpr);S.boss2={walk:[1,2,3,4,5,6].map(l=>blobSpr(l,false)),stand:blobSpr(0,false),atk:blobSpr(0,true)};S.skel=[0,1,2].map(skelSpr);S.corpse=[0,1].map(corpseSpr);S.web=[0,1].map(webSpr);S.door=doorSpr(false);S.dog={walk:[1,2,3,4,5,6].map(l=>dogSpr(l,false)),stand:dogSpr(0,false),atk:dogSpr(0,true)};
  for(const k in MUTS){S[k]={walk:[],atk:null};for(let l=1;l<=6;l++)S[k].walk.push(mutant(MUTS[k],l,false));S[k].stand=mutant(MUTS[k],0,false);S[k].atk=mutant(MUTS[k],0,true);}
  S.ico={m:icoMush(),g:icoGear(),j:icoJar()};S.tool={rifle:tinyTool('rifle'),hammer:tinyTool('hammer'),pick:tinyTool('pick')};S.rsign={hammer:roleSign('hammer'),pick:roleSign('pick'),rifle:roleSign('rifle'),snipe:roleSign('snipe'),flame:roleSign('flame')};
  S.wall=[0,1,2,3].map(wallSpr);S.turret=[turretSpr(false,1),turretSpr(true,1)];S.turret2=[turretSpr(false,2),turretSpr(true,2)];S.trap=[trapSpr(false),trapSpr(true)];
  S.core=[null,coreSpr(1),coreSpr(2),coreSpr(3),coreSpr(4)];S.spot=spotSpr();S.barracks=[1,2,3].map(barracksSpr);S.farm=[1,2].map(farmSpr);S.plateRack=[0,1,2,3].map(plateRackSpr);S.cache=[0,1,2].map(cacheSpr);S.lab=labSpr();S.lamp=lampPost();
  S.bench=benchSpr();S.armory=armorySpr();S.shed=shedSpr();S.post=[postSpr(false),postSpr(true)];
  S.stash=stashSpr();S.chest=[chestSpr(false),chestSpr(true)];
  S.cart=cartSpr();S.cartT=cartSpr(true);S.loco=locoSpr();S.wagon=wagonSpr();S.wheel=wheelSpr();S.mush=[0,1,2,3,4,5].map(mushSpr);
  HK=PQ;
  S.panel=[0,1,2].map(wallPanel);S.pillar=[pillarSpr(0),pillarSpr(1)];S.floor=platformTile();S.sign=signSpr;S.ceil=ceilSpr();
  HK=Math.min(PQ,2);S.root=[0,1,2,3].map(v=>rootSpr(v,'#0d0a0c','#7a2a1a'));S.fogRoot=[0,1].map(v=>rootSpr(v+7,'#1d3346','#3a5a78'));S.moss=[0,1,2].map(mossStrip);S.rubble=[0,1,2].map(rubbleSpr);HK=1;
  S.vine=[0,1,2].map(vineSpr);S.weed=[0,1,2].map(weedSpr);HK=1;S.icons=icons(S);
  S.buildMs=performance.now()-t0;
  return S;
}
window.ART={U,build,ROLES,MUTS,Pn,shroomBossSpr,doorSpr};
})();
