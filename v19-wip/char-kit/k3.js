// ---------- 6. the body: a profile of rings [y, half width, front depth, back depth, z of the middle, squareness 1 oval .. .75 boxy] that all clothes are sewn on ----------
// S.pt(angle, y, off) = a point on it (angle 0 = front, +90 deg = his left, +x), off = height of the cloth above the skin along the normal
function wkBody(R){const N=80,n=R.length,y0=R[0][0],y1=R[n-1][0],T=new Float32Array((N+1)*6),M=R.map((r,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(n-1,i+1)],h=b[0]-a[0]||1;return r.map((v,k)=>{const m=(b[k]-a[k])/h;return k&&i>0&&i<n-1&&(b[k]-v)*(v-a[k])<=0?0:m})});let j=0,L=0;
  for(let i=0;i<=N;i++){const y=y0+(y1-y0)*i/N;while(j<n-2&&y>R[j+1][0])j++;const a=R[j],b=R[j+1],h=b[0]-a[0],x=(y-a[0])/h,x2=x*x,x3=x2*x,A=2*x3-3*x2+1,B=(x3-2*x2+x)*h,C=3*x2-2*x3,D=(x3-x2)*h;for(let k=1;k<6;k++){const e=k===5?1:0,p=a[k]==null?e:a[k],q=b[k]==null?e:b[k];T[i*6+k-1]=A*p+B*(M[j][k]||0)+C*q+D*(M[j+1][k]||0)}
    if(i)L+=Math.hypot((y1-y0)/N,T[i*6]-T[i*6-6],(T[i*6+1]-T[i*6-5])*.5);T[i*6+5]=L}
  const o=[0,0,0,0,0,0],at=y=>{const x=wCl((y-y0)/(y1-y0)*N,0,N-.001),i=x|0,f=x-i;for(let k=0;k<6;k++)o[k]=T[i*6+k]+(T[i*6+6+k]-T[i*6+k])*f;return o};
  const raw=(a,y,q)=>{const r=at(y),s=Math.sin(a),c=Math.cos(a);q[0]=r[0]*wPw(s,r[4]);q[1]=y;q[2]=r[3]+(c>0?r[1]:r[2])*wPw(c,r[4]);return q},P=[0,0,0],Q=[0,0,0],W=[0,0,0],Z=[0,0,0],nn=[0,0,0];
  const nr=(a,y)=>{raw(a+.05,y,P);raw(a-.05,y,Q);raw(a,Math.min(y1,y+.012),W);raw(a,Math.max(y0,y-.012),Z);const ux=P[0]-Q[0],uz=P[2]-Q[2],vx=W[0]-Z[0],vy=W[1]-Z[1],vz=W[2]-Z[2];let x=-uz*vy,y_=uz*vx-ux*vz,z=ux*vy;const l=Math.hypot(x,y_,z)||1,s=x*Math.sin(a)+z*Math.cos(a)<0?-1/l:1/l;nn[0]=x*s;nn[1]=y_*s;nn[2]=z*s;return nn};
  const pt=(a,y,off)=>{raw(a,y,WV);if(off){const x=WV[0],z=WV[2],m=nr(a,y);WV[0]=x+m[0]*off;WV[1]=y+m[1]*off;WV[2]=z+m[2]*off}};
  const S={pt,nr,at,y0,y1,P:(a,y,off)=>{pt(a,y,off);return[WV[0],WV[1],WV[2]]},da:(a,y)=>{raw(a+.03,y,P);raw(a-.03,y,Q);return Math.hypot(P[0]-Q[0],P[2]-Q[2])/.06},ax:(x,y)=>{const r=at(y);return Math.sign(x)*Math.asin(Math.pow(wCl(Math.abs(x)/r[0],0,1),1/r[4]))},
    ev:(a,b,v)=>{const s0=at(a)[5],s1=at(b)[5],s=s0+(s1-s0)*v;let i=0,k=N;while(i<k-1){const m=i+k>>1;if(T[m*6+5]>s)k=m;else i=m}const d=T[i*6+11]-T[i*6+5]||1;return y0+(y1-y0)*(i+(s-T[i*6+5])/d)/N},
    // a frame on the cloth: +z out, +y up the cloth
    on:(a,y,off)=>{const p=S.P(a,y,off),m=nr(a,y),n=[m[0],m[1],m[2]],l=Math.hypot(n[0],n[2])||1,u=[n[2]/l,0,-n[0]/l],v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];return new THREE.Matrix4().set(u[0],v[0],n[0],p[0],u[1],v[1],n[1],p[1],u[2],v[2],n[2],p[2],0,0,0,1)}};return S}
