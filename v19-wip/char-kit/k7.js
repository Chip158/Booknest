// ---------- 10. put a person together. wkDraw writes everything into the scratch arrays (once near, once far); wkMake makes the two skinned meshes and the joints ----------
function wkDraw(L){const c=wkCtx(L),SP=WSP[L.sp],B=c.B;c.m=wkMats(L);c.lt=wkHex(L.light);c.dk=wkHex(L.dk||L.fur);c.pk=wkHex(L.pk||'#e58a7c');c.stub=wkHex('#7a5a4e');const hide=L.sp==='human'?c.m.skin:c.m.fur;
  for(const [k,o] of L.wear){if(o.farOff&&!WHI)continue;WG[k](c,o)}
  // hands, bare forearms and shins
  for(const s of WS){if(L.fore){const e=(L.wear.find(w=>w[0]==='top')||[0,{}])[1].end||.6;gFore(c,s,e-.05,L.fore.r,hide);if(L.fore.cuff&&WHI){const q=L.fore.cuff,T=L.wear.find(w=>w[0]==='top')[1],r=T.r[T.r.length-1];wBone=c.A(s);wkCuff(c.arm(s),e-.01,[r[0]*1.0,r[1]*1.0],.075,.013,wkMat(q[0],q[1],{c2:q[2],z:q[3]}),{nu:14})}}
    if(L.shin){const T=L.wear.find(w=>w[0]==='trousers')[1].end;wBone=c.Lg(s);const A=c.leg(s);wkTube((t,q)=>{wkCR(A,T-.06+(1.06-T)*t,q);if(t>.8)q[1]-=(t-.8)*.3},L.shin.r,hide,{nu:10,nv:6,mv:2})}
    wkHand(c,s,L.sp==='human'?c.m.skin:c.m.paw,Object.assign({pad:L.sp==='raccoon'||L.sp==='bear'||L.sp==='otter'?c.m.pad:null},L.hand,L.hands&&L.hands[s<0?0:1]));
    if(L.shoes){const q=L.shoes,m=wkMat(q.m[0],q.m[1],{c2:q.m[2],z:q.m[3],s:q.m[1]==='leather'?(q.gl||.2):-.3,g:1.1}),ms=wkMat(q.s[0],q.s[1],{s:0,z:.14}),o=Object.assign({},q.o);if(o.lace)o.lace=wkMat(o.lace,'felt',{g:.4});if(q.top)o.top=wkMat(q.top,'leather',{s:.2});
      if(q.toe){const dk=wkMul(q.m[0],.82);o.g=(z)=>{if(z>.24)wkMix(5,dk,wkSm(.24,.27,z))}}wkShoe(c,s,m,ms,o);
      if(WHI&&q.lining){const A=c.leg(s);wkCuff((t,p)=>{p[0]=A[5][0];p[1]=.1+.04*(1-t);p[2]=-.015},.5,[.056,.066],.03,.014,wkMat(q.lining,'fur',{g:1.2,z:.14}),{nu:14})}}
    if(L.feet==='frog')wkFrogFoot(c,s,c.m.fur)}
  if(L.tail)WTL[L.tail[0]](c,L.tail[1]);if(L.own)L.own(c,null);
  // neck and head
  const H=B.neck[0]+B.hc,R=L.sp==='human'?[[.075,.08],[.066,.068],[.068,.076]]:L.sp==='frog'?[[.055,.055],[.05,.05],[.09,.08]]:[[.085,.085],[.078,.076],[.12,.11]].map(r=>r.map(x=>x*(L.nk||1)*(L.sp==='bear'?1.5:1)));wkNeck(c,R,hide,{g:(u,t,s)=>{if(L.sp!=='human')WV[3]=s>.1?.9:0}});
  WO[0]=c.hd[0];WO[1]=c.hd[1];WO[2]=c.hd[2];WO[3]=L.hs||1;wBone=c.J(2);const h=wkHead(SP.clay.concat(L.clay||[]),[0,-.015,.01]),paint=(x,y,z)=>SP.paint(c,x,y,z);wkHeadMesh(h,hide,paint,{eye:SP.eye,nu:L.hd&&WHI?L.hd[0]:0,nv:L.hd&&WHI?L.hd[1]:0});SP.ears(h,c);wBone=c.J(2);if(SP.extra)SP.extra(h,c);if(SP.nose)wkNose(h,SP.nose,c.m.nose);
  for(const r of SP.ruffs||[])wkRuff(h,hide,paint,Object.assign({lt:c.lt},r));if(L.whisk)wkWhisk(h,wkMat('#f3ead9','felt',{g:0}),L.whisk);
  const F=wkFace(h,hide,paint,Object.assign({human:SP.human,plain:SP.plain,eye:SP.eye,mouth:SP.mouth,brow:SP.brow,crow:L.crow===0?null:SP.crow,lash:L.lash===0?null:SP.lash,iris:L.iris,browC:L.browC||wkMul(L.dk||L.mk||L.fur,.62),full:L.full,eyeRest:L.eyeRest,map:L.map||(L.eyeRest&&L.eyeRest!=='open'?{open:L.eyeRest}:null)},L.F||{}));
  if(L.hat)WHAT[L.hat[0]](c,h,L.hat[1]);if(L.own)L.own(c,h);WO[0]=WO[1]=WO[2]=0;WO[3]=1;wBone=null;return{c,F}}
