// ==== V23 BODY: life in the bodies. One small layer over the finished pose of everybody who has the kit's joints (residents, crowd, keepers, the walker). ====
// It never writes who does what. It only adds to the joints after WKIT has set them: breath, weight on one leg, a body that leans into a start and swings out of a stop, eyes that lead the head,
// hands and brows that talk, a listener who nods, small habits, a real way to sit down and get up. No draw, no triangle, no material, no save field. BDY.on=0 gives the old bodies back.
const BDY={on:1,err:0,last:'',L:[],ft:-99,hab:{},hush:null};/* ft: when the town was asked last */
{const V3=THREE.Vector3,Q4=THREE.Quaternion,v1=new V3(),v2=new V3(),v3=new V3(),q1=new Q4(),q2=new Q4(),q3=new Q4(),q4=new Q4(),q5=new Q4(),e1=new THREE.Euler(),m1=new THREE.Matrix4(),m2=new THREE.Matrix4(),X=new V3(),Y=new V3(),Z=new V3(),P2=6.28318;
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},env=(t,d,a,b)=>sm(0,a,t)*(1-sm(d-b,d,t)),rn=Math.random,rr=(a,b)=>a+(b-a)*rn(),norm=a=>Math.atan2(Math.sin(a),Math.cos(a)),pk=a=>a[rn()*a.length|0];
// a spring with a little overshoot: s=[place, speed], f swings a second, z how fast it calms down
const spr=(s,to,f,z,dt)=>{const w=f*P2,k=w*w,c=2*z*w;for(let r=dt;r>1e-4;r-=.012){const d=Math.min(.012,r);s[1]+=((to-s[0])*k-c*s[1])*d;s[0]+=s[1]*d}return s[0]};
const nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;a[0]/=l;a[1]/=l;a[2]/=l;return a},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// two bones to a place (the same sum as wkIK of the kit, which it does not hand out). a0 b0 = the bones at rest, sg -1 arm, 1 leg -> qa qf
function ik(S,a0,b0,T,P,sg,qa,qf){const la=Math.hypot(a0[0],a0[1],a0[2]),lb=Math.hypot(b0[0],b0[1],b0[2]),u=[T[0]-S[0],T[1]-S[1],T[2]-S[2]],d0=Math.hypot(u[0],u[1],u[2])||1e-4,d=cl(d0,Math.abs(la-lb)+.04,la+lb-.0025);u[0]/=d0;u[1]/=d0;u[2]/=d0;const k=dt3(P,u),p=nrm([P[0]-u[0]*k,P[1]-u[1]*k,P[2]-u[2]*k]),ca=cl((la*la+d*d-lb*lb)/(2*la*d),-1,1),sa=Math.sqrt(1-ca*ca),e=[u[0]*ca+p[0]*sa,u[1]*ca+p[1]*sa,u[2]*ca+p[2]*sa],y=[-e[0],-e[1],-e[2]],kz=dt3(p,y),z=nrm([sg*(p[0]-y[0]*kz),sg*(p[1]-y[1]*kz),sg*(p[2]-y[2]*kz)]),x=crs(y,z);
  m1.makeBasis(X.set(x[0],x[1],x[2]),Y.set(y[0],y[1],y[2]),Z.set(z[0],z[1],z[2]));const y0=[-a0[0]/la,-a0[1]/la,-a0[2]/la],z0=nrm([-y0[0]*y0[2],-y0[1]*y0[2],1-y0[2]*y0[2]]),x0=crs(y0,z0);m2.makeBasis(X.set(x0[0],x0[1],x0[2]),Y.set(y0[0],y0[1],y0[2]),Z.set(z0[0],z0[1],z0[2])).transpose();qa.setFromRotationMatrix(m1.multiply(m2));
  v1.set((u[0]*d-e[0]*la)/lb,(u[1]*d-e[1]*la)/lb,(u[2]*d-e[2]*la)/lb).applyQuaternion(q5.copy(qa).invert()).normalize();v2.set(b0[0]/lb,b0[1]/lb,b0[2]/lb);qf.setFromUnitVectors(v2,v1)}
// turn of a hand: f where the fingers point, n where the palm faces
function bdHq(s,f,n,out){f=nrm(f.slice());const k=dt3(f,n);n=nrm([n[0]-f[0]*k,n[1]-f[1]*k,n[2]-f[2]*k]);const t=crs(f,n);m1.makeBasis(X.set(f[0],f[1],f[2]),Y.set(n[0],n[1],n[2]),Z.set(-s*t[0],-s*t[1],-s*t[2]));m2.makeBasis(X.set(0,-1,0),Y.set(-s,0,0),Z.set(0,0,1)).transpose();return out.setFromRotationMatrix(m1.multiply(m2))}
// lead an arm to a place, by w. T in body measure (the chest carries it along)
function arm(q,i,o,w){if(w<.004)return;const R=q.R,B=q.B,s=i?1:-1;ik([s*B.sh[0],B.sh[1],B.sh[2]],[s*(B.el[0]-B.sh[0]),B.el[1]-B.sh[1],B.el[2]-B.sh[2]],[s*(B.wr[0]-B.el[0]),B.wr[1]-B.el[1],B.wr[2]-B.el[2]],o.T,o.p,-1,q1,q2);if(o.f){bdHq(s,o.f,o.n,q3);q4.copy(q1).multiply(q2).invert();q3.premultiply(q4)}else q3.set(0,0,0,1);R.arms[i].quaternion.slerp(q1,w);R.fore[i].quaternion.slerp(q2,w);R.hand[i].quaternion.slerp(q3,w)}
// ---------- hands: named places, in lengths of his arm from the shoulder. x out, y up, z front; never inside the body ----------
function at(q,s,x,y,z){const B=q.B,L=q.al,T=[s*(B.sh[0]+x*L),B.sh[1]+y*L,B.sh[2]+z*L],h=cl(T[1],B.hip[1],B.neck[0]),R=q.c.S.at(h);if(T[1]<B.neck[0]+.02){const f=R[3]+R[1]*Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,Math.abs(T[0])/(R[0]+.02)),2)))+.07+(q.L.thick||0);if(Math.abs(T[0])<R[0]+.02&&T[2]<f)T[2]=f}return T}
const mid=(q,x)=>(x-q.B.sh[0])/q.al;/* a place x beside the middle of the chest: where two hands meet, whatever the build */
const HND={// (q, s side, t seconds, k 0..1 the beat)
  open:(q,s,t,k)=>({T:at(q,s,.22+.1*k,-.52+.16*k,.42+.08*k),p:[s*.7,-.85,-.35],f:[s*.35,.2+.2*k,.9],n:[-s*.15,1,.15]}),
  one:(q,s,t,k)=>({T:at(q,s,.02,-.42+.24*k,.5),p:[s*.75,-.8,-.3],f:[-s*.1,.45+.2*k,.85],n:[-s*.5,.75,-.1]}),
  chest:(q,s,t,k)=>({T:at(q,s,-.55,-.4+.03*k,.3),p:[s*.85,-.65,-.1],f:[-s*.85,.45,.1],n:[-s*.1,-.1,-1]}),
  point:(q,s,t,k)=>({T:at(q,s,.12,-.18+.1*k,.72+.1*k),p:[s*.6,-.8,-.3],f:[s*.05,.12+.15*k,1],n:[-s*.75,-.55,0]}),
  wide:(q,s,t,k)=>({T:at(q,s,.52+.14*k,-.28+.2*k,.28),p:[s*.4,-.9,-.35],f:[s*.75,.45,.45],n:[-s*.2,.35,.9]}),
  shrug:(q,s,t,k)=>({T:at(q,s,.34,-.36+.1*k,.3),p:[s*.35,-1,-.4],f:[s*.8,.25,.5],n:[0,1,.1]}),
  small:(q,s,t,k)=>({T:at(q,s,-.22,-.36+.1*k,.46),p:[s*.8,-.75,-.2],f:[-s*.35,.75,.5],n:[-s*.8,.1,-.5]}),
  palm:(q,s,t,k)=>({T:at(q,s,.12,-.4,.62),p:[s*.6,-.85,-.3],f:[-s*.1,.05,1],n:[0,1,.05]}),
  hug:(q,s,t,k)=>({T:at(q,s,-.7,-.36+(s>0?.05:-.05),.3),p:[s*.7,-.85,.05],f:[-s*.95,.04,-.3],n:[-s*.22,.12,-1]}),
  rub:(q,s,t,k)=>({T:at(q,s,mid(q,.05),-.3+s*.05*Math.sin(t*15),.5),p:[s*.8,-.75,-.1],f:[-s*.3,.85,.4],n:[-s*1,.05,-.1]}),
  blow:(q,s,t,k)=>({T:at(q,s,mid(q,.052),-.06,.52),p:[s*.75,-.9,.1],f:[-s*.35,.9,.05],n:[-s*.55,.1,-.8]}),
  cheek:(q,s,t,k)=>{const H=q.c.hd,r=q.L.hs||1;return{T:[H[0]+s*(.2*r+.02),H[1]-.13*r+.012*Math.sin(t*24)*k,H[2]+.13*r],p:[s*.6,-.9,.2],f:[-s*.25,1,-.1],n:[-s*.9,.1,-.35]}},
  nape:(q,s,t,k)=>{const H=q.c.hd,r=q.L.hs||1;return{T:[H[0]+s*(.27*r+.02),H[1]-.03*r+.015*Math.sin(t*22)*k,H[2]-.02],p:[s*1,.05,-.15],f:[-s*.55,.75,-.4],n:[-s*.8,-.1,.3]}},
  yawn:(q,s,t,k)=>{const H=q.c.hd,r=q.L.hs||1;return{T:[H[0]+s*.1*r,H[1]-.24*r,H[2]+.34*r],p:[s*.75,-.9,.05],f:[-s*.5,.85,.05],n:[-s*.1,.1,-1]}},
  up:(q,s,t,k)=>({T:at(q,s,.42,.72,.02),p:[s*.9,.2,-.3],f:[s*.35,1,0],n:[0,.1,1]}),
  watch:(q,s,t,k)=>({T:at(q,s,-.34,-.32,.5),p:[s*.9,-.5,-.1],f:[-s*.9,.25,.2],n:[0,-.6,-.7]}),
  wave:(q,s,t,k)=>{const w=Math.sin(t*11);return{T:at(q,s,.44+.09*w,.36,.16),p:[s*.75,-.9,-.05],f:[s*(.1+.36*w),1,.05],n:[0,0,1]}},
  back:(q,s,t,k)=>({T:[s*.05,q.c.y(.8),(q.c.S.at(q.c.y(.8))[3]||0)-(q.c.S.at(q.c.y(.8))[2]||.2)-.05],p:[s*1,-.1,-.6],f:[-s*.9,-.3,0],n:[0,0,-1]}),
  small_:(q,s,t,k)=>{const y=q.B.hip[1]+(q.B.waist-q.B.hip[1])*.55,R=q.c.S.at(y);return{T:[s*(R[0]*.72+.03),y,R[3]-R[2]*.72-.05-(q.L.thick||0)],p:[s*1,.05,-.55],f:[-s*.75,-.45,-.25],n:[-s*.25,0,1]}},
  chin:(q,s,t,k)=>{const H=q.c.hd,r=q.L.hs||1;return{T:[H[0]+s*.07*r,H[1]-.31*r,H[2]+.3*r],p:[s*.75,-1,.05],f:[-s*.3,.95,-.05],n:[-s*.25,.15,-1]}},
  halt:(q,s,t,k)=>({T:at(q,s,.06+.1*k,-.3,.5),p:[s*.7,-.9,-.2],f:[s*.08,1,.18],n:[-s*.12,.05,1]}),
  warm:(q,s,t,k)=>({T:at(q,s,-.24+.03*Math.sin(t*1.3+s),-.34+.03*Math.sin(t*.9+s*.6)+.12*k,.6),p:[s*.85,-.75,-.2],f:[-s*.05,.62,.75],n:[-s*.12,-.62,.75]}),
  touch:(q,s,t,k)=>q.ual.tp.at(q,s,t),
  knee:(q,s,t,k)=>({T:at(q,s,.02,-.86,.5),p:[s*.8,-.3,-.5],f:[-s*.2,-.75,.6],n:[-s*.2,-.6,-.6]})};