// baked shade: under the chin, under the arms, below a layer
const wkAO=(c,a,y)=>{const B=c.B,s=Math.abs(Math.sin(a));return 1-.34*wkSm(B.neck[0]-.12,B.neck[0]+.01,y)*(.55+.45*Math.max(0,Math.cos(a)))-.26*wkSm(.62,.98,s)*wkSm(B.waist-.12,B.waist+.08,y)*(1-wkSm(B.sh[1]-.1,B.sh[1]-.01,y))};
// closed shell round the body with a turned hem at the bottom
function gShell(c,y0,y1,off,m,o){o=o||{};const S=c.S,nv=wkSeg(o.nv||10,4),tk=WHI?1:0;wkGrid(wkSeg(o.nu||28,8),nv+tk,(u,v,i,j)=>{j=tk?j:j+1;const t=j?(j-1)/nv:0,y=S.ev(y0,y1,t),a=u*6.28319-3.14159;S.pt(a,y,j?off+(o.fo?o.fo(a,t,y):0):off-.02);WV[4]=(j?1:.55)*wkAO(c,a,y);WV[11]=u;WV[12]=v;if(o.g)o.g(a,y,t)},m,{w:1,c:[0,(y0+y1)/2,0]})}
// panel: cloth with real thickness: the outer ring is tucked in, so edges are rounded. F(a,b,h) writes the point at height h
function wkPanel(nu,nv,F,off,th,m,o){o=o||{};nu=wkSeg(nu,o.mu||2);nv=wkSeg(nv,WHI?2:1);if(!WHI){wkGrid(nu,nv,(u,v)=>{F(u,v,off+th);if(o.g)o.g(u,v,0)},m,{c:o.c||[0,1.1,0],bone:o.bone,decal:o.decal});return}wkGrid(nu+2,nv+2,(u,v,i,j)=>{const a=wCl((i-1)/nu,0,1),b=wCl((j-1)/nv,0,1),e=i===0||j===0||i===nu+2||j===nv+2;F(a,b,e?off-.003:off+th);WV[11]=a;WV[12]=b;if(e)WV[4]*=.66;if(o.g)o.g(a,b,e)},m,{c:o.c||[0,1.1,0],rot:o.rot,uo:o.uo,vo:o.vo,bone:o.bone,decal:o.decal})}
// a shell open at the front; e(y) = half angle of the opening
function gOpen(c,y0,y1,e,off,th,m,o){o=o||{};const S=c.S;wkPanel(o.nu||30,o.nv||11,(a,b,f)=>{const y=S.ev(y0,y1,b),q=e(y),t=q+(6.28319-2*q)*a;S.pt(t,y,f+(o.fo?o.fo(t,b,y):0));WV[4]=wkAO(c,t,y)*(o.ao?o.ao(t,y):1)},off,th,m,{c:[0,(y0+y1)/2,0],mu:9,g:o.g})}
// strip: a band, strap or line of stitches along a path [[angle,y],...] on the cloth; w width or f(t), th thickness (0 = flat decal)
const ST_C=[-1,-.88,.88,1],ST_H=[-.12,.96,.96,-.12];
function gStrip(c,P,w,th,off,m,o){o=o||{};const S=c.S,n=WHI?wkSeg(o.n||P.length*3,Math.min(P.length*2,8)):Math.min(6,Math.max(2,P.length)),flat=!th,C=flat||!WHI?[-1,1]:ST_C,q=[0,0],F=[],Of=typeof off==='function'?off:()=>off;
  for(let j=0;j<=n;j++){wkCR(P,j/n,q);F.push(S.P(q[0],q[1],Of(j/n)).concat(Array.from(S.nr(q[0],q[1]))))}
  wkGrid(C.length-1,n,(u,v,i,j)=>{const f=F[j],a=F[Math.max(0,j-1)],b=F[Math.min(n,j+1)],tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2];let x=ty*f[5]-tz*f[4],y=tz*f[3]-tx*f[5],z=tx*f[4]-ty*f[3];const l=Math.hypot(x,y,z)||1,k=C[i]*(typeof w==='function'?w(v):w)*.5/l,h=flat?.002:WHI?ST_H[i]*th:th;WV[0]=f[0]+x*k+f[3]*h;WV[1]=f[1]+y*k+f[4]*h;WV[2]=f[2]+z*k+f[5]*h;WV[4]=flat||!WHI?1:i===0||i===3?.62:1;if(o.g)o.g(u,v)},m,{c:o.c||[0,1.1,0],rot:o.rot,decal:flat,mid:flat,bone:o.bone})}
