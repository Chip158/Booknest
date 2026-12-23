// ==== V21 PLAY B ==== behaviour
// v21 play: the town answers. Arrival pictures (V21.arrive), Mocha's feelings layer and body answers (overlays + one weighted candidate of his own),
// the neighbours' own words, the fogged glass as a gift, one honest button, buying and giving you can feel, rides with him, small answers in the world.
// House rule kept here: nothing below writes G.act, G.target or G.mode. His "comes over" is a candidate in his own localChoose (musCands slot) that a userBias term
// makes likelier; every body answer is drawn on top of what he is doing (moV habits, a lean, a turn) and changes nothing he plans.
const V21P={err:0,v:new THREE.Vector3(),w:new THREE.Vector3(),q:new THREE.Vector3(),arv:null,cf:null,body:null,ride:null,fog:{on:0,end:0,tap:0},seen:{},used:{},tapMs:[],oopT:0,ask:null};
function p21E(e,w){if(V21P.err++<8)console.error('V21 play',w||'',e)}
// S.p21: one short save field. d day key, u hashes of lines said today (cap 160), fd fog day, ft first fog tap done, cd catalog day, cq catalog news waiting, sp story part per neighbour
function p21Fix(s){s=s||S;if(!s||typeof s!=='object')return s;let P=s.p21;if(!P||typeof P!=='object'||Array.isArray(P))P={};const o={d:typeof P.d==='string'?P.d.slice(0,10):'',u:Array.isArray(P.u)?P.u.filter(x=>typeof x==='number').slice(-160):[],fd:typeof P.fd==='string'?P.fd.slice(0,10):'',ft:P.ft?1:0,
  cd:typeof P.cd==='string'?P.cd.slice(0,10):'',cq:Array.isArray(P.cq)?P.cq.filter(x=>typeof x==='string').map(x=>x.slice(0,60)).slice(-6):[],sp:{},ab:{}};
  if(P.sp&&typeof P.sp==='object')for(const k in P.sp)if(CASTB[k])o.sp[k]=Math.max(0,Math.min(9,P.sp[k]|0));if(P.ab&&typeof P.ab==='object')for(const k in P.ab)if(CASTB[k])o.ab[k]=Math.max(0,Math.min(9,P.ab[k]|0));s.p21=o;return s}