// a frog's bare foot: heel, three long toes with round tips and skin between them
function wkFrogFoot(c,s,m){const x=s*(c.B.hip[0]+(c.B.kx||0)),M=wkX([x,0,.01],[0,s*.24,0]);wBone=c.Lg(s);wkBall([0,.034,-.012],[.04,.036,.055],m,{nu:10,nv:6,m:M});const T=[[-.34,.17],[.02,.2],[.38,.165]];wkGrid(WHI?13:6,WHI?3:2,(u,v)=>{const a=wL(-.5,.52,u),tw=Math.cos((u*2-.0)*6.2832)*.5+.5,L=.12+.055*tw,w=v*L;WV[0]=Math.sin(a)*w;WV[2]=Math.cos(a)*w;WV[1]=.026-.018*v+.006*tw*Math.sin(v*3);WV[4]=.72+.28*tw},m,{m:M,c:[0,-.4,.1]});
  if(WHI)for(const [a,l] of T){wkTube([[Math.sin(a)*.02,.034,.02],[Math.sin(a)*l*.55,.03,Math.cos(a)*l*.55],[Math.sin(a)*l,.018,Math.cos(a)*l]],[[.022,.02],[.0165,.015],[.014,.013]],m,{nu:8,nv:4,mv:2,m:M,up:[0,1,0]});if(WHI)wkBall([Math.sin(a)*l,.019,Math.cos(a)*l],[.023,.018,.023],m,{nu:8,nv:5,m:M})}}
// joints: the game's old names stay (legs, arms, head, tail); new: chest, forearms, hands, shins, tail tip, ears
function wkBones(B){const v=[],n=(par,x,y,z,P)=>{const o=new THREE.Bone();o.position.set(x-P[0],y-P[1],z-P[2]);par.add(o);v.push([x,y,z]);return o},O=[0,0,0],g=new THREE.Group(),pv=n(g,0,0,0,O),W=[0,B.waist,0],ch=n(pv,...W,O),N=[0,B.neck[0],B.neck[1]||0],hd=n(ch,...N,W),L=[pv,ch,hd],arms=[],fore=[],hand=[],legs=[],shin=[],ear=[];
  for(const s of WS){const a=[B.sh[0]*s,B.sh[1],B.sh[2]],e=[B.el[0]*s,B.el[1],B.el[2]],w=[B.wr[0]*s,B.wr[1],B.wr[2]],A=n(ch,...a,W),F=n(A,...e,a),H=n(F,...w,e);arms.push(A);fore.push(F);hand.push(H);L.push(A,F,H)}
  for(const s of WS){const a=[B.hip[0]*s,B.hip[1],0],k=[(B.hip[0]+(B.kx||0))*s,B.knee,.005],A=n(pv,...a,O),K=n(A,...k,a);legs.push(A);shin.push(K);L.push(A,K)}
  const T=B.tail,t1=n(pv,0,T[0],T[1],O),t2=n(t1,0,T[2],T[3],[0,T[0],T[1]]);L.push(t1,t2);const hy=B.neck[0]+B.hc+.2;for(const s of WS){const e=n(hd,s*.12,hy,0,N);ear.push(e);L.push(e)}
  return{pv,ch,hd,arms,fore,hand,legs,shin,t1,t2,ear,sk:new THREE.Skeleton(L,v.map(p=>new THREE.Matrix4().makeTranslation(-p[0],-p[1],-p[2])))}}