const gStitch=(c,P,off,m,w,n)=>{if(WHI)gStrip(c,P,w?Math.min(w,.013):.013,0,off,m,{rot:1,n})};
// patch pocket or applique at (angle,y), w x h, round lower corners; flap, stitches
function gPocket(c,a0,y0,w,h,off,m,o){if(!WHI)return;o=o||{};const S=c.S,R=S.da(a0,y0),q=o.round==null?.3:o.round,ti=o.tilt||0,cs=Math.cos(ti),sn=Math.sin(ti),pt=(x,y,f)=>S.pt(a0+(x*cs-y*sn)/R,y0+x*sn+y*cs,f),th=o.th||.01;
  wkPanel(o.nu||6,o.nv||6,(a,b,f)=>{const k=b<q?1-(o.rk||.24)*Math.pow(1-b/q,2):1;pt((a-.5)*w*k*(1+(o.taper||0)*(b-.5)),(b-.5)*h-(b<.02&&o.pt?o.pt*(1-Math.abs(a-.5)*2):0),f+(o.puff?o.puff*Math.sin(a*3.14)*Math.sin(Math.min(1,b*1.2)*3.14):0))},off,th,m,{g:o.g});
  if(o.st){const e=.42,L=[[-e,.42],[-e,-.2],[-.3,-.4],[0,-.42],[.3,-.4],[e,-.2],[e,.42]];gStitch(c,L.map(z=>{const x=z[0]*w,y=z[1]*h;return[a0+(x*cs-y*sn)/R,y0+x*sn+y*cs]}),off+th+(o.puff||0)*.4,o.st,.02,12)}
  if(o.flap){const fh=o.fh||.36;wkPanel(6,3,(a,b,f)=>{const x=(a-.5)*w*1.08;pt(x,h*.5+.01-(1-b)*h*(fh+(o.flapPt==null?.18:o.flapPt)*(1-Math.abs(a-.5)*2)),f)},off+th*.8,.012,o.flap,{});if(o.st)gStitch(c,[[-.5,.5-fh+.05],[0,.5-fh-(o.flapPt==null?.18:o.flapPt)+.06],[.5,.5-fh+.05]].map(z=>[a0+z[0]*w/R,y0+z[1]*h]),off+th*.8+.0125,o.st,.018,5)}}