// ---------- habits: what somebody does when nothing happens. d seconds, a which hands it needs (0 none, 1 one, 2 both), f fills o: dip knees, px hips to the side, ln lean, tw twist, cp cr chest, hp hy hr head, A[i]=[place, weight, beat] ----------
const HB={
  look:{d:3.4,a:0,f(o,t,e,l){}},
  rock:{d:3.2,a:0,f(o,t,e,l){const s=Math.sin(t*3.1);o.ln+=.075*s*e;o.dip+=.012*e*(1-Math.abs(s));o.hp-=.05*s*e;o.A[0]=['back',e*.98,0];o.A[1]=['back',e*.98,0];o.soft=1}},
  hum:{d:4,a:0,f(o,t,e,l){const b=Math.sin(t*5.2);o.cr+=.055*b*e;o.px+=.022*b*e;o.hr-=.1*b*e;o.hp+=.05*Math.abs(b)*e;o.dip+=.016*(1-Math.abs(b))*e;o.eye=e>.6?'happy':0}},
  stretch:{d:2.8,a:2,f(o,t,e,l){const u=sm(.1,.9,t)*(1-sm(1.9,2.4,t));o.cp-=.17*u;o.hp-=.16*u;o.dip-=.012*u;o.br+=u;o.A[0]=['small_',u,0];o.A[1]=['small_',u*.97,0];o.cr+=.05*Math.sin(t*2.2)*u;if(u>.55){o.eye='closed';o.mo='o'}if(t>2.3){o.dip+=.03*env(t-2.3,.5,.12,.3);o.cp+=.05*env(t-2.3,.5,.12,.3)}}},
  yawn:{d:2.7,a:1,f(o,t,e,l){o.A[l]=['yawn',e,0];const u=env(t-.35,1.7,.5,.4);o.cp-=.08*u;o.hp-=.16*u;o.br+=u;o.hr+=(l?-1:1)*.06*u;if(u>.4){o.eye='closed';o.mo='laugh'}else if(t>2)o.eye='half'}},
  cheek:{d:2.1,a:1,f(o,t,e,l){o.A[l]=['cheek',e,1];o.hr+=(l?1:-1)*.13*e;o.hp+=.05*e;o.brow=e>.5?'up':0}},
  nape:{d:2.2,a:1,f(o,t,e,l){o.A[l]=['nape',e,1];o.hr+=(l?1:-1)*.12*e;o.hp+=.12*e;o.cp+=.04*e;o.gy=-.3*e;o.brow='worry'}},
  watch:{d:2.4,a:1,f(o,t,e,l){o.A[l]=['watch',e,0];o.hp+=.3*e;o.hy+=(l?1:-1)*.18*e;o.cp+=.05*e;o.gy=-.6*e;if(t>1.6)o.brow='up'}},
  rub:{d:3,a:2,f(o,t,e,l){const b=t>1.75?1:0;o.A[0]=[b?'blow':'rub',e,0];o.A[1]=[b?'blow':'rub',e,0];o.sh+=.035*e;o.cp+=.07*e;o.hp+=(b?.12:.02)*e;o.dip+=.02*e+.006*Math.sin(t*15)*e;if(b&&e>.5)o.mo='o'}},
  shiver:{d:1.7,a:0,f(o,t,e,l){const s=Math.sin(t*46)*e*(.6+.4*Math.sin(t*7));o.A[0]=['hug',e,0];o.A[1]=['hug',e,0];o.tw+=.045*s;o.px+=.006*s;o.sh+=.045*e;o.cp+=.1*e;o.hp+=.05*e;o.dip+=.035*e;o.eye=e>.5&&t<1.1?'closed':0;o.mo=e>.5?'wobbly':0;o.brow='worry'}},
  stomp:{d:1.7,a:0,f(o,t,e,l){const k=(t*2.6)%1,i=(t*2.6|0)&1,u=Math.sin(k*3.1416)*e;o.ft[i]+=.095*u;o.px+=(i?-1:1)*.034*e;o.dip+=.02*(k>.8?1:0)*e;o.cr+=(i?1:-1)*.03*e;o.sh+=.02*e}},
  kick:{d:1.6,a:0,f(o,t,e,l){const u=Math.sin(t*5.6)*e;o.px+=(l?-1:1)*.03*e;o.fz[l]+=.13*u;o.ft[l]+=.03*e;o.hp+=.22*e;o.gy=-.5*e}},
  palm:{d:3.6,a:1,f(o,t,e,l){o.A[l]=['palm',e,0];const u=sm(1.5,2.1,t);o.hp+=(.2*(1-u)-.2*u)*e;o.hy+=(l?.2:-.2)*(1-u)*e;o.gy=(u>.5?.5:-.5)*e;if(u>.5&&e>.5){o.brow='up';o.mo='grin'}}},
  sky:{d:3,a:0,f(o,t,e,l){o.hp-=.24*e;o.cp-=.05*e;o.gy=.6*e;o.hy+=(l?.2:-.2)*sm(.6,2.2,t)*e;o.brow='up'}},
  sigh:{d:2.4,a:0,f(o,t,e,l){const u=env(t,1.1,.6,.4),d=env(t-1,1.4,.4,.7);o.br+=u;o.sh+=.03*u-.02*d;o.cp+=.06*d-.05*u;o.hp+=.09*d;o.dip+=.018*d}},
  pant:{d:3.4,a:2,f(o,t,e,l){const b=Math.sin(t*9),w=e*(1-sm(1.9,2.9,t));o.A[0]=['knee',w,0];o.A[1]=['knee',w,0];o.cp+=.42*w+.03*b*e;o.hp-=.2*w;o.dip+=.07*w;o.br+=(.6+.8*b)*e;o.sh+=.018*b*e;o.mo=b>-.2&&e>.4?'o':0}},
  laugh:{d:1.7,a:0,say:1,f(o,t,e,l){const b=Math.abs(Math.sin(t*13))*e*(1-.5*sm(.6,1.7,t));o.dip+=.035*b;o.cp+=.05*e-.05*b;o.sh+=.03*b;o.hp-=.1*e+.04*b;o.eye=e>.3?'happy':0;o.mo=e>.3?'laugh':0;if(l<2)o.A[l]=['chest',e*.9,b]}},
  hello:{d:1.9,a:1,f(o,t,e,l){o.A[l]=['wave',e,0];o.hr+=(l?-1:1)*.09*e;o.hp-=.06*e;o.dip+=.03*env(t,.3,.1,.2)-.012*e;o.eye=t>.25&&t<1.5?'happy':0;o.mo=t>.15&&t<1.6?'grin':0}},
  notice:{d:1.1,a:0,say:1,f(o,t,e,l){o.hp-=.09*e;o.dip+=.022*env(t,.26,.1,.16)-.01*e;o.brow='up';o.wide=e;o.mo=t>.3?'grin':0}},
  nod:{d:.75,a:0,say:1,f(o,t,e,l){o.hp+=.15*Math.max(0,Math.sin(t*11))*e;o.dip+=.006*e}}};
