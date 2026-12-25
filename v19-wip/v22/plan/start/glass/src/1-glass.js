try{void EYE}catch(e){window.EYE={stub:1,on:1,a:0,rest:{on:0},woke:0,go:null,err:null}}
{
// ---- through the door instead of through black: the last picture of the street stays, the doorway in it opens and grows, and the room is already behind it ----
const DOR={cv:null,g:null,on:0,t:0,x:0,y:0,w:0,h:0,img:null,dir:'',ms:0};
{const c=DOR.cv=document.createElement('canvas');c.id='v22door';c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;display:none';document.querySelector('#inFade').after(c);DOR.g=c.getContext('2d');DOR.img=document.createElement('canvas')}
function dorSnap(){const D=DOR,t=performance.now(),w=innerWidth,h=innerHeight,s=Math.min(1.5,cv.width/w);D.cv.width=D.img.width=Math.round(w*s);D.cv.height=D.img.height=Math.round(h*s);
  UIQ.render&&renderer.setRenderTarget(null);renderer.render(postScene,postCam);D.img.getContext('2d').drawImage(cv,0,0,D.img.width,D.img.height);D.s=s;D.ms=+(performance.now()-t).toFixed(1)}
{const f=inStart;inStart=function(pid,who,d,dir,o){const D=DOR;if(!EYE.on||who!=='you'||o&&(o.fade===false||o.keep)||!d&&dir==='in'||matchMedia('(prefers-reduced-motion: reduce)').matches)return f.apply(this,arguments);
  const q=d||(pid?inDoorOf(pid):IN.pid?inDoorOf(IN.pid):null);const r=f.apply(this,arguments);if(!r)return r;try{D.dir=dir;let a=null,b=null;
    if(dir==='in'&&q&&q.wx!=null){const y=navFloor(q.wx+q.nx*.6,q.wz+q.nz*.6);a=project(q.wx,y+2.75,q.wz);b=project(q.wx,y+.02,q.wz)}
    if(a&&a.vis&&b.vis&&b.y-a.y>40){D.x=a.x;D.y=(a.y+b.y)/2;D.h=b.y-a.y;D.w=D.h*.46}else{const p=project(YOU.x,visitor.position.y+1.2,YOU.z);D.x=clamp(p.x,60,innerWidth-60);D.y=clamp(p.y,120,innerHeight-160);D.h=dir==='in'?200:150;D.w=D.h*.5}
    dorSnap();D.on=1;D.p=0;D.wait=1;D.cv.style.display='block';dorDraw(0);IN.k=1;/* the black never comes up: the picture covers the swap */INX.fade.style.visibility='hidden';try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}catch(e){D.on=0;INX.fade.style.visibility='';EYE.err='door '+e.message}return r}}
function dorArch(g,x,y,w,h){const r=w/2;g.beginPath();g.moveTo(x-r,y+h/2);g.lineTo(x-r,y-h/2+r);g.arc(x,y-h/2+r,r,Math.PI,0);g.lineTo(x+r,y+h/2);g.closePath()}
function dorDraw(p){const D=DOR,g=D.g,s=D.s,W=D.cv.width,H=D.cv.height,e=p*p*(3-2*p),z=1+e*(D.dir==='in'?1.25:.35),X=D.x*s,Y=D.y*s;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
  g.setTransform(z,0,0,z,X-X*z,Y-Y*z);g.drawImage(D.img,0,0,W,H);
  // the light of the room falls out of the doorway first
  const lw=D.w*s,lh=D.h*s,k=.12+.88*Math.min(1,p*3.6),grow=1+Math.pow(e,2.4)*8;const R=lh*(1.1+e*2.4),gr=g.createRadialGradient(X,Y,lw*.2,X,Y,R);gr.addColorStop(0,`rgba(255,214,150,${.75*k})`);gr.addColorStop(.35,`rgba(255,190,120,${.34*k})`);gr.addColorStop(1,'rgba(255,180,110,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3);
  g.globalCompositeOperation='destination-out';g.filter='none';const o=clamp((p-.04)/.13,0,1);for(const [q,al] of [[1.10,.25],[1.05,.35],[1,1]]){g.globalAlpha=o*al;dorArch(g,X,Y,lw*grow*q,lh*grow*q);g.fill()}
  if(p>.86){g.globalAlpha=(p-.86)/.14;g.setTransform(1,0,0,1,0,0);g.fillRect(0,0,W,H)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function dorTick(dt){const D=DOR;if(!D.on)return;if(D.wait){if(IN.ph==='in'||IN.ph==='idle'){D.wait=0;IN.lock=0;if(STICK.id!==null)try{STICK.move({clientX:STICK.lx,clientY:STICK.ly})}catch(e){}}else{return}}D.p=Math.min(1,D.p+dt/.72);dorDraw(D.p);if(D.p>=1){D.on=0;D.cv.style.display='none';INX.fade.style.visibility=''}}
// ---- the calm screen: the satchel and one small ghost at the edge. What you can do hangs as a paper tag on the thing itself ----
{const st=document.createElement('style');st.id='v22css';const C='html.touch body.flcalm.walk.v22c';st.textContent=`
${C} :is(#zoom,#emoteBtn,.spk,#mochaPill,#sky){opacity:0!important;pointer-events:none!important;transition:opacity .5s}
${C}.v22t :is(#mochaPill,#sky){opacity:1!important;pointer-events:auto!important}
${C} #joy:not(.float){opacity:0!important}
${C} #joy.float{background:rgba(255,250,242,.16)!important;box-shadow:inset 0 0 0 1.5px rgba(255,250,242,.55)!important;backdrop-filter:none!important}${C} #joy.float #knob{font-size:0!important;width:46px!important;height:46px!important;background:rgba(255,250,242,.82)!important}
${C} #near{opacity:0!important;pointer-events:none!important}
${C} #flSat{width:52px!important;height:52px!important;background-size:36px!important;transition:opacity .6s!important}${C}:not(.flfan):not(.v22t) #flSat{opacity:.62}
${C} #edge{width:38px;height:38px;margin:-19px 0 0 -19px;box-shadow:0 0 0 1.5px rgba(227,162,74,.9),0 2px 6px rgba(58,36,32,.2);opacity:.9}${C} #edge .flGh{width:25px;height:25px}${C} #edge .edT{display:none!important}${C} #flDots.v22e{display:none!important}
.v22tag{position:fixed;left:0;top:0;z-index:3;display:none;border:0;margin:0;padding:9px 13px;min-height:40px;max-width:210px;box-sizing:border-box;border-radius:14px 14px 14px 14px;background:#FFF8EC;color:#3A2420;font:800 14px/20px ui-rounded,system-ui,sans-serif;box-shadow:0 2px 0 rgba(58,36,32,.2),0 5px 14px rgba(40,24,16,.22);white-space:nowrap;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;opacity:0;transition:opacity .22s;will-change:transform}
.v22tag::after{content:'';position:absolute;left:50%;bottom:-7px;width:14px;height:8px;margin-left:-7px;background:#FFF8EC;clip-path:polygon(0 0,100% 0,50% 100%)}
.v22tag::before{content:'';position:absolute;inset:-10px}.v22tag.on{opacity:1}.v22tag.sm{padding:0;width:34px;min-height:34px;height:34px;border-radius:17px;text-align:center;font-size:16px;line-height:34px;opacity:0}.v22tag.sm.on{opacity:.92}.v22tag.sm::after{display:none}
body.r9calm .v22tag{opacity:0!important;pointer-events:none!important;transition:opacity 1.2s}
body.v22rest :is(#top,#mochaPill,#sky,.spk,#dock,#flSat,#edge,#flDots,#joy,#zoom,#emoteBtn,#near,.v22tag,#toast,.hudS,#chatwrap,.lbl,#labels,#ptag){opacity:0!important;pointer-events:none!important;transition:opacity 1.2s!important}
html.touch body.flcalm.walk.v22c :is(.nc){background:none!important;box-shadow:none!important;border:0!important;color:#FFFAF2!important;text-shadow:0 0 2px rgba(42,28,22,.9),0 1px 6px rgba(42,28,22,.75),0 0 16px rgba(42,28,22,.45)}html.touch body.flcalm.walk.v22c .nc .ncS{color:#FFFAF2!important;opacity:.95}html.touch body.flcalm.walk.v22c .nc .ncT{font-size:21px;color:#FFFAF2!important}html.touch body.flcalm.walk.v22c #toast{top:calc(88px + env(safe-area-inset-top))!important}
html.touch body.flcalm.walk.v22c.flfan #dock{grid-template-columns:repeat(3,96px)!important}
.walk #dock>#v22wave,.walk #dock>#v22snd{display:block}#v22wave,#v22snd{display:none}`;document.head.appendChild(st);
 const D=$('#dock'),ft=D.querySelector('.flF');const add=(id,l,im,fn)=>{const b=document.createElement('button');b.id=id;b.className='round';b.dataset.fl=l;b.style.backgroundImage=im;b.onclick=()=>{flFan(0);fn()};D.insertBefore(b,ft);return b};
 add('v22wave','Wave',F2I.smile,()=>{try{fanOpen(true)}catch(e){}});add('v22snd','Sound',F2I.on,()=>{const s=document.querySelector('.spk');if(s)s.click()});
 if(EYE.on)document.body.classList.add('v22c')}
const TAGS=[0,1,2].map(i=>{const b=document.createElement('button');b.type='button';b.className='v22tag'+(i?' sm':'');b.dataset.i=i;document.body.appendChild(b);b.addEventListener('click',e=>{e.stopPropagation();tagGo(+b.dataset.j)});return{el:b,on:0,tx:'',x:0,y:0,j:-1}}),TGV=new THREE.Vector3(),TGP={x:0,y:0,vis:false};
function tagGo(j){const Q=F2Q,c=Q.L[j];if(!c)return;try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}if(j!==Q.i){Q.man=c[0]+(c[2]==='mocha'?'m':'');Q.manT=performance.now()+4000;POP.prT=0;flPrompt()}$('#near').click()}
function tagAt(c,o){const k=c[0],a=c[2];o.y=-99;
  if(k==='talk'&&TK.near){tkPos(TK.near.id,o);o.y=TK.near.id==='board'?3.6:TK.near.id==='mocha'?mocha.position.y+1.55*growScale():navFloor(o.x,o.z)+2.75;return 1}
  const d=k==='enter'?a[1]:k==='knock'?a:k==='in'?(a==='mocha'?inDoorOf('home'):INX.door):null;if(d&&d.wx!=null){o.x=d.wx;o.z=d.wz;o.y=(IN.on?IN.fy:navFloor(d.wx+d.nx,d.wz+d.nz))+(IN.on?1.2:3.15);return 1}
  if(k==='sit'&&a){const q=seatSlot(a[0],a[1]);o.x=q.x;o.z=q.z;o.y=(a[0].y0||0)+(a[0].h||.6)+1;return 1}
  if((k==='note'||k==='cab'||k==='v21')&&a&&isFinite(a.x)&&isFinite(a.z)){o.x=a.x;o.z=a.z;o.y=navFloor(a.x,a.z)+2.4;return 1}
  o.x=YOU.x;o.z=YOU.z;o.y=visitor.position.y+(YOU.seat?2.1:2.75);return 1}
function tagTick(dt){const E=EYE,live=E.on&&F2U.on&&camS.mode==='walk'&&!POP.busy&&!F2U.fan&&!DOR.on&&IN.k<.4&&!E.rest.on,Q=F2Q,L=Q.L;let n=0;const own=[];
  for(let s=0;s<3;s++){const t=TAGS[s];let j=-1;if(live&&POP.pl&&L.length)j=s===0?Q.i:(()=>{let m=0;for(let i=0;i<L.length;i++)if(i!==Q.i&&++m===s)return i;return -1})();
    if(j<0||!L[j]){if(t.on){t.on=0;t.el.classList.remove('on');t.h=.25}else if(t.h>0&&(t.h-=dt)<=0)t.el.style.display='none';continue}
    const c=L[j];tagAt(c,TGV);flProj(TGP,TGV.x,TGV.y,TGV.z);let tx=String(c[1]).replace(/^(\S+) (Enter|Talk to) /,'$1 ');const ic=tx.split(' ')[0];if(s)tx=ic;if(t.tx!==tx){t.tx=tx;t.el.textContent=tx;t.w=0}t.el.dataset.j=j;if(!t.on){t.el.style.display='block';t.on=1;t.w=0;t.sn=1;requestAnimationFrame(()=>t.on&&t.el.classList.add('on'))}if(!t.w){t.w=t.el.offsetWidth||80;t.hh=t.el.offsetHeight||40}
    let x=TGP.x,y=TGP.y;if(!TGP.vis){x=innerWidth/2;y=innerHeight*.6}x=clamp(x,t.w/2+12,innerWidth-t.w/2-12);y=clamp(y,96,innerHeight*.72);for(const o of own)if(Math.abs(o.x-x)<(o.w+t.w)/2+8&&Math.abs(o.y-y)<44)y=o.y+48;own.push({x,y,w:t.w});
    const q=t.sn?1:Math.min(1,dt*14);t.sn=0;t.x+=(x-t.x)*q;t.y+=(y-t.y)*q;t.el.style.transform=`translate(${(t.x-t.w/2).toFixed(1)}px,${(t.y-t.hh-8).toFixed(1)}px)`}
  const c=document.body.classList;F2U.dot.classList.toggle('v22e',!F2U.dots0)}
// his line at the top shows itself for four seconds when he starts something new, or when you tap the ghost at the edge
let pT='',pU=0;function pillTick(now){if(!EYE.on)return;const t=$('#mochaPill .status').textContent;if(t!==pT){if(pT)pU=now+4200;pT=t}document.body.classList.toggle('v22t',(now<pU&&!POP.nc.on)||F2U.fan>0)}
{const f=popTick;popTick=function(dt){f.apply(this,arguments);try{dorTick(dt);tagTick(dt);pillTick(performance.now())}catch(e){EYE.err=e.message}}}
// ---- tap the thing itself: a person far away (he walks over and says hello), Mocha (the same, never a switch of the view), yourself (your moods) ----
{const f=talkTap;talkTap=function(){if(EYE.woke&&performance.now()-EYE.woke<350)return true;if(f.apply(this,arguments))return true;if(!EYE.on||camS.mode!=='walk'||TK.open)return false;let b=null,bt=1e9,V=new THREE.Vector3();
  const ck=(id,o)=>{const h=ray.intersectObject(o,true);if(h.length&&h[0].distance<bt){bt=h[0].distance;b=id}};for(const c of CAST){if(!tkVis(c))continue;c.obj.getWorldPosition(V);if(Math.hypot(V.x-YOU.x,V.z-YOU.z)<=32)ck(c.id,c.obj)}if(mocha.visible&&G.mode!=='trip')ck('mocha',shell);
  if(!b){const me=ray.intersectObject(visitor,true);if(me.length){fanOpen(true);return true}return false}
  const g={id:b,t:T,rt:0};EYE.go=g;eyGo(g);try{sfx('tok')}catch(e){}return true}}
function eyGo(g){const V=TGV;tkPos(g.id,V);const dx=YOU.x-V.x,dz=YOU.z-V.z,d=Math.hypot(dx,dz)||1,r=1.9;let x=V.x+dx/d*r,z=V.z+dz/d*r;if(!youFree(x,z))for(let i=1;i<12;i++){const a=Math.atan2(dx,dz)+(i%2?1:-1)*Math.ceil(i/2)*.5,X=V.x+Math.sin(a)*r,Z=V.z+Math.cos(a)*r;if(youFree(X,Z)){x=X;z=Z;break}}g.x=V.x;g.z=V.z;g.rt=T;tapGo(x,z,{why:'person',jog:d>14});g.on=1}
{const f=youTick;youTick=function(dt){const g=EYE.go;if(g){const V=TGV;tkPos(g.id,V);const d=Math.hypot(YOU.x-V.x,YOU.z-V.z);if(STICK.id!==null||T-g.t>25||TK.open)EYE.go=null;else if(d<2.7){EYE.go=null;tapStop();YOU.yaw=Math.atan2(V.x-YOU.x,V.z-YOU.z);talkOpen(g.id)}else if(Math.hypot(V.x-g.x,V.z-g.z)>1.6&&T-g.rt>.6||!TG.on&&T-g.rt>.5)eyGo(g)}return f.apply(this,arguments)}}
try{window.__dor=DOR}catch(e){}}
