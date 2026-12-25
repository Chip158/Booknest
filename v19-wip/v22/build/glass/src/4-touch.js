// ==== GLASS 5: TOUCH THE THING ==== a person far away (he walks over and says hello), Mocha (the same, never a switch of the view), himself (his moods), the counter, the mailbox, the wheel, the Needle, the fountain, the tram, and everything that carries a tag
let glG=null;/* what he is on his way to: {id|spot, run, r, t} */const GLV=new THREE.Vector3(),GLRY=new THREE.Vector3();
const glFar=(x,z)=>Math.hypot(x-YOU.x,z-YOU.z),glRay=(x,y,z)=>{const o=ray.ray.origin,d=ray.ray.direction;GLRY.set(x-o.x,y-o.y,z-o.z);const t=GLRY.dot(d);if(t<.5)return 1e9;return Math.sqrt(Math.max(0,GLRY.lengthSq()-t*t))},glAlong=(x,y,z)=>{const o=ray.ray.origin,d=ray.ray.direction;return(x-o.x)*d.x+(y-o.y)*d.y+(z-o.z)*d.z};
// is a house in front of it?
const glWall=(x,z,far)=>{const o=ray.ray.origin,d=ray.ray.direction;try{return !!tapBuilding(o,d,Math.max(.5,far-2.5))}catch(e){return false}};
function glPerson(sx,sy){let b=null,bt=1e9;const near=(id,obj,mesh,y)=>{obj.getWorldPosition(GLV);const d=glFar(GLV.x,GLV.z);if(d>32||inPlaceAt(GLV.x,GLV.z)!==(IN.on?IN.pid:null)&&(IN.on||inPlaceAt(GLV.x,GLV.z)))return;const h=ray.intersectObject(mesh,true);if(h.length&&h[0].distance<bt){bt=h[0].distance;b=id;return}
    // a thumb is wide: close beside them counts too
    if(d>5){flProj(TGQ,GLV.x,GLV.y+y,GLV.z);if(TGQ.vis&&Math.hypot(TGQ.x-sx,TGQ.y-sy)<24){const t=glAlong(GLV.x,GLV.y+y,GLV.z)+3;if(t<bt&&!glWall(GLV.x,GLV.z,t-3)){bt=t;b=id}}}};
  for(const c of CAST)if(tkVis(c))near(c.id,c.obj,c.obj,1.1);if(mocha.visible&&G.mode!=='trip')near('mocha',mocha,shell,.2);GLV.w=0;return b?{id:b,d:bt}:null}
function glSpot(x,z,r){const dx=YOU.x-x,dz=YOU.z-z,d=Math.hypot(dx,dz)||1,ok=(a,b)=>youFree(a,b)&&(IN.on?inPlaceAt(a,b)===IN.pid:!inPlaceAt(a,b));let a=x+dx/d*r,b=z+dz/d*r;if(ok(a,b))return[a,b];for(const R of [r,r+.7,r+1.5])for(let i=1;i<16;i++){const q=Math.atan2(dx,dz)+(i%2?1:-1)*Math.ceil(i/2)*.42,X=x+Math.sin(q)*R,Z=z+Math.cos(q)*R;if(ok(X,Z))return[X,Z]}return null}
function glWhere(g){if(g.id){const c=CASTB[g.id];tkPos(g.id,GLV);/* a keeper behind the counter: he stands before it */if(IN.on&&c&&c.kind==='keeper'&&IN.P&&c.home===IN.pid&&IN.P.spots&&IN.P.spots.counter){const q=toWorld(IN.P,IN.P.spots.counter[0],IN.P.spots.counter[1]);if(Math.hypot(q.x-GLV.x,q.z-GLV.z)<3)return[GLV.x,GLV.z,q]}return[GLV.x,GLV.z,null]}const q=g.at();return q?[q[0],q[1],null]:null}
function glWalk(g){const w=glWhere(g);if(!w)return false;const [x,z,s]=w,p=s?[s.x,s.z]:g.exact?[x,z]:glSpot(x,z,g.r||1.9);if(!p)return false;g.x=x;g.z=z;g.gx=p[0];g.gz=p[1];g.rt=T;g.n=(g.n||0)+1;tapGo(p[0],p[1],{why:'thing',jog:glFar(x,z)>13});return true}
function glGo(g){g.t=T;g.in=IN.pid;if(glDone(g))return true;if(!glWalk(g))return false;glG=g;try{sfx('tok')}catch(e){}return true}
function glDone(g){const w=glWhere(g);if(!w)return false;const d=glFar(w[0],w[1]);const ok=g.ok?g.ok():g.id?d<2.75||w[2]&&glFar(w[2].x,w[2].z)<.7:d<(g.r||1.9)+.7;if(!ok)return false;tapStop();YOU.yaw=Math.atan2(w[0]-YOU.x,w[1]-YOU.z);glG=null;try{if(g.id)talkOpen(g.id);else g.run()}catch(e){EYE.err='thing '+e.message}return true}
function glWalkTick(){const g=glG;if(!g)return;if(g.hold)g.hold();if(STICK.id!==null&&Math.hypot(JOY.x,JOY.y)>.15||T-g.t>32||TK.open||DECO.on||g.in!==IN.pid||P21R.on||camS.mode!=='walk'){glG=null;return}
  if(g.id){tkPos(g.id,GLV);const pl=inPlaceAt(GLV.x,GLV.z);if(pl!==(IN.on?IN.pid:null)){glG=null;tapStop();return}}
  if(glDone(g))return;if(TG.on&&TG.why!=='thing'){glG=null;return}/* he tapped somewhere else */const w=glWhere(g);if(!w){glG=null;return}if(Math.hypot(w[0]-g.x,w[1]-g.z)>1.6&&T-g.rt>.6||!TG.on&&T-g.rt>.5){if(g.n>14||!glWalk(g)){glG=null}}}
{const f=youTick;youTick=function(dt){try{glWalkTick()}catch(e){glG=null;EYE.err='go '+e.message}return f.apply(this,arguments)}}
// his moods open round his feet
function glMood(){fanOpen(true);if(!Y18.fan)return;flProj(TGQ,YOU.x,visitor.position.y,YOU.z);const w=5*44+4*8+12,W=innerWidth,H=innerHeight;EMF.style.flexDirection='row';EMF.style.left=clamp(TGQ.x-w/2,8,W-w-8).toFixed(0)+'px';EMF.style.top=clamp(TGQ.y+14,120,H-150).toFixed(0)+'px';document.body.classList.add('v22fan')}
{const f=fanOpen;fanOpen=function(){const r=f.apply(this,arguments);if(!Y18.fan)document.body.classList.remove('v22fan');return r}}
// one coin a day for the heron
function glWish(){const s=byId.square;YOU.yaw=Math.atan2(s.x-YOU.x,s.z-YOU.z);try{youGesture('wave',1.1)}catch(e){}const r=b36Wish();setTimeout(()=>{try{sfx('plip',{x:s.x,z:s.z,g:.8});p21Puffs(s.x,1.4,s.z,8,1.2)}catch(e){}},420);
  toast(r.ok?'🪙 plink. It glints down there with all the others. Tomorrow feels a little luckier.':r.why==='coins'?'🪙 A wish costs one coin. The heron is firm about that.':'🪙 One wish a day. The heron keeps count.')}