// answers: what somebody does while he says it, and how the other one takes it (say:1 = also in the middle of a talk)
Object.assign(HB,{
  ask:{d:1.7,a:1,say:1,f(o,t,e,l){o.A[l]=['open',e*.95,.4*env(t-.3,.8,.2,.4)];o.hr+=(l?1:-1)*.13*e;o.hp-=.04*e;o.cp+=.04*e;o.brow='up'}},
  thanks:{d:1.9,a:1,say:1,f(o,t,e,l){const b=env(t-.35,1.1,.3,.45);o.A[l]=['chest',e,0];o.cp+=.15*b;o.hp+=.17*b;o.dip+=.012*b;o.eye=b>.4?'happy':0;o.mo='grin'}},
  nope:{d:1.6,a:1,say:1,f(o,t,e,l){const k=Math.sin(t*8.6);o.A[l]=['halt',e*.95,.5+.5*k];o.hy+=.2*k*e;o.hr+=(l?-1:1)*.05*e;o.cp-=.03*e;o.brow='worry';o.mo='flat'}},
  joke:{d:1.9,a:2,say:1,f(o,t,e,l){const b=t>1?Math.abs(Math.sin(t*12))*(1-sm(1.4,1.9,t)):0;o.A[0]=['shrug',e,0];o.A[1]=['shrug',e,0];o.sh+=.045*e;o.hr+=.12*e;o.cp-=.03*e;o.dip+=.02*b;o.brow='up';o.mo='grin';if(t>1)o.eye='happy'}},
  kind:{d:1.8,a:1,say:1,f(o,t,e,l){const b=env(t-.5,1,.3,.4);o.A[l]=['chest',e*(1-sm(.75,1.05,t)),0];if(t>.75)o.A[l]=['open',e,.6*b];o.cp+=.06*e;o.hr+=(l?.08:-.08)*e;o.mo='grin';if(t>.9)o.eye='happy'}},
  yes:{d:1.1,a:0,say:1,f(o,t,e,l){o.hp+=.17*Math.max(0,Math.sin(t*11.5))*e;o.dip+=.008*e;o.mo='grin';o.brow='up'}},
  think:{d:1.7,a:1,say:1,f(o,t,e,l){o.A[l]=['chin',e,0];o.hr+=(l?1:-1)*.12*e;o.hy+=(l?.14:-.14)*e;o.hp-=.06*e;o.gy=.65*e;o.brow='up';o.mo='flat'}},
  touched:{d:2.1,a:1,say:1,f(o,t,e,l){const b=env(t-.2,1.6,.4,.5);o.A[l]=['chest',e,0];o.sh+=.03*b;o.hr+=(l?.14:-.14)*b;o.hp-=.03*b;o.cp+=.03*b;o.br+=.6*b;if(t<.45)o.wide=e;if(t<.5)o.brow='up';else o.eye='happy';o.mo='smile'}},
  hinod:{d:1.5,a:0,say:1,f(o,t,e,l){const u=env(t-.1,.5,.16,.3),d=env(t-.5,.75,.22,.4);o.hp+=-.10*u+.24*d;o.cp+=.05*d;o.dip+=.008*d;o.brow='up';o.mo='grin';if(d>.4)o.eye='happy'}},
  bow:{d:1.4,a:0,say:1,f(o,t,e,l){const b=env(t,1.3,.4,.5);o.cp+=.16*b;o.hp+=.18*b;o.mo='grin';if(b>.5)o.eye='happy'}}});
BDY.HB=HB;BDY.HND=HND;
// ---------- one person ----------
function mk(u,g){const q=u.wk;let h=7;for(const c of String(q.id))h=(h*31+c.charCodeAt(0))%9973;const B=q.B,big=cl((B.sh[0]+B.hip[0])/.42,.7,1.5);
  return q.ual=u.al={tp:null,tv:0,tw:u.you?4:0,b0:-1,g,h,x:g.position.x,z:g.position.z,a:g.rotation.y,vf:0,vs:0,w:0,hy:0,vy:0,big,fr:2.35/Math.sqrt(big),ln:[0,0],rl:[0,0],hl:[0,0],hr:[0,0],ear:[0,0],tl:[0,0],ty:[0,0],wr:[[0,0],[0,0]],ws:[0,0],wt:h%2?1:-1,wn:rr(2,6),
    gx:0,gy:0,tx:0,ty_:0,hx:[0,0],hp:[0,0],gw:0,gt:null,gn:rr(.3,2),gk:'',hb:'',ht:0,hn:rr(1.5,8),hl_:0,hd:1,tk:0,te:0,sy:0,mo:0,bt:0,bn:.3,gs:'',gi:[0,0],gb:[0,0],gn2:0,nd:0,nn:1.5,ex:0,pr:[1,1],md:'',mt:9,m0:'',br:rr(0,6),seen:-99,hi:-99,o:null,S0:null,po:KO.map(()=>NaN),re:KO.map(()=>0),aw:[0,0],hs:[null,null],ee:0,ch:0,fa:null,pers:[.8+(h%7)*.07,.8+((h>>3)%7)*.07,((h>>5)%5)-2]}}
const KO=['dip','px','ln','tw','cp','cr','hp','hy','hr','sh','pr'];
const NIL=()=>({dip:0,px:0,ln:0,tw:0,cp:0,cr:0,hp:0,hy:0,hr:0,sh:0,br:0,gy:0,wide:0,ft:[0,0],fz:[0,0],A:[null,null],eye:0,mo:0,brow:0,soft:0});
// which hands are free: a hand that rests on hip, pocket, strap or hangs. What holds a mug, a book or a fish stays where it is
const FREE=/^(hip|pocket|side|back|belly|chest|strap|apron|belt|chin|cheek)$/;
function props(q){/* which hand carries the thing: looked up once in the finished mesh (joints 17 and 18) */const G=q.near.geometry;if(q.ual.u.px)return[0,0];if(q.prG===G)return q.prH;q.prG=G;const h=q.prH=[0,0],a=G.attributes.skinIndex,w=G.attributes.skinWeight;if(a)for(let i=0;i<a.count;i+=3){const k=a.array[i*4];if((k===17||k===18)&&w.array[i*4]>0)h[k-17]=1}return h}
function free(q,i){if(BDY.busy&&BDY.busy(q,i))return 0;const m=q.am[i];if(q.R.grip[i].children.length)for(const c of q.R.grip[i].children)if(c.visible)return 0;if(m==='rest'||m==='seat')return 1;/* hands in the lap are free, too */if(m!=='st')return 0;const A=q.arm[i];if(!A)return 1;if(props(q)[i])return 0;return A.o&&(A.o.on&&FREE.test(A.o.on)&&!A.lv||A.o.at&&!A.lv)?1:0}
// ---------- eyes: the drawn eye slides inside its patch (whole points of the sheet, so it can always be taken back exactly) ----------
const EYO=/^(open|surprised|in|out|worried|kind|up|calm|teary|cross|left|right|half|sleepy|star|)$/;
function eyes(u,al){const q=u.wk,px=u.px,F=px?q.Ff:q.F;if(!F||!px&&(q.bn!==1||!q.near.visible))return;const A=(px?u.lod1:q.near).geometry.attributes.aF,a=A.array,Gz=BDY.gz;/* a test may hold the look: [x,y] */let lo=1e9,hi=0;const gx=Math.round(cl(Gz?Gz[0]:al.gx,-1,1)*19)/1024*65535,gy=Math.round(cl(Gz?Gz[1]:al.gy,-1,1)*7)/1024*65535;
  for(const p of F.L){if(p.kind!=='eye')continue;if(p.bO!==p.nm||a[p.b*2]!==p.ux||a[p.b*2+1]!==p.uy){/* somebody drew this eye anew: it stands in the middle again */p.bO=p.nm;p.oX=p.oY=0;p.full=Math.abs(a[(p.b+p.nu)*2]-a[p.b*2])>7600?1:0}/* carved and lantern eyes sit in small cells: they stay */const on=p.full&&EYO.test(p.nm||''),lid=/half|sleepy/.test(p.nm||'');let X=on?-gx:0,Y=on&&!lid?-gy:0;if(p.s<0)X=-X;/* the right eye is the left one mirrored */X=Math.round(X);Y=Math.round(Y);const dx=X-p.oX,dy=Y-p.oY;if(!dx&&!dy){p.ux=a[p.b*2];p.uy=a[p.b*2+1];continue}p.oX=X;p.oY=Y;const n=(p.nu+1)*(p.nv+1);for(let v=0;v<n;v++){const k=(p.b+v)*2;a[k]+=dx;a[k+1]+=dy}p.ux=a[p.b*2];p.uy=a[p.b*2+1];lo=Math.min(lo,p.b);hi=Math.max(hi,p.b+n)}
  if(hi){const U=A.updateRange;let a0=lo*2,a1=hi*2;if(U.count>0){a0=Math.min(a0,U.offset);a1=Math.max(a1,U.offset+U.count)}U.offset=a0;U.count=a1-a0;A.needsUpdate=true;BDY.eu=(BDY.eu||0)+1}}