// a turned collar on the neck line: stand, fold, leaf. gap = half angle left open, edge = how far down the leaf reaches, pt = how much longer at the front
function gCollar(c,m,o){const S=c.S,yN=o.y||c.B.neck[0]-.012,gp=o.gap||.12,hs=o.stand==null?.03:o.stand,ed=o.edge||.055,of=o.off||.01,th=o.th||.012,op=o.open||0,fr=a=>Math.pow(Math.max(0,Math.cos(a)),3);
  wkGrid(wkSeg(o.nu||26,9),WHI?6:2,(u,v,i,j)=>{if(!WHI)j=[1,3,5][j];const a=gp+(6.28319-2*gp)*u,f=fr(a),e=yN-ed-f*(o.pt||.04),sw=a+(j>=3?op*f*Math.sign(Math.sin(a)):0);if(j===0)S.pt(a,yN-.012,of*.4);else if(j===1){S.pt(a,yN,of+.004);WV[1]+=hs}else if(j===2){S.pt(a,yN,of+.004+th*1.3);WV[1]+=hs*.86}else if(j===3){S.pt(a,yN-.004,of+th*1.6);const x=WV[0],y=WV[1]+hs*.3,z=WV[2];S.pt(sw,(yN+e)*.5,of+th*1.25);WV[0]=(WV[0]+x)*.5;WV[1]=(WV[1]+y)*.5;WV[2]=(WV[2]+z)*.5}else S.pt(sw,j===4?e+.006:e-.002,j===4?of+th:j===5?of+th*.5:of-.004);WV[4]=j<2?.6:j===2?.9:j===6?.6:1;WV[11]=u;WV[12]=v},m,{c:[0,yN-.1,0]});
  if(o.st)gStitch(c,Array.from({length:15},(_,i)=>{const a=gp+.06+(6.28319-2*gp-.12)*i/14,f=fr(a);return[a+op*f*Math.sign(Math.sin(a)),yN-ed-f*(o.pt||.04)+.018]}),of+th+.001,o.st,.018,28)}