function p21S(){if(!S.p21||!Array.isArray(S.p21.u))p21Fix(S);const P=S.p21,d=dkey(Date.now());if(P.d!==d){P.d=d;P.u.length=0}return P}
function p21H(s){let h=7;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
// a line not said yet today (falls back to the least recent); {n} = your name
function p21Pick(L){const P=p21S(),me=p21Name();L=(L||[]).filter(Boolean);if(!L.length)return'';const f=L.filter(s=>!P.u.includes(p21H(s)));const s=(f.length?f:L)[Math.floor(Math.random()*(f.length||L.length))];P.u.push(p21H(s));if(P.u.length>160)P.u.shift();return s.replace(/\{n\}/g,me)}
// one name, never asked again
function p21Name(){return(S.you&&S.you.name)||(S.mem&&S.mem.userName)||'friend'}
// anything that covers the town: a card, the talk box, a sheet, the map, the Today card, the first card
function p21Busy(){try{if(popBusy())return true}catch(e){}try{if(F6.on||R16.on)return true}catch(e){}try{if(wdL.on)return true}catch(e){}return!!V21P.ask}
p21Fix(S);
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.4 THE FOGGED GLASS IS A GIFT: only in his house, at most once a day, never in the first two days, never under a card. It creeps in from the edges to about a
// quarter of the screen, stays 60 to 90 s, and a palm wipe (one long stroke across) clears it. The first time ever, he taps the glass from his side.
{const w0=wdFWant;wdFWant=function(){const F=V21P.fog,r=w0.apply(this,arguments);if(!r){if(F.on&&!IN.on)F.on=0;return r}if(wdF.force)return r;
  if(!IN.on||IN.pid!=='home')return 0;if(Date.now()-(+S.born||0)<2*864e5)return 0;if(p21Busy()&&!(wdF.k>0))return 0;
  const P=p21S(),d=P.d;if(!F.on){if(P.fd===d)return 0;P.fd=d;F.on=1;F.end=0;F.t0=Date.now()}
  if(F.end&&Date.now()>F.end){F.on=0;return 0}return 1}}
// clear in the middle, thick only along the rim (top band a little deeper, where his drawings go)
{const d0=wdFDens;wdFDens=function(x,y){if(wdF.force)return d0.apply(this,arguments);x+=wdF.ox;const por=innerHeight>innerWidth,ex=por?.12:.09,et=por?.15:.2,eb=por?.08:.12;
  const e=Math.min(x/ex,(1-x)/ex,y/et,(1-y)/eb),u=wdE(1.25-e*.9);return u*(.9+.06*Math.sin(x*9+y*5)+.04*Math.sin(y*17-x*6+1))}}
{const t0=wdFTick;wdFTick=function(dt){const r=t0.apply(this,arguments);try{const F=V21P.fog,W=wdF,now=Date.now();if(!F.on||wdF.force)return r;
   if(W.k>=1&&!F.end)F.end=now+6e4+Math.random()*3e4;
   if(p21Busy()&&W.k>0&&!W.P.size){F.end=Math.min(F.end||now,now)}// a card opened: the glass dries
   if(W.k>.55&&!p21S().ft&&!F.tap){F.tap=1;p21S().ft=1;p21FogTap()}}catch(e){p21E(e,'fog')}return r}}
// his three little taps from the inside: three clear dots near him, a soft knock
function p21FogTap(){try{const v=V21P.v.set(G.x,G.y+.9,G.z).project(camera),x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*innerHeight,top=Math.min(innerHeight*.08,y-80);
  [0,1,2].forEach(i=>setTimeout(()=>{try{const s=wdFStroke(innerWidth*.5+(i-1)*26,Math.max(26,top)+(i%2)*6,9,'mo');s.p.push(s.p[0]+.3,s.p[1]);s.n=2;wdF.dirty=1;sfx('tok',{g:.35,k:1.25+i*.05})}catch(e){}},500+i*260));
  setTimeout(()=>{try{moSign('!')}catch(e){}},1400)}catch(e){p21E(e,'fogtap')}}
// a palm wipe: one long stroke across most of the glass
{const a0=wdFAsk;wdFAsk=function(now){try{const F=wdF,s=F.sess[F.sess.length-1];if(s&&s.by==='you'&&s.n>3){let x0=1e9,x1=-1e9;for(let i=0;i<s.n;i++){const x=s.p[i*2]*2;if(x<x0)x0=x;if(x>x1)x1=x}
   if(s.L>innerWidth*.62&&x1-x0>innerWidth*.48){V21P.fog.end=Date.now();F.k=Math.min(F.k,.3);F.S.length=0;F.dirty=1;sfx('swish',{g:.5});F.due=0;return}}}catch(e){p21E(e,'wipe')}return a0.apply(this,arguments)}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.5 ONE HONEST BUTTON: a person within 2.2 counts even when you do not face him; anything that costs coins asks first; no "(over his shoulder)";
// within one room you speak, you do not text; the catalog news goes into the book quietly, once a day; his words go in the talk card OR a bubble, not both.
{const s0=talkScan;talkScan=function(){const r=s0.apply(this,arguments);if(r||camS.mode!=='walk'||TK.open||YOU.seat)return r;let best=null,bd=2.2;
  const t=(id,x,z)=>{const d=Math.hypot(x-YOU.x,z-YOU.z);if(d<bd&&d>.05){bd=d;best=id}};for(const c of CAST){if(!tkVis(c))continue;c.obj.getWorldPosition(V21P.w);t(c.id,V21P.w.x,V21P.w.z)}if(mocha.visible&&G.mode!=='trip')t('mocha',G.x,G.z);
  if(best)TK.near={id:best,name:tkName(best).split(' ')[0]};return TK.near}}
{const m0=mochaReply;mochaReply=function(){const r=m0.apply(this,arguments);return typeof r==='string'?r.replace(/\(over his shoulder\)\s*/g,''):r}}
{const c0=chatMode;chatMode=function(){const r=c0.apply(this,arguments);try{if(r==='text'&&IN.on&&IN.see('mocha')&&G.mode!=='trip')return'person'}catch(e){}return r}}
{const t0=tkSay;tkSay=function(text,o){o=o||{};if(TK.id==='mocha'&&!o.noBub){o=Object.assign({},o,{noBub:1});try{G.talk=Math.min(2,Math.max(1,String(text||'').length/20));babble&&babble('mocha',String(text))}catch(e){}}return t0.call(this,text,o)}}
{const s0=say;say=function(t,dur,think){if(!think&&TK.open&&TK.id==='mocha'&&document.body.classList.contains('talking')){G.talk=Math.min(dur||2,2);return}return s0.apply(this,arguments)}}
// coins: ask first (the Hearth Jar, and any V21.act with a cost)
function p21AskCard(text,yes,no,on){const old=V21P.ask;if(old)try{old.el.remove()}catch(e){}const el=document.createElement('div');el.className='p21ask';el.setAttribute('role','dialog');
  el.innerHTML=`<p>${esc(text)}</p><div><button class="y">${esc(yes||'Yes')}</button><button class="n">${esc(no||'Not now')}</button></div>`;document.body.appendChild(el);const A=V21P.ask={el};
  const end=v=>{if(V21P.ask!==A)return;V21P.ask=null;el.classList.remove('on');setTimeout(()=>el.remove(),260);try{on(v)}catch(e){p21E(e,'ask')}};el.querySelector('.y').onclick=e=>{e.stopPropagation();end(true)};el.querySelector('.n').onclick=e=>{e.stopPropagation();end(false)};
  requestAnimationFrame(()=>el.classList.add('on'));sfx('pop',{g:.5});return A}
{const c0=cabinAct;cabinAct=function(i,o){const a=typeof i==='object'?i:CB.A&&CB.A[i];o=o||{};if(a&&a.act==='jar'&&!o.p21ok){p21AskCard('Drop 10 coins in the Hearth Jar?','Drop 10 🪙','Not now',v=>{if(v)c0.call(this,i,Object.assign({},o,{p21ok:1}))});return{ok:false,why:'asked'}}return c0.apply(this,arguments)}}
function p21Run(a){if(a&&a.cost&&!a.p21ok){p21AskCard(`${typeof a.label==='function'?a.label():a.label}: ${a.cost} coins?`,`Yes, ${a.cost} 🪙`,'Not now',v=>{if(v){a.p21ok=1;try{a.run(a)}finally{a.p21ok=0}}});return}a.run(a)}
// the catalog: no shout, no percent; once a day a quiet line in the book
{const c0=catMilestones;catMilestones=function(){const t0=toast,keep=[];toast=function(m){if(/catalog|found!|%/.test(String(m)))keep.push(String(m));else return t0.apply(this,arguments)};let r;try{r=c0.apply(this,arguments)}finally{toast=t0}
  try{if(keep.length){const P=p21S();for(const m of keep){const q=m.match(/of (.+?) found/i);if(q)P.cq.push(q[1].slice(0,40))}if(P.cq.length>6)P.cq.splice(0,P.cq.length-6);
    if(P.cd!==P.d&&P.cq.length){P.cd=P.d;const L=[...new Set(P.cq)];P.cq.length=0;addEntry('Friends',`${p21Name()} has been finding things for the catalog lately (${L.slice(0,3).join(', ').toLowerCase()}). I keep a page for it, in the back of the book.`,'',Date.now())}}}catch(e){p21E(e,'cat')}return r}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.1 EVERY ARRIVAL IS A PICTURE. V21.arrive[id] = {you:[x,z],cam:[x,y,z],look:[x,y,z],snd} (or KIT's {from,to}); jobs fill it, this table is the stand-in.
// For 2.4 s a camera layer holds the picture (the name card and one sound of the place), you walk the last three steps, then the normal camera takes over.
// A finger ends it at once. Only the camera and your own walker move: nothing of his.
const P21ARR={market:{cam:[-33,2.6,8],look:[-35,5,-12],top:15,snd:'gull'},gumwall:{cam:[-52,2.3,-24.3],look:[-36,1.6,-24.8],snd:'plip'},
 needle:{cam:[1,2.6,-12],look:[7,20,-70],top:51,snd:'elevator'},wheel:{cam:[-52,2.8,40],look:[-84,13,14],top:32,snd:'chime1'},ferry:{cam:[-60,3,53.5],look:[-92,3,45],top:7,snd:'ferry'},
 lighthouse:{cam:[-46,2.8,-76],look:[-64,10,-104],top:29,snd:'foghorn'},troll:{cam:[98,2.4,-42],look:[122,3,-46.5],top:6,snd:'creak'},hill:{cam:[-48,15,-117],look:[8,10,-70],snd:'chickadee'},
 conservatory:{cam:[107,2.6,64],look:[122,4,82],top:11,snd:'plip'},park:{cam:[74,2.8,34],look:[96,1.5,20],snd:'bubbles'},square:{cam:[-19,3,20],look:[-31,2.5,35],snd:'chime'},
 station:{cam:[112,2.6,3],look:[140,6,-1],snd:'chime4'},library:{cam:[27.5,2.4,1],look:[26,5.5,-17],snd:'page'},home:{cam:[44,2.6,68],look:[40,4.5,48],snd:'creak'}};
const P21AV={c0:new THREE.Vector3(),c1:new THREE.Vector3(),l0:new THREE.Vector3(),l1:new THREE.Vector3(),cp:new THREE.Vector3(),lp:new THREE.Vector3(),m:new THREE.Vector3()};
function p21Spec(p){const id=p.id,a=V21.arrive[id];let r=null;
  if(a&&a.you&&a.cam&&a.look)r={you:a.you.slice(0,2),cam:a.cam.slice(0,3),look:a.look.slice(0,3),snd:a.snd||null,top:a.top};
  else if(a&&a.from&&a.to){const t=a.to,f=a.from,d=Math.hypot(t[0]-f[0],t[2]-f[2])||1,u=Math.min(4.5,d*.45);r={you:a.you||[f[0]+(t[0]-f[0])/d*u,f[2]+(t[2]-f[2])/d*u],cam:f.slice(0,3),look:t.slice(0,3),snd:a.snd||null}}
  else if(P21ARR[id]){r=JSON.parse(JSON.stringify(P21ARR[id]));r.you=r.you||[r.cam[0],r.cam[2]]}
  else{const d=fmDoor(p);if(d){const sx=-d.nz,sz=d.nx;r={you:[d.wx+d.nx*3.2,d.wz+d.nz*3.2],cam:[d.wx+d.nx*14+sx*1.2,2.3,d.wz+d.nz*14+sz*1.2],look:[d.wx,4.0,d.wz],snd:'bell',shop:1}}}
  if(!r)return null;if(Array.isArray(r.snd))r.snd=r.snd[0];
  // you stand on the line from the camera to the place, so the picture always has you in its lower middle
  {const c=r.cam,l=r.look,dx=l[0]-c[0],dz=l[2]-c[2],L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,inF=()=>{const vx=r.you[0]-c[0],vz=r.you[1]-c[2],d=Math.hypot(vx,vz)||1;return(vx*ux+vz*uz)/d>.985&&d>4.5&&d<12};
   if(!inF()||!(walkable(r.you[0],r.you[1])&&youFree(r.you[0],r.you[1])))for(const w of[8,7,9,6.5,10,6,11,5.5,12]){const x=c[0]+ux*w,z=c[2]+uz*w;if(walkable(x,z)&&youFree(x,z)&&!inFoot(x,z,.3)){r.you=[x,z];break}}}
  // the spot must be free ground: else the nearest free point on the line from the camera
  let [x,z]=r.you;if(!(walkable(x,z)&&youFree(x,z))){let ok=null;for(let k=1;k<=12&&!ok;k++)for(const s of[1,-1]){const u=x+(r.cam[0]-x)*k/14*s,v=z+(r.cam[2]-z)*k/14*s;if(walkable(u,v)&&youFree(u,v)){ok=[u,v];break}}if(!ok)ok=fmLand(x,z);if(ok){r.you=ok;r.moved=1}}
  return r}
function p21Go(spec,name){if(!spec)return false;const A=P21AV,[yx,yz]=spec.you,c=spec.cam,l=spec.look,yaw=Math.atan2(l[0]-yx,l[2]-yz);
  // three steps back along the way you face, if that ground is free
  let sx=yx-Math.sin(yaw)*2.1,sz=yz-Math.cos(yaw)*2.1;if(!(walkable(sx,sz)&&youFree(sx,sz))){sx=yx;sz=yz}
  YOU.x=sx;YOU.z=sz;YOU.yaw=yaw;try{visitor.rotation.y=yaw}catch(e){}camS.tx=YOU.x;camS.tz=YOU.z;try{CTL.h=yaw+Math.PI}catch(e){}
  A.c0.set(c[0],c[1],c[2]);A.l0.set(l[0],l[1],l[2]);
  // framing: your feet at the bottom of the picture and the top of the place in it; if both cannot fit, the place wins and you stand lower
  if(spec.top!=null){const hv=(camera.fov||60)*Math.PI/360*.86,w=Math.max(1.5,Math.hypot(yx-c[0],yz-c[2])),fe=Math.atan2(navFloor(yx,yz)-c[1],w),D=Math.max(2,Math.hypot(l[0]-c[0],l[2]-c[2])),tp=Math.atan2(spec.top-c[1],D);
   let p=fe+hv;if(tp>p+hv)p=tp-hv;A.l0.y=c[1]+Math.tan(p)*D}V21P.arv={tk:spec.track||null,ok:spec.moved?0:1,t:0,dur:spec.dur||2.4,sx,sz,yx,yz,yaw,name:name||'',k:1,end:0,snd:spec.snd,mo:spec.mo||0};
  if(spec.snd)setTimeout(()=>{try{sfx(spec.snd,{x:(c[0]+l[0])/2,z:(c[2]+l[2])/2,g:.7})}catch(e){}},250);
  if(spec.p){let ok=false;try{POP.front=spec.p;ok=popName(spec.p,undefined,true)}catch(e){}if(!ok&&name)p21Card(name,spec.sub||'')}else if(name)p21Card(name,spec.sub||'');return true}
// the name card: small paper on the lower third, 2 s
function p21Card(t,sub){let el=document.getElementById('p21card');if(!el){el=document.createElement('div');el.id='p21card';el.setAttribute('role','status');document.body.appendChild(el)}el.innerHTML=`<b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2100)}
function p21ArvEnd(fast){const a=V21P.arv;if(!a||a.end)return;a.end=1;a.rel=fast?.25:.6;a.rt=0;YOU.x=a.yx;YOU.z=a.yz}
addEventListener('pointerdown',e=>{if(V21P.arv&&!V21P.arv.end&&V21P.arv.t>.15)p21ArvEnd(true)},true);
// camera layer: just before the bend centre is taken from the camera (fsBend) the picture is set; it lets go over .6 s into the normal camera
{const b0=fsBend;fsBend=function(){try{const a=V21P.arv;if(a){const A=P21AV,n=performance.now(),dt=Math.min(.25,Math.max(0,(n-(a.pn||n))/1000));a.pn=n;a.t+=dt;let k=1;if(a.end){a.rt+=dt;k=1-wdE(a.rt/a.rel);if(k<=0){V21P.arv=null;k=0}}else if(a.t>=a.dur)p21ArvEnd(false);
   if(V21P.arv&&k>0){A.cp.copy(camera.position);camera.getWorldDirection(A.m);A.lp.copy(camera.position).addScaledVector(A.m,20);
    if(a.tk)try{a.tk(A.l0)}catch(e){}const dr=Math.min(1,a.t/2.2),c0=A.c0;A.c1.set(c0.x,c0.y,c0.z);A.c1.x+=(A.l0.x-c0.x)*.035*dr;A.c1.z+=(A.l0.z-c0.z)*.035*dr;// a slow push in
    camera.position.lerpVectors(A.cp,A.c1,k);A.l1.lerpVectors(A.lp,A.l0,k);camera.lookAt(A.l1);skyDome.position.copy(camera.position)}}}catch(e){p21E(e,'arv cam');V21P.arv=null}return b0.apply(this,arguments)}}
// your walker takes the last three steps while the picture holds
{const u0=updateYou;updateYou=function(dt,t){const a=V21P.arv;if(a&&!a.end&&a.t>.7){const f=Math.min(1,(a.t-.7)/1.3),e=f*f*(3-2*f);YOU.x=a.sx+(a.yx-a.sx)*e;YOU.z=a.sz+(a.yz-a.sz)*e;YOU.yaw=a.yaw;const r=u0.apply(this,arguments);YOU.moving=f<1?.6:0;try{animateVisitor(t,YOU.moving)}catch(e){}return r}return u0.apply(this,arguments)}}
{const g0=fmGoPlace;fmGoPlace=function(p,why){const ok=g0.apply(this,arguments);try{if(ok&&p&&why!=='quiet'){const s=p21Spec(p);if(s){s.p=p;p21Go(s,p.id==='cabin'?'Your cabin':p.name);if(FM.went)Object.assign(FM.went,{x:s.you[0],z:s.you[1],arv:1})}}}catch(e){p21E(e,'arrive')}return ok}}
// to Mocha: 4 in front of him on open ground, the camera behind you on his face; he turns and waves (a look and a habit, his plan untouched)
{const g0=fmGoMocha;fmGoMocha=function(){if(G.mode==='trip'||IN.on||placeOf&&(()=>{try{const pl=placeOf(G.x,G.z);return pl&&inBuilding(pl,G.x,G.z)}catch(e){return false}})())return g0.apply(this,arguments);
  try{const fy=G.yaw;for(let i=0;i<16;i++){const a=fy+(i%2?1:-1)*Math.ceil(i/2)*.39,d=4-(i>9?1:0),x=G.x+Math.sin(a)*d,z=G.z+Math.cos(a)*d;if(!(walkable(x,z)&&youFree(x,z)))continue;
     if(!fmTele(x,z))break;const ux=YOU.x,uz=YOU.z,yaw=Math.atan2(G.x-ux,G.z-uz),cx=ux-Math.sin(yaw)*3.6,cz=uz-Math.cos(yaw)*3.6;
     p21Go({you:[ux,uz],cam:[cx,navFloor(ux,uz)+2.3,cz],look:[G.x,G.y+.6,G.z],dur:2.4,mo:1,track:v=>v.set(G.x,G.y+.6,G.z)},'');FM.went={id:'mocha',x:ux,z:uz,why:'mocha',arv:1};
     setTimeout(()=>p21Body('wave',{turn:2.6}),450);return true}}catch(e){p21E(e,'goM')}return g0.apply(this,arguments)}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// HIS BODY ANSWERS (an overlay on top of what he does): turn toward you, lean in, drift a little closer, one of his own habits (wave, nod, hop, twirl, warm, sigh, sip),
// a squish aside when you walk into him. Drawn after updateMocha; G is read, never written.
function p21Body(k,o){o=o||{};const B=V21P.body=Object.assign({k,t:0,dur:o.dur||3.2,turn:o.turn||3,lean:o.lean||0,near:o.near||0},o);
  try{const V=moV;if(k&&moBD&&moBD[k]!=null){V.b=k;V.bt=0;V.bd=moBD[k]*(k==='nod'||k==='sigh'?1.4:1);V.bs=1;V.bk2=0}}catch(e){}if(o.emo)try{emote(mocha,o.emo,1.8)}catch(e){}return B}
{const u0=updateMocha;updateMocha=function(dt,t){const r=u0.apply(this,arguments);try{const B=V21P.body;if(B&&mocha.visible){B.t+=dt;const e=Math.min(1,B.t/.45)*Math.min(1,Math.max(0,(B.dur-B.t)/.6));
    const dx=YOU.x-G.x,dz=YOU.z-G.z,d=Math.hypot(dx,dz)||1;if(B.t<B.turn&&camS.mode==='walk'&&d<14){const y=Math.atan2(dx,dz)-G.yaw,tg=clamp(Math.atan2(Math.sin(y),Math.cos(y)),-1.2,1.2);body.rotation.y+=(tg-body.rotation.y)*Math.min(1,dt*5)}
    if(B.lean)body.rotation.x+=B.lean*e;if(B.near&&d>1.4&&camS.mode==='walk'){const m=Math.min(B.near,d-1.3)*e;mocha.position.x+=dx/d*m;mocha.position.z+=dz/d*m}
    if(B.t>=B.dur)V21P.body=null}
   // you walk into him: he squishes aside with a small "oop"
   if(camS.mode==='walk'&&mocha.visible&&!G.sleep&&G.mode!=='trip'&&!G.ride){const dx=G.x-YOU.x,dz=G.z-YOU.z,d=Math.hypot(dx,dz);if(d<1.05&&YOU.moving){const now=performance.now();if(now-V21P.oopT>6000){V21P.oopT=now;moV.sv-=2.2;try{sfx('boo',{x:G.x,z:G.z,g:.35,k:1.5})}catch(e){}if(bubbleT<=0)say('oop!',1.2);V21P.tapMs.push(['oop',0])}}
     const q=V21P.sq||(V21P.sq={o:0});const want=d<1.15?Math.min(.55,1.15-d):0;q.o+=(want-q.o)*Math.min(1,dt*8);if(q.o>.005){const l=d||1;mocha.position.x+=dx/l*q.o;mocha.position.z+=dz/l*q.o}}}catch(e){p21E(e,'body')}return r}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.2 HE REALLY ANSWERS. A feelings layer before anything else, in person (localReply) and by text (txGeneral). Six or more lines each, never the same one twice
// in a day; in person the body answers too. "come and sit" is his own candidate (musCands slot), made likelier by the userBias term 'v21care' for eight minutes.
const P21F=[
 ['rough',/\b(rough|bad|awful|terrible|horrible|hard|long|crappy|sucky|crummy|lousy|tough|stressful|shitty|worst) (day|week|night|morning|time)\b|\bi'?m (so |really |kinda |a bit |pretty )?(sad|down|upset|depressed|blue|miserable|crying|not ok|not okay|not great|having a hard time)\b|\bfeel(ing)? (so |really )?(sad|down|bad|awful|low|blue|terrible|crappy)\b|\bi cried\b|\bnot (doing )?(so )?(ok|okay|good|well)\b|\beverything sucks\b|\bbad news\b/,
  ['oh no. come here. i\'m not going anywhere 💛','that sounds really heavy, {n}. do you want to tell me, or just sit for a bit?','oh, {n}. i\'m sorry. rough days are allowed. we can make the rest of it soft','i wish i could take the hard part and fold it up small for you','you don\'t have to be okay right now. i\'ll float right here','that\'s a lot. i\'m glad you came to tell me. want some tea?','hey. you did the day. that counts. come sit with me','i\'m listening. ghosts are very good listeners. we have nowhere else to be'],
  {g:'sigh',lean:.12,near:.7,emo:'heart',care:'sit'}],
 ['tired',/\b(i'?m|i am|feel(ing)?|so|really|super|kinda) (so |really |super |very )?(tired|exhausted|sleepy|worn out|drained|wiped|beat|knackered)\b|\bno energy\b|\bneed (a )?nap\b|\bcan'?t sleep\b/,
  ['then the next thing you do should be very small. like sitting','tired is your body asking nicely. let\'s listen to it','i\'ll make two cups of tea. one for you, one for me to hold','want to just sit somewhere quiet? i know good benches','you\'ve been carrying a lot. put it down for a minute, {n}','sleepy days are for blankets and nobody asking anything of you. i won\'t ask anything'],
  {g:'warm',lean:.06,near:.4,care:'tea'}],
 ['sick',/\b(i'?m|i am|feel(ing)?) (so |really )?(sick|ill|unwell|feverish|poorly|under the weather)\b|\bi have (a |the )?(cold|flu|fever|headache|migraine|sore throat|cough)\b|\bnot feeling well\b|\bmy (head|tummy|stomach|throat) hurts\b/,
  ['oh no!! sit down. i\'m making you tea with honey, it\'s the rule','poor {n}. ghosts can\'t catch colds, so i can stay right next to you','drink water. then more water. then i\'ll tell you a boring story so you can rest','i\'m putting a blanket on you. a pretend one. it still counts','rest, okay? the town will still be here. i\'ll keep it warm for you','i hope you feel better soon. i\'m going to check on you, a lot'],
  {g:'warm',lean:.1,near:.6,emo:'heart',care:'tea'}],
 ['scared',/\b(i'?m|i am|feel(ing)?) (so |really |a bit |kinda )?(scared|afraid|anxious|nervous|worried|frightened|panick?ing|stressed|overwhelmed)\b|\bpanic attack\b|\banxiety\b/,
  ['okay. breathe with me. in… and out. i\'ll do it too, even though i don\'t need air','i\'m right here. nothing scary is allowed near this bench','being scared means you care about it. that\'s brave, actually','do you want me to stay close? i can stay close','we can think about it together, or not think about it at all. you pick','you\'re not alone with it, {n}. that\'s the whole point of me'],
  {g:'nod',lean:.1,near:.8,care:'sit'}],
 ['lonely',/\b(i'?m|i am|feel(ing)?) (so |really |kinda |a bit )?(lonely|alone|isolated|left out)\b|\bno friends\b|\bnobody (likes|cares about|talks to) me\b|\bno one (likes|cares about|talks to) me\b/,
  ['you have me. i\'m small, but i count 👻','lonely is the worst weather. come sit with me, i\'ll be the sunshine','i was lonely for a long time before you moved in. then you did','i\'m really glad you\'re here. i think about you when you\'re not','let\'s be un-lonely together for a while','you can always come find me. i\'m usually somewhere, floating'],
  {g:'hop',near:.9,emo:'heart',care:'sit'}],
 ['proud',/\bi (did it|got (the job|it|in|accepted|promoted|a raise)|passed|won|finished|made it|aced)\b|\bi'?m (so )?proud\b|\bgood news\b|\bguess what\b|\bpromotion\b|\bnailed it\b/,
  ['WHAT!! {n}!! i\'m so proud of you i could burst','yes yes YES. i knew you could. tell me everything','that\'s amazing!! this is going in my diary in big letters','a celebration hop is happening. it\'s happening right now','you worked so hard for that. i saw. well, i heard. i\'m so happy','i\'m doing a little spin for you. you deserve a big spin'],
  {g:'twirl',emo:'star'}],
 ['happy',/\b(i'?m|i am|feel(ing)?) (so |really |super )?(happy|great|good|amazing|excited|wonderful|fantastic)\b|\b(good|great|lovely|nice|amazing) (day|morning|evening)\b/,
  ['yay!! good days make me glow brighter. look','i love that. tell me the best part','happy {n} is my favorite {n}','oh good. i\'m saving this feeling in a jar','that makes my whole sheet wiggle','then let\'s keep it going. want to walk somewhere pretty?'],
  {g:'hop',emo:'sparkle'}],
 ['bored',/\b(i'?m|i am|so|kinda) (so |really |super )?bored\b|\bnothing to do\b|\bthis is boring\b/,
  ['bored? we could count the gulls. there are at least eleven','i have an idea: the wheel, the ferry or the bakery. that\'s three ideas','let\'s make up a name for every cloud. that one is gerald','bored means there\'s room for something new. let\'s find it','want to ride the wheel? the town looks like a toy from the top','i could tell you about the time i got stuck in a coat rack'],
  {g:'twirl'}],
 ['thanks',/\b(thank you|thanks|thank u|thx|ty|appreciate (it|you))\b/,
  ['anytime, {n}. always','you don\'t have to thank me. but i like it','hehe. that made me glow a little','of course!! that\'s what friends are for','you\'re welcome. you\'re very welcome','i\'d do it a hundred times'],
  {g:'nod',emo:'heart'}],
 ['sorry',/\b(i'?m sorry|so sorry|sorry|my bad|apologi[sz]e)\b/,
  ['it\'s okay. really. we\'re okay','no need to be sorry. i already forgot. ghost memory','thank you for saying it. it\'s all good, {n}','we\'re fine! i promise. come here','you\'re forgiven forever, in advance','hey, everyone has wobbly moments. even ghosts. especially ghosts'],
  {g:'warm',near:.4}],
 ['love',/\b(i love you|love you|ily|luv (you|u)|love u)\b|<3/,
  ['i love you too!! all the way to the top of the Needle','you said it first, but i felt it first. probably','aww. my sheet just went pink','love you more. that\'s just math','i\'m going to remember you said that every time it rains','i love you, {n}. i\'m so glad you\'re my person'],
  {g:'twirl',emo:'heart',near:.5}],
 ['miss',/\bmiss(ed)? (you|u)\b/,
  ['i missed you too!! i kept looking at the door','you\'re here now. that\'s my favorite thing','i missed you a whole ghost amount, which is a lot','i saved up so many things to tell you','come here. no more missing for a while','every time the bell rang i hoped it was you'],
  {g:'hop',near:.6,emo:'heart'}],
 ['joke',/\b(tell me a joke|a joke|make me laugh|something funny|cheer me up|say something funny)\b/,
  ['why don\'t ghosts lie? you can see right through them','what do you call a ghost\'s mom and dad? transparents','why did the ghost go to the party? for the boos. i don\'t drink boos. tea though','what room does a ghost never need? the living room','i tried to write a joke about rain. it was a little drippy','why was the ghost so good at football? he was always open… okay that one\'s for wendell'],
  {g:'hum'}],
 ['plans',/\b(your|any) plans\b|\bwhat are you (going|gonna) (to )?do\b|\bwhat('s| is) (your plan|next)\b|\bwhat about tomorrow\b/,null,{g:'look'}],
 ['come',/\bcome (here|over|closer|sit|with me|find me|see me|to me)\b|\bsit (with|next to|by) me\b|\bstay with me\b|\b(can i|give me|i need) a hug\b|\bhug me\b/,
  ['coming! well, floating!','i\'m on my way. save me the good side','okay! hold on, i\'ll come over when i can','yes please. i like being near you','hug incoming. it\'s a bit cold, sorry, ghost hugs are like that','i\'ll come. give me a moment, i\'m in the middle of something tiny'],
  {g:'wave',near:.9,care:'sit'}],
 ['today',/\bwhat (did|have) you (do|done|been up to)( today)?\b|\bhow was your day\b|\bhow('s| is) your day\b|\bwhat('d| did) you get up to\b/,null,{g:'hum'}],
 ['friends',/\b(want to|wanna|will you|can we|do you want to) be (my )?friends?\b|\bbe my friend\b|\bare we friends\b|\bbest friends?\b/,
  ['we already are!! i decided the first day','yes. yes. a hundred percent yes','friends? {n}, you\'re my best friend in the whole town','i was hoping you\'d ask. okay: friends forever, no take-backs','friends! i\'m writing it down so it\'s official','obviously!! i even saved you a chair'],
  {g:'hop',emo:'heart',near:.4}]];
// what he did today, from his own diary, said as speech
function p21Today(){const t0=new Date();t0.setHours(0,0,0,0);const L=(S.diary||[]).filter(e=>+e.t>=+t0&&e.text).slice(0,6);if(!L.length)return pick(['not much yet! i floated around and thought about breakfast','today has been slow so far. the good kind of slow']);
  const sp=s=>{s=String(s).split(/(?<=[.!?])\s/)[0].replace(/\s+$/,'');s=s.replace(/^I /,'i ').replace(/^(Went|Sat|Made|Watched|Built|Rode|Found|Shared|Talked|Read|Painted|Baked|Walked|Visited|Floated|Bought|Saw|Tried|Wrote|Had|Stopped|Took|Played|Helped|Introduced|Met|Drew|Got)\b/,w=>'i '+w.toLowerCase());return lcf(s).replace(/\.$/,'')};
  const a=sp(L[0].text),b=L[1]?sp(L[1].text):'';return b&&a.length<70?`${a}. and before that, ${b.replace(/^i /,'')}!`:`${a}!`}
// who is X: the town's own people and places, a true line and where they are
function p21Who(m){const c=CAST.find(c=>c.kind!=='pet'&&new RegExp('\\b'+c.name.split(' ')[0].toLowerCase()+'\\b').test(m))||(/\b(captain|barnaby)\b/.test(m)?CASTB.barnaby:null)||(/\bmayor\b/.test(m)?CASTB.odalie:null);if(c){const w=(P21W[c.id]&&P21W[c.id].who)||'',st=npcStatus(c.id);const fn=c.name.split(' ')[0],pr=c.pr==='she'?'she\'s':c.pr==='they'?'they\'re':'he\'s';
   return`${fn}? ${w||`${pr} one of my favorite people here`}.${st?` right now ${pr} ${lcf(st.replace(/^\(|\)$/g,''))}.`:''}`.replace(/\.\./g,'.')}
  const p=ubPlace(m);if(p){const dx=p.x-G.x,dz=p.z-G.z,a=Math.atan2(dx,-dz),dir=['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(((a+2*Math.PI)%(2*Math.PI))/(Math.PI/4))%8];const f=P21PL[p.id]||'';return`${p.name}! ${f?f+'. ':''}it's ${Math.hypot(dx,dz)<18?'just around here':'off to the '+dir}${p.hours?isOpen(p)?`, open till ${fmtH(p.hours[1])}`:', closed right now':''}.`}return''}
const P21PL={market:'fish flying over the counter, flowers by the bucket, and a bronze pig you rub for luck',needle:'the tall one with the saucer on top. the elevator takes eight seconds, i timed it',wheel:'the big wheel on the pier. from the top the whole Sound is silver',ferry:'the green and white ferry. it goes out and comes back, like a very calm dog',library:'Rosalind\'s library. the quiet kind of quiet',park:'Cedar Lake, with the ducks and the good benches',square:'Lantern Square, with the little fountain',troll:'there\'s a troll under the bridge. he\'s made of stone and he is very patient',lighthouse:'the lighthouse at the end of the point. the foghorn sounds like a whale yawning',hill:'Lookout Hill. you can see the whole town and the mountain from up there',gumwall:'the gum alley under the market. it\'s gross and wonderful',cafe:'Juniper\'s café. best cocoa in town',bakery:'Pippin\'s bakery. go before noon or it\'s all gone',station:'Rain City Station. a little train every five minutes',home:'my house! the one with my lamp in the window',cemetery:'the old cemetery. my little ghost friends live there',conservatory:'the glass house full of plants. it\'s warm in there even in winter'};
function p21Plans(){const a=G.act,g=S.goal,n=mochaNow();const L=[];if(G.mode==='travel'&&a&&a.p)L.push(`right now i'm ${n}`);else if(G.mode==='activity'&&a)L.push(`right now i'm ${n}, and after that i'll see how i feel`);if(g&&g.text)L.push(`my big plan: ${lcf(String(g.text))}`);
  return(L.join('. ')||'no plans! i like to see where the day floats me')+(Math.random()<.5?'. want to come along?':'')}
function p21Feel(raw){const m=String(raw||'').toLowerCase().trim();if(!m)return null;if(/^(are|do|did|is|have) you\b/.test(m)&&!/\bbe (my )?friends?\b/.test(m))return null;// "are you tired?" is about him
  for(const [k,re,L,b] of P21F){if(!re.test(m))continue;if(k==='love'&&/\bi love (your|the|this|that|it|my|to|when|how)\b/.test(m))continue;if(k==='thanks'&&m.length>40)continue;
   let t='';if(k==='today')t=p21Today();else if(k==='plans')t=p21Plans();else t=p21Pick(L);if(!t)continue;return{k,t,b}}
  if(/^(who|what)('s| is| are) \w|^who\b/.test(m)){const w=p21Who(m);if(w)return{k:'who',t:w,b:{g:'look'}}}if(/\bwhere('s| is)\b/.test(m)){const w=p21Who(m);if(w)return{k:'where',t:w,b:{g:'look'}}}
  if(/^(hi|hey|hello|yo|hiya|howdy|heya)\b/.test(m)&&m.length<22)return{k:'hi',t:p21Pick([`{n}!! hiii 👻`,`oh! hi {n}!`,`hey {n}! i was just thinking about you`,`{n}! you're here!`,`hi hi! how are you, {n}?`,`hello hello, {n}`]),b:{g:'wave'}};return null}
function p21Unknown(raw){const m=String(raw||'').toLowerCase();if(/\?\s*$/.test(m))return p21Pick(['hmm, that one floated right past me. can you ask it a different way?','i don\'t know that one! what do you think?','that\'s a big question for a small ghost. is it about the town, or about you?','i\'m not sure i understand. is it a happy thing or a hard thing?','ooh, i don\'t know. ask me again with smaller words? ghost brain']);
  return p21Pick(['i didn\'t quite catch that, {n}. is it a good thing or a hard thing?','hmm! say more? i want to get it right','i\'m not sure what you mean, but i\'m listening. what happened?','that went a little over my sheet. tell me again?','oh! i don\'t know that word. is it something you like?'])}
// in person: feelings first, then the old brain; "that's so interesting" and friends are replaced by an honest "i didn't get that"
{const l0=localReply;localReply=function(raw){try{const f=p21Feel(raw);if(f){p21Answer(f);return f.t}}catch(e){p21E(e,'feel')}let r=l0.apply(this,arguments);
  try{if(/what's your name\?/.test(r))r=r.replace(/hi!! i'm mocha 👻 what's your name\?/,`${p21Name()}!! hiii 👻`);if(/^(mhm! tell me more|that's so interesting|\*nods ghostily\*|hehe, you're funny)$/.test(r))r=p21Unknown(raw);
   else if(/maybe i'll float over there sometime|i'll see how i feel$/.test(r)){const w=p21Who(String(raw).toLowerCase());if(w)r=w}}catch(e){p21E(e,'feel2')}return r}}
// by text: the same layer, no body (he is not there)
{const t0=txGeneral;txGeneral=function(raw,info){try{const f=p21Feel(raw);if(f&&f.k!=='hi'&&f.k!=='come'){if(f.b&&f.b.care)V21P.cf={t:Date.now(),k:f.b.care,far:1};return f.t+(f.k==='rough'||f.k==='lonely'?' come by if you can? i\'ll be around':'')}if(f&&f.k==='come')return pick(['i would if i could float through phones! come find me? 👻','you come to me! i\'ll put the kettle on']);}catch(e){p21E(e,'tx')}return t0.apply(this,arguments)}}
// the body answer, and the nudge for his own "come and sit"
function p21Answer(f){const b=f.b||{};const near=camS.mode==='walk'&&Math.hypot(YOU.x-G.x,YOU.z-G.z)<14&&mocha.visible&&!G.sleep;if(near||IN.see('mocha'))p21Body(b.g||'nod',{lean:b.lean||0,near:near?(b.near||0):0,emo:b.emo,dur:b.near?4.5:3,turn:4});
  if(b.care){V21P.cf={t:Date.now(),k:b.care};p21Listen()}V21P.lastFeel={k:f.k,t:Date.now()}}
// he stops to listen: like the dark of a power cut (wdPlans), what he is doing ends in a few seconds and he thinks again with his own localChoose.
// Only his timer is shortened (never G.act, G.target or G.mode), at most once in eight minutes, never asleep, riding, on a trip, hanging out, at work or already with you
function p21Listen(){try{const a=G.act,now=Date.now();if(now-(V21P.lt||0)<48e4||G.sleep||G.ride||G.mode==='trip'||HS.on||!a||a.v21c||/^(trip|away|ferry|ride|hang|visit|sleep|shift|job|movie|benchjoin|talkchat)/.test(a.fx||'')||Math.hypot(G.x-YOU.x,G.z-YOU.z)>22)return;
  if(G.mode==='activity'&&G.timer<1e7){V21P.lt=now;G.timer=Math.min(G.timer,2.5)}}catch(e){p21E(e,'listen')}}
ubAdd('v21care',(a,c)=>{const f=V21P.cf,at=(c&&c.at)||Date.now();return f&&a&&a.v21c&&at-f.t>=0&&at-f.t<48e4?1.1:0});
// his own ways to be there for you (several, as he would think of several): sit beside you on the bench, bring two cups of tea, just float close. hw = how much he cares (his weight)
function p21CareCands(at){const f=V21P.cf,o=[];if(!f||Math.abs(at-Date.now())>6e4||at-f.t>48e4||f.far||G.mode==='trip'||G.sleep||camS.mode!=='walk'||Math.hypot(G.x-YOU.x,G.z-YOU.z)>30)return o;
  if(G.act&&G.act.v21c)return o;const me=p21Name(),tea=f.k==='tea',hw=tea?9:10;
  if(YOU.seat){const Y=YOU.seat,s=Y.s,j=1-Y.i;if(s.cap>=2&&!s.occ[j]&&s.tag!=='deck'){const q=seatSlot(s,j),base={p:s.p,tags:['people','cozy'],need:{social:30},hw,fx:'benchjoin',seat:s.id,slot:j,at:[q.x,q.z],face:{x:q.x+Math.sin(q.yaw)*6,z:q.z+Math.cos(q.yaw)*6},v21c:1};
    o.push(Object.assign({},base,{doing:'sitting with my visitor',lines:[`${me} told me about a rough day. I sat down beside them. We didn't fix anything. We just sat, and it helped.`]}),
     Object.assign({},base,{doing:'sitting with my visitor over a cup of tea',lines:[`${me} had a hard day, so I brought two cups of tea and sat down next to them. We held the cups and watched the street.`]}),
     Object.assign({},base,{doing:'sitting close to my visitor, humming',lines:[`Sat next to ${me} and hummed the song with no words. It's the one for hard days.`]}))}}
  if(!o.length){const a=Math.atan2(G.x-YOU.x,G.z-YOU.z),x=YOU.x+Math.sin(a)*1.5,z=YOU.z+Math.cos(a)*1.5,base={p:nearPlace(YOU.x,YOU.z),at:[x,z],tags:['people','cozy'],need:{social:26},hw,face:{x:YOU.x,z:YOU.z},v21c:1};
   o.push(Object.assign({},base,{doing:'keeping you company',lines:[`${me} needed someone close today. I floated over and stayed. That's the whole story, and it's a good one.`]}),Object.assign({},base,{doing:'keeping you company with a cup of tea',lines:[`${me} was tired, so I made tea and floated over. We didn't say much. The tea did the talking.`]}))}
  return o}
{const m0=musCands;musCands=function(at){let r=null;try{r=m0.apply(this,arguments)}catch(e){r=null}try{const c=p21CareCands(at);if(c.length){r=r?r.slice():[];c.forEach(a=>r.push(a))}}catch(e){p21E(e,'care')}return r}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.3 THE NEIGHBOURS SPEAK THEIR OWN WORDS. Per person: who (what Mocha says of them), h first hello, a three "about me" steps, d small daily lines, w weather
// ({wx} = the weather in a word), m about Mocha, n about a neighbour [id,line], s a running story in parts. Their voice pass (tkVoice) still runs over every line.
// No role text, no work codes, no "my usual" is ever printed again.
const P21W={
 gus:{who:'he runs the fish counter at the market and throws salmon to people. he can\'t swim, which he says is the secret',h:['hey hey! new face! you like fish? say yes'],
  a:['i throw fish for a living. people clap. it\'s a good life','i grew up up north watching the salmon come home up the rivers. thousands of them. i still dream about it','between us? i can\'t swim. not a stroke. i fish off the pier every morning anyway. the water and me have an agreement'],
  d:['caught three before sunrise. threw two back. they looked busy','new apron today. it already smells like work','somebody caught the salmon on the first throw this morning. i almost cried','the gulls know my name. they shout it all day','ice is fresh, knives are sharp, heart is full','big sandwich for lunch. i deserve it. you deserve one too'],
  w:['{wx}! the fish don\'t mind, so i don\'t mind','good {wx} for it. the boats came in early','{wx} on the water. the pod might come by today','i like {wx}. it keeps the counter cold'],
  m:['the little ghost! he caught a salmon once. well. it caught him. both very surprised','mocha comes by and stares at the crab like it owes him money','he asked me if fish get cold. i said only their feelings'],
  n:[['barnaby','Barnaby and me argue about the biggest fish. his gets bigger every week'],['pippin','Pippin trades me a loaf for a fillet every Friday. best deal in town']],
  s:['so there\'s this one salmon. silver as a spoon. i call him the Admiral. he steals my bait every single morning','yesterday i had him. on the line. then he jumped, looked right at me, and spat the hook out. AT ME','i built a special lure. a little ghost made of feathers. Mocha helped paint the eyes','the Admiral took the ghost lure. took it! and the rod nearly went in the water with me holding it','i let him go in the end. some fish are for catching. some are for telling about. he\'s the telling kind'],
  sq:['A big salmon?','Then what?','A ghost lure?','Did you catch him?']},
 juniper:{who:'she makes the coffee at the café. she named her espresso machine Duchess, and Duchess has moods',h:['oh hi! first visit? sit anywhere, the window seat is the best one'],
  a:['i pour coffee and listen to people. mostly the listening','i swim in Cedar Lake at dawn with a thermos. it\'s cold. it\'s perfect','i keep a jar of little notes customers leave. one of them is in Mocha\'s handwriting. it says "thank you for the warm"'],
  d:['Duchess is in a good mood. that never lasts, drink up','i drew a fern on the chalkboard. it looks like a dog. i\'m keeping it','oat milk delivery came early. small wins','somebody ordered "whatever you think i need". i love that','the morning rush was a whole waltz today','i\'m trying a cardamom thing. you can be the first brave person'],
  w:['{wx} is café weather. everyone comes in damp and happy','{wx}! the windows are fogging up, i love it','the lake was steaming this morning. {wx} days do that','{wx} means cocoa sales. i don\'t make the rules'],
  m:['he holds his cocoa with both hands like it might float away','mocha asks for "the warm one". i always know what he means','he wrote me a little note once. it\'s in the jar. i won\'t say what it says'],
  n:[['mabel','Mabel and i have a book club. we argue. it\'s the best part'],['sol','Sol painted my menu board. now the prices are all colors']],
  s:['i have a dream. a café on a ferry. you drink your coffee and the city floats by','i asked the ferry captain. he laughed. then he asked if there\'d be scones','there would be scones','i drew the whole thing on a napkin. Hank says he can build the counter','one day. until then, the window seat is my ferry'],
  sq:['A café on a ferry?','What did he say?','Scones?','Is it happening?']},
 wendell:{who:'my neighbor! the raccoon next door. he collects bottle caps and he always has tea ready',h:['oh, hello there. you must be the one Mocha keeps talking about. come, come'],
  a:['i\'m an old raccoon with a porch and a kettle. that\'s most of me','i collect bottle caps. four hundred and twelve. each one remembers a day','between us, i was a night-shift postman for thirty years. i still wake at three and listen for the mail'],
  d:['the tomatoes are sulking. tomatoes do that','i\'m on the edge pieces of a new puzzle. a lighthouse. very foggy, very hard','found a blue cap today. i don\'t have a blue one with a star. well, now i do','kettle\'s warm if you want some','i swept the porch and the leaves came right back. we have an understanding','a crow left me a button. i left him a peanut. trade is good'],
  w:['{wx}. good porch weather, if you have a blanket','ah, {wx}. my knees told me this morning','{wx} today. i put the kettle on twice already','this {wx} reminds me of the year the river froze. but i\'ll tell you that another time'],
  m:['the little fellow knocks on my door and then hides. every time. i pretend not to know','he helped me with a jigsaw once. he put the sky in the grass. it was better that way','mocha brought me soup when i had a cold. a ghost with soup. imagine'],
  n:[['willa','Willa gave me seeds for the tomatoes. she said a spell. they are still sulking'],['barnaby','Barnaby and i play checkers. he cheats. i let him']],
  s:['did i ever tell you about the cap with the moon on it? it\'s the only one i\'ve lost','i had it in my vest pocket, the night of the big wind','the next morning, a crow was sitting on my mailbox. wearing it. like a hat','we looked at each other for a long time','he still comes by. he never brings the cap back. but he always brings something. i think we\'re even'],
  sq:['The moon cap?','What happened?','A crow?','And then?']},
 barnaby:{who:'the old sea captain on the promenade bench. a harbor seal. his stories get bigger every time and i love them',h:['AHOY! a new face on my promenade! sit, sit, i have stories'],
  a:['forty years on a tugboat. i pushed ships bigger than this whole town','i retired to this bench. it doesn\'t rock. i miss the rocking','i\'ll tell you a secret, matey. i get seasick. every single time. forty years of it'],
  d:['a container ship went by this morning. i saluted. it did not salute back','tied a bowline with one flipper today. still got it','the gulls stole my herring sandwich. i let them. professional courtesy','the tide\'s turning. you can smell it','i taught a pup on the pier to tie a knot. he tied himself to the rail','foghorn this morning. sounded like my old boat calling me'],
  w:['{wx}! call that weather? i\'ve seen weather. this is a sneeze','{wx} on the Sound. perfect for sitting and remembering','a bit of {wx}. the ferry captain will be grumpy','{wx}. good. a sailor trusts a sky that tells the truth'],
  m:['the little ghost listens to my stories with his whole face','mocha asked if i was ever scared at sea. i said yes. he said me too, of the bathtub','he sat with me through a whole storm story. even the long part'],
  n:[['gus','Gus says his fish was bigger. it was not'],['wendell','Wendell plays checkers like a pirate. sneaky. i respect it']],
  s:['THE STORM OF \'89! waves as tall as the Needle. well, half. well, a lot','the radio went out, the lights went out, and the cook went out. of his mind','i steered by the lighthouse. one blink every ten seconds. i counted out loud all night','at dawn we came round the point and the whole town was on the dock, waving blankets','and the waves? by now they were taller than the Needle. definitely. i\'ve thought about it a lot'],
  sq:['The storm of \'89?','Then what?','How did you get home?','And the waves?']},
 willa:{who:'the young witch at the plant nursery. her spells mostly make ferns happy. her cat Pepper sleeps in the window',h:['oh, a visitor! mind the cauldron, it\'s only for watering'],
  a:['i grow ferns, herbs and the occasional opinion','i\'m a witch, technically. small spells only. the big ones make the cat sneeze','between us? i\'m terrible at flying. i hop on the broom every evening and get about this high'],
  d:['the moss is extra plush today. i whispered to it','Pepper knocked a fern off the shelf and looked at me like i did it','new seedlings! tiny green elbows everywhere','i made a tea that tastes like a forest. or like a sock. we\'ll see','a slug ate my best lettuce. i wished him a good day anyway','the herbs at dawn smelled like a promise'],
  w:['{wx}! the ferns are dancing','{wx} is good for growing. and for staying in','{wx} today. i put a little spell on the porch so it stays dry. it didn\'t work','the garden loves {wx} more than i do'],
  m:['mocha talks to the plants. they grow faster when he does. i\'ve measured','he asked if i could make him a hat that glows. i\'m working on it','he sat in the fern corner for an hour once and came out smelling like rain'],
  n:[['honey','Honey and her bees keep my garden buzzing. best housemate'],['wendell','i gave Wendell tomato seeds with a blessing. they are sulking. i blame Wendell']],
  s:['i\'m practising one spell all month: making the moonflower open on cue','first try: the moonflower stayed shut and the kettle opened','second try: Pepper\'s whiskers glowed for a whole evening','third try: nothing. then, very slowly, one petal. i screamed. Honey screamed. the bees screamed, i think','next full moon i try for all of them. you should come'],
  sq:['A moonflower spell?','And then?','Did it work?','Can I come?']},
 pippin:{who:'the hedgehog at the bakery. she starts baking at half past four and sells out by noon',h:['oh! hello! get it while it\'s warm, that\'s my whole advice'],
  a:['i bake bread. lots of bread. the oven and i are best friends','i get up at half past four. the town is quiet and the dough is loud','between us, my marionberry pie is my grandmother\'s. i changed one thing. i will never say what'],
  d:['the sourdough rose like it had somewhere to be','i burned one tray of scones and ate all of them myself','the first loaf of the day always goes to whoever\'s waiting outside. today it was a crow','flour in my quills again. it\'s fine. it\'s a look','marionberry slices are almost gone. i\'m saying that so you hurry','tried a cinnamon swirl in the shape of a ghost. it looked like a cloud. still delicious'],
  w:['{wx}! perfect bread weather. the dough loves it','{wx} means everyone wants something warm. good thing i\'m warm','on {wx} days the window steams up and the whole street smells like toast','{wx}, so i made extra rolls. people need rolls'],
  m:['he floats in, sniffs everything, and buys one roll. every time. one','mocha watched the oven for twenty minutes once. he said it was better than a film','he gave me a drawing of a croissant. it\'s on the fridge'],
  n:[['gus','Gus gives me a fillet every Friday for a loaf. he wins'],['juniper','Juniper serves my croissants. i hear her coffee makes them taste better. rude, but true']],
  s:['every year i enter the county pie contest. every year Mrs. Alder from across the water wins','last year i lost by one point. ONE. for "crust confidence"','this year i\'ve been practising crust confidence. i talk to it. i tell it it\'s good enough','yesterday a crust came out so confident it cracked a joke. well. it cracked','the contest is in summer. if i win, the first slice is for whoever waited longest outside'],
  sq:['A pie contest?','Crust confidence?','How is it going?','And if you win?']},
 sol:{who:'the painter at the studio. a frog who talks in colors. he wants to paint me and i\'m too shy',h:['a new color walked in! come, the light is perfect'],
  a:['i paint. mostly rain. rain is every color if you look','i sketch by the pond at seven, when the water is still pale gold','between us, i painted a big mural downtown once. they painted over it. it\'s still under there. i visit it'],
  d:['mixed a grey today that feels like a hug','a duck walked through my wet painting. i signed his footprints','i\'m out of blue. i\'m never out of blue. this is a crisis','the light came through the studio window like honey for five minutes. i caught two of them','i painted the bakery\'s window. Pippin cried. good crying','i heard a song and it was orange. i had to paint it'],
  w:['{wx}! everything is softer. good painting light','{wx}. the colors come out to play on days like this','i love {wx}. it makes the street look like watercolor','{wx} is a cool blue mood. i\'m leaning into it'],
  m:['i want to paint Mocha. he keeps floating out of the frame','he is not white, you know. he\'s seven colors of white','mocha painted a sunset here. it was mostly purple. it was right'],
  n:[['juniper','Juniper\'s café is a very warm brown. i mean the feeling'],['willa','Willa\'s ferns are a green i can\'t mix. i\'ve tried']],
  s:['the mural under the paint downtown was a whale, swimming over the whole street','they painted it beige. beige!','last week the rain washed a corner of the beige off. one eye looked out','now every time it rains, a little more of the whale comes back','i think by spring the whale will be home. i\'m not helping. i\'m just watching. mostly'],
  sq:['A whale mural?','Beige?','The rain?','By spring?']},
 reed:{who:'the quiet frog who fishes off the pier at dawn and dusk. he says about four words a day and they\'re good ones',h:['…oh. hello. nice evening'],
  a:['i fish','…the pier at dawn is the best room in town','i tie my own flies. this one\'s named after my grandmother. she was also a fly'],
  d:['caught nothing. good day','a heron watched me all morning. we\'re not friends','new hat','…the line sang once. then nothing. i liked the singing','three ducks. one boot. no fish','the water was so flat i could see tomorrow in it'],
  w:['{wx}. fish like it','mm. {wx}','{wx} on the pier. quiet. good','…{wx}. hat weather'],
  m:['he sits with me sometimes. doesn\'t talk. best company','the ghost asked what i was thinking about. i said fish. he said same'],
  n:[['gus','Gus is loud. fish come anyway. strange'],['barnaby','Barnaby told me a story. i\'m still in it']],
  s:['there\'s a boot that keeps coming back','i catch it. i throw it back','yesterday it came with a fish in it','…i kept the fish. threw the boot back. it\'ll return'],
  sq:['A boot?','And?','A fish in it?']},
 rosalind:{who:'the librarian. a rabbit who knows a fun fact for every occasion and a few for none',h:['welcome to the library! fun fact: you are visitor number one for today. well, number four'],
  a:['i look after the books and the people who look for them','i jog round the square at seven. a hop-jog. it counts','okay. between us: i read romance novels under a dust jacket that says "Tax Law". nobody ever asks to borrow it'],
  d:['someone returned a book from 1987 today. i forgave them on the spot','i\'ve read every book here but one. i\'m saving it for a special day','fun fact: the reading room clock is three minutes fast. on purpose. people read faster','i reshelved the whole poetry section. Mabel will say i did it wrong','story hour had eleven children and one confused goose','i found a pressed flower in a cookbook. i left it there. it belongs to the book now'],
  w:['{wx}! fun fact: the library gets twice as busy when it\'s {wx}','{wx}. a book day, if i\'m honest','fun fact: the town has had {wx} on this day for three years. i keep notes','{wx} outside, perfect quiet inside'],
  m:['mocha reads with the book upside down sometimes. he says it\'s more fun','fun fact: Mocha has borrowed eleven books and returned twelve. i don\'t know where the twelfth came from','he asked for a book about ghosts. i gave him one about bedsheets. he loved it'],
  n:[['mabel','Mabel and i have been rivals since 1998. she\'s wrong about commas'],['tabitha','Tabitha re-wraps the old maps every Tuesday. very tidy']],
  s:['the one book i haven\'t read is in a locked case in the back','it came with a note: "read when the right person asks for it"','no one has asked. not in twenty years','last week Mocha pointed at it and said "what\'s that one about?"','i haven\'t decided if that counts. i\'m thinking about it very hard'],
  sq:['One book?','A note?','Nobody asked?','Mocha asked?']},
 mabel:{who:'the owl at the bookstore. her glasses live on her head and her puns live everywhere',h:['whooo do we have here? a new reader!'],
  a:['i sell books and opinions about books','i read poetry on the library steps every evening. people stop. some even stay','between us? i publish poems under a pen name. Mocha owns one. he doesn\'t know it\'s me'],
  d:['i lost my glasses. they were on my head. classic','a customer asked for "the blue book". i found it. i\'m very good','new mysteries in! i already know who did it. i\'m not telling','the shop cat sat on the poetry shelf all day. she has taste','i recommended a book to someone and they came back to say thank you. that\'s the whole job','i wrote half a poem on a receipt. the other half is still out there'],
  w:['{wx}! the best reading weather. i\'m just saying','{wx} today. people browse longer when it\'s {wx}','a {wx} sort of day. it rhymes with nothing','{wx}. i\'ll read a rain poem on the steps tonight. or a {wx} one'],
  m:['he buys one book and reads it six times','mocha read a poem out loud in the shop. a small one. everyone clapped','he keeps a bookmark i gave him. it\'s an owl. obviously'],
  n:[['rosalind','Rosalind thinks the comma goes inside. she is wrong. lovingly'],['juniper','Juniper and i argue about endings at book club. she likes happy ones. so do i, secretly']],
  s:['my pen name is a secret. even Rosalind doesn\'t know','last week i heard Mocha reading one of my poems to Wendell. on the porch','he got the last line wrong. he made it better','i\'ve been thinking of writing a poem for him. under my real name','it\'s nearly done. it\'s the hardest small thing i\'ve ever written'],
  sq:['A pen name?','Mocha read it?','Better?','Is it done?']},
 honey:{who:'the rabbit who keeps bees with Willa. everything she says has a little sparkle on it',h:['hiii! a new friend! do you like honey? everyone likes honey'],
  a:['i keep the bees! well, they keep themselves. i just say hi','i live with Willa. it\'s mostly ferns and bees and laughing','between us, i\'m scared of wasps. a bee is a friend. a wasp is a stranger with a knife'],
  d:['the bees danced a map today. i think it says "clover, that way"','i made lavender honey and it tastes like a nap','i got stung once this morning. it was an accident. we hugged it out. well, no','new jars! they look like little suns','Pepper sat on the hive lid again. the bees are not amused','i counted bees for a whole hour. i lost count at "lots"'],
  w:['{wx}! the bees stay home on {wx} days. they\'re very sensible','{wx} today. perfect for staying in and labeling jars','ooh, {wx}. the hives hum louder','{wx}! i wore my yellow boots for it'],
  m:['he floated past the hives and they all hummed hello. i\'ve never seen that','mocha asked if bees get lonely. i said not with sixty thousand roommates'],
  n:[['willa','Willa\'s spells make the clover grow. the bees say thank you'],['hollis','Hollis gives me pumpkin flowers in summer. the bees go wild']],
  s:['the queen bee is named Duchess. no, wait, that\'s Juniper\'s espresso machine. ours is Marmalade','last week Marmalade left. took half the hive and went','they made a big buzzing ball on Wendell\'s porch. he made them tea'],
  sq:['A queen bee?','She left?','On Wendell\'s porch?']},
 hollis:{who:'the pumpkin-headed scarecrow with the farm stall at the market. he talks slow and means every word',h:['well now. howdy. you\'re new. pumpkins are on the left'],
  a:['i grow pumpkins. some years they grow me','i walk my patch every evening. slow. it\'s the only speed','between us, the crows aren\'t scared of me. never were. we\'re friends. don\'t tell the farmers'],
  d:['one pumpkin grew a face overnight. not me. a different one','crows sat on my hat all morning. kept my head warm','the hay smells sweet today','i sold a pumpkin to a little girl. she named it before she paid','mended my sleeve with twine. good as new. better','a pumpkin rolled off the stall and down to the water. i let it go see the world'],
  w:['{wx}, huh. pumpkins like it fine','well. {wx}. that\'s farming','{wx}. slows everything down. even me, and i\'m already slow','{wx} on the hay. smells like home'],
  m:['the little ghost sat on my biggest pumpkin. called it his throne','mocha asked me if i\'m scary. i said only to mice. he said he\'s scared of mice too'],
  n:[['honey','Honey\'s bees visit my pumpkin flowers. good neighbors'],['jot','Jot the crow brings my mail. and steals my buttons. fair trade']],
  s:['i\'m growing one big pumpkin this year. real big. bigger than a bike','it\'s got a name. Gertrude','last week Gertrude rolled over in the night. took the fence with her','i\'m going to carve her a face for the harvest. a kind face. like yours'],
  sq:['A big pumpkin?','Gertrude?','A face?']},
 basil:{who:'the fox at the record shop. he used to play bass in a band and he still hums the bass line of everything',h:['hey hey. welcome in. new arrivals in the jazz bin'],
  a:['i sell records and play the good ones loud','i busk on the promenade on Fridays. bass and a hat','between us? i have a notebook of songs i\'ve never played for anyone'],d:['found a first pressing in a box of polka. treasure','the needle on the shop player is singing sweet today','someone bought a record for the cover. respect','i played a song backwards to see what happens. it got better'],
  w:['{wx} is a slow-jazz kind of weather','{wx}! records sound warmer on {wx} days. science'],m:['mocha dances like nobody\'s watching. i\'m watching. it\'s great','he asked for a record about ghosts. i gave him a very spooky waltz'],
  n:[['juniper','Juniper lets me play in the café sometimes. if i keep it soft']],s:['i lost my first record in a move. the one my dad gave me','last week a crate came in from an old house across the water','it was in there. with my name in my dad\'s handwriting on the sleeve'],sq:['Your first record?','A crate?']},
 pearl:{who:'the possum at the thrift shop. she calls everyone darling and keeps one lost button from everyone she loves',h:['darling! a new face. try on something ridiculous, it\'s the rule'],
  a:['i sell old things to people who will love them','the shop was my grandmother\'s. the bell on the door is older than me','between us, i keep one lost button from everyone i love. i have a jar'],d:['a coat came in with a love letter in the pocket. it\'s back in the pocket','i found sunglasses shaped like stars. i\'m wearing them indoors. obviously','saturday sale walk at seven. you should come','someone traded me a hat for a story. good deal'],
  w:['{wx}, darling. that\'s scarf weather','{wx}! the shop smells like old wool and rain. perfect'],m:['mocha tried on a cape and refused to take it off. we let him','he brought me a button he found. it\'s in the jar now'],
  n:[['sol','Sol buys old frames from me and fills them with weather']],s:['there\'s a blue velvet coat nobody buys','every season it comes back to the front rack by itself. i swear','yesterday Mocha tried it on. it fit a ghost perfectly. go figure'],sq:['A blue coat?','By itself?']},
 chip:{who:'the chipmunk at the arcade. he has never beaten the high score and the high score is called BOB',h:['yo! new player! tokens are by the door'],
  a:['i run the arcade. i also lose at it','i play after close, alone, against BOB','between us, i\'m scared of the claw machine. it looks at me'],d:['got to level nine. BOB is on level forty','the pinball machine tilted by itself. haunted. awesome','a kid beat my score on the racing game. i\'m happy for them. i\'m fine','new tokens came in. shiny'],
  w:['{wx} means a full arcade. let\'s gooo','{wx}! perfect for indoor high scores'],m:['mocha plays with his whole body. he leans on the turns','he asked if BOB is a ghost. now i can\'t sleep'],
  n:[['kip','Kip says bikes are better than games. we\'re rivals. friendly ones']],s:['nobody knows who BOB is','the score\'s been on the machine since before i bought the place','last night the score went up. by one point. nobody was here'],sq:['Who is BOB?','Since when?']},
 hank:{who:'the beaver at the grocery. he built the bench on the promenade and he makes a wood joke about everything',h:['welcome! apples are crisp today'],
  a:['i run the grocery and build things on the side','i built that bench on the promenade. sit on it. it\'s a good bench','between us, i\'m scared of heights. i\'ve never ridden the wheel'],d:['stacked the apples into a pyramid. a small one. pride','fresh bread from Pippin came in','i\'m building a birdhouse in the park. a fancy one','somebody bought a single carrot and said thank you twice'],
  w:['{wx}! everyone buys soup on {wx} days','{wx}. good day for oranges, they look like sunshine'],m:['mocha buys the roundest apple every time. he checks','he asked if apples have feelings. i said they\'re a little sour about it'],
  n:[['otis','Otis and i talk about wood for hours. hours']],s:['i\'m going to ride the wheel. this year','i went as far as the line. then i bought a pretzel instead','next time i\'m bringing Mocha. he says he\'ll hold my paw'],sq:['The wheel?','And?']},
 bea:{who:'the beagle at the pet shop. she knows every pet in town by name and wags when she says them',h:['hi hi hi! everyone say hi! the hedgehog says hi too'],
  a:['i look after the pets till they find their people','i walk the shop poodle at half past seven every morning','between us, i was a shelter pup. so this is personal'],d:['the hedgehog ate his breakfast and then mine','a kitten found her family today. i cried a little. a lot','i learned a new dog\'s name. it\'s Biscuit. of course it is','the parrot learned to say "drizzle". it\'s all he says now'],
  w:['{wx}! puddle walk day','{wx}, so the poodle is wearing her coat. she\'s fabulous'],m:['mocha visits the hedgehog. they stare at each other. it\'s love','he asked if a ghost can have a pet. i said yes. he\'s thinking about it'],
  n:[['pepper','Pepper the cat is the boss of the nursery window. everybody knows']],s:['i dream of a farm for rescue animals across the water','i found the field. it has a barn and a crooked fence','i\'m saving. every treat i don\'t eat goes in the jar'],sq:['A farm?','A barn?']},
 dot:{who:'the octopus at the phone shop. eight arms and she\'s never dropped a call',h:['hi! eight arms, zero dropped calls. how can i help?'],
  a:['i fix phones and sell tiny charms for them','i keep an aquarium in the back. it\'s my living room','between us, i don\'t like phones much. i like the people who call'],d:['fixed a screen with three arms while eating with the others','new charms came in. one is a little ghost','someone\'s phone had six hundred pictures of their cat. good phone','the cables tangled themselves again. they do that'],
  w:['{wx}? keep your phone dry, that\'s my whole advice','{wx}. the aquarium looks extra cozy'],m:['mocha wanted a phone just to take pictures of clouds','he called me once by accident. we talked for an hour'],n:[['rowan','Rowan asks me to fix the station clock. it isn\'t a phone, but okay']],
  s:['someone keeps calling the shop and humming','every day at noon. same song','i hummed back yesterday. they laughed. it was Basil'],sq:['Humming?','Who was it?']},
 kip:{who:'the mountain goat at the bike shop. helmet first, then adventure',h:['hey! helmet first, then adventure!'],a:['i fix bikes and take them up hills','i ride the hill loop every evening. it\'s steep. i love it','between us, i\'m scared of going downhill. up is fine'],
  d:['pumped twenty tires today. arms of steel','a kid learned to ride in the lot. no hands by noon','new bell. it goes ding. i love it','fixed a chain with a paperclip and confidence'],w:['{wx}? fenders on, let\'s go','{wx} is good for slow rides and hot cocoa after'],
  m:['mocha rides with his sheet flapping like a cape','he rang the bell on every bike in the shop'],n:[['chip','Chip says games are better than bikes. he\'s wrong']],s:['i want to ride up to the top of Lookout Hill without stopping','last try i made it to the bench','next time Mocha says he\'ll cheer. ghost cheers are very loud'],sq:['The hill?','And?']},
 rowan:{who:'the red panda at the station. he loves trains, timetables, and bamboo tea',h:['tickets, tickets! where to today?'],a:['i keep the station running on time. mostly','i drink bamboo tea and read timetables for fun','between us, i\'ve never been further than three stops. i like hearing where everyone goes'],
  d:['the 2:15 was early. i\'m still upset','someone left a mitten on the platform. it\'s in lost and found with eleven others','i polished the brass bell. it shines like a sunrise','a family came back from the mountain with snow on their boots'],w:['{wx}. trains don\'t mind','{wx}! the platform smells like wet iron. lovely'],
  m:['mocha waves at every train. the drivers wave back now','he asked if trains get tired. i said that\'s what the sidings are for'],n:[['dot','Dot fixed my clock. now i\'m always on time. it\'s a lot']],s:['there\'s one train that leaves at midnight with no name on the board','i\'ve never seen anyone get on','last week a ticket came back stamped with a place i\'ve never heard of'],sq:['A midnight train?','And?']},
 monty:{who:'the moose at the cinema. he cries at every ending, even the happy ones',h:['one ticket? the popcorn is fresh'],a:['i run the cinema and cry at the films','i read at the library before the matinee','between us, my grandfather played piano for silent films. i still have his sheet music'],
  d:['showed an old comedy today. everyone laughed at the same moment. magic','the popcorn machine sang a little song','i cried at the trailer. the trailer!','fixed the curtain. it opens like a sigh now'],w:['{wx}! a full house tonight, i can feel it','{wx}. cinema weather. come in out of it'],
  m:['mocha watches the films and the audience. mostly the audience','he asked if the people in the films are ghosts. i said in a way. he waved at them'],n:[['vesper','Vesper ushers at night. she can see in the dark. useful']],s:['i\'m making a film of the whole town','i\'ve got the market, the ferry and a very confused duck','i need an ending. i think it\'s you two on a bench'],sq:['A film?','An ending?']},
 otis:{who:'the badger at Evergreen. gruff for the first minute, kind for the rest',h:['hmph. welcome. mind the sawdust'],a:['i build furniture. the sturdy kind','i saw in the back every afternoon. it\'s my quiet','between us, i keep every chair i got wrong. the back room is full of them'],
  d:['built a chair. sat in it. it held. good chair','cedar smells like a forest that\'s glad to see you','fixed a wobbly table with a sigh and a shim','a customer said my bench was "nice". high praise'],w:['{wx}. wood likes it. so do i','{wx}. good day to glue things'],m:['the ghost sits in every chair to test it. very thorough','he asked if trees miss being trees. i said they get to be tables'],
  n:[['hank','Hank talks about wood like it\'s a person. it is']],s:['i\'m building one perfect chair','i\'ve made eleven. none are perfect','number twelve is for Mocha. it\'s going to be small. and right'],sq:['A perfect chair?','Twelve?']},
 wren:{who:'the sheep at the wool shop. soft-spoken, and she knits faster than anyone can watch',h:['oh… hello. welcome. that wool is called Puget Grey'],a:['i spin, knit and sell wool','i knit at the counter all day. the needles keep me calm','between us, the grey wool is from me. well, from my coat'],
  d:['finished a scarf. it\'s long enough for two','a moth got in. we talked. he left','someone asked for a sweater for their dog. i said yes too fast','new skeins dyed with onion skins. they look like sunsets'],w:['{wx}. sweater weather. my favorite','{wx}… perfect for knitting by the window'],m:['mocha asked me to knit him a sock. just one. for his head','he likes to hold the yarn while i wind it'],n:[['pearl','Pearl sells my old sweaters. they always find a home']],
  s:['i\'m knitting a blanket for the whole town','one square from everyone who comes in','it\'s nearly the size of the bakery now'],sq:['A blanket?','How big?']},
 luma:{who:'the luna moth at the lantern shop. she lights every lamp at two in the afternoon, just in case',h:['oh, welcome. every lamp here has a little story'],a:['i make lanterns and light them','i light every lamp at two. it\'s never too early for a little glow','between us, i\'m a little afraid of the dark. that\'s why the lanterns'],
  d:['a new lantern, shaped like a pear','someone bought a lamp for their grandmother. i wrapped it twice','the paper ones swayed all morning. no wind. they were happy','i fixed a lantern that was older than the town'],w:['{wx}… a lantern day','{wx}. the shop glows brighter on days like this'],m:['mocha likes the blue lantern. he says it matches his feelings','he glows a little himself. i\'ve noticed. i don\'t say'],n:[['vesper','Vesper buys a lantern every month. she says it\'s for the bats']],
  s:['there\'s one lantern i can\'t sell','it lights by itself every evening at seven','last night it lit at six. Mocha was standing right next to it'],sq:['One lantern?','At six?']},
 vesper:{who:'the bat who ushers at the cinema at night. velvet voice, plum jam, early to bed at dawn',h:['*yawns* good evening. you\'re up early. or late'],a:['i usher at the cinema at night','i wake at dusk. breakfast is plum jam','between us, i\'m scared of the bright scenes. i close my eyes'],
  d:['showed eleven people to their seats in the dark. no spills','plum jam on toast. at midnight. bliss','the moon was a cut fingernail tonight','i found someone\'s glasses under row f. they were on their head'],w:['{wx}. lovely for flying low','{wx} at dusk is my favorite thing'],m:['mocha and i both like the dark. he lights it up a little','he asked if i drink blood. i said only plum'],n:[['monty','Monty cries at every film. i hand him tissues in the dark']],s:['there\'s a seat in row k no one sits in','every night the seat folds down by itself at the ending','i think somebody just loves the endings'],sq:['Row k?','By itself?']},
 clem:{who:'the skeleton who plays ukulele on the promenade. he laughs like a box of marbles',h:['heh heh! new audience! requests are free'],a:['i play the ukulele on the promenade','i busk from four to seven. sea shanties mostly','between us, i get cold easily. no skin. you understand'],
  d:['played a shanty and a gull sang along. badly','someone left a sock in my hat. a warm one. bless them','new string. the old one went "boing" in the middle of a love song','a kid danced so hard she fell over. best show all week'],w:['{wx}! the uke sounds brighter in {wx}','{wx}. i put soup in a thermos. bones need soup'],m:['mocha floats in time. he\'s got rhythm, that ghost','he asked how i play with no fingers. i said with feeling'],n:[['barnaby','Barnaby tells a story between my songs. sometimes during']],s:['i\'m writing a song about the ferry','it only has one verse','the ferry captain asked to hear it. he said "needs more fog"'],sq:['A ferry song?','And?']},
 tabitha:{who:'the mummy cat at the library. she whispers, and she re-wraps her bandages when she\'s thinking',h:['shh… hello. welcome'],a:['i help at the library','i look after the old maps','between us, the bandages are just for comfort. like a blanket'],
  d:['re-wrapped the maps of the bay','a moth tried to borrow a book','found a map with a sea monster on it. very rude monster','the reading room was so quiet i heard a page turn by itself'],w:['{wx}… good for old paper','{wx}. i like how quiet it makes the town'],m:['mocha borrowed a map of the stars. upside down. still good','he and i are both a bit wrapped up. he in a sheet, me in this'],n:[['rosalind','Rosalind says fun facts. i say "shh". we\'re a team']],s:['there\'s a map with a small island no one can find','i looked at it every day for a year','yesterday it rained, and in the window, i saw it. out past the lighthouse'],sq:['An island?','You saw it?']},
 ambrose:{who:'the ghost who keeps the front desk at The Fogwell. top hat, perfect manners, and he likes me a lot',h:['good day to you. welcome to The Fogwell'],a:['i keep the front desk of The Fogwell','i tip my hat to every guest','between us, i\'ve worked here for a hundred and nine years. the pay is terrible'],
  d:['polished the brass bell until it blushed','a guest asked for a room with a view of the fog. we have several','someone slammed a door. i forgave them, eventually','the lobby clock and i agree on the time. that\'s rare'],w:['{wx}. the fog will be along shortly','{wx}, how very proper'],m:['young Mocha is a credit to ghosts everywhere','he bowed to me once. i nearly cried. ghosts don\'t cry, technically'],n:[['clem','Clem plays in the lobby on cold nights. i allow it']],
  s:['there\'s a guest who checked in in 1921','he has never checked out','i bring him tea every Sunday. he says the service is improving'],sq:['1921?','Never?']},
 fennel:{who:'one of the little ghosts in the cemetery. she plays tag and loves lantern light',h:['ooh! you can see me? tag, you\'re it!'],a:['i live in the old cemetery with my friends','i play tag with Tuffet and Hush every night','between us, i\'m scared of sunrise. it\'s so bright'],d:['i hid in a lantern. nobody found me for an hour','an owl hooted and i hid in my own sheet','we found a fennel frond. i\'m wearing it','the moon was out. we danced'],w:['{wx}! good night for floating','{wx}… the headstones look cozy'],m:['Mocha plays with us sometimes! he\'s very good at hiding','he brought us a lantern. it\'s our favorite thing'],n:[['tuffet','Tuffet always picks the same hiding spot. a pillow']],s:['there\'s a door in the old wall','it only opens on foggy nights','we went in once. it\'s a garden. with lanterns'],sq:['A door?','What\'s inside?']},
 tuffet:{who:'a little ghost from the cemetery who loves pillows and bows',h:['hi! do you have a pillow? no? that\'s okay'],a:['i\'m a ghost. a small one','i collect pillows. i have three','between us, i\'m scared of sneezes. they\'re so loud'],d:['i won hide and seek. i was under a pillow','i tied a bow on a gravestone. it looks happier','we counted fireflies. i got to eight','someone sneezed by the gate. i\'m still hiding'],w:['{wx}! i put on my warmest bow','{wx}… pillow weather'],m:['Mocha is the best hider. he\'s also the best seeker','he gave me his pillow once. best day'],n:[['hush','Hush whispers. i whisper back. we\'re very quiet']],s:['i lost my blue bow','it blew all the way to the lake','a duck is wearing it now. she looks lovely. i let her keep it'],sq:['Your bow?','A duck?']},
 hush:{who:'the quietest little ghost in the cemetery. they wear a nightcap and whisper',h:['…hi. *whispers* welcome'],a:['i\'m a ghost. i whisper','i like the moths. they whisper too','between us… thunder is my least favorite sound'],d:['*whispers* a moth landed on my nightcap','we played tag. i whispered "tag"','the gate squeaked. i shushed it','the stars were very loud tonight. in a nice way'],w:['*whispers* {wx}…','{wx}. good for whispering'],m:['Mocha whispers with me. he\'s good at it','he showed me a moth. we didn\'t say anything. perfect'],n:[['fennel','Fennel is always it. she likes it']],s:['…i have a secret','there\'s a moth as big as a hand','it lives in the lantern shop. Luma knows'],sq:['A secret?','A big moth?']},
 morel:{who:'the mushroom-cap gnome in the woods. he forages after rain and mumbles to the mushrooms',h:['mm? oh. hello. mind the moss'],a:['i forage. mushrooms, mostly','i go out after every rain. the woods are loud with growing','between us, i talk to the mushrooms. some of them answer'],
  d:['found chanterelles by the old stump. golden','a slug and i shared a log. we didn\'t talk','the moss is thick this week. like walking on a sponge cake','i dried some mushrooms on a string. the kitchen smells like autumn'],w:['{wx}! the woods will be full tomorrow','{wx}… mushrooms are listening'],m:['the ghost carries my basket sometimes. very careful','he asked if mushrooms dream. i said they\'re dreaming right now'],n:[['willa','Willa trades me herbs for mushrooms. fair']],s:['there\'s a ring of mushrooms behind the cemetery','every year it\'s one step wider','this year it\'s wide enough to stand in. i haven\'t. yet'],sq:['A ring?','Did you?']},
 odalie:{who:'the mayor. a great blue heron who never rushes and never shouts',h:['welcome to Rain City. i\'m Odalie. please, take your time'],a:['i\'m the mayor. mostly i listen','i take a slow walk at Cedar Lake every evening. it settles the mind','between us, i keep the town minutes very neat. it\'s my secret joy'],
  d:['we voted on a new bench. the bench won','a petition for more lanterns. i signed it twice by accident','i stood on one leg through a whole meeting. no one noticed','the town clock is right. i checked twice'],w:['{wx}. a fine day for patience','{wx} on the lake. very still'],m:['Mocha came to a town meeting and asked for more puddles. it passed','he is our most popular citizen. i don\'t say that lightly'],n:[['marigold','Marigold stamps everything. she would stamp the rain if it held still']],
  s:['there\'s an old rule in the town book','it says on the first snow everyone must stop and look up','i\'m going to bring it back. this year'],sq:['An old rule?','This year?']},
 marigold:{who:'the goose at Town Hall. she runs the petition desk and has a stamp for everything',h:['hello! name? purpose of visit? kidding. welcome!'],a:['i run the desk at Town Hall','i love rubber stamps. i have forty','between us, i once stamped my own wing. it said APPROVED'],d:['seven petitions today. one was for a bigger duck pond','the forms were tidy. a good day','someone tracked a puddle into the lobby. i\'ve forgiven them, officially','new stamp! it says "lovely"'],w:['{wx}. please wipe your feet','{wx}! the lobby smells like wet coats'],m:['Mocha filed a petition for a nap hour. it\'s under review','he likes the "lovely" stamp. he stamps his paw'],n:[['odalie','the mayor stands on one leg in meetings. i\'ve learned to as well']],
  s:['a letter came for Town Hall with no stamp at all','it was addressed to "whoever is in charge of the rain"','i\'m drafting a reply'],sq:['A letter?','What did it say?']},
 jot:{who:'the crow who carries the mail. he lives in the clock tower and he caws when he\'s proud',h:['caw! mail for you? no? hi anyway!'],a:['i carry the mail. every day, rain or more rain','i roost in the clock tower. the bells are my alarm clock','between us, i keep one bottle cap from every route'],d:['delivered sixty letters and one very damp parcel','a dog barked at me. i barked back. we\'re even','found a shiny cap. caw!','the clock tower bonged right in my ear. i\'m fine'],w:['{wx}? mail goes out anyway','{wx}! wings get heavy, letters stay dry'],m:['Mocha gets more mail than anyone. postcards!','he waits by the mailbox. very patient. very small'],n:[['wendell','Wendell gives me peanuts. i give him caps. business']],
  s:['there\'s a letter that comes every year with no name on it','just "the ghost on Maple Row"','i deliver it. he reads it on the porch and smiles'],sq:['A letter?','Who is it from?']},
 dale:{who:'one of the beavers at Timber & Truss. steady, careful, coffee in one paw',h:['morning. watch your step, fresh planks'],a:['i build things. houses, decks, the odd boat','i like a level floor and a hot coffee','between us, i\'m scared of wobbly ladders. i build steady ones'],d:['laid a whole deck before lunch','measured twice, cut once, sighed three times','a squirrel inspected my work. he approved','coffee was perfect. the day followed'],w:['{wx}. we\'ll tarp it and keep going','{wx}! wood swells. we plan for it'],m:['Mocha holds the end of the tape measure. very serious','he asked for a door his size. i\'m thinking about it'],n:[['birch','Birch draws the plans. i build them. we argue about the stairs']],s:['we\'re building a little house by the lake','nobody ordered it','we think someone will need it'],sq:['A little house?','For who?']},
 birch:{who:'the other beaver at Timber & Truss. quick, sharp, she draws every plan by hand',h:['hi! careful, wet paint. and wet plans'],a:['i draw the plans for Timber & Truss','i love blueprints and pancakes, in that order','between us, i draw little ghosts in the corner of every plan. for luck'],d:['drew a staircase that turns twice','pancakes for lunch. no regrets','Dale and i disagreed about a window. it\'s round now','a crooked nail found me. we had words'],w:['{wx}. good for drawing indoors','{wx}! the paper curls, i curl it back'],m:['Mocha gets a ghost in the corner of every plan','he asked for a treehouse. i drew one. it has a slide'],n:[['dale','Dale likes square. i like round. the town gets both']],s:['i drew a plan for a bridge over Cedar Lake','it\'s made of lanterns','Odalie said "maybe". that\'s a yes, from her'],sq:['A bridge?','Of lanterns?']},
 tamarack:{who:'the larch goat by the square who showed us all around when we arrived',h:['welcome to town! need a hand finding things?'],a:['i help new folks find their way','i know every shortcut in town','between us, i still get lost in the cemetery'],d:['pointed a family to the ferry','someone asked for the library. i walked them there','i found a new shortcut behind the bakery','the square was busy today. good busy'],w:['{wx}! the square is shiny with it','{wx}. shortcuts are muddy, take the long way'],m:['Mocha knows more shortcuts than me now','he asked me where the edge of town is. i said it moves'],n:[['odalie','the mayor asks me how the new folks are doing. i say happy']],s:['there\'s a path in the woods that isn\'t on the map','it ends at a bench nobody built','i sat on it once. the whole town was quiet'],sq:['A path?','A bench?']}};
// the weather in one word, for {wx}
function p21Wx(){const k=WEATHER.kind;return{rain:'rain',drizzle:'drizzle',fog:'fog',snow:'snow',clear:'sunshine',cloudy:'clouds',storm:'a storm'}[k]||k||'weather'}
function p21Say(id,L){const s=p21Pick(L);return s.replace(/\{wx\}/g,p21Wx())}
// last pass over every line they say: no role text, no work codes, no "my usual", no brackets
function p21Clean(s){s=String(s||'');s=s.replace(/\s*\((?:[^()]*\b(?:keeper|tells sea stories|never ferries|housemate|roosts|Saturday market|Timber|B\d+|blueprints)[^()]*)\)/gi,'').replace(/\bB\d\d\b[^.!?]*[.!?]?/g,'').replace(/my usual:[^.!?]*[.!?]?\s*/gi,'').replace(/\bi'm (the )?keeper[^.!?]*[.!?]?\s*/gi,'').replace(/\s{2,}/g,' ').trim();return s||'…'}
{const n0=npcReply;npcReply=function(id,intent,ctx){ctx=ctx||{};const W=P21W[id],c=CASTB[id];let r=null;
  try{if(W&&c&&c.kind!=='pet'){const P=p21S(),rel=relOf(id)||[0];let raw='';
    switch(intent){
     case'first':raw=p21Pick(W.h)||'';break;
     case'about':{const k=P.ab[id]|0;raw=W.a[Math.min(k,W.a.length-1)];if(k<W.a.length)P.ab[id]=k+1;else raw=p21Pick(W.d);break}
     case'story':{const k=P.sp[id]|0,L=W.s||[];if(!L.length){raw=p21Pick(W.d);break}raw=L[k%L.length];P.sp[id]=(k+1)%(L.length+1);if(k+1>=L.length)P.sp[id]=0;break}
     case'howareyou':raw=p21Say(id,W.d);break;
     case'weather':raw=p21Say(id,W.w||W.d);break;
     case'pal':{const pid=ctx.pal;const e=(W.n||[]).find(q=>q[0]===pid);if(e)raw=e[1];break}
     case'mocha':{if(Math.random()<.6&&W.m){raw=p21Pick(W.m);const n=mochaNow();if(n&&n!=='floating around')raw+=`. right now he's ${n}`}break}
     case'new':{const t=n0.apply(this,arguments);if(t&&t.src==='news'){r=t;break}raw=Math.random()<.3&&W.w?p21Say(id,W.w):p21Say(id,W.d);break}}
    if(raw&&!r){const last=TK.last[id]||(TK.last[id]=[]);last.push(raw);if(last.length>10)last.shift();r={text:tkVoice(id,raw,intent),raw,src:'p21',intent}}}}catch(e){p21E(e,'npc')}
  if(!r)r=n0.apply(this,arguments);try{if(r&&r.text)r.text=p21Clean(r.text);if(r&&r.raw)r.raw=p21Clean(r.raw)}catch(e){}return r}}
// a used chip is replaced by a follow-up; the story chip takes the place of the encyclopedia topic (facts only from Rosalind, as her habit)
{const c0=npcChips;npcChips=function(id){let L=c0.apply(this,arguments);try{const W=P21W[id];if(!W||TK.gv===id)return L;const U=TK.p21u||(TK.p21u={id:null,s:new Set()});if(U.id!==id){U.id=id;U.s=new Set()}
   const P=p21S();const sl=k=>{const q=W.sq||[];return k===0?'Tell me a story':q[k-1]||'And then?'};
   L=L.map(ch=>{if(!ch||!ch.l)return ch;if(/^Tell me about /.test(ch.l)&&id!=='rosalind'&&W.s)return{l:sl(P.sp[id]|0),f:()=>{U.s.add('story');tkAsk(id,'story');tkChipsRender()}};
     if(ch.l==='About you…'){const k=P.ab[id]|0;return{l:k===0?'About you…':k===1?'What else?':k===2?'Tell me a secret?':'How are you, really?',f:()=>{U.s.add('about');tkAsk(id,'about');tkChipsRender()}}}
     if(ch.l==="What's new?"&&U.s.has('new'))return{l:'Anything else?',f:()=>{tkAsk(id,'howareyou');tkChipsRender()}};if(ch.l==="What's new?")return{l:ch.l,f:()=>{U.s.add('new');ch.f();tkChipsRender()}};
     if(ch.l==="How's Mocha?"&&U.s.has('mocha'))return{l:'What does he do here?',f:()=>{tkAsk(id,'mocha');tkChipsRender()}};if(ch.l==="How's Mocha?")return{l:ch.l,f:()=>{U.s.add('mocha');ch.f();tkChipsRender()}};return ch})}catch(e){p21E(e,'chips')}return L}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.6 GIVING AND BUYING ARE FELT. Buy: the thing hops into a paper bag, coins ring one by one, the keeper's own line, then eat it now / keep it / it's for Mocha.
// Give: you hold it out, he floats up a little, takes it in both hands (the real thing, in front of him), sniffs, answers with his whole body, eats it (crumbs) or
// carries it off to his shelf. Food can be eaten on any bench, halved with him if he sits beside you. Draws: the held thing only (1 to 3), while it is held.
function p21Bag(code,v,said,kp,where,pid){let el=document.getElementById('p21bag');if(el)el.remove();el=document.createElement('div');el.id='p21bag';el.setAttribute('role','status');
  const it=catItem(code)||{},food=it.cat==='food',nm=it.name||nameOf(code),mine=where==='pockets';
  el.innerHTML=`<div class="bg"><i class="bk"></i>${thImg(code,v,'it')}<i class="fr"></i></div><div class="tx"><b>${esc(nm)}</b>${said&&kp?`<q>${esc(kp)}: “${esc(said)}”</q>`:''}<div class="ch">${mine&&food?'<button data-q="eat">Eat it now</button>':''}<button data-q="keep">Keep it</button>${mine&&giftOk('mocha',code,v)!=='item'?'<button data-q="mocha">It\'s for Mocha</button>':''}</div></div>`;
  document.body.appendChild(el);try{thFill(el)}catch(e){}const src=document.querySelector('#ish .ishT'),r=src&&src.getBoundingClientRect(),im=el.querySelector('.it');
  if(im&&r&&r.width){const b=el.querySelector('.bg').getBoundingClientRect();im.style.setProperty('--fx',(r.left+r.width/2-(b.left+b.width/2))+'px');im.style.setProperty('--fy',(r.top+r.height/2-(b.top+b.height*.35))+'px')}
  requestAnimationFrame(()=>el.classList.add('on'));const close=()=>{el.classList.remove('on');setTimeout(()=>el.remove(),300)};let t=setTimeout(close,9000);
  el.addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;e.stopPropagation();clearTimeout(t);const k=q.dataset.q;
   if(k==='eat'){if(takeItem('pk',code,v)){p21Eat(nm,null);save()}}else if(k==='mocha'){const near=mocha.visible&&G.mode!=='trip'&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<9&&camS.mode==='walk';if(near){const g=giveTo('mocha',code,v);if(g.ok)p21Give(code,v,g);else toast(g.why==='today'?'you already gave him something today. keep it for tomorrow':'it\'s in your pockets for him')}else{V21P.forMo={code,v,t:Date.now()};toast(`🎁 ${nm} is in your pockets, for Mocha. give it when you see him`)}}
   close()});
  // coins, one by one (each ring a beat apart)
  return el}
{const b0=buySlot;buySlot=function(pid,slot,o){const r=b0.apply(this,arguments);try{if(r&&r.ok&&!(o&&o.quiet)){const n=Math.max(1,Math.min(6,Math.round((r.price||1)/4)));for(let i=0;i<n;i++)setTimeout(()=>{try{sfx('coin',{g:.55,k:1+i*.04})}catch(e){}},260+i*270);
   setTimeout(()=>{try{sfx('rustle',{g:.6})}catch(e){}},180);let kp='';try{const k=keeperOf(pid);kp=k?k.name.split(' ')[0]:''}catch(e){}p21Bag(r.code,r.v,r.said,kp,r.where,pid);V21P.lastBuy={code:r.code,t:Date.now()}}}catch(e){p21E(e,'buy')}return r}}
// the pink "SOLD" right after your own buy reads as yours, not as an error
{const s0=shRender;shRender=function(){const r=s0.apply(this,arguments);try{const L=V21P.lastBuy;if(L&&Date.now()-L.t<6e4&&SHOP.card&&SHOP.card.code===L.code){const e=SHOP.el.querySelector('.ishSold');if(e&&/SOLD/.test(e.textContent)){e.textContent='✓ in your bag · more tomorrow';e.classList.add('p21mine')}}}catch(e){}return r}}
// you eat it (here, or on a bench): crumbs, a happy face, a sound; halved with him if he sits beside you
function p21Eat(nm,seat){try{youGesture('inspect',1.2);youExpr&&youExpr('happy',2.5)}catch(e){}try{sfx('chop',{x:YOU.x,z:YOU.z,g:.5})}catch(e){}
  for(let i=0;i<5;i++)setTimeout(()=>{try{moWisp(YOU.x+(Math.random()-.5)*.4,navFloor(YOU.x,YOU.z)+1.5-i*.15,YOU.z+(Math.random()-.5)*.4,.6)}catch(e){}},200+i*120);
  const mo=G.act&&G.act.fx==='benchjoin'&&YOU.seat&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<2.5;const n=String(nm||'it').toLowerCase();
  if(mo){setTimeout(()=>{p21Body('hop',{emo:'heart',dur:2.4});say(p21Pick([`half for me? {n}!! thank you`,`mmm. the ${n} tastes better on a bench`,`we're having a picnic. a tiny one. the best kind`]),3.5)},900);try{addEntry('Bench',`${p21Name()} shared the ${n} with me on the bench. Half each. My half was the best half.`,'',Date.now())}catch(e){}}
  else toast(`😋 you ate the ${n}. ${pick(['still warm','very good','crumbs everywhere'])}`)}
// on a bench: "Eat the …" for the first food in your pockets
function p21EatAct(){if(!YOU.seat)return null;const e=stk(S.you.pk).find(x=>x.n>0&&(catItem(x.code)||{}).cat==='food');if(!e)return null;const nm=nameOf(e.code);return{id:'p21eat',label:`🍰 Eat the ${nm}`+(G.act&&G.act.fx==='benchjoin'&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<2.5?' together':''),run:()=>{if(takeItem('pk',e.code,e.v)){p21Eat(nm,YOU.seat);save()}}}}
// the give, felt: the real thing in his hands for a few seconds
const P21G={g:null,t:0,ph:0,code:'',r:'',eat:0};
function p21Give(code,v,g){try{const it=catItem(code);if(P21G.g){catFree(P21G.g);P21G.g=null}
  let grp=null;try{if(it&&typeof catMerge==='function'){const s=Math.min(1.1,.36/Math.max(.05,it.w||.3,it.d||.3),.36/Math.max(.05,it.h||.3));grp=catMerge([{code,v:v|0,x:0,y:0,z:0,ry:0,s}]);grp.name='p21held';grp.visible=false;scene.add(grp)}}catch(e){grp=null}
  P21G.g=grp;P21G.t=0;P21G.code=code;P21G.r=g&&g.r||'liked';P21G.eat=it&&it.cat==='food'&&(P21G.r!=='polite');P21G.done=0;
  try{youGesture('inspect',1.6)}catch(e){}p21Body('',{turn:6,near:.9,dur:6,lean:.08});try{sfx('gift',{x:G.x,z:G.z})}catch(e){}
  setTimeout(()=>{try{sfx('breath',{x:G.x,z:G.z,g:.6})}catch(e){}p21Body('nod',{turn:5,near:.9,dur:5,lean:.1})},1500);// he sniffs it
  setTimeout(()=>{const r=P21G.r;p21Body(r==='treasured'?'twirl':r==='loved'?'hop':r==='liked'?'hum':'sigh',{turn:3.5,near:.6,dur:3.5,emo:r==='polite'?'dots':'heart'});if(r==='treasured')setTimeout(()=>p21Body('hop',{turn:2,near:.5,dur:2}),1000)},2700);
  }catch(e){p21E(e,'give')}}
{const g0=giveTo;giveTo=function(id,code,v,o){const r=g0.apply(this,arguments);try{if(r&&r.ok&&id==='mocha'&&!(o&&o.quiet)&&(mocha.visible||IN.see('mocha')))setTimeout(()=>p21Give(code,v,r),30)}catch(e){p21E(e,'give2')}return r}}
// the held thing rides in front of his hands; food goes in three bites, a thing floats off toward home
{const u0=updateMocha;updateMocha=function(dt,t){const r=u0.apply(this,arguments);const H=P21G;if(H.g){try{H.t+=dt;const g=H.g,yw=G.yaw+body.rotation.y,fx=Math.sin(yw),fz=Math.cos(yw),sc=growScale();
   const up=H.t<.9?H.t/.9:1;g.visible=mocha.visible;g.position.set(mocha.position.x+fx*.62*sc,mocha.position.y+(.12+.08*Math.sin(H.t*2.2))*sc,mocha.position.z+fz*.62*sc);g.rotation.y=yw;
   if(H.t<.9)g.position.lerp(V21P.q.set(YOU.x+fx*-.4,navFloor(YOU.x,YOU.z)+1.25,YOU.z+fz*-.4),1-up);// from your hands to his
   if(H.eat&&H.t>4.2){const k=Math.max(0,1-(H.t-4.2)/1.6),b=Math.floor((H.t-4.2)/.55);g.scale.setScalar(Math.max(.05,k));if(b!==H.ph){H.ph=b;try{sfx('chop',{x:G.x,z:G.z,g:.45});moWisp(g.position.x,g.position.y,g.position.z,.7);moWisp(g.position.x+.1,g.position.y-.05,g.position.z,.5)}catch(e){}}}
   else if(!H.eat&&H.t>4.6){const k=Math.min(1,(H.t-4.6)/1.4);g.position.y+=k*1.2;g.scale.setScalar(Math.max(.05,1-k))}
   if(H.t>6.2){catFree(g);H.g=null;if(H.eat&&!H.done){H.done=1;setTimeout(()=>{if(bubbleT<=0)say(p21Pick(['mm!! crumbs everywhere. worth it','that was SO good. thank you {n}','*happy ghost chewing noises*']),3)},200)}}}catch(e){p21E(e,'held');try{catFree(H.g)}catch(_){}H.g=null}}return r}}
// a gift he is lukewarm about is never "very… apple" (a colour name): a word for what it is
function p21Odd(it){const c=it&&it.cat;return c==='food'?'brave':c==='clo'?'bold':c==='seat'||c==='table'||c==='bed'?'sturdy':c==='deco'||c==='wall'?'loud':c==='plant'?'leafy':'interesting'}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.7 RIDE WITH HIM. Wheel (one turn, a stop of the camera at the top for a photo), Needle (eight seconds up, then round the deck; his house pointed out),
// Ferry (stand at the rail for one crossing, there and back). Only you ride: the camera and your walker; the machines turn as they always do.
// He comes along if he wants: "wanna come?" sets the existing wish (hangAsk) and the userBias term 'v21ride' leans his own wheel/needle/ferry acts; a no has a counter-offer.
const P21R={on:null,v:new THREE.Vector3(),w:new THREE.Vector3(),l:new THREE.Vector3(),el:null};
function p21Low(){const w=byId.wheel;let bi=0,by=1e9;w.gond.forEach((g,i)=>{g.getWorldPosition(P21R.v);if(P21R.v.y<by){by=P21R.v.y;bi=i}});w.gond[bi].getWorldPosition(P21R.w);return{i:bi,x:P21R.w.x,y:P21R.w.y,z:P21R.w.z}}
function p21RideAsk(k){const d=Math.hypot(G.x-YOU.x,G.z-YOU.z);if(!(mocha.visible&&G.mode!=='trip'&&!G.sleep&&d<22))return;const pl={wheel:'the wheel',needle:'the Needle',ferry:'the ferry'}[k];
  p21Card(`“wanna come?”`,`you ask Mocha about ${pl}`);S.mem.hangAsk={t:Date.now()};V21P.rideAsk={k,t:Date.now()};
  const tired=S.needs&&S.needs.energy<30,busy=G.mode==='activity'&&G.act&&/sleep|shift|job|mail|writeback|trip/.test(G.act.fx||''),scared=k==='wheel'&&(S.interests&&S.interests.heights<-2);
  setTimeout(()=>{p21Body(tired||busy||scared?'sigh':'hop',{turn:2.5,dur:2.5});if(tired||busy||scared)say(p21Pick(tired?[`i'm a bit sleepy for ${pl}. wave to me from up there? then cocoa after`,`not today, i'm so tired. but i'll watch you from here! bench after?`]:busy?[`i'm in the middle of something! go, go, tell me everything after`,`ooh, next time? i'll wave. save me a story`]:[`my sheet gets wobbly up high. i'll wave from down here! ferry next time?`]),4);
   else say(p21Pick([`ooh! save me a spot, i'll float over if i can 👻`,`yes!! well, maybe! go ahead, i'll catch up`,`${pl}? okay! if i can get there in time`]),3.8)},900)}
ubAdd('v21ride',(a,c)=>{const q=V21P.rideAsk,at=(c&&c.at)||Date.now();if(!q||!a||at-q.t<0||at-q.t>3e5)return 0;return(q.k==='wheel'&&a.fx==='ride')||(q.k==='ferry'&&a.fx==='ferry')||(q.k==='needle'&&a.p==='needle')?.7:0});
function p21RideStart(k){if(P21R.on||IN.on)return;const R=P21R.on={k,t:0,top:0,shot:0,pt:0,pn:performance.now()};if(k==='wheel'){const q=p21Low();R.gi=q.i;R.a0=byId.wheel.wheel.rotation.x;R.lowY=q.y}
  if(k==='ferry'){R.ph0=ferryPh()}p21RideAsk(k);p21RideBtn(true);try{sfx(k==='wheel'?'creakG':k==='needle'?'elevator':'ferry',{x:YOU.x,z:YOU.z,g:.6})}catch(e){}tapStop&&tapStop();return R}
function p21RideEnd(why){const R=P21R.on;if(!R)return;P21R.on=null;p21RideBtn(false);try{visitor.visible=true}catch(e){}
  const pl={wheel:'the Waterfront Wheel',needle:'the Sky Needle',ferry:'the ferry'}[R.k];if(why!=='cancel'&&R.t>8){const near=Math.hypot(G.x-YOU.x,G.z-YOU.z)<40&&G.mode!=='trip';
   if(near||(G.ride&&G.ride.startsWith(R.k)))try{addEntry('Friends',R.k==='wheel'?`${p21Name()} rode the wheel today. I could see them up there, a little dot at the top. I waved until my arm was tired.`:R.k==='needle'?`${p21Name()} went up the Needle. I hope they found my house from up there. It's the one with the lamp.`:`${p21Name()} stood at the rail of the ferry, there and back. I waved from the shore. The ferry tooted. I think it was for me.`,'',Date.now())}catch(e){}
   toast(`📸 ${pl}: in your album`)}}
function p21RideBtn(on){let b=P21R.el;if(!b){b=P21R.el=document.createElement('button');b.id='p21ride';b.textContent='Step off';b.onclick=e=>{e.stopPropagation();p21RideEnd('cancel')};document.body.appendChild(b)}b.classList.toggle('on',!!on)}
// the camera of the ride; set where the arrival layer is set, before the bend centre is read
{const b0=fsBend;fsBend=function(){const R=P21R.on;if(R)try{const n=performance.now(),dt=Math.min(.1,(n-R.pn)/1000);R.pn=n;R.t+=dt;const C=camera,v=P21R.v,l=P21R.l;visitor.visible=false;if(JOY&&Math.hypot(JOY.x,JOY.y)>.3&&R.t>1.5)p21RideEnd('stick');
   if(R.k==='wheel'){const w=byId.wheel,g=w.gond[R.gi];g.getWorldPosition(v);const turned=Math.abs(w.wheel.rotation.x-R.a0),top=Math.sin(turned/2);// 0 at the bottom, 1 at the top
     const hold=R.top&&R.t-R.top<4;C.position.set(v.x+1.4,v.y-.55,v.z);const yaw=R.t*.05;l.set(v.x+20*Math.cos(yaw*.5),v.y-6-top*6,v.z+8*Math.sin(yaw*.4));if(!hold)R.lk=(R.lk||l.clone()).lerp(l,Math.min(1,dt*2));C.lookAt(R.lk||l);
     if(!R.top&&top>.985){R.top=R.t;p21Shot('wheel')}if(turned>6.2||R.t>95)p21RideEnd('done')}
   else if(R.k==='needle'){const up=Math.min(1,R.t/8),e=up*up*(3-2*up),y=2+(NEL.yt+.3-2)*e;if(R.t<8.2){C.position.set(NEL.cx+.4,y,NEL.cz+.4);l.set(NEL.cx+30,y-4-6*e,NEL.cz+22)}
     else{const a=(R.t-8.2)*.22+.6,r=4.4;C.position.set(NEL.cx+Math.cos(a)*r,NEL.yt+.4,NEL.cz+Math.sin(a)*r);l.set(NEL.cx+Math.cos(a)*40,NEL.yt-14,NEL.cz+Math.sin(a)*40);
      const h=byId.home,ha=Math.atan2(h.z-NEL.cz,h.x-NEL.cx),da=Math.atan2(Math.sin(ha-a),Math.cos(ha-a));if(!R.pt&&Math.abs(da)<.25){R.pt=1;p21Card('There\'s his house!','the little one with the lamp in the window');if(G.y>30)p21Body('look',{dur:2})}
      if(!R.shot&&R.t>14){R.shot=1;p21Shot('needle')}}C.lookAt(l);if(R.t>8.2+2*Math.PI/.22)p21RideEnd('done')}
   else if(R.k==='ferry'){ferry.updateMatrixWorld();C.position.copy(ferry.localToWorld(v.set(1.6,3.5,-5.8)));l.set(-40,4,10);C.lookAt(l);const ph=ferryPh();if(!R.shot&&ph>.48&&ph<.55){R.shot=1;p21Shot('ferry')}if(R.t>6&&ph<.08&&R.t>60||R.t>100)p21RideEnd('done')}
   skyDome.position.copy(C.position)}catch(e){p21E(e,'ride');P21R.on=null}return b0.apply(this,arguments)}}
V21.act.push({id:'p21wheel',near:(x,z)=>{if(P21R.on)return 0;const w=byId.wheel;if(Math.hypot(x-w.x,z-w.z)>18)return 0;const q=p21Low();const d=Math.hypot(x-q.x,z-q.z);return d<4.2?d+.05:0},label:'🎡 Ride the wheel',run:()=>p21RideStart('wheel')},
 {id:'p21needle',near:(x,z)=>{if(P21R.on)return 0;const d=Math.hypot(x-NEL.dx,z-NEL.dz);return d<3.6?d+.05:0},label:'🗼 Go up the Needle',run:()=>p21RideStart('needle')},
 {id:'p21ferry',near:(x,z)=>{if(P21R.on)return 0;const d=Math.hypot(x-(FERRY.dockX+8),z-FERRY.dockZ);return d<6?d+.05:0},label:()=>{const ph=ferryPh();return ph<.08||ph>.97?'⛴ Stand at the rail':`⛴ The ferry is back in ${Math.round((1-ph)*FERRY.period)} s`},run:()=>{const ph=ferryPh();if(ph<.08||ph>.97)p21RideStart('ferry');else toast('⛴ she\'s out on the water. wait here, she comes back every minute and a half')}});
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.8 THE PHOTO: he turns to the lens, 3-2-1, a flash, the print for two seconds. Also the photos at the top of a ride.
function p21Print(pid){const url=pid&&PHOTOS[pid];if(!url)return;let el=document.getElementById('p21print');if(el)el.remove();el=document.createElement('div');el.id='p21print';el.innerHTML=`<img alt="your photo" src="${url}">`;document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('on'));setTimeout(()=>el.classList.remove('on'),2100);setTimeout(()=>el.remove(),2500)}
function p21Flash(){let f=document.getElementById('p21flash');if(!f){f=document.createElement('div');f.id='p21flash';document.body.appendChild(f)}f.classList.remove('on');void f.offsetWidth;f.classList.add('on');try{sfx('shutter',{g:.7})}catch(e){}}
function p21Shot(k){setTimeout(()=>{p21Flash();const t0=toast;toast=function(){};let pid=null;try{pid=youPhoto()}finally{toast=t0}if(pid)p21Print(pid)},k==='wheel'?600:200)}
{const e0=youEmote;youEmote=function(n){if(n!=='photo'||V21P.cd)return e0.apply(this,arguments);try{if(camS.mode==='walk'){const c=camera.position;YOU.yaw=Math.atan2(c.x-YOU.x,c.z-YOU.z);visitor.rotation.y=YOU.yaw}}catch(e){}
  let el=document.getElementById('p21cd');if(!el){el=document.createElement('div');el.id='p21cd';el.setAttribute('aria-live','polite');document.body.appendChild(el)}V21P.cd=1;const st=[3,2,1];
  st.forEach((n,i)=>setTimeout(()=>{el.textContent=n;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');try{sfx('tok',{g:.4,k:1.3})}catch(e){}if(camS.mode==='walk'){const c=camera.position;YOU.yaw=Math.atan2(c.x-YOU.x,c.z-YOU.z)}},i*650));
  setTimeout(()=>{el.classList.remove('on');V21P.cd=0;p21Flash();const t0=toast;let pid=null;toast=function(){};try{pid=e0.call(this,'photo')}finally{toast=t0}if(pid)p21Print(pid)},st.length*650+80);return'counting'}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.8 SMALL ANSWERS IN THE WORLD: a touch on a thing answers within 300 ms, with a near, soft sound and a little movement. 20 kinds.
// People keep the touch (talk, Mocha); doors and benches still do what they did after they answer.
const P21T=[];const P21TV={o:new THREE.Vector3(),c:new THREE.Vector3(),m:new THREE.Matrix4(),col:new THREE.Color(),q:new THREE.Vector3()};
function p21Ans(id,r,pass,pts,act,pt){P21T.push({id,r,pass,pts,act,pt})}
function p21Leaves(x,y,z,n,spread){let k=0;for(let i=0;i<leaves.length&&k<n;i++){const l=leaves[(i*7+((performance.now()|0)%leaves.length))%leaves.length];if(Math.hypot(l.x-camS.tx,l.z-camS.tz)<8&&l.rest<=0&&l.y>1)continue;
  l.x=x+(Math.random()-.5)*spread;l.z=z+(Math.random()-.5)*spread;l.y=y+Math.random()*1.2;l.rest=0;l.vy=SEASON.leaf==='snow'?rand(1.6,2.6):rand(.9,1.5);k++}}
function p21Puffs(x,y,z,n,s){for(let i=0;i<n;i++)setTimeout(()=>{try{moWisp(x+(Math.random()-.5)*(s||.5),y+Math.random()*.3,z+(Math.random()-.5)*(s||.5),.7)}catch(e){}},i*40)}
function p21Later(ms,f){setTimeout(()=>{try{f()}catch(e){p21E(e,'tap later')}},ms)}
// 1 trees: snow or leaves (petals in spring) come down
p21Ans('tree',1.5,0,()=>trees,(t)=>{const s=t.s||1;p21Leaves(t.x,3.2*s,t.z,SEASON.leaf==='snow'?26:14,2.4*s);sfx('rustle',{x:t.x,z:t.z,g:.6});if(SEASON.leaf==='snow')p21Puffs(t.x,2.6*s,t.z,6,1.6)},t=>[t.x,3*(t.s||1),t.z]);
// 2 street lamps flicker
p21Ans('lamp',.9,0,()=>LAMPS.pts,(q,i)=>{const H=LAMPS.heads;if(!H)return;const C=P21TV.col;H.getColorAt(i,C);const keep=C.getHex();[0,90,170,260].forEach((ms,j)=>p21Later(ms,()=>{H.setColorAt(i,C.setHex(j%2?keep:0x5a4a38));H.instanceColor.needsUpdate=true}));p21Later(330,()=>{H.setColorAt(i,C.setHex(keep));H.instanceColor.needsUpdate=true});sfx('flicker',{x:q[0],z:q[1],g:.35})},q=>[q[0],4.8,q[1]]);
// 3 shop doors: the bell rings and the door rattles in its frame
p21Ans('bell',1.3,1,()=>DOORS.filter(d=>d.kind!=='gate'&&!d.back),d=>{d.vel=(d.vel||0)+(d.ang>.05?-.9:.9);sfx('bell',{x:d.wx,z:d.wz,g:.5})},d=>[d.wx+d.nx*.2,2.1,d.wz+d.nz*.2]);
// 4 puddles (when wet): a plop and a little splash
p21Ans('puddle',1.0,0,()=>/rain|drizzle/.test(WEATHER.kind)?Object.values(B41.pud||{}).filter(q=>Array.isArray(q)):[],q=>{sfx('plip',{x:q[0],z:q[1],g:.7});p21Puffs(q[0],.15,q[1],5,.4)},q=>[q[0],.1,q[1]]);
// 5 benches creak (then you may sit, as before)
p21Ans('bench',1.0,1,()=>SEATS.filter(s=>s.tag!=='deck'&&s.tag!=='chair'),s=>{sfx('creak',{x:s.x,z:s.z,g:.4})},s=>[s.x,(s.y0||0)+.5,s.z]);
// 6 the fountain in Lantern Square
p21Ans('fountain',2.0,0,()=>[[byId.square.x,byId.square.z]],q=>{sfx('plip',{x:q[0],z:q[1],g:.8});p21Later(120,()=>sfx('plip',{x:q[0],z:q[1],g:.5,k:1.3}));p21Puffs(q[0],1.4,q[1],8,1.2)},q=>[q[0],1.2,q[1]]);
// 7 the ducks on Cedar Lake hop
p21Ans('duck',1.1,0,()=>byId.park.ducks||[],g=>{const y0=g.position.y;g.position.y=y0+.35;p21Later(160,()=>g.position.y=y0+.12);p21Later(300,()=>g.position.y=y0);sfx('pop',{x:g.position.x,z:g.position.z,g:.5,k:1.6})},g=>{g.getWorldPosition(P21TV.q);return[P21TV.q.x,P21TV.q.y+.3,P21TV.q.z]});
// 8 Pepper purrs (and the other pets in their windows)
p21Ans('cat',1.0,0,()=>CAST.filter(c=>c.kind==='pet'&&tkVis(c)),c=>{c.obj.getWorldPosition(P21TV.q);emote(c.obj,'heart',1.4);sfx('ooo',{x:P21TV.q.x,z:P21TV.q.z,g:.5,k:.7})},c=>{c.obj.getWorldPosition(P21TV.q);return[P21TV.q.x,P21TV.q.y+.4,P21TV.q.z]});
// 9 his mailbox: the flag clicks
p21Ans('mailbox',.9,0,()=>[toWorld(byId.home,5,12.6)],q=>{sfx('clack',{x:q.x,z:q.z,g:.5});p21Puffs(q.x,1.4,q.z,2,.2)},q=>[q.x,1.2,q.z]);
// 10 the Town Hall clock: one soft bong
p21Ans('clock',2.2,0,()=>[[byId.townhall.x,byId.townhall.z]],q=>{sfx('clock',{x:q[0],z:q[1],g:.45})},q=>[q[0],(byId.townhall.h||9)+1.5,q[1]]);
// 11 the Needle's lift: the little ding
p21Ans('needle',1.6,0,()=>[[NEL.cx,NEL.cz]],q=>{sfx('elevator',{x:q[0],z:q[1],g:.5})},q=>[q[0],2.4,q[1]]);
// 12 the lighthouse answers with the foghorn, far and soft
p21Ans('lighthouse',3,0,()=>[[byId.lighthouse.x,byId.lighthouse.z]],q=>{sfx('foghorn',{x:q[0],z:q[1],g:.5})},q=>[q[0],7,q[1]]);
// 13 the troll: a stony rumble, the ground shivers a moment
p21Ans('troll',3,0,()=>[[byId.troll.x,byId.troll.z]],q=>{sfx('creakG',{x:q[0],z:q[1],g:.5,k:.6});V21P.shake=performance.now()},q=>[q[0],2.2,q[1]]);
// 14 the station bell
p21Ans('station',3,0,()=>[[byId.station.x,byId.station.z]],q=>{sfx('crossing',{x:q[0],z:q[1],g:.4})},q=>[q[0],4,q[1]]);
// 15 the pumpkins in Hollis' patch: a hollow knock
p21Ans('pumpkin',2.4,0,()=>[TSP.patch],q=>{sfx('knock',{x:q[0],z:q[1],g:.4,k:.7})},q=>[q[0],.5,q[1]]);
// 16 Wendell's porch chimes
p21Ans('chimes',1.6,0,()=>[TSP.porchW],q=>{sfx('chime',{x:q[0],z:q[1],g:.55})},q=>[q[0],2.4,q[1]]);
// 17 the bike racks: a bell
p21Ans('bikes',1.8,1,()=>[byId.bikes].filter(Boolean).map(p=>{const d=fmDoor(p);return d?[d.wx+d.nx*2.2-d.nz*2.6,d.wz+d.nz*2.2+d.nx*2.6]:[p.x,p.z]}),q=>{sfx('bikebell',{x:q[0],z:q[1],g:.45})},q=>[q[0],.9,q[1]]);
// 18 the wheel: a long creak
p21Ans('wheel',3,0,()=>[[byId.wheel.x,byId.wheel.z]],q=>{sfx('creakG',{x:q[0],z:q[1],g:.4})},q=>[q[0],13,q[1]]);
// 19 the ferry: one toot, when she is close
p21Ans('ferry',3.5,0,()=>[ferry],f=>{sfx('ferry',{x:f.position.x,z:f.position.z,g:.4})},f=>[f.position.x,3,f.position.z]);
// 20 the water: a splash and rings where the touch meets the sea (in p21TapWorld)
function p21TapWorld(sx,sy){const t0=performance.now();const R=ray.ray,o=R.origin,d=R.direction,c=camera.position;let best=null,bd=1e9;const P=P21TV.q;
  // people first: a tap near Mocha or anyone shown keeps its old meaning
  const near=(x,y,z)=>{P.set(x,y,z).project(camera);return P.z<1&&Math.hypot((P.x*.5+.5)*innerWidth-sx,(-P.y*.5+.5)*innerHeight-sy)<56};if(mocha.visible&&near(G.x,G.y+.6,G.z))return false;for(const cc of CAST)if(cc.kind!=='pet'&&tkVis(cc)){cc.obj.getWorldPosition(P21TV.c);if(P21TV.c.distanceTo(c)<30&&near(P21TV.c.x,P21TV.c.y+1,P21TV.c.z))return false}
  for(const A of P21T){if(!A.r)continue;let L;try{L=A.pts()}catch(e){continue}if(!L)continue;for(let i=0;i<L.length;i++){const q=L[i];let p;try{p=A.pt(q)}catch(e){p=null}if(!p)continue;
    const dx=p[0]-o.x,dy=p[1]-o.y,dz=p[2]-o.z,along=dx*d.x+dy*d.y+dz*d.z;if(along<.5||along>36)continue;const px=dx-d.x*along,py=dy-d.y*along,pz=dz-d.z*along,off=Math.sqrt(px*px+py*py+pz*pz);
    if(off<A.r&&off/A.r+along*.004<bd){bd=off/A.r+along*.004;best=[A,q,i]}}}
  // the water: where the ray meets the sea west of the promenade
  if(!best&&d.y<-.02){const tg=-o.y/d.y,x=o.x+d.x*tg,z=o.z+d.z*tg;if(x<-63&&tg<40&&!walkable(x,z)){sfx('splash',{x,z,g:.35});p21Puffs(x,.2,z,6,.6);V21P.tapMs.push(['water',performance.now()-t0]);return true}}
  if(!best)return false;const [A,q,i]=best;try{A.act(q,i)}catch(e){p21E(e,'ans '+A.id)}V21P.tapMs.push([A.id,performance.now()-t0]);if(V21P.tapMs.length>60)V21P.tapMs.shift();return A.pass?'pass':true}
{const t0=tap;tap=function(x,y,jog){try{if(!IN.on&&!jog&&!P21R.on&&!V21P.arv){ndc.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(ndc,camera);const r=p21TapWorld(x,y);if(r===true)return}}catch(e){p21E(e,'tap')}return t0.apply(this,arguments)}}
// the troll's shiver: a few frames of a small shake of the camera
{const b0=fsBend;fsBend=function(){try{const s=V21P.shake;if(s){const k=(performance.now()-s)/300;if(k>1)V21P.shake=0;else{const a=(1-k)*.06;camera.position.x+=Math.sin(performance.now()*.09)*a;camera.position.y+=Math.cos(performance.now()*.13)*a}}}catch(e){}return b0.apply(this,arguments)}}
// the small paper pieces of play (one style sheet): ask card, name card, bag, print, countdown, flash, the ride button
{const st=document.createElement('style');st.textContent=`
.p21ask{position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translate(-50%,12px);z-index:60;min-width:240px;max-width:86vw;padding:14px 16px 12px;background:#FFF6E6;color:#3A2A22;border:1px solid #D9C2A0;border-radius:14px;box-shadow:0 4px 0 rgba(58,42,34,.18);font:600 15px/1.35 ui-rounded,system-ui,sans-serif;opacity:0;transition:opacity .22s,transform .22s}
.p21ask.on{opacity:1;transform:translate(-50%,0)}.p21ask p{margin:0 0 10px}.p21ask div{display:flex;gap:8px;justify-content:flex-end}.p21ask button{font:700 14px ui-rounded,system-ui,sans-serif;padding:10px 14px;min-height:44px;border-radius:11px;border:1px solid #CDB48E;background:#fff;color:#3A2A22}.p21ask button.y{background:#B4482E;border-color:#8E3522;color:#fff}
#p21card{position:fixed;left:50%;top:calc(62% - 20px);transform:translate(-50%,-8px) rotate(-1.2deg);z-index:30;pointer-events:none;padding:9px 18px 8px;background:#FFF6E6;color:#3A2A22;border:1px solid #D9C2A0;border-radius:10px;box-shadow:0 3px 0 rgba(58,42,34,.16);text-align:center;opacity:0;transition:opacity .35s,transform .35s;max-width:80vw}
#p21card.on{opacity:1;transform:translate(-50%,0) rotate(-1.2deg)}#p21card b{display:block;font:700 18px/1.2 Georgia,"Times New Roman",serif}#p21card small{display:block;margin-top:2px;font:600 12px/1.3 ui-rounded,system-ui,sans-serif;color:#7a6656}
#p21bag{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translate(-50%,16px);z-index:61;display:flex;gap:12px;align-items:center;padding:12px 14px;width:min(360px,92vw);box-sizing:border-box;background:#FFF6E6;color:#3A2A22;border:1px solid #D9C2A0;border-radius:14px;box-shadow:0 4px 0 rgba(58,42,34,.18);opacity:0;transition:opacity .25s,transform .25s;font:600 14px/1.3 ui-rounded,system-ui,sans-serif}
#p21bag.on{opacity:1;transform:translate(-50%,0)}#p21bag .bg{position:relative;flex:0 0 64px;height:70px}#p21bag .bk,#p21bag .fr{position:absolute;left:6px;right:6px;bottom:0;border-radius:3px 3px 6px 6px}
#p21bag .bk{top:18px;background:#C9A26E}#p21bag .fr{top:30px;background:linear-gradient(#D9B27C,#C79A62);clip-path:polygon(0 0,18% 9%,36% 0,54% 9%,72% 0,90% 9%,100% 0,100% 100%,0 100%);z-index:2}
#p21bag .it{position:absolute;left:12px;top:6px;width:40px;height:40px;z-index:1;animation:p21hop .75s cubic-bezier(.3,.7,.4,1) both}#p21bag .it.emo{font-size:32px;line-height:40px;text-align:center}
@keyframes p21hop{0%{transform:translate(var(--fx,0),var(--fy,-60px)) scale(1.2)}55%{transform:translate(calc(var(--fx,0)*.3),-46px) scale(1)}100%{transform:translate(0,10px) scale(.95)}}
#p21bag .tx{flex:1;min-width:0}#p21bag .tx b{display:block;font-size:15px}#p21bag q{display:block;margin:3px 0 0;color:#6a5646;font:italic 600 13px/1.3 Georgia,serif}#p21bag .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#p21bag .ch button{font:700 13px ui-rounded,system-ui,sans-serif;padding:8px 11px;min-height:40px;border-radius:10px;border:1px solid #CDB48E;background:#fff;color:#3A2A22}
.p21mine{background:#E3F0DA!important;color:#2E5A2A!important}
#p21print{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%) rotate(2deg) scale(.86);z-index:62;pointer-events:none;padding:8px 8px 22px;background:#fffaf2;box-shadow:0 8px 24px rgba(0,0,0,.28);border-radius:4px;opacity:0;transition:opacity .3s,transform .35s}
#p21print.on{opacity:1;transform:translate(-50%,-50%) rotate(-2deg) scale(1)}#p21print img{display:block;width:min(62vw,300px);height:auto;border-radius:2px}
#p21cd{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);z-index:62;pointer-events:none;font:800 84px/1 ui-rounded,system-ui,sans-serif;color:#fff;text-shadow:0 3px 0 rgba(58,42,34,.45);opacity:0}
#p21cd.on{animation:p21cd .6s ease-out both}@keyframes p21cd{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}30%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}
#p21flash{position:fixed;inset:0;z-index:63;pointer-events:none;background:#fff;opacity:0}#p21flash.on{animation:p21fl .45s ease-out both}@keyframes p21fl{0%{opacity:.85}100%{opacity:0}}
#p21ride{position:fixed;right:16px;bottom:calc(170px + env(safe-area-inset-bottom));z-index:31;display:none;font:700 15px ui-rounded,system-ui,sans-serif;padding:12px 16px;min-height:48px;border-radius:24px;border:1px solid #CDB48E;background:#FFF6E6;color:#3A2A22;box-shadow:0 3px 0 rgba(58,42,34,.16)}#p21ride.on{display:block}
@media (prefers-reduced-motion:reduce){#p21bag .it{animation:none}#p21cd.on{animation:none;opacity:1}}`;document.head.appendChild(st)}
try{window.__mocha.play=()=>({arv:V21P.arv&&{t:V21P.arv.t,name:V21P.arv.name},fog:Object.assign({},V21P.fog,{k:wdF.k}),cf:V21P.cf,ride:P21R.on&&{k:P21R.on.k,t:P21R.on.t},tap:V21P.tapMs.slice(-30),err:V21P.err,p21:S.p21})}catch(e){}
// ==== V21 PLAY B END ====