// ---------- the town around him: what BDY.world says {cold, wet, late, out, you:[x,y,z], cam, moc, who(u) partner...}. The game fills it (below), a test may set it ----------
const W={wv:-99,cold:0,wet:0,late:0,out:1,you:null,yv:0,moc:null,cam:null,t:0};BDY.W=W;
const headY=(al)=>al.wy+(al.u.wk.c.hd[1]||1.5)*al.sc;
// who is near him and what is he looking at. Several times a second, not every picture
function look(u,al,t,dt){al.gn-=dt;const q=u.wk,L=BDY.L,st=u.st;
  // the one he talks with: named by the town (st.tkw), else the nearest one who speaks or listens within 2.3
  let pt=null,bd=3;for(const b of L){if(b===al||t-b.t>.3)continue;const d=Math.hypot(b.wx-al.wx,b.wz-al.wz);b._d=d;if(d<bd&&(b.tk>0||al.tk>0)&&Math.abs(b.wy-al.wy)<1){const y=norm(Math.atan2(b.wx-al.wx,b.wz-al.wz)-al.wa);if(Math.abs(y)<1.75){bd=d;pt=b}}}al.pt=pt;
  const go=(st.mv||0)>.25,set=(k,o,s)=>{if(al.gk!==k){al.gk=k;al.gnew=1}al.gt=o;al.gn=s};
  const tc=st.tkn&&performance.now()-st.tkn<400;if(tc&&W.cam&&!u.you&&al.gn<=0&&rn()<.42){set('c',W.cam,rr(.9,1.9));return}/* in a talk he looks out of the picture now and then: at the one who plays */
  if(pt&&!go&&!(tc&&al.gk==='c'&&al.gn>0)){/* a speaker looks away now and then, a listener hardly */if(al.tk>0){if(al.gn<=0){if(al.gk==='p'&&rn()<.45){al.gt=[al.wx+Math.sin(al.wa+rr(-.9,.9))*4,headY(al)+rr(-.3,1.2),al.wz+Math.cos(al.wa+rr(-.9,.9))*4];al.gk='away';al.gn=rr(.5,1.1);al.gnew=1}else set('p',pt,rr(1.6,3.4))}}else if(al.gk!=='p'||al.gn<=0)set('p',pt,rr(2.5,5));return}
  if(al.gk==='p'&&al.gn>0)al.gn=0;
  if(al.gn>0)return;
  if(al.tp&&al.tv>.3&&rn()<.72){set('t',al.tp.look(),rr(1.4,3.4));al.gnew=1;return}
  // something everybody turns to: the tram, a horn, a BOO (BDY.hey)
  const H=W.hey;if(H&&t<H[3]&&!u.you){const d=Math.hypot(H[0]-al.wx,H[2]-al.wz),y=norm(Math.atan2(H[0]-al.wx,H[2]-al.wz)-al.wa);if(d<H[4]&&Math.abs(y)<1.7&&rn()<.75){set('h',H,rr(1,2.4));return}}
  // the player in front of him: he is noticed once with raised brows, later only looked at
  const Y=W.you;if(Y&&!u.you){const d=Math.hypot(Y[0]-al.wx,Y[2]-al.wz),y=norm(Math.atan2(Y[0]-al.wx,Y[2]-al.wz)-al.wa);if(d<5.2&&Math.abs(y)<1.5&&rn()<(al.gk==='y'?.35:.8)){set('y',Y,rr(1.4,3));if(t-al.seen>30&&!al.hb&&!go&&!W.sc&&!al.tp){al.seen=t;start(u,al,d<3.6&&t-al.hi>120&&hand(q)<2&&!u.px&&!(t-W.wv<14&&t>=W.wv)?(al.hi=t,W.wv=t,'hello'):'notice')/* one wave at a time: a street where everybody waves is a parade (the passers-by have their own) */}return}}
  const M=W.moc;if(M){const d=Math.hypot(M[0]-al.wx,M[2]-al.wz),y=norm(Math.atan2(M[0]-al.wx,M[2]-al.wz)-al.wa);if(d<8&&Math.abs(y)<1.5&&rn()<(al.gk==='m'?.3:.75)){set('m',M,rr(1.6,3.6));return}}
  if(u.you&&W.cam&&!go&&rn()<.25){const y=norm(Math.atan2(W.cam[0]-al.wx,W.cam[2]-al.wz)-al.wa);if(Math.abs(y)<1.1){set('c',W.cam,rr(1,2.2));return}}
  if(!go&&rn()<.45){let b=null,n=0;for(const o of L)if(o!==al&&t-o.t<.3&&o._d<8&&Math.abs(norm(Math.atan2(o.wx-al.wx,o.wz-al.wz)-al.wa))<1.35&&rn()<1/++n)b=o;if(b){set('o'+b.h,b,rr(1.2,2.8));return}}
  if(go){if(rn()<.5){set('',null,rr(1,3));return}const a=al.wa+rr(-.75,.75);set('w',[al.wx+Math.sin(a)*9,headY(al)+rr(-.6,1),al.wz+Math.cos(a)*9],rr(.7,1.6));return}
  if(rn()<.3){set('',null,rr(1.2,3.4));return}const a=al.wa+(rn()<.5?-1:1)*rr(.35,1.05);set('w',[al.wx+Math.sin(a)*8,headY(al)+rr(-1.4,1.8),al.wz+Math.cos(a)*8],rr(1.1,3));al.gnew=1}
const hand=q=>free(q,1)?1:free(q,0)?0:2;
function start(u,al,k){const h=HB[k],q=u.wk;if(!h)return 0;const a=free(q,0),b=free(q,1);let l=h.a===1?(a&&b?(rn()<.5?1:0):b?1:a?0:-1):h.a===2?(a&&b?2:-1):k==='laugh'?hand(q):rn()<.5?1:0;if(k==='rock'&&(u.you||!(a&&b))||q.mode==='seat'&&/^(rock|stomp|kick|pant|stretch)$/.test(k))return 0;if(l<0)return 0;al.hb=k;al.ht=0;al.hd=h.d;al.hl_=l;BDY.hab[k]=(BDY.hab[k]||0)+1;return 1}
// everybody within r who can see it looks at (x,y,z) for a while; late ones follow the first
BDY.hey=(x,y,z,sec,r)=>{const t=BDY.T?BDY.T():0;W.hey=[x,y,z,t+(sec||2.5),r||16];for(const b of BDY.L)if(b.gk!=='p')b.gn=Math.min(b.gn,rr(.05,.55))};
// somebody brushes past him: he sways away from it, catches himself and looks up
BDY.bump=(g,x,z)=>{const u=g.userData,al=u.al;if(!al)return;const a=Math.atan2(x-al.wx,z-al.wz)-al.wa;al.ln[1]-=Math.cos(a)*1.5;al.rl[1]-=Math.sin(a)*1.5*-1;al.gn=0;if(!al.hb)start(u,al,'notice')};
BDY.do=(g,k)=>{const u=g.userData;return u.al?start(u,u.al,k):0};
function habit(u,al,dt,t,quiet){const q=u.wk,o=al.o;if(al.hb){al.ht+=dt;const h=HB[al.hb];if(al.ht>=al.hd||!quiet&&!(h.say&&al.md!=='go')){al.hb='';al.hn=rr(3.5,11)/(u.you?1.15:1)}else h.f(o,al.ht,env(al.ht,al.hd,Math.min(.32,al.hd*.3),Math.min(.4,al.hd*.35)),al.hl_);return}
  if(!quiet)return;if(al.tp){al.hn=Math.max(al.hn,2.5);return}if((al.hn-=dt)>0)return;al.hn=rr(3.5,11);const L=['look','look','hum','rock','cheek','nape','sigh','watch','kick','sky','stretch'];const op=W.out&&!al.inr;if(op&&W.cold)L.push('rub','rub','rub','stomp','stomp','shiver','shiver');if(op&&W.wet)L.push('palm','palm','sky','shiver');if(W.late)L.push('yawn','yawn','yawn');if(u.st.umb)L.push('look','look');for(let i=0;i<4;i++){const k=pk(L);if(k!==al.lh&&start(u,al,k)){al.lh=k;if(k==='look')al.gn=0;return}}}
// ---------- the words: beats, brows, hands and a mouth that says syllables instead of clapping open and shut ----------
const SAY=['o','laugh','o','grin','o','laugh','flat','grin'],GES=['open','one','one','chest','small','point','wide','shrug','open','wide'];
function words(u,al,dt,t){const q=u.wk,o=al.o,on=al.tk>0?1:0;al.te+=(on-al.te)*Math.min(1,dt*(on?9:6));if(al.te<.01){al.te=0;al.mo=0;al.gs='';al.gb[0]=al.gb[1]=0;return}
  if(on){if((al.sy-=dt)<=0){al.wl=(al.wl||0)-1;if(al.wl<=0){al.wl=3+rn()*7|0;al.mo='smile';al.sy=rr(.12,.3)}else{al.mo=pk(SAY);al.sy=rr(.065,.15)}}
    if((al.bn-=dt)<=0){al.bn=rr(.42,1.05);al.bt=0;al.bs=rn()<.35?1.5:1;al.bw=al.bs>1?'up':0}
    if((al.gn2-=dt)<=0){const a=free(q,0),b=free(q,1);al.gn2=rr(1.1,2.4);al.gs=rn()<.1?'':pk(GES);const two=/open|wide|shrug/.test(al.gs)&&a&&b&&rn()<.7,s=b&&(!a||rn()<.6)?1:0;al.gi=al.gs?[a&&(two||s===0)?1:0,b&&(two||s===1)?1:0]:[0,0]}}
  al.bt+=dt;const k=env(al.bt,.42,.1,.3)*(al.bs||1)*al.te;o.hp+=.075*k-.03*al.te;o.cp+=.03*k+.035*al.te;o.dip+=.006*k;o.hr+=.05*Math.sin(t*1.7+al.h)*al.te;o.cr+=.02*Math.sin(t*1.1+al.h)*al.te;o.tw+=.04*Math.sin(t*.9+al.h)*al.te;if(al.bw&&al.bt<.34)o.brow='up';
  for(const i of [0,1]){const w=on?al.gi[i]:0;al.gb[i]+=(w-al.gb[i])*Math.min(1,dt*7);if(!o.A[i]&&al.gb[i]>.01&&al.gs)al.gl=al.gs;if(!o.A[i]&&al.gb[i]>.01&&al.gl&&free(q,i))o.A[i]=[al.gl,al.gb[i],k*1.5]}
  if(on&&!o.mo)o.mo=al.mo}