// a bow: two loops, a knot, two tails; M = its frame
function gBow(M,k,m,o){o=o||{};if(!WHI){wkGrid(2,1,(u,v)=>{const x=u*2-1;WV[0]=x*.1*k;WV[1]=(v*2-1)*(.008+.024*Math.abs(x))*k;WV[2]=.015*k},m,{m:M,c:[0,0,-.1]});return}for(const s of WS){wkTube([[0,0,0],[s*.045*k,.028*k,.02*k],[s*.1*k,.02*k,.014*k],[s*.085*k,-.02*k,.018*k],[0,-.004,.006]],[[.012*k,.008*k],[.02*k,.011*k],[.026*k,.012*k],[.02*k,.011*k],[.01*k,.008*k]],m,{nu:6,nv:7,m:M,up:[0,1,0]});if(o.tail!==0)wkTube([[0,0,.004],[s*.03*k,-.05*k,.014*k],[s*.045*k,-.12*k*(o.tail||1),.008*k]],[[.012*k,.006*k],[.017*k,.006*k],[.02*k,.005*k]],m,{nu:6,nv:4,m:M,up:[0,0,1],c1:2})}wkBall([0,0,.014*k],[.02*k,.022*k,.016*k],m,{nu:7,nv:5,m:M})}
// a dome button with a rim and two thread bars
function wkButton(M,r,m,thr){if(!WHI){if(r>.018)wkBall([0,0,.004],[r,r,r*.4],m,{nu:6,nv:4,m:M});return}const X=M.clone().multiply(new THREE.Matrix4().makeRotationX(Math.PI/2));wkLathe(r>.012?[[r*1.02,-.003],[r*.98,r*.42],[r*.62,r*.3],[0,r*.3]]:[[r,-.003],[r*.8,r*.5],[0,r*.55]],m,{nu:r>.012?11:9,m:X});if(thr)wkGrid(1,1,(u,v)=>{WV[0]=(u-.5)*r*.95;WV[1]=r*.34;WV[2]=(v-.5)*r*.26},thr,{m:X,c:[0,-1,0]})}
function gBuckle(c,a,y,off,k,m){if(!WHI)return;k=k||1;const M=c.S.on(a,y,off);wkGrid(12,4,(u,v)=>{const q=u*6.2832+.785,b=v*6.2832,e=1/Math.max(Math.abs(Math.cos(q)),Math.abs(Math.sin(q))),R=.03*k*Math.min(e,1.25)+.0055*Math.cos(b);WV[0]=R*Math.cos(q);WV[1]=R*Math.sin(q)*.86;WV[2]=.0055*Math.sin(b)},m,{w:1,m:M})}
// ---------- the person's frame: joints, arm and leg paths, which joint moves a point ----------
// B: hip [x,y], knee y, waist y, sh [x,y,z], el, wr [x,y,z], neck [y,z], hc (head centre above the neck), hz, tail [y,z,y2,z2]
const WJ={pv:0,ch:1,hd:2,arm:[3,6],fore:[4,7],hand:[5,8],leg:[9,11],shin:[10,12],tl:13,tl2:14,ear:[15,16]};
function wkCtx(L){const B=L.B,S=wkBody(L.rows),c={L,B,S,x:{}},si=s=>s<0?0:1;
  c.arm=s=>{const a=B.sh,e=B.el,w=B.wr;return[[s*(a[0]-.115),a[1]-.03,a[2]],[s*(a[0]-.04),a[1]-.022,a[2]],[s*(a[0]+.018),a[1]-.075,a[2]],[s*wL(a[0]+.02,e[0],.55),wL(a[1],e[1],.5),wL(a[2],e[2],.5)],[s*e[0],e[1],e[2]],[s*wL(e[0],w[0],.5),wL(e[1],w[1],.5),wL(e[2],w[2],.5)],[s*w[0],w[1],w[2]]]};   // t: 0 inside the shoulder, .33 the shoulder, .67 elbow, 1 wrist
  c.leg=s=>[[s*B.hip[0]*.9,B.waist-.06,B.lz||0],[s*B.hip[0],B.hip[1],B.lz||0],[s*(B.hip[0]+(B.kx||0)*.5),wL(B.hip[1],B.knee,.5),.004],[s*(B.hip[0]+(B.kx||0)),B.knee,.008],[s*(B.hip[0]+(B.kx||0)),wL(B.knee,.1,.5),0],[s*(B.hip[0]+(B.kx||0)),.1,-.012]];
  const w=B.waist,h=B.hip[1];
  c.T=(x,y)=>{WB[0]=0;WB[1]=1;WB[2]=wkSm(w-.04,w+.14,y)};
  // cloth over the thighs: shared between the pelvis and both legs, so it opens with a stride and lies on the lap when seated
  c.C=k=>(x,y,z)=>{if(y>h+.03){c.T(x,y);return}const q=k*wkSm(h+.03,h-.17,y)*(z>0?1:.8),r=wkSm(-.09,.09,x);WB[0]=0;WB[1]=9;WB[2]=q*(1-r);WB[3]=11;WB[4]=q*r};
  c.A=s=>(x,y)=>{const i=si(s);if(y>B.el[1]+.08){WB[0]=1;WB[1]=WJ.arm[i];WB[2]=wkSm(B.sh[1]+.05,B.sh[1]-.07,y)*wkSm(B.sh[0]-.1,B.sh[0]-.01,Math.abs(x))}else if(y>B.wr[1]+.04){WB[0]=WJ.arm[i];WB[1]=WJ.fore[i];WB[2]=wkSm(B.el[1]+.055,B.el[1]-.055,y)}else{WB[0]=WJ.fore[i];WB[1]=WJ.hand[i];WB[2]=wkSm(B.wr[1]+.025,B.wr[1]-.02,y)}};
  c.Lg=s=>(x,y)=>{const i=si(s);if(y>B.knee+.09){WB[0]=0;WB[1]=WJ.leg[i];WB[2]=wkSm(h+.1,h-.08,y)}else{WB[0]=WJ.leg[i];WB[1]=WJ.shin[i];WB[2]=wkSm(B.knee+.07,B.knee-.07,y)}};
  c.J=j=>()=>{WB[0]=WB[1]=j;WB[2]=0};c.N=(x,y)=>{WB[0]=1;WB[1]=2;WB[2]=wkSm(B.neck[0]-.05,B.neck[0]+.06,y)};
  c.Tl=(x,y,z)=>{const q=B.tail,dy=q[2]-q[0],dz=q[3]-q[1];WB[0]=13;WB[1]=14;WB[2]=wkSm(.6,1.3,((y-q[0])*dy+(z-q[1])*dz)/(dy*dy+dz*dz))};
  c.btn=(a,y,off,r,m,thr)=>wkButton(S.on(a,y,off),r,m,thr);c.hd=[0,B.neck[0]+B.hc,(B.neck[1]||0)+(B.hz||0)];return c}