V21.act.push({id:'glwish',ic:'🪙',near:(x,z)=>{const q=byId.square,d=Math.hypot(x-q.x,z-q.z);return d<5.1&&S.you&&S.you.wf!==b36Day()&&(S.you.coins|0)>0&&!KR.on?d:0},at:()=>{const q=byId.square,d=Math.hypot(YOU.x-q.x,YOU.z-q.z)||1;return[q.x+(YOU.x-q.x)/d*2.2,1.1,q.z+(YOU.z-q.z)/d*2.2]},label:'Make a wish',run:()=>glWish()});
// the things of the town. Each: how near the tap must be to it, where to walk, what happens there
function glThing(sx,sy){const o=ray.ray.origin;let b=null;
  // everything that would carry a tag if he stood there
  for(const a of V21.act){if(IN.on?a.in!==IN.pid:a.in)continue;let q=null;try{q=typeof a.at==='function'?a.at():TAGAT[a.id]&&TAGAT[a.id]()}catch(e){}if(!q||!isFinite(q[0]))continue;const d=glFar(q[0],q[2]);if(d>24||a.id==='hh'||a.id==='krride'||a.id==='gum'||a.id==='last3stone'||a.id==='glwish')continue;flProj(TGQ,q[0],q[1],q[2]);if(!TGQ.vis)continue;const e=Math.hypot(TGQ.x-sx,TGQ.y-sy);if(e<34&&(!b||e<b.e)&&!glWall(q[0],q[2],glAlong(q[0],q[1],q[2])))b={e,a,q}}
  if(b){const a=b.a,near=()=>{let d=0;try{d=a.near(YOU.x,YOU.z)}catch(e){}return d===true||d>0};if(a.id==='tram')return glTram();return{at:()=>{const q=typeof a.at==='function'?a.at():TAGAT[a.id]();return q&&[q[0],q[2]]},r:1.3,ok:near,run:()=>{if(near())p21Run(a)}}}
  if(IN.on){const P=IN.P,s=P&&P.spots&&P.spots.counter;if(s&&SHOP.in===IN.pid){const q=toWorld(P,s[0],s[1]),t=toWorld(P,s[0],s[1]-1);if(Math.min(glRay(t.x,IN.fy+.95,t.z),glRay(t.x-1,IN.fy+.95,t.z),glRay(t.x+1,IN.fy+.95,t.z))<.75&&!glGoods(sx,sy))return{at:()=>[q.x,q.z],exact:1,ok:()=>glFar(q.x,q.z)<.8,run:()=>{YOU.yaw=Math.atan2(t.x-YOU.x,t.z-YOU.z);openAll(IN.pid)}}}return null}
  const tr=glTram(1);if(tr)return tr;
  const m=CB&&CB.A&&CB.A.find(a=>a.act==='mail');if(m&&glFar(m.x,m.z)<32&&glRay(m.x,m.y,m.z)<.75+.012*glAlong(m.x,m.y,m.z)&&!glWall(m.x,m.z,glAlong(m.x,m.y,m.z)))return{at:()=>[m.x,m.z],r:1.3,run:()=>cabinAct(m)};
  const f=byId.square;if(glFar(f.x,f.z)<30&&glRay(f.x,1.3,f.z)<2.3&&!glWall(f.x,f.z,glAlong(f.x,1.3,f.z)-1.5))return{at:()=>[f.x,f.z],r:4.1,run:glWish};
  const ride=(id,x,y,z,r,X,Z)=>{const a=V21.act.find(q=>q.id===id);if(!a||glFar(x,z)>42||glRay(x,y,z)>r||glWall(x,z,glAlong(x,y,z)-6))return null;const near=()=>{const d=a.near(YOU.x,YOU.z);return d===true||d>0};return{at:()=>[X,Z],r:2.4,ok:near,run:()=>{if(near())p21Run(a)}}};
  const w=byId.wheel;return ride('p21wheel',w.x,(w.h||30)*.52,w.z,12.5,w.x+3,w.z)||ride('p21needle',NEL.cx,3,NEL.cz,2.6,NEL.dx,NEL.dz)}