function listen(u,al,dt,t){const o=al.o,p=al.pt;if(!p||p.tk<=0||al.tk>0){al.li=(al.li||0)*Math.max(0,1-dt*4);return}al.li=(al.li||0)+(1-(al.li||0))*Math.min(1,dt*4);o.hr+=.09*al.li*(al.h&1?1:-1);o.cp+=.03*al.li;
  if((al.nn-=dt)<=0){al.nn=rr(1.1,3.2);const r=rn();if(r<.62)al.nd=.62;else if(r<.8&&!al.hb)start(u,al,'notice')}
  if(al.nd>0){al.nd-=dt;const k=.62-al.nd;o.hp+=.13*Math.max(0,Math.sin(k*20.3))*(1-k*.6)}}
// ---------- hands that touch the town: a fire, a rail, a shop window, the back of a bench, a post. BDY.place({k,...}) adds one; the game lists them below ----------
// Whoever stands still in front of one long enough puts his hand on it. The place is a place of the town, not of the body: every picture it is looked up again as his chest sees it now, so the hand stays where it lies while he breathes and shifts his weight
const PLC=BDY.places=[];BDY.place=p=>{PLC.push(p);return p};
const inB=(al,x,y,z,dir)=>{const q=al.u.wk,R=q.R,c=Math.cos(al.wa),n=Math.sin(al.wa),s=dir?1:al.sc,dx=(x-(dir?0:al.wx))/s,dy=(y-(dir?0:al.wy))/s,dz=(z-(dir?0:al.wz))/s;v1.set(dx*c-dz*n,dy,dx*n+dz*c);if(!dir)v1.sub(R.pv.position);v1.applyQuaternion(q5.copy(R.pv.quaternion).invert());if(!dir)v1.sub(R.ch.position);v1.applyQuaternion(q5.copy(R.ch.quaternion).invert());return dir?[v1.x,v1.y,v1.z]:[v1.x,v1.y+q.B.waist-(R.arms[0].position.y-(q.B.sh[1]-q.B.waist)),v1.z]};
// the palm lies on P (world), fingers along f, palm towards n (world directions), elbow towards p (his own directions)
const lay=(al,s,P,f,n,p)=>{(al.lp||(al.lp={}))[s]=P;/* for the test: how far is the palm from it? */const q=al.u.wk,T=inB(al,P[0],P[1],P[2]),F=nrm(inB(al,f[0],f[1],f[2],1)),N=nrm(inB(al,n[0],n[1],n[2],1)),G=q.R.grip[s>0?1:0].position;bdHq(s,F,N,q3);v2.copy(G).applyQuaternion(q3);return{T:[T[0]-v2.x-N[0]*.012,T[1]-v2.y-N[1]*.012,T[2]-v2.z-N[2]*.012],p,f:F,n:N}};
// how far must he bend forward (and turn that shoulder in) so that the hand gets there? -1 = he cannot
const reach=(al,s,P,tw)=>{const q=al.u.wk,B=q.B,L=(q.al||.6)*.965,c=Math.cos(al.wa),n=Math.sin(al.wa),dx=(P[0]-al.wx)/al.sc,dz=(P[2]-al.wz)/al.sc,X_=dx*c-dz*n,Z_=dx*n+dz*c,Y_=(P[1]-al.wy)/al.sc,H=B.sh[1]-B.waist,x=s*B.sh[0]*Math.cos(tw),z0=-s*B.sh[0]*Math.sin(tw);for(let a=0;a<.46;a+=.03){if(Math.hypot(X_-x,Y_-B.waist-H*Math.cos(a),Z_-z0-H*Math.sin(a))<=L+.055)return a}return-1};
const RT=(al,s,k)=>[al.wx+Math.cos(al.wa)*s*k,al.wz-Math.sin(al.wa)*s*k];// a point k to his side
const FITS={
  fire(al,p,seat){const dx=p.x-al.wx,dz=p.z-al.wz,d=Math.hypot(dx,dz),a=norm(Math.atan2(dx,dz)-al.wa);if(d<p.r+.28||d>p.r+(seat?1.9:1.3)||Math.abs(a)>.95)return null;const hy=p.y;return{w:2.4-d*.3,both:1,hold:[14,34],lean:.06,turn:cl(a*.55,-.45,.45),at:(q,s,t)=>{const u=(t*.13+al.h*.17)%1,rub=u>.74;return HND[rub?'rub':'warm'](q,s,t,u>.4&&u<.56?1:0)},face:o=>{const m=Math.sin(al.t*.31+al.h);if(m>.62)o.eye=o.eye||'happy';if(m>-.1)o.mo=o.mo||'grin'},look:()=>[p.x+rr(-.12,.12),hy+rr(-.05,.35),p.z+rr(-.12,.12)]}},
  rail(al,p,seat){if(seat)return null;const ux=p.x1-p.x0,uz=p.z1-p.z0,L=Math.hypot(ux,uz),u=((al.wx-p.x0)*ux+(al.wz-p.z0)*uz)/L;if(u<.3||u>L-.3)return null;const X0=p.x0+ux*u/L,Z0=p.z0+uz*u/L,dx=X0-al.wx,dz=Z0-al.wz,d=Math.hypot(dx,dz),a=norm(Math.atan2(dx,dz)-al.wa);if(d>.8||d<.12||Math.abs(a)>.7)return null;
    const fx=dx/d,fz=dz/d,low=(p.y-al.wy)/al.sc,B=al.u.wk.B,fold=al.h%3===1&&low<B.sh[1]-.12,sd=(ux*Math.cos(al.wa)-uz*Math.sin(al.wa))>0?1:-1,P=s=>{const k=(fold?-.07:B.sh[0]+.05)*al.sc*s*sd;return[X0+ux/L*k+fx*(fold?.07:0),p.y+(fold&&s>0?.075:.03),Z0+uz/L*k+fz*(fold?.07:0)]};let ln=Math.max(reach(al,1,P(1),0),reach(al,-1,P(-1),0));if(ln<0||reach(al,-1,P(-1),0)<0||reach(al,1,P(1),0)<0)return null;if(fold)ln=Math.max(ln,.2);
    return{w:1.6,both:1,hold:[16,40],lean:ln,at:(q,s)=>lay(al,s,P(s),fold?[fx*.25-s*sd*ux/L,0,fz*.25-s*sd*uz/L]:[fx+s*sd*ux/L*.3,-.1,fz+s*sd*uz/L*.3],[0,-1,0],[s*.95,-.35,-.25]),look:()=>[al.wx+fx*14+rr(-9,9),al.wy+1+rr(-1.6,1.4),al.wz+fz*14+rr(-9,9)]}},
  glass(al,p,seat){if(seat)return null;const dx=al.wx-p.x,dz=al.wz-p.z,d=dx*p.nx+dz*p.nz,v=dx*p.nz-dz*p.nx,a=norm(Math.atan2(-p.nx,-p.nz)-al.wa);if(d<.22||d>.86||Math.abs(v)>p.hw-.2||Math.abs(a)>.7)return null;const B=al.u.wk.B,s=free(al.u.wk,al.h&1)?(al.h&1?1:-1):free(al.u.wk,al.h&1?0:1)?(al.h&1?-1:1):0;if(!s)return null;const y=Math.max(p.y0+.12,Math.min(al.wy+(B.sh[1]+.02)*al.sc,p.y1-.15)),q=RT(al,s,(B.sh[0]+.1)*al.sc),k=(q[0]-p.x)*p.nx+(q[1]-p.z)*p.nz,P=[q[0]-p.nx*k,y,q[1]-p.nz*k],ln=reach(al,s,P,-s*.22);if(ln<0)return null;
    return{w:1.7,side:s,hold:[7,15],lean:Math.max(ln,.1),head:.07,turn:-s*.22,at:(q,i)=>lay(al,i,P,[p.nz*-i*.16,1,-p.nx*-i*.16],[-p.nx,0,-p.nz],[i*.75,-.85,-.15]),look:()=>[p.x-p.nx*1.6+p.nz*rr(-1.6,1.6),p.y0+rr(.1,1.1),p.z-p.nz*1.6-p.nx*rr(-1.6,1.6)],face:o=>{if(Math.sin(al.t*.5+al.h)>.1)o.brow=o.brow||'up'}}},
  back(al,p,seat){if(seat||p.sit&&!p.sit())return null;const c=Math.cos(p.a),n=Math.sin(p.a),dx=al.wx-p.x,dz=al.wz-p.z,b=dx*n+dz*c,v=dx*c-dz*n,a=norm(p.a-al.wa);if(b>-.1||b<-.85||Math.abs(v)>1.15||Math.abs(a)>.9)return null;const q=al.u.wk,B=q.B;let best=null;for(const s of [1,-1]){if(!free(q,s>0?1:0))continue;const k=cl(v+Math.cos(p.a-al.wa)*s*(B.sh[0]+.04)*al.sc,-.68,.68),P=[p.x+c*k,p.y+.02,p.z-n*k],ln=reach(al,s,P,-s*.12);if(ln>=0&&(!best||ln<best[2]))best=[s,P,ln]}if(!best)return null;const [s,P,ln]=best;
    return{w:1.5,side:s,hold:[12,26],lean:ln,turn:-s*.12,at:(q,i)=>lay(al,i,P,[n+c*i*.25,-.25,c-n*i*.25],[0,-1,0],[i*.9,-.5,-.3]),look:()=>[p.x+rr(-.5,.5),p.y+rr(.2,.6),p.z+rr(-.5,.5)]}},
  post(al,p,seat){if(seat)return null;const dx=p.x-al.wx,dz=p.z-al.wz,d=Math.hypot(dx,dz),a=norm(Math.atan2(dx,dz)-al.wa);if(d<.3||d>1.05||Math.abs(a)>1)return null;const q=al.u.wk,B=q.B,ux=-dx/d,uz=-dz/d;let best=null;for(const s of [1,-1]){if(!free(q,s>0?1:0))continue;const P=[p.x+ux*p.r,al.wy+(B.sh[1]-.02)*al.sc,p.z+uz*p.r],t=-s*.42,ln=reach(al,s,P,t),k=ln+(a*s>0?0:.1);if(ln>=0&&(!best||k<best[3]))best=[s,P,ln,k,t]}if(!best)return null;const [s,P,ln,,tw]=best;
    return{w:2,side:s,hold:[12,30],lean:ln,turn:tw,at:(q,i)=>lay(al,i,P,[uz*i*.22,1,-ux*i*.22],[-ux,0,-uz],[i*.85,-.8,-.1]),look:()=>[p.x+rr(-.3,.3),p.y+rr(-.4,.5),p.z+rr(-.3,.3)]}}};