// ---------- limbs ----------
// sleeve from the shoulder to `end` along the arm; r = radii at even steps [a (sideways), b (front)]
function gSleeve(c,s,r,m,o){o=o||{};const e=o.end==null?1:o.end,A=c.arm(s),P=(t,q)=>wkCR(A,t*e,q),fo=o.fold==null?.006:o.fold;wBone=c.A(s);
  wkTube(P,r,m,{nu:o.nu||14,nv:o.nv||13,mv:WHI?4:3,c0:0,box:o.box,f:(u,t)=>{const T=t*e,k=Math.sin(u*6.283+(s>0?0:3.14));return 1+(fo*13)*(Math.exp(-Math.pow((T-.66)/.085,2))*Math.sin(T*92+Math.sin(u*6.28)*1.3)*.8+Math.exp(-Math.pow((T-e*.97)/.09,2))*Math.sin(T*120+u*7)*.7+.35*Math.sin(T*30+u*5)*wkSm(.3,.45,T)*(1-wkSm(.9,1,T))*k)},g:(u,t,sn,cs)=>{const T=t*e;WV[4]=1-.3*wkSm(.2,.95,cs*s)*wkSm(.36,.5,T)*(1-wkSm(.85,1,T));if(o.g)o.g(u,T)}});const R=r.map(q=>typeof q==='number'?[q,q]:q);return{P,rad:T=>wkCR(R,T/e,[0,0])}}
// a line of stitches or a welt round a sleeve
function gRound(c,s,Z,T,w,m,h){if(!WHI)return;wBone=c.A(s);const q=Z.rad(T);wkSweep(c.arm(s),[[T-w*.9,q[0]+h,q[1]+h],[T+w*.9,q[0]+h,q[1]+h]],m,{nu:16,decal:1})}
// bare arm or fur below a rolled sleeve
function gFore(c,s,t0,r,m,o){o=o||{};const A=c.arm(s);wBone=c.A(s);wkTube((t,q)=>wkCR(A,t0+(1-t0)*t,q),r,m,{nu:o.nu||11,nv:o.nv||6,mv:2,c1:1,g:(u,t)=>{WV[4]=.7+.3*wkSm(0,.25,t);if(o.g)o.g(u,t)}})}
// a hand: palm, thumb, fingers a little curled. kind human (4), paw (3, pads), frog (3 long, round tips). k size, hold = closed round a stick
function wkHand(c,s,m,o){o=o||{};const k=o.k||1,W=c.B.wr,x=s*W[0],y=W[1],z=W[2]+.004,K=o.kind||'paw',I=-s,cu=o.curl==null?.35:o.curl;wBone=c.J(WJ.hand[s<0?0:1]);
  const T=(P,r,mm,q)=>wkTube(P,r,mm||m,Object.assign({nu:6,nv:4,mv:2,c0:0,c1:1},q||{}));
  if(!WHI){wkBall([x+I*.006*k,y-.062*k,z],[.03*k,.075*k,.045*k],m,{nu:8,nv:3});return}
  wkBall([x+I*.003*k,y-.036*k,z],[(K==='human'?.027:.035)*k,.064*k,(K==='human'?.042:.047)*k],m,{nu:12,nv:8,box:.86,f:(u,v)=>{WV[4]=1-.2*wkSm(.7,1,v)}});
  const frog=K==='frog',n=K==='human'?4:3,L=(K==='human'?.066:frog?.085:.05)*k,F=(K==='human'?.0125:frog?.0125:.0185)*k;
  for(let i=0;i<n;i++){const f=i/(n-1)-.5,zz=z+f*(K==='human'?.062:.066)*k,sp=f*(frog?.055:.012)*k,l=L*(1-(K==='human'?.55:.3)*Math.abs(f)*Math.abs(f+.25)*1.6),h=cu*(o.hold?2.8:1)*(1+.12*i),y0=y-(K==='human'?.082:.074)*k;
    if(o.fist){T([[x+I*.001*k,y0+.022*k,zz],[x+I*.016*k,y0-.012*k,zz],[x+I*.044*k,y0-.004*k,zz],[x+I*.045*k,y0+.026*k,zz],[x+I*.028*k,y0+.034*k,zz]],[F*1.05,F*1.2,F*1.15,F*1.05,F*.85],m,{nv:7});continue}
    T([[x+I*.002*k,y0+.018*k,zz],[x+I*(.004+l*.12*h),y0-l*.42,zz+sp*.5],[x+I*(.006+l*.62*h),y0-l*(1-h*.28),zz+sp],[x+I*(.006+l*1.12*h),y0-l*(1-h*.62)-(o.hold?-l*.4:0),zz+sp*1.1]],[F*1.04,F*1.05,F*.95,F*(frog?1.1:.78)],m);
    if(frog)wkBall([x+I*(.006+l*1.12*h),y0-l*(1-h*.62)-.004,zz+sp*1.1],F*1.55,m,{nu:7,nv:5})}
  if(o.fist)T([[x+I*.004*k,y-.012*k,z+.024*k],[x+I*.018*k,y-.03*k,z+.05*k],[x+I*.042*k,y-.056*k,z+.05*k],[x+I*.056*k,y-.074*k,z+.03*k]],[F*1.35,F*1.35,F*1.2,F*.9],m);else T([[x+I*.004*k,y-.018*k,z+.024*k],[x+I*.012*k,y-.042*k,z+.05*k],[x+I*.022*k,y-.072*k,z+.058*k],[x+I*.03*k,y-(o.hold?.08:.094)*k,z+(o.hold?.036:.05)*k]],[F*1.3,F*1.25,F*1.1,F*(frog?1.1:.82)],m);
  if(o.pad){wkBall([x+I*.03*k,y-.05*k,z],[.008*k,.022*k,.026*k],o.pad,{nu:8,nv:5});}}
