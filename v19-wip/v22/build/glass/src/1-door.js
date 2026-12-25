// ==== GLASS 1: DOORS ==== the last picture stays, its doorway opens and grows, and the room is already behind it. In and out of every house, and the change from watching to walking. No black, ever.
// DOR: cv/g = the sheet of glass over the town, img = the last picture, p = how far the door is open, wait = the new place is not ready yet, slow = how often the copy took too long (twice: a warm fade for the rest of the day)
var DOR={cv:null,g:null,img:null,ig:null,on:0,p:0,wait:0,wt:0,fr:0,dir:'',x:0,y:0,w:0,h:0,s:1,ms:0,mx:0,slow:0,day:0,n:0,sn:0,col:[255,206,140],coin:[],bg:'',err:null};
const DORQ=matchMedia('(prefers-reduced-motion: reduce)'),dorCalm=()=>DORQ.matches||wdCalm(),dorWarm=()=>DOR.slow>1&&DOR.day===dkey(Date.now());
{const c=DOR.cv=document.createElement('canvas');c.id='v22door';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;display:none';INX.fade.after(c);DOR.g=c.getContext('2d');DOR.img=document.createElement('canvas');DOR.ig=DOR.img.getContext('2d',{alpha:false})}
INX.fade.style.background='radial-gradient(circle at 50% 55%,#FFEFD2 0,#F3D3A2 38%,#DDAE78 100%)';// should the fade itself ever be seen, it is the colour of a lit room
const dorOk=()=>GOV.fr>12&&T>2&&!document.hidden&&!BOOT.on&&!dorWarm();
function dorSnap(){const D=DOR,t=performance.now(),w=innerWidth,h=innerHeight,s=Math.min(1.5,cv.width/w),W=Math.round(w*s),H=Math.round(h*s);if(D.cv.width!==W||D.cv.height!==H){D.cv.width=D.img.width=W;D.cv.height=D.img.height=H}
  renderer.setRenderTarget(null);renderer.render(postScene,postCam);D.ig.drawImage(cv,0,0,W,H);D.s=s;D.ms=+(performance.now()-t).toFixed(1);D.sn++;D.mx=Math.max(D.mx,D.ms);
  if(D.ms>90&&D.sn>1){const k=dkey(Date.now());if(D.day!==k){D.day=k;D.slow=0}D.slow++}}
// where the doorway is in the picture: the real door when it is to be seen, else the place where he stands
function dorSpot(pid,who,d,dir){const D=DOR,q=d||(pid?inDoorOf(pid):IN.pid?inDoorOf(IN.pid):null),W=innerWidth,H=innerHeight;let a=null,b=null;
  if(q&&q.wx!=null&&(dir==='in'?!IN.on:IN.on)){const y=dir==='in'?navFloor(q.wx+q.nx*.6,q.wz+q.nz*.6):IN.fy;a=project(q.wx,y+2.75,q.wz);const ax=a.x,ay=a.y,av=a.vis;b=project(q.wx,y+.02,q.wz);a={x:ax,y:ay,vis:av}}
  if(a&&a.vis&&b.vis&&b.y-a.y>40&&a.x>-20&&a.x<W+20&&b.y>60&&a.y<H-60){D.x=a.x;D.y=(a.y+b.y)/2;D.h=b.y-a.y;D.w=D.h*(q.w>2.4?.8:.46);return}
  const o=who==='mocha'?G:YOU,y=who==='mocha'?mocha.position.y+.4:visitor.position.y+1.2,p=project(o.x,y,o.z);D.x=clamp(p.vis?p.x:W/2,60,W-60);D.y=clamp(p.vis?p.y:H*.55,120,H-160);D.h=dir==='in'?200:170;D.w=D.h*.5}
function dorShow(dir){const D=DOR,n=nightAmt;D.on=1;D.p=0;D.wait=1;D.wt=0;D.fr=0;D.n++;D.dir=dir;D.col=dir==='out'?[Math.round(214-110*n),Math.round(232-96*n),Math.round(250-30*n)]:[255,206,140];D.cv.style.display='block';document.body.classList.add('v22dr');INX.fade.style.visibility='hidden';dorDraw(0);if(dir!=='cut')try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
// a door is under way, by the picture or by the plain warm fade
const dorBusy=()=>DOR.on||IN.ph!=='idle'||IN.k>.02;
function dorPay(){const L=DOR.coin.splice(0);L.forEach((a,i)=>setTimeout(()=>{try{coinFly.apply(null,a)}catch(e){}},120+i*160))}
function dorEnd(){const D=DOR;D.on=0;D.end=performance.now();D.wait=0;document.body.classList.remove('v22dr');D.cv.style.display='none';INX.fade.style.visibility=''}
{const f=inStart;inStart=function(pid,who,d,dir,o){const D=DOR;if(pid&&who==='you'&&byId[pid]&&dir==='in')try{if(glSign(byId[pid],1)){GLN.p=pid;GLN.t=T}}catch(e){}if(IN.ph==='out'||IN.ph==='swap'||IN.ph==='hold'||pid&&!byId[pid]||!dorOk())return f.apply(this,arguments);
  const was=D.on,hard=!!(o&&o.fade===false);let ok=1;if(!was)try{dorSpot(pid,who,d,dir);dorSnap()}catch(e){ok=0;D.err='snap '+e.message}
  const r=f.apply(this,arguments);if(!r||!ok)return r;try{const real=!hard&&!(o&&o.keep)&&(d||who==='mocha'&&pid)&&!was;if(was){D.wait=1;D.p=Math.min(D.p,.02);D.fr=0}else dorShow(dorCalm()||!real?'cut':dir);if(!hard)IN.k=1;/* the picture covers the change: no need to wait for a fade */}catch(e){D.err='door '+e.message;dorEnd()}return r}}
{const f=setCamMode;setCamMode=function(m){const D=DOR;if(m===camS.mode||!dorOk()||D.on||T<4)return f.apply(this,arguments);let ok=1;try{dorSnap()}catch(e){ok=0;D.err='mode '+e.message}const r=f.apply(this,arguments);if(ok&&camS.mode===m)try{D.x=innerWidth/2;D.y=innerHeight*.55;D.w=90;D.h=190;dorShow('cut');if(!IN.on&&m==='follow'){camS.tx=G.x;camS.ty=G.y;camS.tz=G.z}FL.snap=1}catch(e){D.err='mode '+e.message;dorEnd()}return r}}
{const f=inTick;inTick=function(dt){return f.call(this,dorWarm()&&IN.ph!=='idle'&&dt>0?dt*1.4:dt)}}
function dorArch(g,x,y,w,h){const r=w/2;g.beginPath();g.moveTo(x-r,y+h/2);g.lineTo(x-r,y-h/2+r);g.arc(x,y-h/2+r,r,Math.PI,0);g.lineTo(x+r,y+h/2);g.closePath()}
function dorDraw(p){const D=DOR,g=D.g,s=D.s,W=D.cv.width,H=D.cv.height,e=p*p*(3-2*p);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
  if(D.dir==='cut'){g.globalAlpha=1-e;const z=dorCalm()?1:1+e*.05;g.drawImage(D.img,(W-W*z)/2,(H-H*z)/2,W*z,H*z);g.globalAlpha=1;return}
  const z=1+e*(D.dir==='in'?1.25:.3),X=D.x*s,Y=D.y*s,[r,gg,b]=D.col;g.setTransform(z,0,0,z,X-X*z,Y-Y*z);g.drawImage(D.img,0,0,W,H);
  // the light of the other side falls out of the doorway first
  const lw=D.w*s,lh=D.h*s,k=(D.wait?.10+.22*Math.min(1,D.wt*5):.32+.68*Math.min(1,p*3.6)),grow=1+Math.pow(e,2.2)*8,R=lh*(1.05+e*2.4),gr=g.createRadialGradient(X,Y,lw*.2,X,Y,R);gr.addColorStop(0,`rgba(${r},${gg},${b},${.72*k})`);gr.addColorStop(.35,`rgba(${r},${gg-10},${b-14},${.32*k})`);gr.addColorStop(1,`rgba(${r},${gg-20},${b-24},0)`);g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3);
  g.globalCompositeOperation='destination-out';const o=clamp((p-.03)/.12,0,1);if(o>0)for(const [q,al] of [[1.16,.18],[1.10,.25],[1.05,.35],[1,1]]){g.globalAlpha=o*al;dorArch(g,X,Y,lw*grow*q,lh*grow*(1+(q-1)*.6));g.fill()}
  if(p>.62){g.globalAlpha=clamp((p-.62)/.33,0,1);g.setTransform(1,0,0,1,0,0);g.fillRect(0,0,W,H)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function dorTick(dt){const D=DOR;if(D.coin.length&&!dorBusy())dorPay();if(!D.on){if(D.end&&performance.now()-D.end>15e3){D.end=0;D.cv.width=D.cv.height=D.img.width=D.img.height=1}/* the two sheets are given back */return}if(!(dt>0))dt=.016;D.wt+=dt;
  if(D.wait){D.fr++;const go=(IN.ph==='in'||IN.ph==='idle')&&D.fr>(D.dir==='cut'?3:1);if(!go&&D.wt<4){dorDraw(0);return}D.wait=0;IN.lock=0;if(STICK.id!==null)try{STICK.move({clientX:STICK.lx,clientY:STICK.ly})}catch(e){}}
  D.p=Math.min(1,D.p+Math.min(dt,.06)/(D.dir==='cut'?(dorCalm()?.25:.42):D.dir==='in'?.70:.56));dorDraw(D.p);if(D.p>=1)dorEnd()}
// coins, name cards and notices wait until the door is through
{const f=polFading;polFading=function(){return !!DOR.on||f.apply(this,arguments)}}
{const f=coinFly;coinFly=function(){if(dorBusy()){if(DOR.coin.length<4)DOR.coin.push([...arguments]);return}return f.apply(this,arguments)}}
{const f=ntcTick;ntcTick=function(now){if(dorBusy()){const N=POP.ntc;N.gap=Math.max(N.gap,now+260);if(N.cur)N.until=Math.max(N.until,now+500)}return f.apply(this,arguments)}}
// the yellow ring on the ground is for a place he was sent to; a door or a thing needs none
{const f=tapGo;tapGo=function(x,z,o){const r=f.apply(this,arguments);if(o&&/^(door|thing)$/.test(o.why))TGRING.visible=false;return r}}