function touch(u,al,dt,t,ok){const q=u.wk,o=al.o;let p=al.tp;
  if(!p){if(!ok||!BDY.hands){al.tw=u.you?4:Math.max(al.tw,.9);return}if((al.tw-=dt)>0||al.mt<.7&&t-al.b0>=1.5)return;al.tw=.5;let b=null;const seat=q.mode==='seat';for(const c of PLC){if(Math.abs(c.x-al.wx)>(c.R||2.4)||Math.abs(c.z-al.wz)>(c.R||2.4)||Math.abs((c.y||0)-al.wy)>2.2||c.on&&!c.on())continue;const f=FITS[c.k](al,c,seat);if(f&&(!b||f.w>b.w)){b=f;b.pl=c}}
    if(!b||!(free(q,0)||free(q,1)))return;b.t=u.you?1e9:rr(b.hold[0],b.hold[1]);b.x=al.wx;b.z=al.wz;b.a=al.wa;b.md=q.mode;p=al.tp=b;al.tv=!u.you&&t-al.b0<1.5?1:0;/* who comes into the picture standing there has had his hand on it all the time */al.gn=0;al.tn=(al.tn||0)+1;BDY.tch[b.pl.k]=(BDY.tch[b.pl.k]||0)+1}
  p.t-=dt;if(!ok||p.md!==q.mode||p.t<0||Math.hypot(al.wx-p.x,al.wz-p.z)>.13||Math.abs(norm(al.wa-p.a))>.35||p.pl.on&&!p.pl.on())p.off=1;
  al.tv=cl(al.tv+dt*(p.off?-2.6:1.5),0,1);if(p.off&&al.tv<=0){al.tw=u.you?1.2:p.t>0?rr(.8,2):/* only a wave in between: the hand goes back */p.pl.k==='fire'?rr(2.5,6):rr(6,14);al.tp=null;return}
  const w=sm(0,1,al.tv);for(const i of [0,1]){if(o.A[i]||p.side&&p.side!==(i?1:-1))continue;o.A[i]=['touch',w,0]}
  o.cp+=(p.lean||0)*w;o.tw+=(p.turn||0)*w;o.hp-=((p.lean||0)*.62-(p.head||0))*w;if(p.face&&w>.8&&!al.hb&&al.tk<=0)p.face(o)}