// leg of trousers, stocking or fur: r = radii at even steps from the waist to the ankle
function gLeg(c,s,r,m,o){o=o||{};const e=o.end==null?1:o.end,b=o.beg||0,A=c.leg(s);wBone=c.Lg(s);const P=(t,q)=>wkCR(A,b+(e-b)*t,q),fo=o.fold==null?1:o.fold;wkTube(P,r,m,{nu:o.nu||14,nv:o.nv||12,mv:WHI?4:3,c0:0,box:o.box,f:(u,t)=>{const T=b+(e-b)*t;return 1+fo*(.03*Math.exp(-Math.pow((T-.6)/.07,2))*Math.sin(T*90+Math.sin(u*6.28+s)*1.5)+.045*Math.exp(-Math.pow((t-1)/.1,2))*Math.sin(t*95+u*6)+.02*Math.sin(T*22+u*6.28*2))},g:(u,t,sn,cs)=>{const T=b+(e-b)*t;WV[4]=1-.3*wkSm(.1,.9,cs*s)*wkSm(.27,.5,T)*(1-wkSm(.7,1,T))-.1*(1-wkSm(.16,.36,T))-.14*wkSm(.94,1,t);if(o.g)o.g(u,T)}});return P}
// the seat of the trousers: follows the hips, then dives between the legs, so no edge shows
function gSeat(c,y1,m,o){o=o||{};const S=c.S,h=c.B.hip[1],y0=h-.075;wBone=c.T;wkGrid(wkSeg(24,7),wkSeg(8,2),(u,v)=>{const y=wL(y0,y1,v),a=u*6.28319-3.14159,k=v===0?.02:1-.6*Math.pow(1-wkSm(y0,h+.06,y),1.3);S.pt(a,y,o.off||.006);WV[0]*=k*(1-.12*(1-wkSm(y0,h+.02,y)));WV[2]*=k;WV[4]=1-.16*(1-wkSm(y0,h+.08,y))-(o.ao||0)*wkSm(y1-.1,y1,y)},m,{w:1,c:[0,h,0]})}
// shoe: sections along the foot [z, half width, height]; sole with a heel; everything else is trim. o: L length, W width, H height, y ground, m upper, ms sole, toe colour through c2, turn = toes out (degrees), shaft [height, r]
const FOOT=[[-.5,.0,.3],[-.485,.52,.7],[-.36,.84,.96],[-.18,.86,1],[.02,.93,.86],[.2,1,.68],[.36,.94,.58],[.46,.68,.5],[.5,.3,.36],[.506,0,.3]];
function wkShoe(c,s,m,ms,o){o=o||{};const L=o.L||.29,W=o.W||.056,H=o.H||.115,sh=o.sole==null?.026:o.sole,x=s*(c.B.hip[0]+(c.B.kx||0)),M=wkX([x,0,o.z==null?.035:o.z],[0,s*(o.turn==null?10:o.turn)*WD,0]);wBone=c.Lg(s);
  const FT=WHI?FOOT:[FOOT[1],FOOT[4],FOOT[6],FOOT[9]];wkGrid(wkSeg(14,6),FT.length-1,(u,v,i,j)=>{const q=FT[j],a=u*Math.PI*2,k=Math.cos(a),n=Math.sin(a);WV[0]=q[1]*W*k*(n>0?1-.12*n:1);WV[2]=q[0]*L;WV[1]=sh*.8+(q[1]?(n>0?q[2]*H*Math.pow(n,.7):0):q[2]*H*.4);   // the two ends are points
    WV[4]=.78+.22*Math.max(0,n);if(o.g)o.g(q[0],n,k)},m,{w:1,m:M,c:[0,H*.5,0],rot:1});
  if(sh)wkGrid(wkSeg(24,6),WHI?5:1,(u,v,i,j)=>{const t=u*Math.PI*2,q=(WHI?[[0,0],[.95,0],[1.05,.3],[1.05,.8],[1,1],[.6,1]]:[[1,0],[1.03,1]])[j],zz=Math.cos(t),w=(zz>0?1:.9)*W*(1.06-.05*Math.max(0,-zz));WV[0]=wPw(Math.sin(t),.86)*w*q[0]*(zz>.7?1-.18*(zz-.7)/.3:1);WV[2]=zz*L*.515*q[0];WV[1]=q[1]*sh+(q[1]===0&&q[0]&&zz>-.35&&zz<.1&&o.heel?.008:0);WV[4]=j<2?.66:1},ms,{w:1,m:M,c:[0,sh*.5,0]});
  if(o.lace&&WHI)wkLaces(M,L,H,sh,o.lace,o.nl||3);
  if(o.shaft){const y0=H*.72+sh,[h,r,mm]=o.shaft,A=c.leg(s);wkTube([[x,y0-.03,-.02],[x,(y0+h)*.5,-.02],[x,h,-.016]],[[r*.92,r*1.12],[r*.94,r*1.02],[r*1.04,r*1.08]],mm||m,{nu:WHI?12:22,nv:5,mv:WHI?2:1,c0:0});if(o.top&&WHI)wkCuff([[x,y0,-.02],[x,h,-.016]],1,[r*1.02,r*1.06],o.tw||.03,.01,o.top,{nu:12})}}