function glGoods(sx,sy){const E=CATD&&CATD.D[IN.pid];if(!E||!E.grp||!E.items)return false;for(const it of E.items){if(!(it.n>0))continue;const w=itemW(E,it),q=project(w.x,w.y,w.z);if(q.vis&&Math.hypot(q.x-sx,q.y-sy)<26)return true}return false}
// the tram waits while he comes
function glTram(hit){let R=null;try{R=__PX.TR}catch(e){}if(!R||R.you||R.out||!isFinite(R.x)||glFar(R.x,0)>30)return null;if(hit){const o=ray.ray.origin,d=ray.ray.direction;let a=0,b=70;for(const [q,e,l,h] of [[o.x,d.x,R.x-3.5,R.x+3.5],[o.y,d.y,-.1,3.7],[o.z,d.z,-1.25,1.25]]){if(Math.abs(e)<1e-5){if(q<l||q>h)return null;continue}const u=(l-q)/e,v=(h-q)/e;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(a>=b)return null}
  const a=V21.act.find(q=>q.id==='tram');if(!a)return null;const t0=T;return{at:()=>{const q=a.at();return[q[0],YOU.z>0?1.9:-1.9]},exact:1,hold:()=>{if(T-t0<16)R.hold=T+2},ok:()=>{const d=a.near(YOU.x,YOU.z);return d===true||d>0},run:()=>p21Run(a)}}
{const f=tap;tap=function(x,y,jog){if(EYE.woke&&performance.now()-EYE.woke<350)return;if(!glOn()||camS.mode!=='walk'||TK.open||P21R.on||V21P.arv||DOR.on||KR.on||POP.busy||DECO.on||HH.on)return f.apply(this,arguments);let g=null;
  try{ndc.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(ndc,camera);glG=null;const p=glPerson(x,y);let o=null;try{o=__PX&&__PX.hit?__PX.hit(ray,1):null;if(o&&Math.abs(o.z)<1.7&&Math.abs(o.x-__PX.TR.x)<4.2&&glTram(1))o=null/* somebody on the tram: he means the tram */}catch(e){}
    if(o&&(!p||o.hitD<p.d-.3))return f.apply(this,arguments);// a passer-by: crowd answers for them
    if(p){g={id:p.id};const c=CASTB[p.id];if(c&&c.kind==='pet')g=null;else{if(!glGo(g))f.apply(this,arguments);return}}
    if(!g){const me=ray.intersectObject(visitor,true);if(me.length){glMood();return}}
    if(!g&&!YOU.seat){g=glThing(x,y);if(g&&glGo(g))return}
  }catch(e){EYE.err='tap '+e.message}return f.apply(this,arguments)}}
// the small ghost at the edge: his line at the top, and a look in his direction
{const e=$('#edge');e.onclick=()=>{if(!glOn()||camS.mode!=='walk'){setCamMode('follow');return}glPill(performance.now(),4600);GLC.look=T}}
{const f=ctlTick;ctlTick=function(dt){if(GLC.look!=null){const e=ctlN(Math.atan2(YOU.x-G.x,YOU.z-G.z)-CTL.h);if(T-GLC.look>1.6||T<GLC.look||Math.abs(e)<.06||STICK.id!==null||ptrs.size||CAM.cur||camS.mode!=='walk')GLC.look=null;else{CTL.h=ctlN(CTL.h+clamp(e*4,-2.6,2.6)*Math.min(1,(T-GLC.look)*4)*dt);CTL.lkT=T}}return f.apply(this,arguments)}}