BDY.tch={};BDY.hands=1;
// ---------- the layer itself, after the kit and the verbs of the town ----------
const bones=R=>[R.pv,R.ch,R.hd,R.arms[0],R.arms[1],R.fore[0],R.fore[1],R.hand[0],R.hand[1],R.legs[0],R.legs[1],R.shin[0],R.shin[1],R.foot[0],R.foot[1],R.lap[0],R.lap[1],R.drop[0],R.drop[1]];
function undo(al){const S=al.S0;if(!S||!al.done)return;al.done=0;for(let i=0;i<S.length;i++){const b=al.b[i],s=S[i];if((i===3||i===4)&&Math.abs(b.rotation.x-al.ax[i-3])+Math.abs(b.rotation.z-al.az[i-3])>1e-6)continue;/* somebody moved this arm in between: it stays his */b.quaternion.copy(s)}al.u.wk.R.pv.position.copy(al.p0)}
function live(u,dt,t){const q=u.wk,R=q.R,px=u.px,g=px?px.g:q.near.parent;/* the passers-by share one mesh; their joints are their own */if(!g)return;if(px?!(px.vis&&px.d<17):!q.near.visible){if(u.al&&u.al.in)u.al.far=1;return}/* far away he is a few points tall: the kit's pose is enough */const al=u.al&&u.al.g===g?u.al:mk(u,g);al.u=u;const st=u.st,k_=u.k||{},B=q.B;if(!al.b||al.b[0]!==R.pv){al.b=bones(R);al.S0=al.b.map(()=>new Q4());al.p0=new V3();al.ax=[0,0];al.az=[0,0]}
  // where he is and how he moves, from the place the game gave him
  if(al.b0<0||t-al.t>4||t<al.t){al.b0=t;al.nw=1;al.yo=0;al.lt0=0}const M=g.matrixWorld.elements;al.wx=M[12];al.wy=M[13];al.wz=M[14];al.wa=Math.atan2(M[8],M[10]);al.sc=g.scale.y||1;al.t=t;if(!al.in){al.in=1;BDY.L.push(al);if(BDY.L.length>40)for(let i=BDY.L.length-1;i>=0;i--){const b=BDY.L[i];if(t-b.t>4||t<b.t-1){b.in=0;BDY.L.splice(i,1)}}}
  if(dt>0){let dx=g.position.x-al.x,dz=g.position.z-al.z,da=norm(g.rotation.y-al.a);al.x=g.position.x;al.z=g.position.z;al.a=g.rotation.y;{/* the town turns some of them in one picture: the drawn body comes after it in a quarter of a second */const m=5.2*dt,far=Math.hypot(dx,dz)>14*Math.max(dt,.016)+.1;if(far){dx=dz=0;al.yo=0}else if(!u.you&&Math.abs(da)>m+.02&&al.lt0>0)al.yo=cl((al.yo||0)+da-Math.sign(da)*m,-2.7,2.7);al.lt0=t;const y=al.yo||0;al.yo=Math.abs(y)<.004?0:y-Math.sign(y)*Math.min(Math.abs(y),(1.2+6*Math.abs(y))*dt)}if(Math.abs(da)>1.2)da=0;const s=Math.sin(al.a),c=Math.cos(al.a),k=Math.min(1,dt*13),vf=(dx*s+dz*c)/dt,vs=(dx*c-dz*s)/dt,f0=al.vf,w=da/dt;al.vf+=(vf-al.vf)*k;al.vs+=(vs-al.vs)*k;al.w+=(w-al.w)*Math.min(1,dt*10);al.af=(al.vf-f0)/dt}
  const mode=q.mode,seat=mode==='seat',floor=mode==='sit',lie=mode==='nap',go=mode==='go',idle=mode==='idle',ges=!seat&&!floor&&!lie&&!go&&!idle,hop=k_.hop>=0,cd=W.cam?Math.hypot(W.cam[0]-al.wx,W.cam[2]-al.wz):6,near=cd<20;
  const o=al.o=NIL(),z=al.big;al.cd=cd;if(BDY.eco&&cd>10&&!u.you||lie){al.md=mode;al.done=0;return}
  if(al.md!==mode){al.m0=al.md;al.md=mode;al.mt=0;if(seat||al.m0==='seat')al.hb=''}else al.mt+=dt;
  // who speaks: the town flaps his mouth ('o'); half a second later he is silent again
  if(st.mouth==='o'&&st.eye!=='star'&&!st.mute||BDY.says&&BDY.says(u,g))al.tk=.5;else al.tk-=dt;if(st.mouth==='laugh'&&!al.hb&&idle&&t-(al.lt||-9)>2.4){al.lt=t;start(u,al,'laugh')}
  const calm=(idle||seat)&&!hop&&al.tk<=0&&!(BDY.hush&&BDY.hush(u,g));
  if(near){look(u,al,t,dt);words(u,al,dt,t);listen(u,al,dt,t);if(seat)al.hn=Math.max(al.hn,.2);habit(u,al,dt,t,calm&&(!seat||al.hb||rn()<.3))}else al.te=0;
  touch(u,al,dt,t,near&&!hop&&!W.sc&&(idle||seat)&&!(BDY.hush&&BDY.hush(u,g)));
  if(u.you){if(go&&st.run)al.ex=Math.min(1,al.ex+dt*.16);else al.ex=Math.max(0,al.ex-dt*.14);if(idle&&al.mt<.6&&al.mt>.25&&al.ex>.55&&!al.hb){al.hb='pant';al.ht=0;al.hd=HB.pant.d;al.hl_=2;al.ex=.3}}
  // ---- weight: he stands on one leg for a while, then on the other
  if(idle&&!hop){if((al.wn-=dt)<=0){al.wn=rr(3.5,8.5);al.wt=-al.wt;al.wd=0}al.wd=(al.wd==null?9:al.wd)+dt;const w=spr(al.ws,al.wt,.55,.85,dt);o.px+=.03*w;o.pr=-.03*w;o.cr+=.042*w;o.hr-=.016*w;o.tw+=.02*w;o.dip+=.018*env(al.wd,1,.3,.6)}else{spr(al.ws,0,1.2,1,dt);o.pr=0}
  // ---- a body has mass: it leans into the start, tips over the stop, hangs into the turn
  {const a=cl(al.af||0,-34,34),f=al.fr;spr(al.ln,cl(a*.0135,-.2,.32),f,.36,dt);spr(al.rl,cl(-al.w*Math.min(6,Math.abs(al.vf))*.016,-.2,.2),f*.9,.5,dt);spr(al.hl,cl(al.w*.11,-.55,.55),2.2,.8,dt);
    // up and down of the hips, as ears, tail and cheeks feel it
    const hy=R.pv.position.y,vy=dt>0?(hy-al.hy)/dt:0;al.hy=hy;const ay=dt>0?cl((vy-al.vy)/dt,-60,60):0;al.vy=cl(vy,-4,4);spr(al.ear,cl(-ay*.012-(al.af||0)*.012,-.5,.5),3.4,.26,dt);spr(al.tl,cl(ay*.008+(al.af||0)*.01,-.4,.4),2.1,.25,dt);spr(al.ty,cl(-al.w*.16,-.9,.9),1.7,.3,dt)}
  // ---- walking: every person his own walk; head and hands come a little late
  if(go){const p=q.gp||0,s0=Math.sin(p),w=Math.min(1,(st.mv||0)*1.6),P=al.pers,rn_=st.run?1:0;o.cr+=-.035*s0*w*P[1]*z;o.hr+=.045*Math.sin(p-.7)*w*P[1];o.hp+=.045*Math.sin(2*p-1.5)*w*P[0]*(rn_?1.4:1);o.tw+=.05*Math.sin(p-.25)*w*P[0];o.cp+=(.03+.02*P[2]*.5+rn_*.09)*w;o.hp-=(.03+rn_*.1)*w;o.bob=.02*(1-Math.cos(2*p))*w*P[0]*(rn_?.6:1)*(z<.9?1.5:1)
    /* a child skips beside whoever has it by the hand, for a while, then walks again: both feet leave the ground once in every step */if(px&&px.kid){al.sk=(al.sk||0)+((Math.sin(t*.27+al.h)>-.25&&!st.umb?1:0)-(al.sk||0))*Math.min(1,dt*3);const h=.125*Math.pow(Math.max(0,Math.sin(2*p+.5)),1.3)*w*al.sk;o.bob+=2*h;o.ft[0]+=h;o.ft[1]+=h;o.sh+=.25*h;o.hp-=.05*al.sk*w;o.cp-=.03*al.sk*w;if(al.sk>.6&&!o.eye)o.eye='happy'}}
  // ---- sitting down: he bends forward, reaches back, lands and settles. Getting up: weight over the feet first
  if(seat){const a=al.mt;if(a<.9&&al.m0!==''){const b=env(a,.62,.2,.36);o.cp+=.46*b;o.hp-=.2*b;if(a<.45)for(const i of [0,1])o.A[i]=['back',.0,0];if(a-dt<.3&&a>=.3&&k_.sv!=null)k_.sv-=1.5;o.cp-=.07*env(a-.6,.8,.25,.5);o.br+=env(a-.6,.9,.3,.5)}
    const s=Math.sin(t*.37+al.h);o.cr+=.03*s;o.hr-=.02*s;o.cp+=.012*Math.sin(t*.5+al.h)}
  if(al.m0==='seat'&&(idle||go)&&al.mt<.8){const b=1-sm(.05,.55,al.mt);o.cp+=.5*b*sm(-.05,.08,al.mt);o.hp-=.22*b;if(idle)o.dip+=.17*b}
  if(!go&&al.m0==='go'&&idle&&al.mt<.7)o.dip+=.03*env(al.mt,.5,.12,.3)*z;
  if(go&&al.m0==='idle'&&al.mt<.3)o.dip+=.03*env(al.mt,.3,.08,.2);
  if(W.out&&W.wet&&!st.umb&&!seat){o.sh+=.022;o.cp+=.05;o.hp+=.04}else if(W.out&&W.cold)o.sh+=.012;
  // ---- the eyes go first, the head follows, the chest a little. When the head arrives the eyes are back in the middle
  {let yw=0,pt=0,on=0,hw=1;const G=al.gt;if(near&&G){let x,y,Zz;if(G.g){x=G.wx;y=headY(G);Zz=G.wz}else{x=G[0];y=G[1];Zz=G[2]}const dx=x-al.wx,dz=Zz-al.wz,d=Math.max(.35,Math.hypot(dx,dz));yw=norm(Math.atan2(dx,dz)-al.wa);if(Math.abs(yw)<2){pt=Math.atan2(y-headY(al)-(WKIT.wkLift?WKIT.wkLift(g):0),d);yw=cl(yw,-1.25,1.25);on=1}}
    const talkCam=st.tkn&&performance.now()-st.tkn<400;if(al.gk==='p')hw=.58;/* as on a stage: the head goes only half the way, so that we see both faces; the eyes do the rest */if(talkCam&&on)hw=.3;/* the town holds his head to the lens while he talks: only the eyes go to the other one */
    al.gw+=(on-al.gw)*Math.min(1,dt*(on?5:2.2));const cur0=R.hd.rotation.y,want=yw*.72*hw,wp=-pt*.62*hw;if(al.gnew){al.gnew=0;al.ee=0;if(k_.bk!=null&&k_.bs<0&&Math.abs(yw-al.hx[0])>.3&&rn()<.7)k_.bk=Math.min(k_.bk,.03)}al.ee+=dt;const lead=al.ee>.09?1:0;/* the head waits a moment */
    if(lead){spr(al.hx,on?want:0,1.05,.9,dt);spr(al.hp,on?wp:0,1.05,.9,dt)}
    const hyaw=(talkCam?cur0:cur0*(1-al.gw))+al.hx[0]*(talkCam?.35:.8)*al.gw+al.hl[0]*(go?1:.5);{const w=cl(hyaw+o.hy,-1.2,1.2),l=dt*5.4+.004,h=al.oy;R.hd.rotation.y=al.oy=dt>0&&h===h&&h!=null&&!al.nw?h+cl(w-h,-l,l):w;al.nw=0}/* a quick look, never a flick */o.tw+=al.hx[0]*.2*al.gw;o.hp+=al.hp[0]*al.gw;
    const have=R.hd.rotation.y+al.hx[0]*.2*al.gw,ex=on?cl((yw-have)*1.5,-1,1):cl(al.hl[0]*1.6,-1,1),ey=on?cl((pt+al.hp[0])*2.2,-1,1):0;const kE=Math.min(1,dt*26);al.js=(al.js||0)-dt;if(al.js<=0){al.js=rr(.5,1.7);al.jx=rr(-.1,.1);al.jy=rr(-.12,.12)}al.gx+=(ex+al.jx-al.gx)*kE;al.gy+=(cl(ey+(o.gy||0)*1.4,-1,1)+al.jy-al.gy)*kE}
  // whatever was cut short (he walks off in the middle of a yawn) fades out instead of jumping
  {const p=al.po,r=al.re,q_=al.rv||(al.rv=KO.map(()=>0)),lim=Math.max(.03,dt*3.4);if(dt>0)for(let i=0;i<KO.length;i++){const n=KO[i];let v=o[n]||0;if(p[i]===p[i]){const b=q_[i]-(144*r[i]+24*q_[i])*dt,c=r[i]+b*dt,j=p[i]-(v+c);if(Math.abs(j)>lim){r[i]=p[i]-v;q_[i]=0}else{r[i]=c;q_[i]=b}v+=r[i]}p[i]=o[n]=v}}
  if(BDY.still){const w=BDY.still(u);if(w>0){const k=1-w;for(const n of ['px','dip','tw','cp','cr','pr','ln'])o[n]=(o[n]||0)*k;al.rl[0]*=k;al.ln[0]*=k}}
  // ================= now the joints =================
  for(let i=0;i<al.b.length;i++)al.S0[i].copy(al.b[i].quaternion);al.p0.copy(R.pv.position);
  // breath: chest and shoulders, deeper after a run
  {al.br+=dt*(1.55+al.ex*6.5);const b=Math.sin(al.br),a=(.5+.5*b)*(1+al.ex*1.3)+o.br*1.3;R.ch.scale.set(1+.009*a,1+.0125*a,1+.021*a);const sh=.006*a+o.sh*B.sh[1]/1.1;for(const i of [0,1])R.arms[i].position.y=B.sh[1]-B.waist+sh;if(!o.hp)o.hp=0;o.hp-=.01*b}
  const plant=(idle||ges||go)&&!hop&&(q.stp||0)<.6;let F=null;
  if(plant&&(o.dip||o.px||o.pr||al.ln[0]||al.rl[0]||o.ft[0]||o.ft[1]||o.fz[0]||o.fz[1]||o.bob)){F=al.F||(al.F=[0,1].map(()=>({p:new V3(),q:new Q4(),x:0})));for(const i of [0,1]){const L=R.legs[i],S=R.shin[i],O=R.foot[i],f=F[i];f.x=L.rotation.x;v3.copy(O.position).applyQuaternion(S.quaternion).add(S.position).applyQuaternion(L.quaternion).add(L.position).applyQuaternion(R.pv.quaternion).add(R.pv.position);f.p.copy(v3);f.q.copy(R.pv.quaternion).multiply(L.quaternion).multiply(S.quaternion).multiply(O.quaternion);f.p.y+=o.ft[i];f.p.z+=o.fz[i]}}
  // hips
  const hips=B.hip[1],tl=(al.ln[0]*(go?.55:.4)+o.ln),rl=al.rl[0]*.7+(o.pr||0);
  if(F){R.pv.rotation.x+=tl;R.pv.rotation.z+=rl;/* turn about the ankles, not about the floor between them: hips go with the lean */R.pv.position.y+=-(o.dip)*(hips/.55)+(o.bob||0)*.5;R.pv.position.x+=o.px-Math.sin(rl)*0;R.pv.position.z+=0}
  else if(!seat&&!floor){R.pv.rotation.x+=tl*.7;R.pv.rotation.z+=rl}
  // chest and head
  R.ch.rotation.x+=o.cp+al.ln[0]*(go?.5:.62);R.ch.rotation.y+=o.tw;R.ch.rotation.z+=o.cr+al.rl[0]*.35;R.hd.rotation.x+=o.hp-al.ln[0]*.35-(o.cp*.35);R.hd.rotation.z+=o.hr-al.rl[0]*.4;
  // legs back under him
  if(F){for(let n=0;n<2;n++){let ov=0;for(const i of [0,1]){v3.copy(F[i].p).sub(R.pv.position).applyQuaternion(q1.copy(R.pv.quaternion).invert()).sub(R.legs[i].position);const L=q.Ls[0]+q.Ls[1]-.002,d=v3.length();if(d>L)ov=Math.max(ov,d-L)}if(ov>1e-4)R.pv.position.y-=ov*1.03;else break}
    for(const i of [0,1]){const s=i?1:-1,L=R.legs[i],S=R.shin[i],O=R.foot[i];v3.copy(F[i].p).sub(R.pv.position).applyQuaternion(q1.copy(R.pv.quaternion).invert());ik([L.position.x,L.position.y,L.position.z],[S.position.x,S.position.y,S.position.z],[O.position.x,O.position.y,O.position.z],[v3.x,v3.y,v3.z],[s*.1,0,1],1,q2,q3);L.quaternion.copy(q2);S.quaternion.copy(q3);O.quaternion.copy(q4.copy(R.pv.quaternion).multiply(q2).multiply(q3).invert()).multiply(F[i].q);const dl=L.rotation.x-F[i].x;R.lap[i].rotation.x+=dl*.6;R.drop[i].rotation.x-=dl*.3}}
  // arms: hanging ones stay behind and swing after; then what the habit or the words want
  for(const i of [0,1]){const s=i?1:-1,m=q.am[i],h=m==='rest';if(h){R.arms[i].rotation.x+=cl((al.ln[0]*(go?.4:1.15)),-.6,.6)-(idle?o.cp*.6:0);R.arms[i].rotation.z+=-al.rl[0]*.5+s*cl(Math.abs(al.w)*.035,0,.2)-(idle?(o.cr)*.7:0);if(go){const p=(q.gp||0)+(i?3.1416:0),w=Math.min(1,(st.mv||0)*1.6);R.hand[i].rotation.x+=.34*Math.cos(p-.5)*w*(st.run?.7:1);R.fore[i].rotation.x+=-.1*Math.sin(p-.9)*w}}
    const A=o.A[i],ok=A&&A[1]>.004&&HND[A[0]]&&(free(q,i)||A[0]==='wave'&&m!=='verb'),to=ok?A[1]:0;{let w=al.aw[i];w=to>w?Math.min(to,w+dt*7):Math.max(to,w-dt*(ok?7:m==='verb'?14:6));al.aw[i]=w;/* a hand never jumps from one place to the next: the place itself travels */
      if(ok){const N=HND[A[0]](q,s,al.hb?al.ht:t,A[2]),H=al.hs[i];if(!H||w<.05)al.hs[i]={T:N.T,p:N.p,f:N.f,n:N.n};else{const k=A[0]===H.k?Math.min(1,dt*26):Math.min(1,dt*9);for(const c of ['T','p','f','n'])for(let j=0;j<3;j++)H[c][j]+=(N[c][j]-H[c][j])*k}if(al.hs[i].d===undefined||al.hs[i].a!==A[0]){al.hs[i].a=A[0];al.hs[i].d=0}al.hs[i].d+=dt;al.hs[i].k=al.hs[i].d>.35?A[0]:''}
      if(w>.004&&al.hs[i])arm(q,i,al.hs[i],w)}
    // what he holds does not blink away when he walks off, it is put away
    const P=R.prop[i],on=P.scale.x>.5?1:0;if(al.pi==null)al.pr[i]=on;al.pr[i]+=(on-al.pr[i])*Math.min(1,dt*13);P.scale.setScalar(Math.max(.001,al.pr[i]))}al.pi=1;
  // ears, tail and what dangles
  for(const i of [0,1]){const e=R.ear[i];if(!(WKIT.wkHeads&&WKIT.wkHeads[q.L.sp]&&WKIT.wkHeads[q.L.sp].jaw&&!i)){e.rotation.x+=al.ear[0]*(i?1:.92);e.rotation.z+=al.rl[0]*.6;if(al.et>0){e.rotation.x+=(i===al.ei?-.35:0)*Math.sin(al.et*20)*Math.min(1,al.et*4)}}}if((al.et=(al.et==null?rr(2,9):al.et)-dt)<-rr(4,12)){al.et=.42;al.ei=rn()<.5?0:1}
  if(u.tail){u.tail.rotation.x+=al.tl[0]*.8;u.tail.rotation.y+=al.ty[0]*.6;R.t2.rotation.x+=al.tl[0]*1.3;R.t2.rotation.y+=al.ty[0]*.8}
  if(!q.L.kr)for(let i=0;i<R.xj.length;i++){const x=R.xj[i];if(x.scale.x<.5)continue;x.rotation.x+=al.ear[0]*.9-al.ln[0]*.5;x.rotation.z+=al.ty[0]*.25+al.rl[0]*.5}
  al.fa=(o.eye||o.mo||o.brow)?o:null;if(near)eyes(u,al);al.ax[0]=u.arms[0].rotation.x;al.ax[1]=u.arms[1].rotation.x;al.az[0]=u.arms[0].rotation.z;al.az[1]=u.arms[1].rotation.z;
  if(al.yo)spin(R,-al.yo);al.done=1}
