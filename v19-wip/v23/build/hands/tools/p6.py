p='src/2-fish.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("// ---------- on and off ----------","""// ---------- Old Button comes on Mondays, and on one other evening in three; first two others must have been seen, and once an evening is enough ----------
const oldDue=()=>{const f=FSH,d=new Date(),h=d.getHours()+d.getMinutes()/60,k=dkey(Date.now()-5*36e5);if(f.force)return 1;if(f.big||f.today<2||SET.obd===k||!(h>=16.5||h<4))return 0;const w=new Date(Date.now()-5*36e5).getDay();return w===1||seeded(k*7+3)()<.34?1:0};
// ---------- where a rod really leans on the rail: [he stands here x, z, he looks there x, z]. Two on every pier, one at the foot of the market steps, two at the end of Otter Row ----------
const RODS=[[-62.4,-12,-1,0],[-96.2,-20.5,-1,0],[-88.5,-15.8,0,1],[-98.2,14.5,-1,0],[-84.5,9.8,0,-1],[-88.2,46.5,-1,0],[-74.5,41.8,0,-1],[-84.2,-80.5,-1,0],[-78,-74.8,0,1],[-103.2,57,-1,0],[-103.2,69,-1,0]];FSH.RODS=RODS;
let RM=null;function rods(){if(RM)return;const Q=(g,c,p,s,r)=>({g,c,p,s,r}),L=[],DR=[0,.727,.686],on=(t)=>[0,.02+DR[1]*t,-.27+DR[2]*t],T=.756,rod_=[Q('c','#8A5A34',on(1.2),[.019,2.4,.019],[T,0,0]),Q('c','#C9A56A',on(.22),[.031,.40,.031],[T,0,0]),Q('c','#3A2A24',on(.45),[.036,.06,.036],[T,0,0]),Q('c','#4A5560',[.05,on(.56)[1]-.03,on(.56)[2]+.02],[.055,.05,.055],[0,0,1.571]),Q('c','#C4473A',on(2.34),[.018,.12,.018],[T,0,0]),Q('c','#F6EEDC',[0,on(2.4)[1]-.19,on(2.4)[2]],[.006,.38,.006]),Q('s8','#D9442E',[0,on(2.4)[1]-.40,on(2.4)[2]],.062),Q('s8','#FFF8EC',[0,on(2.4)[1]-.43,on(2.4)[2]],[.058,.045,.058])],
 pail=[Q('cy:1,.80,1,11','#8FA3AE',[.46,.17,-.10],[.17,.32,.17]),Q('t:.17,.012,5,14','#B9C8D0',[.46,.33,-.10],1,[1.571,0,0]),Q('c','#2F4654',[.46,.315,-.10],[.155,.02,.155]),Q('t:.15,.009,4,9,3.1416','#6E808A',[.46,.33,-.10],1,[-.5,.5,0]),Q('sp:8,6','#C9D6DE',[.50,.33,-.07],[.05,.02,.11],[0,.7,0])];
 const A_=mergeParts(rod_,null),B_=mergeParts(pail,null),na=A_.attributes.position.count,nb=B_.attributes.position.count,n=(na+nb)*RODS.length,P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n*3),q=new THREE.Vector3();let o=0;RODS.forEach((r,i)=>{const [x,z,dx,dz]=r,y=navFloor(x,z),X=x+dx*.10-dz*.62,Z=z+dz*.10+dx*.62;r.at=[X+dx*.55,y+1.1,Z+dz*.55];r.o=o;for(const g of [A_,B_])for(let j=0;j<g.attributes.position.count;j++,o++){q.fromBufferAttribute(g.attributes.position,j);P[o*3]=X-dz*q.x+dx*q.z;P[o*3+1]=y+q.y;P[o*3+2]=Z+dx*q.x+dz*q.z;q.fromBufferAttribute(g.attributes.normal,j);N[o*3]=-dz*q.x+dx*q.z;N[o*3+1]=q.y;N[o*3+2]=dx*q.x+dz*q.z;q.fromBufferAttribute(g.attributes.color,j);K[o*3]=q.x;K[o*3+1]=q.y;K[o*3+2]=q.z}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(K,3));g.computeBoundingSphere();RM=new THREE.Mesh(g,CHIBI_MAT);RM.name='fshRods';RM.castShadow=false;RM.receiveShadow=true;RM.na=na;RM.p0=P.slice();worldAdd(RM);V21.tick.push(()=>{RM.visible=camera.position.x<-22})}