const WKSTAT={};
function wkMake(look,o){o=o||{};const L=typeof look==='string'?FOLKB[look]:look,mat=o.mat||(L.mat==='you'?WKY:WKM),t0=performance.now(),R=wkBones(L.B),g=new THREE.Group(),I=new THREE.Matrix4(),st={},mk=(hi,q)=>{WHI=hi;WQK=q||1;const D=wkDraw(L),tri=wi/3,vx=wn,geo=wkGeo(),m=new THREE.SkinnedMesh(geo,mat);m.bind(R.sk,I);WHI=1;WQK=1;return{m,F:D.F,tri,vx,c:D.c}};
  g.add(R.pv);const N=mk(1),t1=performance.now(),Z=mk(0,o.far||.2);g.add(N.m,Z.m);Z.m.visible=false;let hold=null;if(L.hold){const c=N.c;L.hold(c);wBone=null;hold=new THREE.SkinnedMesh(wkGeo(),mat);hold.bind(R.sk,I);hold.geometry.boundingSphere.copy(N.m.geometry.boundingSphere);g.add(hold)}
  WKSTAT[typeof look==='string'?look:L.sp]={near:N.tri,vx:N.vx,far:Z.tri,ms:+(t1-t0).toFixed(1),msFar:+(performance.now()-t1).toFixed(1)};N.m.castShadow=!!o.shadow;
  const face=new THREE.Object3D();face.userData.cur={eye:'',mouth:'',mark:'plain',brow:''};
  g.userData={legs:R.legs,arms:R.arms,head:R.hd,face,tail:R.t1,emote:null,pv:R.pv,M:{BODY:N.m},lod1:Z.m,pal:null,k:chK(),st:{mv:0,run:0,pose:null,eye:'open',mouth:'smile',look:0},top:L.top+(L.sp==='rabbit'?.5:.05),emY:L.top+.5,hipY:L.B.hip[1]-.05,chibi:1,look:L,hold,wk:{near:N.m,F:N.F,Ff:Z.F,R,L,B:L.B,P:L.P||{},ph:Math.random()*6}};
  for(const w of [N.m,Z.m]){const v=w.visible;g.userData.wk.near.visible=w===N.m;setFaceB18(g,{eye:L.eyeRest||'open',mouth:'smile',brow:'soft'});w.visible=v}g.userData.wk.near.visible=true;return g}
// ---------- poses: chibiAnim sets the old joints; wkPose adds the way this person stands, elbows, knees, chest, tail tip and ears ----------
function wkPose(u,dt,t){const q=u.wk,R=q.R,P=q.P,st=u.st,mv=st.mv||0,ps=st.pose,k=ps?0:1-Math.min(1,mv*3),ph=t*10,a=u.arms,Z=[0,0,0],set=(o,r,w)=>o.rotation.set(r[0]*w,r[1]*w,r[2]*w),br=Math.sin(t*1.5+q.ph)*.012,seat=ps==='seat',floor=ps==='sit'||ps==='nap';
  for(const i of [0,1]){const A=i?P.ar:P.al,E=(i?P.er:P.el)||Z,H=(i?P.hr:P.hl)||Z,s=i?1:-1;if(k&&A){a[i].rotation.x+=(A[0]+br)*k;a[i].rotation.y=A[1]*k;a[i].rotation.z+=A[2]*k}else a[i].rotation.y=0;
    let e=[-.18,0,0];if(!k){if(mv)e=[-.35-.55*Math.max(0,-Math.sin(ph+(i?Math.PI:0)))*mv-.2*(st.run?1:0),0,0];else if(seat||floor){a[i].rotation.x=-.42;e=[-.95,0,-s*.25]}else if(a[i].rotation.z*s>1){a[i].rotation.z-=s*.55;e=[0,0,s*(.55+.3*Math.sin(t*13))]}else if(a[i].rotation.x<-.4){const x=a[i].rotation.x;a[i].rotation.x=x*.45;e=[x*.95,0,0]}}
    R.fore[i].rotation.set(wL(e[0],E[0],k),wL(e[1],E[1],k),wL(e[2],E[2],k));set(R.hand[i],H,k)}
  const c=P.ch||Z,h=P.hd||Z;R.ch.rotation.set(c[0]*Math.max(k,.5)+br*.5,c[1]*k+(st.look||0)*.2,c[2]*k+Math.sin(t*.7+q.ph)*.01*k);u.head.rotation.x+=h[0]*k-c[0]*.6;u.head.rotation.y+=h[1]*k;u.head.rotation.z+=(h[2]+Math.sin(t*.5+q.ph)*.015)*k;
  if(!mv)u.pv.rotation.z=(P.hip||0)*k;else u.pv.rotation.z=0;R.ch.rotation.z-=(P.hip||0)*1.4*k;for(const i of [0,1]){u.legs[i].rotation.z=(-(P.hip||0)+(P.lz?P.lz[i]:0))*k;const p=ph+(i?Math.PI:0);R.shin[i].rotation.x=seat?1.45:floor?.1:mv*(.1+.8*Math.max(0,-Math.cos(p+.35)))}
  if(seat&&!u.you)u.pv.position.y-=q.B.hip[1]-.345;   // the town seats everybody for the old short legs (hip .34); the walker already uses hipY
  if(floor)u.pv.position.y-=Math.max(0,q.B.hip[1]-.36);if(R.t2&&u.tail)R.t2.rotation.y=u.tail.rotation.y*.7;for(const i of [0,1])R.ear[i].rotation.set(Math.sin(t*1.1+q.ph+i)*.03+mv*Math.sin(ph*2)*.06,0,0);if(u.hold)u.hold.visible=!mv&&!ps&&q.near.visible}
