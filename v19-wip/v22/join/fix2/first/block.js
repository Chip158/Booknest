// ==== V22 FIX2 FIRST ==== the first hour and the everyday, played in real time: what stood in the way, came too short, came twice or lay over something. Drawing and paper only: nothing here writes G.act, G.target, G.mode or G.timer
(()=>{const FI=window.__first={err:'',h:0,hold:0,edge:0,moved:0},er=(w,e)=>{if(!FI.err)FI.err=w+' '+e.message},pn=()=>performance.now();
const css=document.createElement('style');css.textContent=`
html.touch body.flcalm #edge{transition:opacity .3s}
html.touch body.flcalm.walk.fiWalk :is(#edge,#uiGo){opacity:0!important;pointer-events:none!important}
#ptag,#p21bag,.p21ask{touch-action:none}
#toast{-webkit-line-clamp:4}`;document.head.appendChild(css);
// ---- 1. a tag he has seen stays until he could read it, and does not blink when the thing under it is gone for a moment ----
const HD={k:'',t:0,l:0,c:null,on:0},HP=new Map(),kyc=c=>c[0]+'|'+c[1];FI.HD=HD;
{const f=tagList;tagList=function(){const O=f.apply(this,arguments);try{const n=pn(),t=TAG.L[0];HD.on=0;if(t&&t.on&&t.c){const k=kyc(t.c);if(k!==HD.k){HD.k=k;HD.t=n;HD.l=n}HD.c=t.c;
  const j=O.findIndex(c=>kyc(c)===k);if(j<0){if((n-HD.t<850||n-HD.l<380)&&t.c[0]!=='nat'){HD.on=1;O.unshift(HD.c)}}else if(j>0&&n-HD.t<850)O.unshift(O.splice(j,1)[0])}else HD.k=''}catch(e){er('hold',e)}return O}}
// (l = when it last had a place of its own in the picture; for a moment longer it stays where it was)
{const f=tagAt;tagAt=function(c,o){const n=pn(),k=kyc(c),mine=k===HD.k&&TAG.L[0].on;let q=HP.get(k);if(!(HD.on&&c===HD.c)){const r=f.apply(this,arguments),lost=o.m==='fix'&&mine&&TAG.idle<.7;/* its place has just gone out of the picture, or he has just set off */if(lost&&n-HD.t<850&&(!q||q.m==='fix')){o.m='seat';return 1}if(o.m!=='off'&&!(lost&&q&&q.m!=='fix')){if(!q){if(HP.size>40)HP.clear();HP.set(k,q={})}q.x=o.x;q.y=o.y;q.m=o.m;q.sd=o.sd;q.hw=o.hw;if(mine)HD.l=n;return r}if(!mine||!q||!(n-HD.t<850||n-HD.l<380))return r}
  if(!q){o.m='off';return 0}o.x=q.x;o.y=q.y;o.m=q.m==='fix'?'seat':q.m;o.sd=q.sd;o.hw=q.hw;o.vis=1;FI.h++;return 1}}
// ---- 2. a tag never lies in the ring of the left thumb: it steps to the right of it or above it, and keeps its words ----
const JQ=[0,0,0,0],joyEl=$('#joy');let jqT=0,jqOn=0;function ring(){const n=pn();if(n>jqT){jqT=n+160;jqOn=0;if(joyEl&&TOUCH&&camS.mode==='walk'){const r=joyEl.getBoundingClientRect();if(r.width>20&&+getComputedStyle(joyEl).opacity>.25){JQ[0]=r.left+4;JQ[1]=r.top+4;JQ[2]=r.right-4;JQ[3]=r.bottom-4;jqOn=1}}}return jqOn}
{const f=tagPut;tagPut=function(o,w,h,own,sm){const r=f.apply(this,arguments);try{if(!r||!ring())return r;const X=TAGR[0],Y=TAGR[1],hit=(x,y)=>x-w/2<JQ[2]&&x+w/2>JQ[0]&&y-h/2<JQ[3]&&y+h/2>JQ[1];if(!hit(X,Y))return r;
  const I=TAG.I||HUD.ins(),W=innerWidth,x0=10+w/2,x1=W-10-w/2,y0=I.t+70,y1=innerHeight-I.b-26-h/2,R=JQ[2]+8+w/2,U=JQ[1]-8-h/2,tn=TAG.thin,C=[[Math.max(X,R),Y],[X,U],[Math.max(X,x0),U-24],[R,y1],[R,U],[R,Y-34],[R,Y-68],[R,U+40]];/* first where it does not lie on his legs either */
  for(const th of tn?[0,tn]:[tn]){TAG.thin=th;for(const [x,y] of C){if(x<x0||x>x1||y<y0||y>y1+1||hit(x,y)||tagHit(x-w/2,y-h/2,x+w/2,y+h/2,own))continue;TAG.thin=tn;TAGR[0]=x;TAGR[1]=y;TAGR[2]='';FI.moved++;return 1}}TAG.thin=tn}catch(e){er('ring',e)}return r}}
// ---- 3. the small ghost at the edge comes when he stands and looks round, not in every picture of a walk; and it never sits on a board ----
const POSTS=[[1.3,6.3],[59.7,6.3],[1.3,-41.7],[59.7,-41.7],[1.3,51.7],[72.3,51.7]],PQ={x:0,y:0,vis:false},BD=[];let bdT=0,mvT=0,stT=0,eoff=0;
function boards(){BD.length=0;if(IN.on)return;for(const p of glSigns())if(Math.abs(p.x-YOU.x)<34&&Math.abs(p.z-YOU.z)<34){const r=glSign(p,0);if(r)BD.push(r[0]-4,r[1]-4,r[2]+4,r[3]+4)}
  for(const [x,z] of POSTS){if(Math.hypot(x-YOU.x,z-YOU.z)>22)continue;const y=navFloor(x,z);flProj(PQ,x,y+3.05,z);if(!PQ.vis)continue;const d=Math.hypot(camera.position.x-x,camera.position.y-y-3,camera.position.z-z),k=innerHeight/2/Math.tan(camera.fov*Math.PI/360)/Math.max(1,d);BD.push(PQ.x-1.35*k,PQ.y-.7*k,PQ.x+1.35*k,PQ.y+.7*k)}}
function edgeTick(now){const b=document.body.classList;if(!glOn()||camS.mode!=='walk'){if(FI.edge){FI.edge=0;b.remove('fiWalk')}mvT=0;return}
  const mv=YOU.moving>.08&&!YOU.seat;if(mv){mvT=mvT||now;stT=0}else{stT=stT||now;if(now-stT>250)mvT=0}const hide=mvT&&now-mvT>900?1:FI.edge&&!mv&&now-stT<900?1:mv&&FI.edge?1:0;if(hide!==FI.edge){FI.edge=hide;b.toggle('fiWalk',!!hide)}
  /* 'Go see Mocha' hangs on his gate: not a second paper 'Go to Mocha' beside it */if(TAG.L.some(t=>t.on&&t.c&&t.c[0]==='in'&&t.c[2]==='mocha'))try{window.__ui22.go=0}catch(e){}
  const e=POP.edge||$('#edge');if(hide||!e||e.style.display!=='flex')return;const x=parseFloat(e.style.left)||0,y=parseFloat(e.style.top)||0;
  if(now>bdT){bdT=now+240;boards();const on=o=>{for(let i=0;i<BD.length;i+=4)if(x+22>BD[i]&&x-22<BD[i+2]&&y+o+22>BD[i+1]&&y+o-22<BD[i+3])return 1;return 0};if(on(eoff)){let g=0;for(let i=1;i<9&&!g;i++)for(const s of [1,-1]){const o=s*i*26;if(y+o<96||y+o>innerHeight*.6||on(o))continue;eoff=o;g=1;break}if(!g)eoff=0}else if(eoff&&!on(0))eoff=0}
  if(eoff)e.style.top=(y+eoff)+'px'}
// ---- 4. a heart, a star, an exclamation mark beside the face when words stand over it: the bubble lay on it ----
const EQ={x:0,y:0,vis:false},ER=new THREE.Vector3();const said=o=>{for(const s of POPB){if(!s.el.classList.contains('show')||s.el._off||s.el.style.visibility==='hidden')continue;const q=s.w==='mocha'?mocha:s.w==='wendell'?wObj:s.w==='k'?kBub&&kBub.k&&kBub.k.obj:s.b&&s.b.k&&s.b.k.obj;if(q===o)return 1}return 0};
{const f=emoTick;emoTick=function(dt){const r=f.apply(this,arguments);try{for(const m of EMO_ON){const u=m.userData,o=u.obj;if(!m.visible)continue;const w=said(o)?1:0;u.fk=u.t<=(dt||0)*1.5?w:clamp((u.fk||0)+(w?1:-1)*(dt||0)*6,0,1);if(!(u.fk>0))continue;if(!u.fs||u.t<=(dt||0)*1.5){/* on the side with more room, away from whoever stands before him */flProj(EQ,m.position.x,m.position.y,m.position.z);let s=EQ.vis&&EQ.x>innerWidth*.62?-1:1;if(o!==visitor&&camS.mode==='walk'){const x=EQ.x;flProj(EQ,YOU.x,visitor.position.y+1.2,YOU.z);if(EQ.vis&&Math.abs(EQ.x-x)<innerWidth*.4&&x>innerWidth*.2&&x<innerWidth*.8)s=EQ.x>x?-1:1}u.fs=s}
  const sc=o.scale.y||1,k=u.fk*(o===mocha?Math.max(.95,sc):sc);ER.set(1,0,0).applyQuaternion(camera.quaternion);m.position.addScaledVector(ER,u.fs*.9*k);m.position.y-=.38*k}}catch(e){er('emo',e)}return r}}
// ---- 5. notices: a long one comes in two, each whole; "closed" is said once ----
{const f=ntcPush;ntcPush=function(t,o){try{t=String(t||'').trim();if(/^📬 A package from Mom & Dad just came/.test(t)){if(FI.ml&&pn()-FI.ml<9e5)t='📬 And one more package for Mocha! Mom & Dad mean it this year.';FI.ml=pn()}if(TOUCH&&innerWidth<innerHeight&&t.length>104&&!(o&&o.tap)){let b=-1;for(const m of t.matchAll(/[.!?]["”’)]*\s+(?=\S)| · /g)){const i=m.index+(m[0]===' · '?0:m[0].trimEnd().length);if(i>=24&&t.length-i>=18&&(b<0||Math.abs(i-t.length/2)<Math.abs(b-t.length/2)))b=i}if(b>0){f.call(this,t.slice(0,b).trim(),o);return f.call(this,t.slice(b).replace(/^\s*·?\s*/,''),o)}}}catch(e){er('ntc',e)}return f.apply(this,arguments)}}
// a notice he could read before a card came over it does not come back after the card
{const f=ntcShow;ntcShow=function(x){FI.nS=pn();return f.apply(this,arguments)}}
{const f=ntcHide;ntcHide=function(back){const c=POP.ntc.cur;if(back&&c&&pn()-(FI.nS||0)>.62*flNtcMs(c.t))return f.call(this,false);return f.apply(this,arguments)}}
{const f=ncShow;ncShow=function(t,s){const r=f.apply(this,arguments);try{const N=POP.ntc,x=N.cur;if(r&&/closed/.test((t||'')+' '+(s||''))){N.q=N.q.filter(q=>!/ is closed, /.test(q.t));if(x&&/ is closed, /.test(x.t))ntcHide()}}catch(e){er('nc',e)}return r}}
// ---- 6. (a tall screen shows two steps to each side: see the edit of flPeekTo) the small ghost at the edge turns the picture to him in a room too, as it does on the street ----
{const e=$('#edge'),f=e.onclick;e.onclick=function(){const r=f.apply(this,arguments);try{if(glOn()&&IN.on&&IN.who==='you'&&IN.see('mocha')&&CAM.cur&&CAM.cur.owner==='room'&&!CAM.cur.lock&&innerWidth<innerHeight){flPeekTo();if(FLR.k){CTL.lkT=T-9;lastLook=T-9;CTL.lkL=0}}}catch(x){er('look',x)}return r}}
// ---- 7. the letter that bobs over Mocha's mailbox: a burnt white square right before the lens when Krampus stood behind it on Christmas morning. It is gone in a scene, in a talk and close to the lens, and by day it does not glare ----
{const f=holFrame;holFrame=function(){const r=f.apply(this,arguments);try{const e=MBX.env,g=MBX.eg;if(e.visible){const c=camera.position,d=Math.hypot(c.x-MBX.x,c.y-e.position.y,c.z-MBX.z);let k=KR.on||TK.open?0:clamp((d-3.6)/2.4,0,1);const q=FI.mk==null?k:FI.mk;k=FI.mk=q+clamp(k-q,-.12,.12);if(k<.02)e.visible=g.visible=false;else{e.material.opacity=k;g.material.opacity=k*(.12+.43*clamp(nightAmt||0,0,1))}}}catch(x){er('mail',x)}return r}}
// ---- 8. a tap counts only where the finger came down: "Decorate" opened the tray, and the same tap went on into the button that now lay under the finger ("Put it all back": "Tap again: undo all?") ----
{let D=null,Dt=0;document.addEventListener('pointerdown',e=>{D=e.pointerType==='touch'&&e.isPrimary?e.target:null;Dt=pn()},{capture:true,passive:true});
document.addEventListener('click',e=>{if(!D||!e.isTrusted||!e.detail||pn()-Dt>1500)return;const d=D,c=e.target;D=null;if(d===c||!d.closest||!(d===cv||d.closest('.v22tag,#ptag,#edge')))return;if(c===cv||c===document.body||c===document.documentElement||d.contains(c)||c.contains&&c.contains(d))return;FI.gc=(FI.gc||0)+1;e.stopPropagation();e.preventDefault()},true)}
// ---- 9. "Watch him" while he looks at the gum wall: a whale far out on the water took the picture, and the lens stood between two walls without him. The sea may only turn the head of the picture where one can see it: nothing stands behind him, nothing between him and the water ----
const seaOpen=(x,z,b,d)=>{const ux=Math.sin(b),uz=Math.cos(b),y=Math.max(0,navFloor(x,z)),cx=x-ux*12,cz=z-uz*12,e=Math.min(d,28);for(const B of LBOX)if(inBuilding(B,cx,cz)||occSeg(B,cx,y+5.5,cz,x,y+1,z)||occSeg(B,x,y+1,z,x+ux*e,y+1,z+uz*e))return false;return true};
{const f=seaWater;seaWater=function(x,z){const w=f.apply(this,arguments);try{if(w&&!seaOpen(x,z,w.b,w.d)){FI.sea=(FI.sea||0)+1;return null}}catch(e){er('sea',e)}return w}}
let seT=0;{const f=seaWatch;seaWatch=function(){const r=f.apply(this,arguments),n=pn();if(SEAW.on&&SEAW.e0&&n>seT){seT=n+500;try{const a=SEAW.e0,dx=a.x-G.x,dz=a.z-G.z;if(!seaOpen(G.x,G.z,Math.atan2(dx,dz),Math.hypot(dx,dz)))seaWatchEnd('walls')}catch(e){er('sea2',e)}}return r}}
// ---- 10. while he waits for your answer on the card, no second thought floats over his head; and nobody asks in the afternoon how the night was
{const f=say;say=function(t,d,k){if(k&&TK.open&&TK.id==='mocha'&&t!=='💭')return;return f.apply(this,arguments)}}
{const f=hqAsk;hqAsk=function(){try{if(hourAt(Date.now())>=12){const j=HQL.findIndex(q=>q[0]==='how did you sleep?');if(j>=0&&!HQ.used.includes(j))HQ.used.push(j)}}catch(e){er('hq',e)}return f.apply(this,arguments)}}
// ---- 11. he walks off with a new thing in his arm: the paper bag is no question any more ----
function bagTick(){const b=document.getElementById('p21bag');if(b&&!b._fi&&STICK.id!==null&&YOU.moving>.1){b._fi=1;setTimeout(()=>{const k=b.isConnected&&b.querySelector('[data-q="keep"]');if(k)k.click()},700)}}
{const f=popTick;popTick=function(){const now=pn();try{edgeTick(now);bagTick();}catch(e){er('tick',e)}return f.apply(this,arguments)}}
})();
// ==== V22 FIX2 FIRST END ====