// he has taken it: it does not lean there as long as he fishes
const take=(r,on)=>{if(!RM||!r)return;const A=RM.geometry.attributes.position,P=A.array,a=r.o*3,n=RM.na*3;if(on)for(let i=0;i<n;i+=3){P[a+i]=P[a];P[a+i+1]=P[a+1];P[a+i+2]=P[a+2]}else P.set(RM.p0.subarray(a,a+n),a);A.needsUpdate=true};
BOOT.late(()=>{try{rods()}catch(e){FSH.err='rods '+e.message}});
const rodNear=(x,z)=>{let b=2.7,r=null;for(const q of RODS){if(!q.at)continue;const d=Math.min(hy(q[0]-x,q[1]-z)+.1,hy(q.at[0]-x,q.at[2]-z));if(d<b){b=d;r=q}}return r};
V21.act.push({id:'fshrod',ic:'\\u{1F3A3}',at:()=>FSH.rn?FSH.rn.at:[YOU.x,1,YOU.z],near:(x,z)=>{FSH.rn=null;if(FSH.on||IN.on||SK.on||x>-55)return 0;const r=rodNear(x,z);if(!r)return 0;FSH.rn=r;return .7},label:()=>S.you.gear&1?'Fish here':!S.you.rdf||S.you.rdf===dkey(Date.now()-5*36e5)?'Borrow Gus\\'s rod':'Buy Gus\\'s rod \\u00b7 8',run:()=>{const r=FSH.rn,y=S.you;if(!r)return;if(!(y.gear&1)){const k=dkey(Date.now()-5*36e5);if(!y.rdf||y.rdf===k){if(!y.rdf){y.rdf=k;save();toast('Gus: \"take it! tonight it costs nothing. the fish pay\"')}}else if(y.coins>=8){addCoins(-8,'rod');y.gear|=1;save();toast('Gus: \"a good rod! she is yours now. FISH ON!\"')}else toast('Gus: \"no coins? then pay me with a story\"')}start({r,force:1})}});
// ---------- which way does the lens look? Five ways are tried: the one with the fewest strings and masts before the water. What still hangs within fourteen steps is folded away while he fishes ----------
const strings=()=>YLD.g&&YLD.src||[],posts=()=>(YLD.cols||[]).concat(LAMPS.pts);
function look(){const f=FSH,P=innerWidth<innerHeight,D=(P?8.7:7.6),K=STYLE.fovK||1;flNear(YOU.x,YOU.z,f.ey+1.6);let b=null,bs=1e9;for(const o of [.20,-.20,.52,-.52,0]){const y=f.b.yaw+o,s=Math.sin(y),c=Math.cos(y),cp=Math.cos(.5),sp=Math.sin(.5),lx=f.ox+f.dx*3.6+s*cp*D*K,lz=f.oz+f.dz*3.6+c*cp*D*K,ly=f.ey+sp*D*K;let n=Math.abs(o)*4;const see=(x,y_,z,w)=>{const dx=x-lx,dz=z-lz,a=-(dx*s+dz*c),l=Math.abs(dx*c-dz*s);if(a>1.5&&a<20&&l<a*.29+.4)n+=w};for(const q of strings())if(q[1]>1.2)see(q[0],q[1],q[2],.6);for(const q of posts())see(q[0],2,q[1],4);const w=flReach(f.ox,f.ey+1.6,f.oz,f.ox,f.ey+.6,f.oz,y,.5,D*K);if(w<D*K-.4)n+=(D*K-w)*5;if(n<bs){bs=n;b=o}}f.lo=b;f.ls=+bs.toFixed(1)}
let PL=null,HL=[];function fold(on){const f=FSH;if(on){if(!YLD.g)return;PL=flPeel({id:'fsh',x:f.ox+f.dx*5.5,z:f.oz+f.dz*5.5,ry:Math.atan2(f.dx,f.dz),hw:8.5,hd:9,y0:.9,y1:13,op:0,root:YLD.g,want:()=>FSH.on&&!/land|hold|off/.test(FSH.ph)?1:0});HL=[];strings().forEach((q,i)=>{const x=q[0]-PL.x,z=q[2]-PL.z;if(Math.abs(x*PL.c-z*PL.s)<=8.5&&Math.abs(x*PL.s+z*PL.c)<=9&&q[1]>.9)HL.push(i)});halo()}
 else if(PL){if(PL.on){PL.on=0;flPeelIx(PL,false)}const i=FLX.L.indexOf(PL);if(i>=0)FLX.L.splice(i,1);PL=null;halo();HL=[]}}
const halo=()=>{try{const p=YLD.pt;if(!p||!HL.length)return;const A=p.geometry.attributes.galpha,on=PL&&PL.on;for(const i of HL)A.array[i]=on?0:YLD.src[i][7];A.needsUpdate=true}catch(e){}};
{const f=ylHalos;ylHalos=function(){const r=f.apply(this,arguments);if(HL.length)halo();return r}}
// ---------- on and off ----------""")
one("if(f.today>=2&&!f.big&&(Math.random()<.5||f.force)){const q=f.F[4];","if(oldDue()){const q=f.F[4];")
one("if(f.today>=2&&!f.big&&(f.force||Math.random()<.35)){","if(oldDue()){")
one("function oldOne(){const f=FSH,q=f.cur;f.big=1;","function oldOne(){const f=FSH,q=f.cur;f.big=1;try{SET.obd=dkey(Date.now()-5*36e5);saveSet()}catch(e){}")
# start: from a rod
a=s.index("let e=fishEdge();if(!e)return");b=s.index("make();f.on=1;",a)
old=s[a:b]
s=s[:a]+"let e=null;f.r=o.r||null;if(o.r){YOU.x=o.r[0];YOU.z=o.r[1];e={dx:o.r[2],dz:o.r[3]};take(o.r,1)}else{e=fishEdge();"+old[len("let e=fishEdge();"):]+"}"+s[b:]
one("hook(1);lensBack();go('aim');","hook(1);look();lensBack();fold(1);go('aim');")
one("yaw:f.b.yaw+.20,","yaw:f.b.yaw+f.lo,")
one("NAT.fi=null;for(const q of f.F)q.g.visible=false;","NAT.fi=null;fold(0);take(f.r,0);f.r=null;for(const q of f.F)q.g.visible=false;")
one("function step(dt){const f=FSH,t=T;f.t+=dt;if(IN.on||camS.mode!=='walk'||TK.open||SK.on){end();return}","function step(dt){const f=FSH,t=T;f.t+=dt;let kr=0;try{kr=KR.on||mapOpen}catch(e){}if(IN.on||camS.mode!=='walk'||TK.open||SK.on||kr){end();return}")
open(p,'w',encoding='utf8').write(s)