function wkLaces(M,L,H,sh,m,n){for(let i=0;i<n;i++){const z=L*(.0+i*.062),y=sh*.8+H*(.87-i*.075)+.003;for(const s of WS)wkGrid(2,1,(u,v)=>{const x=(u*2-1);WV[0]=x*.025*s;WV[1]=y+.007-.009*x*x+(s>0?.002:0);WV[2]=z+(.5-u)*.02+(v-.5)*.0085;WV[4]=.95},m,{m:M,c:[0,0,z]})}const z=-.01*L,y=sh*.8+H*.905;for(const s of WS){wkTube([[0,y,z],[s*.016,y+.004,z+.01],[s*.026,y-.008,z+.016],[s*.01,y-.005,z+.01]],.003,m,{nu:3,nv:4,up:[0,1,0],m:M})}}

// weld: from the first vertex b on, normals near the hips are those of one smooth pelvis, so seat and legs read as one pair of trousers
function wkWeld(c,b){if(!WHI)return;const h=c.B.hip[1];for(let k=b;k<wn;k++){const i=k*3,y=wP[i+1],w=wkSm(h-.2,h-.05,y);if(w<=0)continue;const r=c.S.at(Math.max(y,h-.04)),z=wP[i+2]-r[3],R=z>0?r[1]:r[2],nx=wP[i]/(r[0]*r[0]),nz=z/(R*R),l=Math.hypot(nx,nz)||1,q=w*.92;let a=wNn[i]*(1-q)+nx/l*q,e=wNn[i+1]*(1-q),d=wNn[i+2]*(1-q)+nz/l*q;const m=Math.hypot(a,e,d)||1;wNn[i]=a/m;wNn[i+1]=e/m;wNn[i+2]=d/m}}