const spin=(R,a)=>{const c=Math.cos(a),n=Math.sin(a),P=R.pv.position,x=P.x*c+P.z*n;P.z=P.z*c-P.x*n;P.x=x;q1.set(0,Math.sin(a/2),0,Math.cos(a/2));R.pv.quaternion.premultiply(q1)};
// some of them are turned by the town after their pose was made (a keeper goes back to his counter): the last look before the picture catches that, too
BDY.late=()=>{const t=BDY.T();for(const al of BDY.L){const u=al.u;if(u.you||u.px||t-al.t>.1||!al.done)continue;const da=norm(al.g.rotation.y-al.a);if(Math.abs(da)<.14)continue;const p=al.g.position;al.a=al.g.rotation.y;if(Math.hypot(p.x-al.x,p.z-al.z)>.5){al.yo=0;continue}al.yo=cl((al.yo||0)+da,-2.7,2.7);spin(u.wk.R,-da)}};
const safe=(u,dt,t)=>{if(!BDY.on||!u||!u.wk||!u.wk.R||u.noLife||dt===0&&!BDY.again)return;/* dt 0 = a portrait, not a living person */const t0=performance.now();try{if(BDY.T)t=BDY.T();if(BDY.feed&&(t>BDY.ft||t<BDY.ft-1)){BDY.ft=t+.2;BDY.feed(W,t)}live(u,dt,t)}catch(e){BDY.err++;BDY.last=String(e&&e.stack||e).slice(0,300);u.noLife=1}const m=performance.now()-t0;BDY.acc=(BDY.acc||0)+m;BDY.cnt=(BDY.cnt||0)+1};
{const f=WKIT.wkPose;WKIT.wkPose=function(u,dt,t){const w=u.wk,a=u.al;if(a)a.done=0;const r=f(u,dt,t);if(w&&!w.late)safe(u,dt,t);return r}}
{const f=WKIT.wkPost;WKIT.wkPost=function(u,dt,t){const a=u.al,again=a&&a.done;if(again){undo(a);if(u.you)dt=0}/* the walker's lantern asks a second time in the same picture */const r=f(u,dt,t);BDY.again=again;safe(u,again?0:dt,t);BDY.again=0;return r}}
// the face the layer wants (a yawn, a grin, raised brows) goes over the face the town asks for, never over a blink or a feeling
{const f=setFaceB18;setFaceB18=function(o,e,d){const a=o&&o.userData&&o.userData.al,w=a&&a.fa;if(w&&!d&&e&&typeof e==='object'&&BDY.on){const n={eye:e.eye,mouth:e.mouth,brow:e.brow};if(w.eye&&/^(open|left|right|sleepy)$/.test(e.eye||''))n.eye=w.eye;if(w.mo&&/^(smile|o)$/.test(e.mouth||''))n.mouth=w.mo;if(w.brow&&!e.brow&&!/^(half|closed)$/.test(n.eye||''))n.brow=w.brow;return f.call(this,o,n,d)}return f.apply(this,arguments)}}
}
