// ==== s6-join: Pepper, Willa's cat, in the style of the ten: pear body, big round head, navy eyes on green felt (a dark coat would swallow them), a tail like a question mark, one cream sock, Willa's ribbon with a sprig in it ====
WSP.jpep=sHead({clay:sCl({c:[.25,.2,.21],k:[.156,.116,.152],ky:-.072,m:[.058,.04,.07],my:-.1,mz:.186}),eye:sEye(.126,-.016,.086,{up:.0085,lit:.8}),mouth:{x:0,y:-.132,w:.054,h:.054,flat:.35,up:dUp},blush:{x:.205,y:-.108,w:.04,h:.025,flat:0},
 paint(c,x,y,z){sWash(c,x,y,z,{low:0,top:.5,back:.3});WV[3]=mfIn(Math.abs(x),y,0,-.106,.062,.04)*wkSm(.05,.12,z)}});
function jPepper(cc){const SP=WSP.jpep,L=Object.assign({sp:'jpep',fur:'#5a5470',light:'#fff1df',dk:'#3d3850',earIn:'#e2a0a2',nose:'#d9848a',iris:'#9ccf4e',ring:'#b9d383',ribbon:'#9a63c4',leaf:'#7fb24f'},cc&&cc.h1||{}),g=new THREE.Group(),n=(par,p,P)=>{const b=new THREE.Bone();b.position.set(p[0]-P[0],p[1]-P[1],p[2]-P[2]);par.add(b);return b},O=[0,0,0],HS=.86,HC=[0,.455,.05],hu=(x,y,z)=>[HC[0]+x*HS,HC[1]+y*HS,HC[2]+z*HS],
  N=[['root',null,O],['ch','root',[0,.1,-.02]],['hd','ch',[0,.3,.03]],['t1','root',[.02,.05,-.15]],['t2','t1',[.262,.15,-.11]],['e0','hd',hu(-.14,.13,-.01)],['e1','hd',hu(.14,.13,-.01)],['d0','hd',hu(-.126,-.016,.15)],['d1','hd',hu(.126,-.016,.15)],['c0','hd',hu(-.126,-.016,.15)],['c1','hd',hu(.126,-.016,.15)]],B={},at={};
  for(const [k,p,q] of N){B[k]=n(p?B[p]:g,q,p?at[p]:O);at[k]=q}
  const J=Array(27).fill(B.root),I_=Array(27).fill(O),set=(j,k)=>{J[j]=B[k];I_[j]=at[k]};[[1,'ch'],[2,'hd'],[13,'t1'],[14,'t2'],[15,'e0'],[16,'e1'],[17,'d0'],[18,'d1'],[19,'c0'],[20,'c1'],[23,'hd']].forEach(a=>set(...a));
  const c={L,J:j=>()=>{WB[0]=WB[1]=j;WB[2]=0},m:wkMats(L),lt:wkHex(L.light),dk:wkHex(L.dk),pk:wkHex('#e58a7c')},fur=c.m.fur,n0=WQN,h0=WHI;WHI=1;WQN=.42;
  // body: one skin over chest, belly and haunches
  {const bd=wkClay([[[0,.21,.025],[.1,.12,.088]],[[0,.115,-.03],[.15,.112,.135],{k:.07}],[[.098,.082,.02],[.066,.08,.092],{k:.05,m:1}],[[0,.29,.02],[.075,.07,.07],{k:.05}]]),H=wkHead(bd,[0,.14,-.015]);
   wBone=(x,y)=>{WB[0]=0;WB[1]=1;WB[2]=wkSm(.05,.2,y)};wkGrid(20,11,(u,v)=>{const a=v*3.14159,b=u*sT,s=Math.sin(a),x=s*Math.sin(b),y=-Math.cos(a),z=s*Math.cos(b),t=H.hit(x,y,z);WV[0]=x*t;WV[1]=Math.max(.004,H.O[1]+y*t);WV[2]=H.O[2]+z*t;H.nv(WV[0],WV[1],WV[2]);WV[3]=0;WV[4]=(.66+.34*wkSm(.01,.13,WV[1]))*(1-.25*wkSm(.25,.31,WV[1]));WV[11]=u*2;WV[12]=v*1.4;WV[13]=1;wkMix(5,c.dk,.4*wkSm(.05,-.14,WV[2]))},fur,{w:1,own:1,nrm:1,c:H.O})}
  // front legs, one with a cream sock; hind paws look out beside them
  wBone=c.J(0);for(const s of WS){const w=m=>s>0?c.m.lt:m,sk=(x,y)=>{WV[3]=0;WV[4]=.78+.22*wkSm(.0,.05,y)};
   wkTube([[s*.05,.2,.052],[s*.057,.1,.1],[s*.058,.03,.118]],[.052,.044,.041],s>0?wkMat(L.fur,'fur',{c2:L.light,lit:fur.lit,g:.4,s:-.3,z:.5}):fur,{nu:19,nv:10,mv:4,c0:1,c1:0,g:(u,t)=>{WV[3]=s>0?wkSm(.52,.56,t):0;WV[4]=.8+.2*t}});
   wkBall([s*.059,.03,.137],[.047,.032,.053],s>0?wkMat(L.light,'felt',{lit:fur.lit,g:.2,s:-.2}):fur,{nu:20,nv:12,f:()=>{const q=WV[2]/.053;WV[1]=Math.max(-.027,WV[1]);WV[4]=.72+.28*wkSm(-.6,.3,WV[1]/.032)-.16*wkSm(.35,.9,q)*(1-wkSm(.0,.16,Math.abs(Math.abs(WV[0]/.047)-.36)))}});
   wkBall([s*.138,.028,.085],[.043,.03,.066],fur,{nu:16,nv:10,r:[0,s*.3,0],f:()=>{WV[1]=Math.max(-.025,WV[1]);WV[4]=.72+.28*wkSm(-.6,.3,WV[1]/.03)}})}
  // the tail: round her side, up, and a hook at the end with a cream tip
  wBone=(x,y,z,u,v)=>{WB[0]=13;WB[1]=14;WB[2]=wkSm(.34,.62,v)};{const m=wkMat(L.fur,'fur',{c2:L.light,lit:fur.lit,g:.4,s:-.3,z:.5});wkTube([[0,.07,-.12],[.12,.045,-.185],[.235,.06,-.15],[.272,.16,-.11],[.243,.27,-.1],[.262,.37,-.085],[.335,.395,-.07],[.375,.335,-.06]],[.034,.04,.044,.044,.043,.044,.043,.036],m,{nu:19,nv:34,mv:14,c0:0,c1:1,up:[0,0,1],g:(u,t,s)=>{WV[3]=wkSm(.825,.845,t);WV[4]=.84+.16*wkSm(0,.4,t)}})}
  // head
  wBone=c.J(2);WO[0]=HC[0];WO[1]=HC[1];WO[2]=HC[2];WO[3]=HS;const h=wkHead(SP.clay,[0,-.015,.01]),paint=(x,y,z)=>SP.paint(c,x,y,z);wkHeadMesh(h,fur,paint,{eye:SP.eye,nu:54,nv:34});
  for(const s of WS)sEar(h,c,s,{lon:47,lat:45,d:[.44,1,-.05],l:.15,w:[.088,.094,.066,.022],th:.04,rd:.42,in:.95,nu:18,nv:10,cup:.36});wBone=c.J(2);
  mfFelt(h,mfOv(0,-.106,.07,.048,0,.94),[0,-.106],mfM(c,L.light),{n:28,big:1,st:'#c9a98c',sk:.86,th:.0085});sNose(h,c,{y:-.08,w:.025,h:.018,d:.022});
  // three pale peppercorns on the forehead
  for(const [x,y,r] of [[0,.118,.0],[-.036,.101,.35],[.036,.101,-.35]])mfFelt(h,mfOv(x,y,.011,.021,r),[x,y],mfM(c,'#a79dbd'),{n:12});
  {const m=wkMat('#d9d0e2','felt',{g:0,lit:.45});for(const s of WS)for(const [x,y,l,d] of [[.115,-.1,.1,.012],[.112,-.117,.095,-.008]]){const P=[0,.5,1].map(t=>h.front(s*(x+l*t),y+d*t+.005*Math.sin(t*3.14),.004+.02*t*t));wkTube(P,[.0038,.0036,.0016],m,{nu:4,nv:4,up:[0,0,1]})}}
  // green felt behind the eyes, on joints of their own: they sink into the head when she closes them, and two light arcs come out
  for(const s of WS){wBone=c.J(s<0?17:18);const O=mfOv(.126,-.016,.056,.0735,0);mfFelt(h,t=>{const q=O(t);return[q[0]*s,q[1]]},[.126*s,-.016],mfM(c,L.ring),{n:26,big:1,th:.0055});
   wBone=c.J(s<0?19:20);const P=[-1,-.5,0,.5,1].map(t=>h.front(s*.126+t*.05,-.018-.026*(1-t*t),.003+.003*(1-t*t)));wkTube(P,[.004,.0065,.0072,.0065,.004],wkMat('#e6dcee','felt',{g:0,lit:.6}),{nu:7,nv:10,mv:8,up:[0,0,1],c0:1,c1:1})}
  wBone=c.J(2);const F=wkFace(h,fur,paint,{eye:SP.eye,mouth:SP.mouth,brow:null,blush:SP.blush,iris:L.iris,g1:SP.g1,cells:(k,n)=>k==='eye'&&n==='closed'?[470,850,2,2]:null});WO[0]=WO[1]=WO[2]=0;WO[3]=1;
  // Willa's ribbon, a fat bow at the side, two leaves and a small clay pot for a bell
  const rb=wkMat(L.ribbon,'felt',{g:.4,s:0}),lf=wkMat(L.leaf,'felt',{g:.2,lit:.12});wBone=c.J(1);wkGrid(16,4,(u,v)=>{const a=u*sT,b=v*sT,r=.088+.014*Math.cos(b);WV[0]=Math.sin(a)*r;WV[2]=.024+Math.cos(a)*r*.98;WV[1]=.288-.016*Math.max(0,Math.cos(a))+.018*Math.sin(b)},rb,{w:1,c:null});
  {const M=wkX([.05,.246,.128],[.1,.34,.1]);bow9(M,1.12,rb);for(const [a,b] of [[-.085,.034],[.082,.05]])wkTube([[a*.3,-.01,-.002],[a*.85,-.012-b*.5,.008],[a*1.25,-.02-b*1.3,.002]],[[.006,.005],[.022,.007],[.002,.002]],lf,{nu:8,nv:6,m:M,up:[0,0,1]});
   wkLathe([[0,-.058],[.014,-.058],[.021,-.034],[.025,-.034],[.025,-.024],[0,-.024]],wkMat('#d2764a','felt',{g:.2,lit:.1}),{nu:12,m:M.clone().multiply(wkX([0,-.008,.012],null,1.25)),c:[0,-.04,0]})}
  // her cushion: soft and round, a row of light stitches, a dent where she sits
  wBone=c.J(0);{const m=wkMat('#8a68b6','felt',{g:.5,s:-.1,lit:.1}),K=[[0,-.075],[.22,-.075],[.285,-.058],[.3,-.034],[.28,-.008],[.215,.004],[.12,-.006],[0,-.008]];wkGrid(26,K.length-1,(u,v,i,j)=>{const a=u*sT,q=K[j],k=1+.018*Math.cos(a*9)*(j>1&&j<6?1:0);WV[0]=Math.sin(a)*q[0]*k;WV[1]=q[1];WV[2]=Math.cos(a)*q[0]*k;WV[4]=[.5,.55,.75,.95,1,.96,.72,.6][j];WV[11]=WV[0]*3;WV[12]=WV[2]*3},m,{w:1,c:[0,-.04,0]});
   const T=wkMat('#e7d6f4','felt',{g:0,lit:.2});for(let i=0;i<22;i++){const a=(i+.5)/22*sT,d=.045,P=[a-d,a+d].map(q=>[Math.sin(q)*.291,-.018,Math.cos(q)*.291]);wkTube(P,.0052,T,{nu:4,nv:1,mv:1,up:[0,1,0],c0:0,c1:0})}}
  const tri=wi/3,vx=wn;wBone=null;WQN=n0;WHI=h0;const sk=new THREE.Skeleton(J,I_.map(p=>new THREE.Matrix4().makeTranslation(-p[0],-p[1],-p[2]))),m=new THREE.SkinnedMesh(wkGeo(),WKM);g.updateMatrixWorld(true);m.bind(sk,new THREE.Matrix4());m.castShadow=true;m.raycast=wkRay;g.add(m);m.geometry.boundingSphere.radius=Math.max(m.geometry.boundingSphere.radius,.6);WKSTAT.pepper={near:tri,far:0,vx};
  const cr=wGr(m,F),SZ=1,u=g.userData={pet:1,M:{BODY:m},face:null,top:.86*SZ,emY:1.12,loY:.17,eyeY:.52,st:{},bob:0,P:0,bl:2,sl:0,pur:0,eye:null};B.root.scale.setScalar(SZ);B.root.position.y=.075;
  // eyes: open (green rings) or shut (light arcs)
  let sh=-1;u.eye=(e,mo)=>{const q=/^(closed|happy|half|sleepy)$/.test(e)?1:0;if(q!==sh){sh=q;for(const k of ['d0','d1'])B[k].scale.setScalar(q?.02:1);for(const k of ['c0','c1'])B[k].scale.setScalar(q?1:.02)}cr(q?'closed':e,mo)};
  // breath, slow blinks, naps, an ear that turns, the hook of the tail. u.pur = seconds of being petted: eyes shut, head leans in
  u.anim=(dt,t)=>{const q=Math.sin(t*1.6),p=u.pur>0?Math.min(1,u.pur):0;if(u.pur>0)u.pur-=dt;B.ch.scale.set(1+.012*q,1+.008*q,1+.016*q);B.ch.rotation.x=.012*q;const w=Math.sin(t*.23)+Math.sin(t*.37+1.3);B.hd.rotation.set(-.012*q+.05*Math.sin(t*.31)-.1*p,.32*(1-p)*wkSm(.3,1.2,Math.abs(w))*Math.sign(w),.06*Math.sin(t*.19)+p*(.2+.05*Math.sin(t*3)));B.t2.rotation.z=.1*Math.sin(t*1.1)*wkSm(-.2,.6,Math.sin(t*.35))+.12*p*Math.sin(t*2.4);B.e0.rotation.z=.22*Math.pow(Math.max(0,Math.sin(t*.53)),24);B.e1.rotation.z=-.22*Math.pow(Math.max(0,Math.sin(t*.47+2)),24);
    if((u.bl-=dt)<0){u.sl=u.sl?0:1;u.bl=u.sl?(Math.sin(t*7.3)>.3?1.5:.22):2.5+2.5*Math.abs(Math.sin(t*3.7))}u.eye(u.sl||p?'closed':'open')};u.anim(0,0);return g}
FOLKB.pepper={make:jPepper};
