K.job='landmarks';
const LMT0=performance.now();
// v21 landmarks. Still things are K
const LM={PI:Math.PI,HUT:[-68.2,48.9],gl:0,pl:0,
 grass:{fall:'#A3954F',spring:'#8AAE68',summer:'#7BA860'}[SEASON_KEY]||'#79a06a',
 earth:{fall:'#8A7458',spring:'#7E6E52',summer:'#86744F'}[SEASON_KEY]||'#8A7A66',
 seats0:[],tk:[],nt:[]};
V21.std.hill=0;V21.std.boat=0;
// built after the start, in idle slices of < 4 ms
LM.nop=function(){};LM.nr=[];LM.near=(n,f,R,far)=>{LM.later(n,f,null,g=>{for(const m of g.children)LM.nr.push([m,R,1])});if(far)LM.later(n+'F',far,null,g=>{for(const m of g.children){m.visible=false;m.castShadow=false;LM.nr.push([m,R,0])}})};
LM.U4=[0,0,1,0,1,1,0,1];LM.ms=0;LM.Q=[];LM.parts={};LM.lt=0;LM.later=(...a)=>LM.Q.push(a);// name, builder, parent, done, cell size, materials
// normals and colours in 8 bits (the arrays stay: context loss, lids)
LM.pack=g=>{const A=g.attributes,n=A.normal,c=A.color,P=(a,T,k)=>{const s=a.array,d=new T(s.length);for(let i=0;i<d.length;i++)d[i]=Math.round(s[i]*k);return new THREE.BufferAttribute(d,3,true)};if(n&&n.array instanceof Float32Array)g.setAttribute('normal',P(n,Int8Array,127));if(c&&c.array instanceof Float32Array&&!c.array.some(v=>v>1.002))g.setAttribute('color',P(c,Uint8Array,255))};
BOOT.late(()=>{let q,it,bt,g,ny=0;const m=new THREE.Matrix4(),run=()=>{const t0=performance.now();let n='';try{if(!q){q=LM.Q.shift();if(!q){LM.built=1;try{shcDirty('landmarks')}catch(e){}return}g=new THREE.Group();bt=Batcher(q[4]||36);it=null;ny=0}n=q[0];K.job='landmarks';K.into(bt);let dn=1;try{if(it)K.M.copy(m);else{K.at(null);const r=q[1]();if(r&&r.next)it=r}if(it)do{dn=it.next().done;K.seed(ny+++n.length*131)}while(!dn&&performance.now()-t0<2);m.copy(K.M)}finally{K.into(null)}
 if(dn){bt.build(q[5]||PBM,{vc:true,wal:true},g);for(const o of g.children){LM.pack(o.geometry);o.userData.keep=1;o.onBeforeRender=LM.nop}g.name='lm-'+n;g.traverse(o=>{if(o.isMesh&&o.material===PBM.vc&&PBM.vcS)o.material=PBM.vcS});(q[2]||scene).add(g);LM.parts[n]=g;if(q[3])q[3](g);q=null;try{shcDirty('landmarks')}catch(e){}}}catch(e){console.warn('LM late '+n,e);LM.err=(LM.err||[]).concat(n+': '+e.message);q=null}
 const d=performance.now()-t0;LM.lt+=d;LM.ld=LM.ld||{};LM.ld[n]=Math.max(LM.ld[n]||0,Math.round(d*10)/10);setTimeout(run,12)};setTimeout(run,40)});
LM.glow=(x,y,z,c,s,a,n)=>{if(LM.gl>=24)return -1;LM.gl++;return glowPt(x,y,z,c,s,a,n==null?1:n,'landmarks')};
LM.pool=(x,z,r,c,k,y)=>{if(LM.pl>=8)return -1;LM.pl++;return poolAdd(x,z,r,c,k,y)};
LM.ring=(cx,cy,r,n,z=0)=>Array.from({length:n+1},(_,i)=>{const a=i/n*Math.PI*2;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r,z]});
LM.pile=(x,z,y0,y1,r)=>{const c=K.jit('#6B503C',.08);K.cyl(c,x,(y0+y1)/2,z,r,y1-y0,{n:6,r2:r*.92});K.cyl(K.dim(c,1.3),x,y1+.01,z,r*.8,.03,{n:6,e:0})};
// boards across a pier
LM.deck=function*(x0,x1,z0,z1,y,c='#8F7050'){const n=Math.round((x1-x0)/.42),W=(x1-x0)/n,L=z1-z0,k=Math.ceil(L/2.5);for(let i=0;i<n;i++){if(i%8==7)yield;const cc=K.jit(c,.12),dy=K.rr(-.01,.01);for(let j=0;j<k;j++)K.box(cc,x0+(i+.5)*W,y-.04+dy,z0+(j+.5)*L/k,W-.04,.08,L/k-.01,{no:'d',e:.012,j:.003})}};
// K.rail's look for 30 triangles a unit instead of 72
LM.rail=(x0,x1,z,o)=>{const c=o.c||'#2E3A44',y=o.y||0,h=o.h||.95,n=Math.max(1,Math.round((x1-x0)/1.8)),L=(x1-x0)/n,w=o.top===0?0:o.wood||'#8A5F3C';for(let i=0;i<=n;i++){const x=x0+L*i;if(i!==o.gap)K.box(c,x,y+h/2,z,.07,h,.07,{no:'d',e:.012});if(i<n){for(const q of w?[.3,.62]:[.3,.62,.97])K.tube(c,[[x,y+h*q,z],[x+L,y+h*q,z]],.022,4);if(w)K.box(w,x+L/2,y+h+.035,z,L+.03,.07,.17,{no:'d',e:.02})}}};
// a free-standing wall along x
LM.wall2=(x0,x1,y0,y1,z,c,b=3)=>{K.wall(x0,x1,y0,y1,z+.12,0,b,c);K.wall(-x1,-x0,y0,y1,-(z-.12),Math.PI,b,c)};
LM.fir=(x,z,s,y=0)=>{const c=K.pk(AUT.fir||['#4A6450']),T=[[0,0],[.82,.04],[1,.17],[.88,.32],[.5,.66],[.16,.94],[0,1]];K.cyl(AUT.trunk||'#7A4A2C',x,y+.6*s,z,.22*s,1.2*s,{r2:.16*s,n:7});
 for(let i=0;i<4;i++){const r=(2.1-i*.42)*s,h=(1.9-i*.25)*s,yy=y+(1+i*1.25)*s;K.lathe(K.jit(c,.05),x,yy,z,T.map(([a,b])=>[a*r,b*h]),7,{ry:i*.7})}};
LM.madrona=(x,z,y,s,lean)=>{const R=K.rr,b='#A5523A',l=['#4E6B3A','#5A7744','#46613A'];const p0=[x,y,z],ln=lean||[.5,0],tip=[x+ln[0]*2.2*s,y+3.6*s,z+ln[1]*2.2*s];
 K.tube(b,[p0,[x+ln[0]*.6*s,y+1.4*s,z+ln[1]*.6*s],[x+ln[0]*1.4*s,y+2.6*s,z+ln[1]*1.4*s],tip],[.26*s,.21*s,.16*s,.12*s],7);
 for(const k of [-1,1]){const q=[tip[0]+k*1.3*s,tip[1]+.9*s,tip[2]+k*.7*s];K.tube(K.jit(b,.06),[[x+ln[0]*1.3*s,y+2.4*s,z+ln[1]*1.3*s],[(tip[0]+q[0])/2,tip[1]+.2*s,(tip[2]+q[2])/2],q],[.12*s,.09*s,.06*s],5);
  for(let i=0;i<3;i++)K.sph(K.jit(K.pk(l),.05),q[0]+R(-.6,.6)*s,q[1]+R(.1,.7)*s,q[2]+R(-.6,.6)*s,R(.8,1.15)*s,{sy:.62,n:7,m:4})}
 K.sph(K.jit(l[0],.05),tip[0],tip[1]+.8*s,tip[2],1.2*s,{sy:.6,n:9,m:5});for(let i=0;i<5;i++)K.box('#E0B48A',x+ln[0]*(.4+i*.3)*s+K.rr(-.08,.08),y+(.6+i*.5)*s,z+ln[1]*(.4+i*.3)*s+.2*s,.1*s,.22*s,.05,{e:.01})};

// ==== Lookout Hill: terrace 16 x 9 at y 10, stair from Needle Way ====
LM.hill={W:-13,E:-35,Z:-109.5,H:10};
{const h=byId.hill,L=LM.hill,H=h.fy;L.H=H;const run=(L.W-L.E),lg=1.1,fl=12,rs=(run-4*lg)/60,rise=H/60;L.rs=rs;L.lg=lg;
 L.f=x=>{const d=L.W-x;if(d<=0)return 0;const per=fl*rs+lg;let f=Math.min(4,Math.floor(d/per)),u=d-f*per;if(f===4&&u>fl*rs)return H;if(u<fl*rs)return Math.min(H,(f*fl+Math.min(fl,Math.ceil(u/rs-1e-6)))*rise);return(f+1)*fl*rise};
 V21.floorFn.push({id:'lmstair',x0:L.E-.01,x1:L.W,z0:L.Z-1.5,z1:L.Z+1.5,f:x=>L.f(x)},{id:'lmterrace',x0:h.x-8,x1:h.x+8,z0:h.z-4.5,z1:h.z+4.5,f:()=>H});
 V21.path.push({id:'lookout',f:4,pts:[[-9.25,-90],[-9.25,-105],[-11.5,-109.5],[-13,-109.5],[-35.5,-109.5],[-43,-110.6]]});
 V21.seg.push([-51,-116.5,-35,-116.5],[-51,-116.5,-51,-107.5],[-51,-107.5,-35,-107.5],[-35,-116.5,-35,-111],[-35,-108,-13,-108],[-35,-111,-13,-111]);
 V21.box.push([h.x,h.z,0,8,4.5,0,H-.4],[-24,L.Z,0,11,1.5,0,4]);
 // the view: no seeded firs in the wedge to the Needle
 V21.treeNo.push([-53,-10,-119,-105]);for(let i=0;i<=10;i++){const t=i/10;V21.treeNo.push([-43+63*t,-112+52*t,3+7*t])}
 V21.circ.push([-38.4,-112.6,.35,'lmring'],[-37.3,-111.6,.35,'lmring'],[-37.6,-109.9,.35,'lmscope'],[-36,-115.9,.3,'lmlamp'],[-50,-108,.3,'lmlamp']);
 V21.arrive.hill={you:[-42.5,-112.6],cam:[-50,15.6,-112.5],look:[6,20,-72],snd:'chickadee'};}
// the bank: ground height at x,z (0 = lawn). It fades out before the promenade and stays under the steps
LM.hz=(x,z)=>{const c=clamp,L=LM.hill,a=Math.abs(x+43)-8,b=Math.abs(z+112)-4.5,dt=a>0&&b>0?(a+b)*.92:Math.max(a,b,0),t=c((L.W-x)/22,0,1)*L.H-.6,s=Math.abs(z-L.Z)-1.75,q=c((Math.hypot(Math.max(x+53,0),Math.max(-107.5-z,0))-.3)/4.4,0,1);
 let h=(6.6-2.4*c((-46-x)/6,0,1))*Math.pow(c(1-dt/7.2,0,1),1.5);if(x>-36&&t>0)h=s<0?t-.35:Math.max(h,t*Math.pow(c(1-s/(1.2+.9*t),0,1),1.4));else if(x>-35&&s<0)h=0;
 return(h+.3*Math.sin(x*1.1+z*.7)*Math.sin(z*1.3-x*.4)*c(h/1.5,0,1))*q*q*(3-2*q)};
{const f=LM.hz,k=1.25,v=.3;for(let x=-60;x<-12;x+=k)for(let z=-124;z<-96;z+=k){const C=[[x,z],[x+k,z],[x+k,z+k],[x,z+k]],H=C.map(q=>f(q[0],q[1])-v),P=[];for(let i=0;i<4;i++){const j=(i+1)%4;if(H[i]>0!==H[j]>0){const t=H[i]/(H[i]-H[j]);P.push(C[i][0]+(C[j][0]-C[i][0])*t,C[i][1]+(C[j][1]-C[i][1])*t)}}
 if(P.length>3&&!(x>-36&&Math.abs((P[1]+P[3])/2+109.5)<1.6))V21.seg.push(P.slice(0,4))}}
// the lawn's own material and picture, so season, snow and rain are the lawn's
LM.slope=function*(){const f=LM.hz,k=1,nx=49,nz=29,P=[],N=[],U=[],I=[];for(let j=0;j<nz;j++){if(j%4==3)yield;for(let i=0;i<nx;i++){const x=-60.5+i*k,z=-124+j*k,h=f(x,z),e=.35,a=f(x-e,z)-f(x+e,z),b=f(x,z-e)-f(x,z+e),l=Math.hypot(a,2*e,b);P.push(x,h<.03?-.08:h,z);N.push(a/l,2*e/l,b/l);const c=clamp,s=x>-35?z+109.5:z+112,w=x>-35?1.7:4.5;U.push((x+61+h*c((-51-x)/2,0,1))/600,(350-z+h*Math.sign(s)*c((Math.abs(s)-w)/1.5+.3,0,1))/700)}}
 yield;for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,c=a+nx,y=q=>P[q*3+1]>0,x=P[a*3],z=P[a*3+2];if(!(y(a)||y(a+1)||y(c)||y(c+1))||x>-51&&x<-36&&z>-116.5&&z<-108.5)continue;I.push(a,c,a+1,a+1,c,c+1)}
 const g=new THREE.BufferGeometry(),A=(n,v,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(v,s));A('position',P,3);A('normal',N,3);A('uv',U,2);g.setIndex(I);const m=new THREE.Mesh(g,groundMat);m.receiveShadow=true;m.name='lmslope';m.userData.keep=1;scene.add(m);
 yield;K.seed(41);const S=SEASON_KEY,w=S==='winter',G=w?['#66725E','#7A7A62']:S==='fall'?['#8E6A34','#A4552C','#66703E']:['#5F8A48','#74994E','#4F7A48'];let n=0;
 for(let i=0;i<150&&n<26;i++){const x=K.rr(-59,-17),z=K.rr(-122,-97),h=f(x,z);if(h<.12||h>4.6||x<-46&&z>-109||Math.hypot(x+44.4,z+102.8)<1.4||Math.abs(z+109.5)<2.6&&x>-36||Math.abs(x+43)<8.6&&Math.abs(z+112)<5.1)continue;n++;
  if(n%3){K.tuft(x,h-.05,z,K.rr(.55,.95),K.pk(G),9);if(S==='spring')K.bloom(x,h+.5,z,.09,K.pk(['#D9536B','#F2C14E','#F4E4D4']))}else{const r=K.rr(.4,.85);K.sph(K.jit('#8F897E',.08),x,h+r*.12,z,r,{sx:1.25,sy:.62,n:7,m:4});if(w)K.sph('#EDF0F7',x,h+r*.36,z,r*.8,{sx:1.2,sy:.42,n:7,m:3})}yield}
 // the trunks go down to the ground; the one by the promenade stands in a ring of setts
 for(const [x,z,y] of [[-53,-118.4,1.2],[-36.5,-118.6,1],[-53.6,-106.2,1.4]])K.tube('#A5523A',[[x,-.1,z],[x+.04,.35,z],[x,y+.1,z]],[.46,.33,.29],7);
 for(let i=0;i<10;i++){const a=i*Math.PI/5;K.box(K.jit('#9A9184',.08),-53.6+Math.cos(a)*.78,.16,-106.2+Math.sin(a)*.78,.3,.2,.46,{ry:-a,no:'d',e:.04})}};
V21.circ.push([-53.6,-106.2,.75,'lmtree']);
LM.K_hill=function*(p,grp){K.job='landmarks';const L=LM.hill,H=L.H,cx=p.x,cz=p.z,st='#9A9184',cap='#B3AA9C',iron='#2E2A2C';K.at(null).seed(5);
 yield; K.push(cx,0,cz);for(const [a,Lw,z] of [[0,8,4.5],[Math.PI/2,4.5,8],[Math.PI,8,4.5],[-Math.PI/2,4.5,8]]){yield;K.wall(-Lw,Lw,0,H,z,a,3,st,null,{foot:.25});
   K.sub(0,0,0,a,0,0,()=>{const op=a===Math.PI/2;for(let x=-Lw+.25;x<Lw-.2;){const w=K.rr(1.1,1.7);if(!(op&&x>-4.2&&x<-.8)){K.box(K.jit(st,.07),x+w/2,H+.24,z-.18,w-.04,.5,.42,{no:'d',e:.05});}x+=w}
    if(op){K.beam(cap,-Lw-.05,-4.2,H+.53,z-.18,.08,.5,{jc:.04});K.beam(cap,-.8,Lw+.05,H+.53,z-.18,.08,.5,{jc:.04});LM.rail(-Lw+.3,-4.3,z-.18,{y:H+.57,c:iron,h:.5});LM.rail(-.7,Lw-.3,z-.18,{y:H+.57,c:iron,h:.5})}
    else{K.beam(cap,-Lw-.05,Lw+.05,H+.53,z-.18,.08,.5,{jc:.04});LM.rail(-Lw+.3,Lw-.3,z-.18,{y:H+.57,c:iron,h:.5})}})}
  for(let i=0;i<8;i++)for(let j=0;j<5;j++)K.box(K.jit('#A89E90',.06),-7+i*2,H-.03,-3.6+j*1.8,1.98,.08,1.78,{no:'d',e:.012,j:0});K.at(null);
 yield; for(let i=0;i<60;i++){const f=Math.floor(i/12),x0=L.W-(i*L.rs+f*L.lg),y=(i+1)*H/60;K.box(K.jit('#ABA294',.05),x0-L.rs/2,y-.09,L.Z,L.rs+.03,.18,3,{no:'dlr',e:.018,j:0})}
 yield; for(let f=0;f<4;f++){const x1=L.W-((f+1)*12*L.rs+f*L.lg),y=(f+1)*12*H/60;K.box(K.jit('#B1A798',.04),x1-L.lg/2,y-.09,L.Z,L.lg+.02,.18,3,{no:'dlr',e:.018,j:0})}
 yield; for(const s of [-1,1]){const z=L.Z+s*1.62;for(let i=0;i<22;i++){const xa=L.W-i,xb=xa-1,ya=L.f(xa+.001),yb=L.f(xb+.001),yt=Math.max(ya,yb)+.55;LM.wall2(xb,xa,0,yt,z,st);K.box(cap,(xa+xb)/2,yt+.05,z,1.02,.1,.36,{e:.02})}
 yield;  const P=[];for(let x=L.W;x>=L.E;x-=.5)P.push([x,L.f(x+.001)+1.0,z-s*.06]);K.tube(iron,P,.035,5);for(let x=L.W-.5;x>L.E;x-=2.2)K.cyl(iron,x,L.f(x+.001)+.75,z-s*.06,.025,.5,{n:5})}
 yield; {const fx=-40.3,fz=-114.4,d=[47+6-(fx+43),38+(-72+110)-(fz+110)],l=Math.hypot(d[0],d[1]),ux=(6-fx)/Math.hypot(6-fx,-72-fz),uz=(-72-fz)/Math.hypot(6-fx,-72-fz),ry=Math.atan2(ux,uz);
 yield;  K.cyl('#C2914A',fx,H+.012,fz,.32,.02,{n:16});K.sub(fx,H+.03,fz,ry,0,0,()=>{for(const s of [-1,1])K.box('#9C7436',s*.09,0,.02,.07,.01,.2,{e:.005})});
 yield;  for(const [dd,r,yy] of [[2.6,1.25,2.45],[4.1,1.75,2.75]]){const x=fx+ux*dd,z=fz+uz*dd;K.sub(x,H,z,ry,0,0,()=>{const P=[];for(let i=0;i<=28;i++){const t=i/28*Math.PI*2;P.push([Math.sin(t)*r,yy+Math.cos(t)*r,0])}K.tube('#5F6A6E',P,.1,5);K.box('#4C5558',0,.1,0,.5,.2,.32,{e:.03});K.box('#5F6A6E',0,(yy-r)/2+.1,0,.14,yy-r-.1,.14,{e:.02})})}}
 yield; for(const [x,z] of [[-36,-115.9],[-50,-108]])K.lamp3(x,z,{y:H,ry:Math.PI/2,h:4.2});
 yield; for(let i=0;i<7;i++){const z=cz-3.6+i*1.2;K.sph(K.jit('#4F6B40',.06),cx-7.35,H+.38,z,.62,{sy:.62,n:9,m:5})}
 yield; LM.madrona(-53,-118.4,1.2,1.15,[.25,-.35]);LM.madrona(-36.5,-118.6,1.0,1.0,[.1,-.5]);LM.madrona(-53.6,-106.2,1.4,1.05,[-.35,.3]);
 // the old hill near the cemetery is grass again
 yield; {const o=V21.old.hill;K.seed(9);for(let i=0;i<9;i++){const a=i*2.4,r=3+i*.9,x=o.x+Math.cos(a)*r,z=o.z+Math.sin(a)*r*.8;LM.fir(x,z,K.rr(.9,1.25));V21.circ.push([x,z,.4,'lmfir'])}}};
LM.K_hilln=function*(){const H=LM.hill.H;K.at(null).seed(6);const a=Math.atan2(47,38);K.bench(-43.4,-108.8,{y:H,ry:a,t:'From here the whole town fits in your hand.'});K.bench(-41.7,-113.9,{y:H,ry:a,t:'Mountain out: everybody stop.'});
 yield; K.box('#A59B8D',-37.6,H+.07,-109.9,.8,.14,.6,{e:.03});K.scope(-37.6,-109.9,{y:H+.14,ry:a});};
// ---- stubs filled below
LM.camNeedle=(p,F)=>{const d=p.deckY+1.3;flBox(F.x,F.z,0,.9,.9,0,d-.3,p);flBox(F.x,F.z,0,2.2,2.2,0,3.6,p);for(const a of [0,.785]){flBox(F.x,F.z,a,5.2,5.2,36.4,d-.05,p);flBox(F.x,F.z,a,4.3,4.3,d+2.5,d+4.9,p)}flBox(F.x,F.z,0,.5,.5,d+4.9,d+13.4,p)};
LM.camTroll=()=>{const t=byId.troll,w=(lx,lz)=>toWorld(t,lx,lz);let q=w(0,-2.8);flBox(q.x,q.z,0,3.8,12.2,9.55,10.7);for(const s of [-1,1]){q=w(s*7.5,-2.8);flBox(q.x,q.z,0,1.2,1.2,0,9.6)}q=w(0,0);flBox(q.x,q.z,0,3.0,3.6,0,6.4);q=w(4.3,3.65);flBox(q.x,q.z,0,1.5,1.4,0,1.9)};
LM.beat=()=>{};

// ==== Sky Needle ====
LM.nd={legs:[]};
{const p=byId.needle,c=p.x,zc=p.z;V21.drop(V21.circ,'needle');const rL=y=>y<=25?1.5+4.7*Math.pow(1-y/25,1.45):1.5+2.1*Math.pow((y-25)/13.5,1.25),tL=y=>y<=25?.3+.28*Math.pow(1-y/25,1.2):.3+.22*((y-25)/13.5);LM.nd.rL=rL;LM.nd.tL=tL;
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;for(const s of [-1,1]){const x=c+Math.cos(a)*6.2-Math.sin(a)*s*.58,z=zc+Math.sin(a)*6.2+Math.cos(a)*s*.58;V21.circ.push([x,z,.42,'lmleg']);LM.nd.legs.push([x,z])}}
 V21.circ.push([c,zc,1.05,'needle']);
 for(let k=0;k<14;k++){const a0=(100+k*20)*Math.PI/180,a1=(100+(k+1)*20)*Math.PI/180;V21.seg.push([c+Math.cos(a0)*3.25,zc+Math.sin(a0)*3.25,c+Math.cos(a1)*3.25,zc+Math.sin(a1)*3.25])}
 V21.arrive.needle={you:[8.6,-58],cam:[12,2.2,-47.5],look:[6,21,-72],snd:'elevator'}}
LM.K_needle=function*(p,grp){K.job='landmarks';K.at(p).seed(11);const W='#F3EEE2',Wd='#DCD5C6',G='#E79A3C',deck=p.deckY+1.3,rL=LM.nd.rL,tL=LM.nd.tL,PI=Math.PI,glass='#5E7F96';
 yield; for(let i=0;i<3;i++){const a=i*PI*2/3,ca=Math.cos(a),sa=Math.sin(a);for(const s of [-1,1]){const P=[],Rr=[];for(let k=0;k<=14;k++){const y=k/14*38.6,r=rL(y),t=s*tL(y);P.push([ca*r-sa*t,y,sa*r+ca*t]);Rr.push(.36-.12*Math.sin(Math.min(1,y/25)*PI/2)+(y>30?.04:0))}K.tube(K.jit(W,.02),P,Rr,6)}
 yield;  for(let y=4;y<38;y+=4){const r=rL(y),t=tL(y);K.tube(Wd,[[ca*r+sa*t,y,sa*r-ca*t],[ca*r-sa*t,y,sa*r+ca*t]],.09,4)}
 yield;  K.box(Wd,ca*6.2,.22,sa*6.2,1.9,.44,1.0,{ry:-a+PI/2,e:.06})}
 yield; K.cyl(W,0,19.3,0,.55,38.6,{n:6,e:.02});for(const a of [PI/3,PI])for(const d of [-.32,.32]){const x=Math.cos(a)*1.86-Math.sin(a)*d,z=Math.sin(a)*1.86+Math.cos(a)*d;K.box('#C9C1B2',x,20.4,z,.1,40.8,.1,{e:.01,j:0})}
 // a small glass ring at y 8 (the old restaurant level)
 yield; K.cyl('#E9E3D6',0,8,0,3.0,.26,{n:24});K.glow('night',.9,()=>K.cyl('#9EC3CF',0,8.42,0,2.75,.6,{n:24,open:1}));K.cyl('#E9E3D6',0,8.8,0,2.9,.14,{n:24});
 // the saucer: underside cone with 24 fins, the glass band
 yield; K.lathe(Wd,0,0,0,[[1.0,36.4],[2.2,36.9],[4.2,37.7],[6.05,38.5],[6.1,38.62]],32);
 yield; for(let k=0;k<24;k++){const a=k/24*PI*2,ca=Math.cos(a),sa=Math.sin(a);K.tube(W,[[ca*1.6,36.55,sa*1.6],[ca*3.2,37.05,sa*3.2],[ca*5.0,37.85,sa*5.0],[ca*6.1,38.5,sa*6.1]],[.07,.09,.09,.06],4)}
 yield; K.cyl(W,0,38.68,0,6.15,.2,{n:32});K.glow('night',1.7,()=>K.cyl('#8FA6AE',0,39.7,0,6.0,1.95,{n:32,open:1}));for(let k=0;k<32;k++){const a=k/32*PI*2;K.box(W,Math.cos(a)*6.02,39.7,Math.sin(a)*6.02,.08,1.95,.08,{e:0,j:0})}
 yield; K.cyl(W,0,40.78,0,6.2,.26,{n:32});
 yield; {const P=[];for(let k=0;k<=48;k++){const a=k/48*PI*2;P.push([Math.cos(a)*7.8,40.25,Math.sin(a)*7.8])}K.tube(W,P,.11,5);for(let k=0;k<24;k++){const a=k/24*PI*2,ca=Math.cos(a),sa=Math.sin(a);K.tube(Wd,[[ca*6.1,39.0,sa*6.1],[ca*7.0,39.9,sa*7.0],[ca*7.8,40.25,sa*7.8]],.045,4);K.glow('night',2.2,()=>K.box('#FFE9B8',ca*7.8,40.42,sa*7.8,.17,.17,.17,{e:0,j:0}))}}
 yield; K.cyl('#CFC8BA',0,deck-.1,0,6.0,.2,{n:32});for(let r=1.6;r<5.9;r+=1.1)K.cyl(K.jit('#BDB5A6',.03),0,deck+.002,0,r,.004,{n:32,e:0});
 yield; {const N=32;for(let k=0;k<N;k++){const a0=k/N*PI*2,a1=(k+1)/N*PI*2,P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];K.face('glas','#ffffff',[P(a0,5.75,deck+.45),P(a1,5.75,deck+.45),P(a1,6.12,deck+2.05),P(a0,6.12,deck+2.05)].reverse());K.face('vc',W,[P(a0,5.8,deck),P(a1,5.8,deck),P(a1,5.75,deck+.45),P(a0,5.75,deck+.45)].reverse());
 yield;   K.tube('#D9D2C3',[P(a0,5.74,deck+.45),P(a0,6.13,deck+2.08)],.035,4)}
 yield;  const T=[];for(let k=0;k<=N;k++){const a=k/N*PI*2;T.push([Math.cos(a)*6.13,deck+2.08,Math.sin(a)*6.13])}K.tube('#D9D2C3',T,.05,4)}
 yield; for(let k=0;k<8;k++){const a=(k+.5)/8*PI*2;K.cyl(W,Math.cos(a)*5.62,deck+1.3,Math.sin(a)*5.62,.07,2.6,{n:6})}
 yield; K.cyl(W,0,deck+2.62,0,6.0,.22,{n:32});K.lathe(G,0,0,0,[[6.0,deck+2.72],[5.8,deck+2.86],[4.4,deck+3.6],[2.6,deck+4.3],[1.3,deck+4.62],[.9,deck+4.66],[0,deck+4.7]],32);
 yield; for(let k=0;k<16;k++){const a=k/16*PI*2;K.tube(K.dim(G,.86),[[Math.cos(a)*5.8,deck+2.88,Math.sin(a)*5.8],[Math.cos(a)*1.4,deck+4.64,Math.sin(a)*1.4]],.035,3)}
 yield; K.cyl('#F0EADC',0,deck+4.85,0,1.1,.3,{n:16});K.cyl(W,0,deck+6.3,0,.42,3.0,{n:8});K.cyl(W,0,deck+8.9,0,.26,2.4,{n:8});K.cyl('#E7E1D4',0,deck+11.4,0,.12,2.8,{n:6});K.sph('#C8372B',0,deck+12.9,0,.16,{n:8,m:5});
 // on the deck: two benches looking out (seats in block B)
 yield; for(const sx of [-1,1]){const lx=sx*2.9,lz=3.6;K.bench(lx,lz,{y:deck,ry:Math.atan2(sx*2.9,3.6),w:1.5,t:0})}
 yield; 
 // the foot: a glass hall r 3.2 open to the street and the
 yield; {const N=14,h0=2.9;for(let k=0;k<N;k++){const a0=(100+k*20)*PI/180,a1=(100+(k+1)*20)*PI/180,P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r],ha=h0+k*.09,hb=h0+(k+1)*.09;K.face('glas','#ffffff',[P(a0,3.2,.2),P(a1,3.2,.2),P(a1,3.2,hb),P(a0,3.2,ha)].reverse());K.box('#E9E3D6',...P(a0,3.2,ha/2+.1),.1,ha-.2,.1,{e:0,j:0});
 yield;   K.face('vc','#F1ECE2',[P(a0,3.4,ha+.1),P(a1,3.4,hb+.1),P(a1,.9,hb+.35),P(a0,.9,ha+.35)]);K.face('vc','#D7D0C2',[P(a0,.9,ha+.3),P(a1,.9,hb+.3),P(a1,3.4,hb+.05),P(a0,3.4,ha+.05)]);K.box('#B9A478',...P((a0+a1)/2,3.25,.33),.2,.26,1.12,{ry:-(a0+a1)/2,e:.02})}
 yield;  K.box('#E9E3D6',...P0(100*PI/180,3.2,h0/2+.1),.12,h0-.2,.12,{e:0,j:0});function P0(a,r,y){return[Math.cos(a)*r,y,Math.sin(a)*r]}
 yield;  K.lit('night',0,2.2,0,4,1.2,()=>{K.cyl('#E8DAB8',0,.22,0,3.1,.04,{n:24,e:0});K.box('#C2914A',Math.cos(4.2)*2.4,1.0,Math.sin(4.2)*2.4,1.2,.9,.5,{ry:-4.2+PI/2});K.box('#6E4A30',Math.cos(3.3)*2.6,.5,Math.sin(3.3)*2.6,1.4,.9,.5,{ry:-3.3+PI/2});K.good('globe',Math.cos(3.3)*2.6,.95,Math.sin(3.3)*2.6)})
 yield;  K.box('#C2914A',Math.cos(150*PI/180)*3.28,1.35,Math.sin(150*PI/180)*3.28,1.1,.85,.12,{ry:-150*PI/180+PI/2});K.glow('on',.6,()=>K.box('#F4E3B8',Math.cos(150*PI/180)*3.32,1.36,Math.sin(150*PI/180)*3.32,.9,.62,.04,{ry:-150*PI/180+PI/2,e:0}))}
 yield; for(let i=0;i<16;i++){const a0=i/16*PI*2,a1=(i+1)/16*PI*2;for(const [r0,r1,cc] of [[3.4,5.6,'#B8AE9E'],[5.6,7.4,'#A99F8F']]){const P=(a,r)=>[Math.cos(a)*r,.205,Math.sin(a)*r];K.face('vc',K.jit(cc,.04),[P(a0,r0),P(a1,r0),P(a1,r1),P(a0,r1)].reverse())}}
 yield; {const P=[];for(let k=0;k<=64;k++){const a=k/64*PI*2;P.push([Math.cos(a)*7.45,.2,Math.sin(a)*7.45])}K.tube('#C2914A',P,.05,4)}
 yield; for(const ad of [180,300]){const a=ad*PI/180,x=Math.cos(a)*9.2,z=Math.sin(a)*9.2;K.cyl('#9A9184',x,.22,z,1.45,.44,{n:16});K.cyl(LM.earth,x,.45,z,1.32,.04,{n:16,e:0});for(let k=0;k<9;k++){const b=k*2.4,r=k?.45+((k*.37)%1)*.6:0;K.tuft(x+Math.cos(b)*r,.46,z+Math.sin(b)*r,.34,'#5C7E4E',10);if(SEASON_KEY!=='winter')K.bloom(x+Math.cos(b)*r,.72,z+Math.sin(b)*r,.09,K.pk(['#D9536B','#F2C14E','#F4E4D4','#C76BA0']))}V21.circ.push([p.x+x,p.z+z,1.5,'lmbed'])}
 yield; {const q=K.text('SKY NEEDLE',{font:'slab',px:28,fill:'#C9A06A',sp:4});const h=.7;K.card(q.uv,0,.215,8.6,h*q.a,h,{rx:-PI/2,c:'#ffffff'})}};

// ==== clay: soft-joined ellipsoids [centre, radii, {k soft, m mirror, n carve, r turn}] -> signed distance ====
LM.clay=L=>{const A=[],E=new THREE.Euler(),M=new THREE.Matrix4();for(const [c,r,o] of L){const q=o||{};for(const s of q.m?[1,-1]:[1]){let R=null;if(q.r){E.set(q.r[0],q.r[1]*s,q.r[2]*s,'XYZ');M.makeRotationFromEuler(E);R=M.clone().invert().elements}A.push({x:c[0]*s,y:c[1],z:c[2],a:r[0],b:r[1],c:r[2],k:q.k||.05,n:q.n?1:0,R,m:Math.max(r[0],r[1],r[2])})}}
 return(x,y,z)=>{let d=1e3;for(let i=0;i<A.length;i++){const q=A[i];let a=x-q.x,b=y-q.y,c=z-q.z;if(i&&!q.n){const l=q.m+q.k+d;if(a*a+b*b+c*c>l*l)continue}if(q.R){const R=q.R,X=R[0]*a+R[4]*b+R[8]*c,Y=R[1]*a+R[5]*b+R[9]*c;c=R[2]*a+R[6]*b+R[10]*c;a=X;b=Y}
  const u=a/q.a,v=b/q.b,w=c/q.c,k0=Math.sqrt(u*u+v*v+w*w),u1=u/q.a,v1=v/q.b,w1=w/q.c,k1=Math.sqrt(u1*u1+v1*v1+w1*w1),e=k1<1e-6?-Math.min(q.a,q.b,q.c):k0*(k0-1)/k1,k=q.k;
  if(q.n){const h=Math.max(0,Math.min(1,.5-.5*(d+e)/k));d=d+(-e-d)*h+k*h*(1-h)}else if(i===0)d=e;else{const h=Math.max(0,Math.min(1,.5+.5*(d-e)/k));d=d+(e-d)*h-k*h*(1-h)}}return d}};
// ==== a skin pulled over clay: rays from O, outermost hit, colour by paint(). A generator (yields every rows) ====
LM.sdMesh=function*(sd,O,nu,nv,Rm,paint,o){o=o||{};const P=[],N=[],C=[],I=[],e=.03,la0=o.la0!=null?o.la0:-Math.PI/2,la1=o.la1!=null?o.la1:Math.PI/2,sx=o.sx||1;
 let tl=Rm,t0=performance.now();for(let j=0;j<=nv;j++){if(j%3==2){LM.ms+=performance.now()-t0;yield;t0=performance.now()}const la=la0+(la1-la0)*j/nv;for(let i=0;i<=nu;i++){const lo=i/nu*Math.PI*2,dx=Math.cos(la)*Math.sin(lo)*sx,dy=Math.sin(la),dz=Math.cos(la)*Math.cos(lo);let t=i?tl:Rm;for(let k=0;k<(i?14:70);k++){const d=sd(O[0]+dx*t,O[1]+dy*t,O[2]+dz*t);if(d<.004&&d>-.004)break;t-=d*.92;if(t<.05){t=.05;break}if(t>Rm){t=Rm;break}}tl=t;
  const x=O[0]+dx*t,y=O[1]+dy*t,z=O[2]+dz*t;let nx=sd(x+e,y,z)-sd(x-e,y,z),ny=sd(x,y+e,z)-sd(x,y-e,z),nz=sd(x,y,z+e)-sd(x,y,z-e);const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const ao=Math.max(0,Math.min(1,sd(x+nx*.4,y+ny*.4,z+nz*.4)/.4));P.push(x,y,z);N.push(nx,ny,nz);const c=paint(x,y,z,nx,ny,nz,ao);C.push(c[0],c[1],c[2])}}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;if(o.keep&&!o.keep(P[a*3+1],P[c*3+1]))continue;I.push(a,b,c,b,d,c)}K.put('vc',P,N,C,null,I,null);LM.ms+=performance.now()-t0};

// ==== The Bridge Troll ====
{const T=byId.troll;V21.circ.push(...[[0,.4,3.4],[4.2,3.0,1.8],[-3.7,2.9,1.5]].map(([lx,lz,r])=>{const q=toWorld(T,lx,lz);return[q.x,q.z,r,'lmtroll']}));
 for(const s of [-1,1]){const q=toWorld(T,s*7.5,-2.8);V21.circ.push([q.x,q.z,1.2,'lmcol'])}
 V21.arrive.troll={you:[112.5,-46],cam:[104.5,2.4,-44.5],look:[122,3.6,-46],snd:'creak'}}
LM.K_troll=function*(p,grp){K.job='landmarks';K.at(p).seed(18);const PI=Math.PI,cc=K.col('#A39C8E'),cf=K.col('#7C7568'),cm=K.col('#7E8A55'),E='#8A7458';
 yield; const hB=(x,z)=>{const b=Math.max(0,Math.min(1,(1.2-z)/7.5)),s=Math.min(1,Math.abs(x)/10.5);return 8.2*Math.pow(b,1.25)*(1-.25*s*s)+3.2*Math.pow(s,3)*b+.25*Math.sin(x*1.3+z)*.5*b};
 yield; {const nx=22,nz=12,P=[],N=[],C=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-11+22*i/nx,z=2-11*j/nz,y=hB(x,z)-.02,k=K.jit(E,.07),lf=K.R()<.35?K.col(SEASON_KEY==='fall'?'#A8692E':SEASON_KEY==='winter'?'#6E604E':'#5E6E3E'):k;P.push(x,y,z);N.push(0,1,0);C.push(lf[0],lf[1],lf[2])}
 yield;  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;I.push(a,b,c,b,d,c)}for(let i=0;i<P.length;i+=3){const x=P[i],z=P[i+2],e=.2,gx=hB(x+e,z)-hB(x-e,z),gz=hB(x,z+e)-hB(x,z-e),l=Math.hypot(gx,2*e,gz);N[i]=-gx/l;N[i+1]=2*e/l;N[i+2]=-gz/l}K.put('vc',P,N,C,null,I,null)}
 yield; for(let k=0;k<26;k++){const x=K.rr(-10,10),z=K.rr(-6,1.5);if(Math.abs(x)<6.2&&z>-3.5)continue;K.tuft(x,hB(x,z),z,K.rr(.5,.9),K.pk(['#4F6E3E','#5C7E4E','#6E7A45']),12)}
 yield; for(let r=6.4;r<11;r+=.62)for(let a=-1.2;a<=1.2;a+=.62/r){const x=Math.sin(a)*r,z=Math.cos(a)*r*.82+1.2;K.box(K.jit('#7A6A60',.1),x,.07,z,.5,.14,.5,{ry:a,no:'d',e:.05})}
 yield; const W=LM.clay([[[0,3.75,-.5],[2.6,2.95,2.6]],[[0,4.85,1.5],[2.2,.62,.95],{k:.45}],[[1.2,3.45,1.8],[.95,.82,.85],{k:.4,m:1}],[[0,4.0,2.45],[.48,.95,.62],{k:.25}],[[0,3.45,2.85],[.58,.48,.52],{k:.22}],
  [[0,2.85,2.15],[1.4,.5,.8],{k:.35}],[[0,2.38,2.2],[1.15,.32,.62],{k:.2}],[[0,2.62,2.68],[1.15,.13,.55],{k:.08,n:1}],[[-1.05,4.22,2.25],[.6,.52,.52],{k:.12,n:1}],
  [[0,1.75,1.5],[1.85,1.15,1.3],{k:.5}],...[-1.1,-.55,0,.55,1.1].map((x,i)=>[[x,1.15-Math.abs(x)*.15,2.15],[.38,1.15,.44],{k:.28,r:[.12,0,x*.12]}]),
  [[3.1,1.75,-.7],[2.1,1.7,2.1],{k:.75,m:1}],[[0,-.4,-.6],[5.4,1.2,3.4],{k:.6}],
  [[1.2,4.8,2.12],[.9,.58,.62],{k:.25,r:[.2,0,-.35]}],
  ...[-2.1,-1.6,-1.05,-.5,0,.5,1.05,1.6,2.1].map((x,i)=>[[x*1.05,5.75-Math.abs(x)*.55,-1.7],[.5,.66,2.7],{k:.38,r:[-.5,x*.1,0]}])]);
 yield; const paint=(x,y,z,nx,ny,nz,ao)=>{const f=.62+.38*ao;let c=[cc[0]*f+cf[0]*(1-f)*.6,cc[1]*f+cf[1]*(1-f)*.6,cc[2]*f+cf[2]*(1-f)*.6];const ms=(ny>.45&&(y>4.2||z<-1.2)?1:0)*(.5+.5*Math.sin(x*3.1+z*2.3))+(y<.5?.5:0);if(ms>.35)c=c.map((v,i)=>v+(cm[i]*.9-v)*Math.min(.85,ms));if(y<.15)c=c.map((v,i)=>v*.7+K.col(E)[i]*.3);return c};
 yield; LM.later('trollhead',function*(){K.at(p);yield*LM.sdMesh(W,[0,3.0,.4],56,42,8,paint,{la0:-1.15,keep:(a,b)=>Math.max(a,b)>-.05})});
 yield; LM.later('trollarms',function*(){K.at(p);const R=LM.clay([[[-3.4,1.15,.7],[1.1,.95,1.9],{r:[0,.35,0]}],[[-3.8,.62,3.0],[1.2,.55,1.0]],[[-3.8,.66,3.6],[1.15,.42,.38],{k:.2}]]);yield*LM.sdMesh(R,[-3.5,.8,1.9],34,18,4.4,paint,{la0:-.25});
 yield;  const Lh=LM.clay([[[3.6,1.75,.3],[1.05,1.0,1.6],{r:[.2,-.45,0]}],[[4.25,1.95,2.5],[1.1,.62,1.05],{r:[-.25,0,0]}],[[4.3,2.0,3.05],[1.12,.45,.4],{k:.2}]]);yield*LM.sdMesh(Lh,[3.9,1.6,1.6],34,18,4.4,paint,{la0:-.6});yield;
  // fingers: right hand flat, left hand over the car
  for(const [x0,y0,z0,dy,s] of [[-3.8,.7,3.55,0,-1],[4.3,2.0,3.2,1,1]])for(let i=0;i<5;i++){const t=i<4,x=t?x0+s*(.78-i*.52):x0-s*1.15,L=t?[.95,1.15,1.25,1.1][i]:.85,c=K.jit('#958E81',.05),Y=dy?[0,-.08,-.38,-.85]:[0,-.1,-.25,-.4],Z=dy?[0,.45,.9,1.15]:[0,.45,.8,1],P=t?Y.map((v,k)=>[x+s*(i-1.5)*.035*k,y0+v,z0+L*Z[k]]):[[x,y0,z0-.5],[x-s*.35,y0-.15,z0-.05],[x-s*.4,y0-.3,z0+L*.4]],r=t?[.27,.25,.22,.18]:[.3,.26,.2];
   K.tube(c,P,r,7);K.sph(c,...P[P.length-1],r[r.length-1],{n:7,m:5});if(t){K.sph(K.dim(c,1.03),...P[1],.27,{sy:.85,n:7,m:5});K.box(K.mix(c,'#C8C2B6',.5),P[3][0],P[3][1]+.15,P[3][2]-.02,.2,.04,.18,{rx:-.3-dy*.9,e:.02})}}});
 yield; K.sub(-1.05,4.22,2.68,-.25,.08,0,()=>{K.cyl('#C9CED2',0,0,0,.5,.12,{rx:PI/2,n:20});K.cyl('#E9ECEE',0,0,.07,.36,.06,{rx:PI/2,n:16});K.cyl('#8E959A',0,0,.11,.12,.04,{rx:PI/2,n:10});for(let k=0;k<8;k++){const a=k/8*PI*2;K.box('#5E656A',Math.cos(a)*.27,Math.sin(a)*.27,.105,.05,.16,.02,{rz:-a,e:0})}});
 yield; 
 yield; K.sub(4.3,0,3.65,-.25,0,.05,()=>{const g='#7FA79A';K.sph(g,0,.85,0,1.0,{sx:1.6,sy:.62,n:14,m:7});K.sph(K.dim(g,.95),0,1.35,-.15,.68,{sx:1.45,sy:.62,n:12,m:6});K.box('#2C3A40',0,1.45,-.12,1.9,.5,1.1,{e:.2});
  for(const [x,z] of [[-1.05,.72],[1.05,.72],[-1.05,-.72],[1.05,-.72]])K.cyl('#222226',x,.38,z,.38,.24,{rx:PI/2,n:12});for(const x of [-.35,.35]){K.sph('#F2EEDC',x>0?1.52:1.52,.92,x,.15,{n:8,m:5})}
  K.box('#E9E3D0',1.66,.62,0,.04,.16,.5,{e:0});{const q=K.text('RAIN 18',{font:'slab',px:22,fill:'#2A3A3A'});K.card(q.uv,1.69,.62,0,.44,.44/q.a,{ry:PI/2})}K.box('#C9CED2',1.62,.5,0,.08,.1,1.5,{e:.03})});
 yield; for(const s of [-1,1]){K.cyl('#B4ADA0',s*7.5,4.8,-2.8,1.1,9.6,{n:14});K.box('#A8A192',s*7.5,9.3,-2.8,2.8,.6,2.8,{e:.06})}
 yield; K.beam('#B9B2A5',-12,12,10.1,-2.8,.9,7.6,{no:''});K.beam('#8E877C',-12,12,9.55,-.4,.5,.3);K.beam('#8E877C',-12,12,9.55,-5.2,.5,.3);
 yield; for(const z of [-.7,-4.9]){const P=[];for(let i=0;i<=24;i++){const x=-7.5+15*i/24;P.push([x,6.2+3.1*Math.sin(i/24*PI),z])}K.tube('#5E6E6A',P,.18,6);for(let i=1;i<12;i++){const x=-7.5+15*i/12,y=6.2+3.1*Math.sin(i/12*PI);K.box('#5E6E6A',x,(y+9.3)/2,z,.12,9.3-y,.12,{e:0})}}
 yield; for(const z of [.85,-6.45]){K.sub(0,10.55,z,0,0,0,()=>LM.rail(-12,12,0,{c:'#5E6E6A',h:1.0}))}
 yield; for(let k=0;k<6;k++){const a=k/6*Math.PI*2;K.sph('#E07A2E',-2.2+Math.cos(a)*.14,.3,4.4+Math.sin(a)*.14,.3,{sy:.8,n:8,m:5})}K.cyl('#4E6B3A',-2.2,.62,4.4,.04,.16,{n:5});K.cyl('#B8442E',-1.4,.1,4.6,.24,.2,{n:10});K.box('#3E6B8A',-.8,.06,5.0,.5,.06,.3,{ry:.5});
 yield; {const q=K.text('please climb',{font:'hand',px:22,fill:'#F1E9D8'});K.box('#2F3A36',2.0,.42,5.6,1.2,.55,.06,{rx:-.25});K.card(q.uv,2.0,.43,5.64,1.0,1.0/q.a,{rx:-.25})}};

// the boot part of each landmark
V21.build.hill=(p,grp)=>{LM.later('hill',()=>LM.K_hill(p,grp));LM.near('hilln',LM.K_hilln,45);LM.later('slope',LM.slope);LM.later('platform',LM.plat)};
V21.build.needle=(p,grp)=>{K.job='landmarks';for(const [t,f,x] of [['SKY NEEDLE','slab',28],['NEXT SAILING','slab',22],['chips','hand',22]])K.text(t,{font:f,px:x,fill:x>22?'#C9A06A':'#F4EAD8',sp:x>22?4:0});const d=p.deckY+1.3,tip=glow('#ff5e4e',2.6,.9);tip.position.set(0,d+13.1,0);grp.add(tip);p.tip=tip;LM.gN=LM.glow(p.x,d-1.6,p.z,'#ffd9a0',16,.32);LM.later('needle',()=>LM.K_needle(p,grp))};
V21.build.troll=(p,grp)=>{const g=glow('#ffffff',.55,.85,false);g.position.set(-1.02,4.34,2.82);grp.add(g);LM.eye=g;g.userData.op=.85;LM.later('troll',()=>LM.K_troll(p,grp))};
V21.build.lighthouse=(p,grp)=>{const b=glow('#fff3b0',14,.6);b.position.set(0,p.h+1.8,0);grp.add(b);p.beam=b;LM.later('lighthouse',()=>LM.K_lighthouse(p,grp));LM.near('lhn',LM.K_lhn,85)};
V21.build.conservatory=(p,grp)=>{LM.gC=LM.glow(p.x,4,p.z,'#ffd98a',16,.32);LM.later('conservatory',()=>LM.K_conservatory(p,grp))};
V21.build.ferry=(p,grp)=>{LM.later('dock',()=>LM.K_ferry(p,grp));LM.later('prom',()=>LM.prom());LM.near('promn',LM.promN,50,LM.promF)};

// a fault in one landmark never stops the town
LM.vt={};LM.safe=(id,old)=>{const f=V21.build[id];if(!f)return;V21.build[id]=(p,grp)=>{const v0=PB.stats().verts,t0=performance.now();try{f(p,grp);LM.vt[id]=[PB.stats().verts-v0,Math.round(performance.now()-t0)]}catch(e){console.warn('LM '+id,e);LM.err=(LM.err||[]).concat(id+': '+e.message);if(old)try{old(p,grp)}catch(_){}}}};
LM.safe('hill',null);LM.safe('needle',null);LM.safe('troll',null);

// ==== The ferry, 30 x 7 x 9, along local z; sun deck at 4.5 (Mocha) ====
LM.boat=g=>{LM.later('boat',function*(){K.seed(30);K.push(0,0,0,Math.PI/2);const Wh='#F4F1EA',Gr='#2F6B4F',Bk='#2A2A2E',L=15,PI=Math.PI;
 yield;  K.beam(Bk,-L+1.2,L-1.2,-.15,0,.8,6.7,{no:''});K.beam(Wh,-L+1.2,L-1.2,.52,0,.9,7.0,{no:'d'});for(const z of [-3.15,3.15]){K.beam(Wh,-L+1.2,L-1.2,1.5,z,1.1,.7,{no:'d'});K.beam(Gr,-L+1.0,L-1.0,2.18,z,.36,.76,{no:'d'})}
 yield;  for(const s of [-1,1]){K.box(Bk,s*(L-.6),-.15,0,1.2,.8,5.6,{e:.15});K.box(Wh,s*(L-.6),.55,0,1.2,.9,6.0,{e:.12});for(const z of [-2.95,2.95]){K.box(Wh,s*(L-.6),1.6,z,1.2,1.3,.5,{e:.08});K.box(Gr,s*(L-.55),2.18,z,1.1,.36,.56,{e:.08})}}
 yield;  for(const z of [-3.15,3.15])K.beam(Wh,-L+.2,L-.2,2.9,z,1.0,.7,{no:''});K.beam('#4A4A4E',-L+.4,L-.4,.95,0,.1,5.6,{no:''});
 yield;  K.glow('on',1.2,()=>K.beam('#F2D27A',-L+1,L-1,3.32,0,.06,4.6,{no:'u'}));K.glow('night',.7,()=>{for(let i=0;i<5;i++){const x=-9+i*4.5,c=K.pk(['#C8573E','#3F6F8A','#E3B04A','#6A8E5A','#E9E3D6']);K.box(c,x,1.35,i%2?-1.2:1.2,2.3,.55,1.15,{e:.12});K.box(K.dim(c,.9),x-.1,1.78,i%2?-1.2:1.2,1.3,.4,1.0,{e:.12});K.box('#2C3A40',x-.1,1.8,i%2?-1.2:1.2,1.32,.28,1.02,{e:.06})}});
 yield;  for(const s of [-1,1]){K.box(Wh,s*(L-.25),3.05,0,.5,.7,7.0,{e:.08})}
 yield;  K.beam(Wh,-12,12,3.42,0,.25,6.6,{no:''});for(const z of [-3.2,3.2]){K.beam(Wh,-12,12,3.62,z,.2,.18,{no:''});K.beam(Wh,-12,12,4.42,z,.18,.18,{no:''});
 yield;   for(let i=0;i<14;i++){const x=-11.3+i*(22.6/13);K.glow('night',1.25,()=>K.box('#33465A',x,4.03,z,1.3,.62,.08,{e:0}));K.box(Wh,x+.83,4.03,z,.2,.64,.14,{e:0})}}
 yield;  for(const s of [-1,1])K.box(Wh,s*12.1,4.0,0,.2,.9,6.6,{e:.04});
 yield;  {const q=K.text('M/V PUDDLEJUMPER',{font:'slab',px:22,fill:'#2F6B4F'}),h=.34;for(const s of [-1,1])K.card(q.uv,0,2.62,s*3.53,h*q.a,h,{ry:s>0?0:PI})}
 yield;  K.beam('#C9C2B4',-12.4,12.4,4.5,0,.12,6.8,{no:'d'});for(const z of [-3.3,3.3])K.sub(0,0,z,0,0,0,()=>LM.rail(-12.2,12.2,0,{y:4.56,h:.9,c:Wh,fill:0,top:0}));
 yield;  for(const s of [-1,1]){K.sub(s*12.2,0,0,PI/2,0,0,()=>LM.rail(-3.2,3.2,0,{y:4.56,h:.9,c:Wh,fill:0,top:0}));
 yield;   K.box(Wh,s*9.6,5.25,0,2.4,1.4,3.4,{e:.1});for(const z of [-1.2,-.4,.4,1.2])K.glow('night',1.1,()=>K.box('#33465A',s*10.82,5.4,z,.06,.6,.6,{e:0}));K.box('#3A3A40',s*9.6,6.0,0,2.7,.14,3.7,{e:.05});
 yield;   for(const z of [-2.4,2.4])K.bench(s*5.2,z,{y:4.56,ry:z>0?PI:0,w:1.5,t:0});
 yield;   for(const z of [-3.35,3.35]){const P=[];for(let i=0;i<=14;i++){const a=i/14*PI*2;P.push([s*6.8+Math.cos(a)*.28,5.0+Math.sin(a)*.28,z])}K.tube('#E8733A',P,.07,5)}}
 yield;  for(const z of [-1.8,1.8]){K.cyl(Wh,0,6.4,z,.55,3.8,{n:12});K.cyl(Gr,0,7.6,z,.57,.5,{n:12});K.cyl(Bk,0,8.38,z,.5,.12,{n:12})}
 yield;  K.cyl('#E9E3D6',9.6,7.4,0,.05,2.8,{n:5});K.box('#2F6B4F',9.6+.35,8.5,0,.7,.42,.02,{e:0})},g);
 // a V of foam at the bow while it moves
 LM.later('wake',()=>{K.face('vc','#F4F6F2',[[-3.2,.05,-15.2],[0,.05,-16.6],[3.2,.05,-15.2],[2.2,.05,-13.5],[0,.05,-15.6],[-2.2,.05,-13.5]].reverse());for(const s of [-1,1])K.face('vc','#E6ECEA',s>0?[[3.4,.04,13],[4.6,.04,24],[6,.04,24],[3.6,.04,15.5]].reverse():[[-3.4,.04,13],[-4.6,.04,24],[-6,.04,24],[-3.6,.04,15.5]])},g,w=>{LM.wake=w;w.traverse(m=>{if(m.isMesh)m.castShadow=false})})};

// a real window in the side ry of a hut: lit room, curtains, glass, bars, a sill
LM.hwin=(ry,x,y,w,h,z,c,u,m=2)=>K.sub(0,0,0,ry,0,0,()=>{if(m!==1)LM.pane(0,x,y,w,h,z-.12,'night',u||'2B',c);if(!m)return;LM.pane(1,x,y,w,h,z-.12,'night',u||'2B',c);K.reveal(x-w/2,x+w/2,y,y+h,z,.12,K.dim(c,.8));for(const [q,k,a,b] of [[y-.05,.1,w+.3,.2],[y+h+.05,.1,w+.24,.1]])LM.bx(c,x,q,z+b/2-.03,a,k,b,'flrud');for(const s of [-1,1])LM.bx(c,x+s*(w/2+.05),y+h/2,z+.02,.1,h,.08,'flr')});
// ==== Ferry Dock ====
V21.drop(V21.pier,'ferry');V21.pier.push([-89,-61,41,51,0,'ferry']);
{const H=LM.HUT;V21.seg.push([H[0]-2,H[1]-1.6,H[0]+2,H[1]-1.6],[H[0]+2,H[1]-1.6,H[0]+2,H[1]+1.6],[H[0]+2,H[1]+1.6,H[0]-2,H[1]+1.6],[H[0]-2,H[1]+1.6,H[0]-2,H[1]-1.6]);
 for(const z of [41.6,50.4])V21.circ.push([-87.6,z,.55,'lmgantry']);V21.circ.push([-80,43,1.3,'lmcar'],[-80,49,1.3,'lmcar']);
 V21.arrive.ferry={you:[-60.9,46.1],cam:[-52.9,2.6,46.35],look:[-92,3.6,45.2],snd:'ferry'}}
LM.mid=(x,z,X,Z,a,b,h)=>{const c=camera.position;if(Math.abs(x-X)>14||Math.abs(z-Z)>14||Math.abs(x-X)<a&&Math.abs(z-Z)<b)return false;const dx=x-c.x||1e-3,dz=z-c.z||1e-3,s=a/Math.abs(dx),t=b/Math.abs(dz),u=(X-c.x)/dx,v=(Z-c.z)/dz,o=Math.min(1,u+s,v+t);return Math.max(0,u-s,v-t)<o&&c.y+(1.4-c.y)*o<h};
for(const z of [43,49])V21.peel.push({id:'lmcar'+z,x:-80,z,hw:1.95,hd:1.1,y0:.63,y1:2.2,op:.16,want:(x,y,Z)=>LM.mid(x,Z,-80,z,1.8,.95,2.2)});
LM.camDock=()=>{const H=LM.HUT;flBox(H[0],H[1],0,2.05,1.65,0,4.3);for(const z of [41.6,50.4])flBox(-87.6,z,0,.6,.6,0,8.4)};
LM.K_ferry=function*(p,grp){K.job='landmarks';K.at(null).seed(46);const PI=Math.PI,G='#2F6B4F';
 yield; LM.later('dockdeck',function*(){K.at(null).seed(47);K.face('vc','#2A211C',[[-89,.45,41],[-61,.45,41],[-61,.45,51],[-89,.45,51]].reverse());yield*LM.deck(-89,-61,41,51,.6)});
 yield; for(const z of [41.2,50.8])K.beam('#5E4735',-89,-61,.42,z,.3,.24);
 yield; for(let x=-87;x<=-63;x+=4.8)for(const z of [40.7,51.3])for(let k=0;k<3;k++)(k===1?K.pile(x,z+(z>46?.3:-.3),-1.6,1.25,.17,{}):LM.pile(x+(k-1)*.36,z,-1.6,.9,.17));
 yield; for(const z of [43.6,46,48.4])for(let x=-86;x<-66;x+=2.4)K.box('#EDE6D2',x,.61,z,1.2,.01,.12,{e:0,no:'d'});{const q=K.text('1  2  3',{font:'slab',px:22,fill:'#EDE6D2'});K.card(q.uv,-66.5,.62,46,1.4*q.a*.5,.7,{rx:-PI/2,ry:-PI/2})}
 yield; for(const z of [41.6,50.4]){for(const dx of [-.45,.45])for(const dz of [-.45,.45])K.box(G,-87.6+dx,4.2,z+dz,.18,8.4,.18,{e:.02});for(let y=1.2;y<8.4;y+=1.4){K.box(G,-87.6,y,z-.45,.9,.1,.1,{e:0});K.box(G,-87.6,y,z+.45,.9,.1,.1,{e:0});K.box(G,-87.6-.45,y,z,.1,.1,.9,{e:0});K.box(G,-87.6+.45,y,z,.1,.1,.9,{e:0})}K.box(G,-87.6,8.5,z,1.2,.3,1.2,{e:.04})}
 yield; K.beam(G,-88.2,-87.0,8.2,46,.5,9.6,{no:''});for(const z of [42.5,49.5]){K.tube('#3A3A3A',[[-87.6,8.0,z],[-89.6,1.6,z]],.03,4)}
 yield; K.sub(-90.2,0,46,0,0,-.08,()=>{K.box('#6E6A62',0,1.15,0,2.6,.22,6.6,{e:.04});for(const z of [-3.2,3.2])K.box(G,0,1.6,z,2.6,.7,.12,{e:.02})});
 yield; for(const [z,c] of [[43,'#C8573E'],[49,'#3F6F8A']])K.sub(-80,.6,z,PI/2,0,0,()=>{K.box(c,0,.45,0,1.7,.6,3.4,{e:.25});K.box(K.dim(c,.92),0,.95,-.2,1.5,.5,1.9,{e:.2});K.box('#2C3A40',0,.98,-.2,1.52,.34,1.92,{e:.1});for(const [x,zz] of [[-.8,1.1],[.8,1.1],[-.8,-1.1],[.8,-1.1]])K.cyl('#222226',x,.28,zz,.28,.2,{rz:PI/2,n:10})});
 yield; {const [hx,hz]=LM.HUT;K.push(hx,.6,hz);const hc='#CDBE9F',W=(a,z,r,H)=>K.wall(-a,a,0,a<2?2.95:2.85,z,r,'board',hc,H),g='#2F6B4F';W(2,1.6,0,[[.4,1.6,1,2.1]]);W(2,1.6,PI,[[-1.1,1.1,1,2.1]]);W(1.6,2,PI/2,[[-.75,.75,1.05,2.15]]);W(1.6,2,-PI/2,[[-.6,.6,1,2.1]]);
   yield;LM.hwin(0,1,1,1.2,1.1,1.6,g);LM.hwin(PI,0,1,2.2,1.1,1.6,g,'3A');yield;LM.hwin(PI/2,0,1.05,1.5,1.1,2,g,'2C');LM.hwin(-PI/2,0,1,1.2,1.1,2,g);K.box('#8A5F3C',2.17,1.0,0,.42,.08,1.9,{e:.02});for(const s of [-1,1])K.box('#5E4735',2.1,.86,s*.7,.22,.2,.07,{e:0});
   yield;K.box(g,-.9,1.05,1.62,1.0,2.1,.08,{e:.02});K.box('#F2E2B8',-.9,1.5,1.67,.5,.6,.02,{e:0});K.box(g,-.9,1.5,1.68,.05,.6,.03,{e:0});K.cyl('#C2914A',-.55,1.0,1.7,.05,.06,{rx:PI/2,n:6});K.roof('gable',4,3.2,1.25,{y:2.95,over:.75,c:g,sag:.03,wall:['board',hc]});yield;{const q=K.text('FERRY',{font:'slab',px:28,fill:'#F4EAD8',sp:3});K.card(q.uv,0,3.58,.95,2.2,2.2/q.a,{rx:-1.07})}
   yield;{const q=K.text('NEXT SAILING',{font:'slab',px:22,fill:'#F4EAD8'});K.box('#22302C',2.75,1.9,0,.08,1.0,1.5,{e:.02});K.card(q.uv,2.8,2.15,0,1.3,1.3/q.a,{ry:PI/2});const r=K.text('on the hour and the half',{font:'hand',px:22,fill:'#E9B949'});K.card(r.uv,2.8,1.75,0,1.3,1.3/r.a,{ry:PI/2});K.box('#2E2A2C',2.75,.7,0,.08,1.4,.08,{e:0})}K.at(null)}};

// ==== the promenade ====
LM.promZ=z=>(z>-22.5&&z<-5.5)||[-80,-40.6,-25,14,46].some(q=>Math.abs(z-q)<3);
LM.benchZ=[-96,-66,-55,-45,-2.5,1,24,31,37];
LM.seats1=()=>{for(const z of LM.benchZ)seatAdd('promenade',-59.6,z,-Math.PI/2,'water',{h:.52});
 const nd=byId.needle;for(const sx of [-1,1]){const q=toWorld(nd,sx*2.9,3.6),ry=Math.atan2(sx*2.9,3.6);seatAdd('needle',q.x,q.z,ry,'sky',{tag:'deck',y0:nd.deckY+1.3,h:.52,b:0})}
 const a=Math.atan2(47,38);for(const [x,z] of [[-43.4,-108.8],[-41.7,-113.9]])seatAdd('hill',x,z,a,'sky',{y0:LM.hill.H,h:.52});
 {const t=byId.troll,q=toWorld(t,-3.8,3.3);seatAdd('troll',q.x,q.z,t.ry,'park',{h:1.12,tag:'hand'})}};
{const zs=[];let a=-96.5;for(const [b0,b1] of [[-81.8,-78.2],[-41.8,-39.4],[-26.8,-23.2],[-22.5,-5.5],[8.8,19.2],[44.2,47.8]]){zs.push([a,b0]);a=b1}zs.push([a,67.4]);LM.railZ=zs.filter(([a,b])=>b-a>.5);for(const [a,b] of LM.railZ)V21.seg.push([-60.45,a,-60.45,b]);
 V21.at.promenade=LM.benchZ.map(z=>[-59.6,z])}
LM.promN=function*(){K.at(null).seed(56);const PI=Math.PI; yield; for(const [z0,z1] of LM.railZ)K.sub(-60.45,0,0,PI/2,0,0,()=>LM.rail(-z1,-z0,0,{y:.5,h:.95,c:'#3F5F52',gap:z0===-5.5?7:-1}));// the market's green; no post before the one who stands at the market corner
 yield; for(const z of LM.benchZ)K.bench(-59.6,z,{ry:-PI/2,t:[-66,1,31].includes(z)?undefined:0});};
// the same from afar: plain bars
LM.promF=function*(){K.at(null).seed(56);const B=LM.bx,x=-60.45;for(const [a,b] of LM.railZ){const n=Math.ceil((b-a)/2.6),l=(b-a)/n,k=Math.max(1,Math.round((b-a)/1.8));for(let i=0;i<n;i++){const z=a+(i+.5)*l;B('#8A5F3C',x,1.485,z,.17,.07,l,'lru');for(const y of [.785,1.09])B('#3F5F52',x,y,z,.045,.045,l,'lru')}for(let i=0;i<=k;i++)B('#3F5F52',x,.975,a+(b-a)*i/k,.07,.95,.07,'lrf');yield}
 for(const z of LM.benchZ){B('#9A6A42',-59.6,.48,z,.52,.06,1.7,'lru');B('#9A6A42',-59.29,.83,z,.05,.42,1.7,'lru');for(const s of [-.7,.7])B('#2B4A40',-59.5,.25,z+s,.5,.46,.05,'fb')}};
LM.prom=function*(){K.job='landmarks';K.at(null).seed(57);const PI=Math.PI;
 yield; const things=['scope','pots','grass','ring','book','chips'];let k=0;for(let z=-100;z<64;z+=12){if(LM.promZ(z)||LM.benchZ.some(b=>Math.abs(b-z)<2.2)||(z>-90&&z<-70)){continue}const t=things[k++%things.length],x=-59.4;
 yield;  if(t==='scope'){K.box('#A59B8D',x,.07+.12,z,.8,.14,.6,{e:.03});K.scope(x,z,{y:.26,ry:-PI/2})}
  else if(t==='pots'){for(let i=0;i<3;i++){const y=.12+(i===2?.62:0),zz=z+(i===2?.35:i*.7);K.box('#3E5E6A',x+.1,y+.3,zz,.7,.6,.6,{e:.04});for(let j=0;j<3;j++)K.box('#C9B17A',x+.1,y+.12+j*.18,zz,.72,.03,.62,{e:0})}K.tube('#CDB78C',LM.ring(x-.6,.18,.35,12).map(([a,b])=>[a,.16,z+1.2+b-.18]),.05,4)}
  else if(t==='grass'){K.box('#6E4A30',x,.4,z,.9,.56,1.6,{e:.04});for(let i=0;i<6;i++)K.tuft(x+K.rr(-.25,.25),.68,z-.6+i*.24,.55,SEASON_KEY==='fall'?'#B8A060':'#7E9A60',12)}
  else if(t==='ring'){K.box('#5E4735',x,.95,z,.14,1.7,.14,{e:.02});K.tube('#E8733A',LM.ring(0,1.3,.34,14).map(([a,b])=>[x-.1,b,z+a]),.08,6);K.box('#F4EAD8',x-.1,1.3,z+.34,.03,.12,.14,{e:0})}
  else if(t==='book'){K.cyl('#C8372B',x,.75,z,.45,1.1,{n:12});K.cyl('#F4EAD8',x,.75,z,.47,.16,{n:12});K.box('#5E4735',x,1.55,z,.9,.7,.7,{e:.04});K.glow('night',.8,()=>K.box('#F2E2B8',x-.36,1.55,z,.02,.5,.55,{e:0}));K.sub(x,0,z,0,0,0,()=>K.roof('gable',1.1,.9,.35,{y:1.9,c:'#2F4F4A',over:.05}))}
  else if(t==='chips'){K.box('#E9E3D6',x+.3,.65,z,1.2,1.1,1.8,{e:.05});K.box('#C8372B',x+.3,1.32,z,1.3,.22,1.9,{e:.04});K.box('#2F6B4F',x+.3,2.3,z,1.6,.08,2.2,{e:.02});for(const zz of [-.9,.9])K.box('#2E2A2C',x+.3,1.75,z+zz,.06,.9,.06,{e:0});{const q=K.text('chips',{font:'hand',px:22,fill:'#F4EAD8'});K.card(q.uv,x-.32,1.32,z,.8,.8/q.a,{ry:-PI/2})}
 yield;   K.sph('#F4F1EA',x+.4,2.42,z+.5,.16,{sx:1.4,n:8,m:5});K.box('#9AA3AB',x+.4,2.46,z+.32,.1,.04,.3,{e:0})}
 yield;  V21.circ.push([x,z,.6,'lmprom'])}
 // Gus's houseboat: cedar shingles, a curved roof
 yield; {K.push(-78,0,-40.6);K.beam('#2F5F6F',-4.6,4.6,.12,0,1.1,3.8,{no:''});K.beam('#E9E0CC',-4.7,4.7,.72,0,.14,3.9,{no:''});K.wall(-2.4,2.6,.8,3.1,1.4,0,'shingle','#B07A50',[[-1.6,-.6,1.7,2.6],[.4,1.4,1.7,2.6]]);K.wall(-2.6,2.4,.8,3.1,1.4,PI,'shingle','#B07A50',[[-1.0,0,1.7,2.6]]);K.wall(-1.4,1.4,.8,3.1,2.6,PI/2,'shingle','#B07A50',[[-.5,.5,.8,2.7]]);K.wall(-1.4,1.4,.8,3.1,2.4,-PI/2,'shingle','#B07A50',[[-.5,.5,1.7,2.6]]);
   yield;K.glow('night',1,()=>K.box('#F2D9A0',.1,2.1,0,4.6,1.0,2.6,{no:'',e:0}));for(const x of [-1.1,.9])K.sub(x,2.15,1.41,0,0,0,()=>K.face('glas','#ffffff',[[-.5,-.45,0],[.5,-.45,0],[.5,.45,0],[-.5,.45,0]]));
   yield;for(let i=0;i<=10;i++){const a=i/10*PI,dy=.75*Math.cos(a),dz=-1.65*Math.sin(a);K.box('#4F5E6A',0,3.1+Math.sin(a)*.75,Math.cos(a)*1.65,6.0,.12,.56,{rx:Math.atan2(-dy,dz),e:.02})}
   yield;K.box('#5E4735',3.8,.86,0,1.6,.06,3.4,{e:0});K.sub(3.8,0,0,PI/2,0,0,()=>LM.rail(-1.6,1.6,.75,{y:.86,h:.8,c:'#5E4735',fill:0}));K.chair&&K.chair(3.6,-.9,{y:.86,ry:-PI/2});K.cyl('#3A3A3A',-1.6,3.9,-.6,.1,1.8,{n:6});for(const f of [[-3.6,1.2],[-3.6,-1.2]])K.planter(f[0],.8,f[1],.8,{});
   for(let x=-3;x<=3;x+=3)LM.pile(x,1.95,-1.5,1.4,.15);K.at(null)}
 yield; V21.pier.push([-74,-61,-41.6,-39.6,0,'lmhb']);K.face('vc','#2A211C',[[-74,.5,-41.6],[-61,.5,-41.6],[-61,.5,-39.6],[-74,.5,-39.6]].reverse());yield*LM.deck(-74,-61,-41.6,-39.6,.6);for(let x=-72;x<-61;x+=3)for(const z of [-41.75,-39.45])LM.pile(x,z,-1.4,1.3,.12);
 yield; for(const z of [-41.7,-39.5])K.sub(0,0,z,0,0,0,()=>LM.rail(-73.8,-61.2,0,{y:.6,h:.9,c:'#5E4735',fill:0}))};
LM.safe('ferry',null);

// ==== Waterfront Wheel: plane turned LM.WT, the cabins one moving mesh ====
V21.arrive.wheel={you:[-57.4,14],cam:[-48.8,2.8,14],look:[-84,13,14],snd:'chime1'};V21.arrive.cemetery={you:[11.5,83],cam:[11.5,2.5,75.5],look:[11.5,3.4,92],top:6.6,snd:'chime'};
LM.WT=.61;V21.circ.push([-75.2,14,.9,'lmbooth']);{const w=byId.wheel,c=Math.cos(LM.WT||.61),sn=Math.sin(LM.WT||.61);for(const s of [-1,1])for(const f of [-1,1]){const lx=s*1.6*c+f*6.2*sn,lz=-s*1.6*sn+f*6.2*c,q=toWorld(w,lx,lz);V21.circ.push([q.x,q.z,.45,'lmleg'])}}
V21.build.wheel=(p,grp)=>{K.job='landmarks';const PI=Math.PI,R0=13,cy=16,Wc='#F4F1EA';p.R0=R0;
 LM.later('wheel',function*(){K.at(null).seed(14);K.face('vc','#2A211C',[[-99,.45,9],[-69,.45,9],[-69,.45,19],[-99,.45,19]].reverse());yield*LM.deck(-99,-69,9,19,.6);for(let x=-97;x<=-71;x+=4.4)for(const z of [8.7,19.3])LM.pile(x,z,-1.6,1.2,.16);
 yield; for(const z of [9.1,18.9])K.sub(0,0,z,0,0,0,()=>LM.rail(-98.6,-70,0,{y:.6,h:.95,c:'#2E3A44',fill:0}));K.sub(-98.9,0,0,PI/2,0,0,()=>LM.rail(-18.8,-9.2,0,{y:.6,h:.95,c:'#2E3A44',fill:0}));
 yield; K.sub(-75.2,.6,14,PI/2,0,0,()=>{const F=(i,f)=>K.sub(0,0,0,i*PI/4,0,0,f),z=.99,g='#2F5A4E';for(let i=0;i<8;i++)F(i,()=>{const c=i%2?'#F0E2C6':'#B8372B',n=i<2||i>6,B=(y,h)=>{for(let k=0;k<2;k++)LM.bx(k?c:i%2?'#B8372B':'#F0E2C6',(k-.5)*.415,y+h/2,z-.05,.42,h,.1,'f')};
   if(n){B(0,1.02);LM.bx(g,0,2.12,z-.05,.84,.2,.12,'f');LM.pane(0,0,1.1,.74,.94,z-.12,'on','2D',g);LM.pane(1,0,1.1,.74,.94,z-.12,'on','2D',g);K.box('#8A5F3C',0,1.06,z+.1,.98,.07,.42,{e:.02})}
   else if(i===4){K.box(g,0,1.08,z-.05,.82,2.16,.1,{no:'b',e:.02});K.box('#8FB0B4',0,1.55,z+.005,.44,.6,.02,{e:0});K.box(g,0,1.55,z+.015,.05,.6,.02,{e:0});K.cyl('#C2914A',.28,1.0,z+.04,.045,.07,{rx:PI/2,n:6});K.box('#ADA596',0,.05,z+.24,.9,.1,.44,{no:'d',e:.02})}else B(0,2.2);LM.bx(g,0,.07,z,.86,.14,.06,'fu');for(let k=0;k<2;k++)LM.bx(k?'#F0E2C6':'#B8372B',(k-.5)*.49,2.08,z+.18,.49,.22,.04,'fbd')});
  K.lathe('#B8372B',0,2.2,0,[[1.3,-.04],[1.3,.06],[1.02,.32],[.34,.8],[0,1]],8,{ry:PI/8});K.sph('#E9B949',0,3.28,0,.12,{n:6,m:4})});
 yield; for(const z of [11.2,16.8])for(let x=-78;x<=-72;x+=2){K.cyl('#C2914A',x,1.05,z,.05,.9,{n:6});if(x<-72)K.tube('#B8442E',[[x,1.4,z],[x+1,1.25,z],[x+2,1.4,z]],.035,4)}
 yield; K.sub(-71.2,.6,14,PI/2,0,0,()=>{const P=[];for(let i=0;i<=16;i++){const a=i/16*PI;P.push([-Math.cos(a)*2.4,3.0+Math.sin(a)*1.1,0])}for(const s of [-1,1])K.cyl('#2E3A44',s*2.4,1.5,0,.09,3.0,{n:6});K.tube('#2E3A44',P,.08,5);K.bulbs(P.filter((_,i)=>i%2===0).map(q=>[q[0],q[1]-.12,q[2]+.08]),{k:1.6});
  K.sign('tube','WATERFRONT WHEEL',0,3.55,.06,.32,{w:4.2,c:'#F6E7C2',bg:0,slot:'night',px:20})});
 yield; K.at(p).seed(15);K.sub(0,0,0,LM.WT,0,0,()=>{for(const s of [-1,1])for(const f of [-1,1])K.tube('#D8D3CA',[[s*1.6,.6,f*6.2],[s*1.15,cy*.5,f*3.1],[s*.75,cy,0]],[.32,.26,.22],8);for(const s of [-1,1]){K.tube('#C9C2B4',[[s*1.25,6,-4.7],[s*1.25,6,4.7]],.14,6);K.cyl('#B9B2A5',s*.9,cy,0,.55,.5,{rz:PI/2,n:12})}K.cyl('#C9C2B4',0,cy,0,.18,2.3,{rz:PI/2,n:8})});
 });
 const sw=new THREE.Group();sw.rotation.y=LM.WT;grp.add(sw);const wg=new THREE.Group();wg.position.set(0,cy,0);sw.add(wg);
 LM.later('wheelrot',function*(){K.seed(16);const ring=(x,r)=>{const P=[];for(let i=0;i<=48;i++){const a=i/48*PI*2;P.push([x,Math.sin(a)*r,Math.cos(a)*r])}return P};for(const x of [-.55,.55]){K.tube(Wc,ring(x,R0),.2,6);K.tube('#E2DCCF',ring(x,R0-1.1),.1,5)}
 yield;  for(let i=0;i<24;i++){const a=i/24*PI*2,sa=Math.sin(a),ca=Math.cos(a);K.tube(Wc,[[-.55,sa*R0,ca*R0],[.55,sa*R0,ca*R0]],.09,4);for(const x of [-.55,.55])K.tube('#E8E3D8',[[x*.6,sa*.8,ca*.8],[x,sa*(R0-1.1),ca*(R0-1.1)],[x,sa*R0,ca*R0]],.06,4);
 yield;   const b=(i+.5)/24*PI*2;K.tube('#D9D2C3',[[-.55,Math.sin(a)*(R0-1.1),Math.cos(a)*(R0-1.1)],[-.55,Math.sin(b)*R0,Math.cos(b)*R0]],.045,4);K.tube('#D9D2C3',[[.55,Math.sin(a)*(R0-1.1),Math.cos(a)*(R0-1.1)],[.55,Math.sin(b)*R0,Math.cos(b)*R0]],.045,4)}
 yield;  K.glow('night',2.4,()=>{for(let i=0;i<48;i++){const a=(i+.25)/48*PI*2;for(const x of [-.66,.66])K.box(i%6===0?'#FFD27A':'#FFF2D8',x,Math.sin(a)*R0,Math.cos(a)*R0,.2,.2,.2,{e:0,j:0})}});yield;K.glow('night',2.4,()=>{for(let i=0;i<24;i++){const a=i/24*PI*2;for(let k=1;k<=3;k++){const r=k*(R0-1.1)/4;K.box('#FFE9B8',.62,Math.sin(a)*r,Math.cos(a)*r,.14,.14,.14,{e:0,j:0})}}});
 yield;  K.cyl('#E9E3D6',0,0,0,.95,1.5,{rz:PI/2,n:16});K.glow('night',2.6,()=>K.plate('#FFD27A',.8,0,0,Array.from({length:10},(_,i)=>{const a=i/10*PI*2,r=i%2?.32:.78;return[Math.cos(a)*r,Math.sin(a)*r]}),.06,{ry:PI/2}));K.plate('#E9B949',-.8,0,0,Array.from({length:10},(_,i)=>{const a=i/10*PI*2,r=i%2?.32:.78;return[Math.cos(a)*r,Math.sin(a)*r]}),.06,{ry:PI/2})},wg);
 // 24 cabins: empty groups that turn
 const gond=[];for(let i=0;i<24;i++){const a=i/24*PI*2,g=new THREE.Group();g.userData.a=a;g.position.set(.6,Math.sin(a)*R0,Math.cos(a)*R0);wg.add(g);gond.push(g)}
 const cab=K.part(()=>{K.box('#F4F1EA',0,-1.0,0,1.5,1.55,1.5,{e:.32});K.box('#2C4A66',0,-.95,0,1.56,.8,1.56,{e:.18});K.box('#F4F1EA',0,-.18,0,.5,.18,.5,{e:.05});K.tube('#B9B2A5',[[0,-.1,0],[0,.1,0]],.06,4)});
 const red=K.part(()=>{K.box('#C8372B',0,-1.0,0,1.5,1.55,1.5,{e:.32});K.box('#2C4A66',0,-.95,0,1.56,.8,1.56,{e:.18});K.box('#C8372B',0,-.18,0,.5,.18,.5,{e:.05});K.tube('#B9B2A5',[[0,-.1,0],[0,.1,0]],.06,4)});
 LM.cabs={cab,red,gond,sw,wg};p.wheel=wg;p.gond=gond;
 {const flat=G=>{const P=[],N=[],C=[],I=[];G.updateMatrixWorld(true);G.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,o=P.length/3,a=g.attributes;for(let k=0;k<a.position.count;k++){P.push(a.position.getX(k),a.position.getY(k),a.position.getZ(k));N.push(a.normal.getX(k),a.normal.getY(k),a.normal.getZ(k));C.push(a.color.getX(k),a.color.getY(k),a.color.getZ(k))}const ix=g.index;if(ix)for(let k=0;k<ix.count;k++)I.push(o+ix.getX(k));else for(let k=0;k<a.position.count;k++)I.push(o+k)});return{P,N,C,I}};
  const A=flat(cab),B=flat(red),n=A.P.length/3,P=new Float32Array(n*3*24),N=new Float32Array(n*3*24),C=new Float32Array(n*3*24),I=[];if(B.P.length!==A.P.length)throw new Error('cabin shapes differ');
  for(let i=0;i<24;i++){const g=i===7?B:A;N.set(g.N,i*n*3);C.set(g.C,i*n*3);for(const k of g.I)I.push(k+i*n)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(C,3));geo.setIndex(I);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,cy,0),R0+3);
  const m=new THREE.Mesh(geo,cab.children[0].material);m.castShadow=true;m.receiveShadow=true;m.userData.keep=1;m.name='lmcabs';sw.add(m);LM.cabs.m=m;LM.cabs.T=new Float32Array(A.P);LM.cabs.n=n;LM.cabs.e=-1}
 LM.cabTick=()=>{const L=LM.cabs;if(!L||!L.m)return;const r=L.wg.rotation.x;if(r===L.e)return;L.e=r;const c=Math.cos(r),s=Math.sin(r),P=L.m.geometry.attributes.position.array,T=L.T,n=L.n;for(let i=0;i<24;i++){const g=L.gond[i],gy=g.position.y,gz=g.position.z,x=g.position.x,y=gy*c-gz*s+cy,z=gy*s+gz*c,o=i*n*3;for(let k=0;k<n*3;k+=3){P[o+k]=T[k]+x;P[o+k+1]=T[k+1]+y;P[o+k+2]=T[k+2]+z}}L.m.geometry.attributes.position.needsUpdate=true};LM.cabTick()};
LM.safe('wheel',null);

// ==== Point Lighthouse ====
V21.arrive.lighthouse={you:[-57.5,-93],cam:[-55,2.6,-82],look:[-64,13,-104],snd:'foghorn'};V21.treeNo.push([-53,-101,5.5],[-52,-88,4.5]);
V21.drop(V21.circ,'lighthouse');V21.circ.push([-64,-104,3.35,'lighthouse']);V21.pier.push([-72,-61,-113,-95,0,'lmpoint'],[-77,-72,-109,-101,0,'lmpoint2']);
V21.seg.push([-66.8,-98.2,-61.4,-98.2],[-61.4,-98.2,-61.4,-93.4],[-61.4,-93.4,-66.8,-93.4],[-66.8,-93.4,-66.8,-98.2]);
LM.camLight=(p,F)=>{flBox(F.x,F.z,0,2.6,2.6,0,20,p);flBox(F.x,F.z,.785,2.6,2.6,0,20,p);flBox(F.x,F.z,0,1.55,1.55,20.1,25,p);flBox(-64.1,-95.8,0,2.75,2.45,0,4.6,p)};
LM.K_lighthouse=function*(p,grp){K.job='landmarks';K.at(null).seed(20);const PI=Math.PI,X=p.x,Z=p.z,H=p.h,W='#FBF7EE',Rd='#B5382E';
 yield; {const out=[[-76,-114],[-70,-116],[-62,-115.5],[-60.6,-110],[-60.6,-95],[-66,-92],[-73,-94.5],[-77.5,-101],[-78,-108]];const cx=-68.5,cz=-104;
 yield;  for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length],a2=[cx+(a[0]-cx)*1.12,cz+(a[1]-cz)*1.12],b2=[cx+(b[0]-cx)*1.12,cz+(b[1]-cz)*1.12];K.face('vc',K.jit('#D8C8A4',.04),[[cx,.58,cz],[a[0],.56,a[1]],[b[0],.56,b[1]]].reverse());K.face('vc',K.jit('#BFAE8C',.05),[[a[0],.56,a[1]],[a2[0],-.4,a2[1]],[b2[0],-.4,b2[1]],[b[0],.56,b[1]]].reverse());
 yield;   for(let k=0;k<2;k++){const t=K.rr(0,1),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;K.sph(K.jit('#8D8A86',.1),x,.35,z,K.rr(.4,.75),{sy:.6,n:6,m:3})}}
 yield;  for(let i=0;i<12;i++){const a=i*2.3,r=4.5+((i*.37)%1)*4,x=cx+Math.cos(a)*r*1.1,z=cz+Math.sin(a)*r;if(Math.hypot(x-X,z-Z)<4.6||(x>-67&&z>-99.5))continue;K.cyl(K.jit('#CBBFA8',.06),x,.72,z,K.rr(.16,.28),K.rr(2.2,4),{rz:PI/2,ry:a*1.7,n:7})}
}
 yield; const rT=y=>3.2-.8*(y/H);// the tower takes no shadow: where the sun only grazes it, its own shadow drew fine stripes
 LM.later('lhtower',()=>{K.lathe(W,X,0,Z,[[3.25,.5],[3.2,1],[rT(H*.5),H*.5],[rT(H),H-.02],[0,H]],8,{ry:PI/8});
for(const [y0,y1] of [[6.2,8.0],[12.6,14.4]])K.lathe(Rd,X,0,Z,[[rT(y0)+.06,y0],[rT(y1)+.06,y1]],8,{ry:PI/8});},null,g=>g.traverse(o=>{o.receiveShadow=false}));
 yield; K.lathe('#B9AFA0',X,0,Z,[[3.45,0],[3.45,.62],[3.25,.62]],8,{ry:PI/8});
 yield; for(let k=0;k<4;k++){const a=PI/2+k*PI/2+PI/8*0,y=3.6+k*4.1,r=rT(y)+.02,x=X+Math.cos(a)*r,z=Z+Math.sin(a)*r;K.sub(x,y,z,-a+PI/2,0,0,()=>{K.box('#2E3A44',0,0,0,.55,.85,.08,{e:0});K.box(W,0,-.5,.06,.75,.1,.16,{e:.02});K.box(W,0,.48,.04,.7,.1,.1,{e:.02})})}
 yield; K.sub(X+3.18,.62,Z,PI/2,0,0,()=>{K.box('#2F6B4F',0,1.15,.04,1.2,2.3,.1,{e:.03});K.box(W,0,2.42,.08,1.5,.2,.2,{e:.03});K.cyl('#C2914A',.42,1.1,.12,.05,.04,{rx:PI/2,n:6});K.steps(0,.12,1.6,2,{rise:.2,run:.3,c:'#B9AFA0',y:-.6})});
 yield; K.cyl('#E9E3D6',X,H-.1,Z,3.7,.22,{n:16});
 yield; K.cyl('#E9E3D6',X,H+.35,Z,1.75,.5,{n:8});for(let k=0;k<8;k++){const a=k/8*PI*2;K.box(Rd,X+Math.cos(a)*1.55,H+1.85,Z+Math.sin(a)*1.55,.1,2.4,.1,{e:0})}
 yield; K.glow('night',1.6,()=>{for(let k=0;k<5;k++)K.cyl(k%2?'#FFF2C8':'#FFE08A',X,H+1.0+k*.36,Z,.75-.08*Math.abs(k-2),.3,{n:12});K.cyl('#B9D6D2',X,H+1.85,Z,1.5,2.4,{n:8,open:1})});
 yield; K.lathe(Rd,X,H+3.05,Z,[[1.85,0],[1.7,.15],[.9,1.1],[.25,1.5],[.25,1.7],[0,1.85]],8);K.sph('#2E2A2C',X,H+5.0,Z,.18,{n:6,m:4});K.cyl('#2E2A2C',X,H+5.5,Z,.035,1.0,{n:4});
 yield; 
 yield; K.sub(-64.1,.56,-95.8,0,0,0,()=>{const g='#2F6B4F',w=(a,z,r,H)=>K.wall(-a,a,0,a<2.5?3:2.9,z,r,'board',W,H);w(2.7,2.4,0,[[-1.9,-.9,.95,2.15]]);w(2.7,2.4,PI,[[-.6,.6,.95,2.15]]);w(2.4,2.7,PI/2,[[-.6,.6,.95,2.15]]);w(2.4,2.7,-PI/2,[[-.6,.6,.95,2.15]]);
  for(const q of [[0,-1.4,1,2.4],[PI,0,1.2,2.4,'3A'],[PI/2,0,1.2,2.7,'2C'],[-PI/2,0,1.2,2.7]])LM.hwin(q[0],q[1],.95,q[2],1.2,q[3],g,q[4],0);
  K.box(g,1.1,1.1,2.44,1.0,2.2,.08,{e:.02});K.box('#F2E2B8',1.1,1.6,2.49,.5,.6,.02,{e:0});K.box(g,1.1,1.6,2.5,.05,.6,.03,{e:0});K.cyl('#C2914A',1.46,1.05,2.52,.05,.06,{rx:PI/2,n:6});
  K.roof('gable',5.4,4.8,1.9,{y:3.0,c:Rd,pipe:1,wall:['board',W],sag:.03});})};
// its small things: tide pools, grass, the gallery's rail, the vane, window frames, bench and bell
LM.K_lhn=function*(){K.at(null).seed(21);const PI=Math.PI,{x:X,z:Z,h:H}=byId.lighthouse,g='#2F6B4F';
 for(const [x,z,r] of [[-72.5,-109],[-71,-111.6],[-74.5,-105.5]]){K.cyl('#3E6E78',x,.565,z,1,.02,{n:12,e:0});K.cyl('#5E8E96',x,.57,z,.9,.01,{n:12,e:0});for(let k=0;k<3;k++)K.plate(K.pk(['#E07A3A','#8E4A8A','#D9536B']),x+K.rr(-.5,.5),.585,z+K.rr(-.5,.5),Array.from({length:10},(_,i)=>{const a=i/10*PI*2,q=i%2?.06:.15;return[Math.cos(a)*q,Math.sin(a)*q]}),.02,{rx:-PI/2})}
 yield;  for(let k=0;k<14;k++){const x=K.rr(-76,-62),z=K.rr(-113,-96);if(Math.hypot(x-X,z-Z)<4)continue;K.tuft(x,.56,z,K.rr(.35,.55),SEASON_KEY==='fall'?'#B8A060':'#9AA862',10)}
 yield;  K.sub(-71,.62,-97,.4,0,.08,()=>{K.lathe('#3F6F8A',0,0,0,[[0,0],[.55,.05],[.7,.35],[.75,.42]],10,{rz:0});K.box('#E9E3D6',0,.35,0,.12,.06,1.2,{e:0})})
 yield; for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;K.tube('#D9D2C3',[[X+Math.cos(a)*2.45,H-1.3,Z+Math.sin(a)*2.45],[X+Math.cos(a)*3.5,H-.2,Z+Math.sin(a)*3.5]],.08,4)}
 yield; {const P=[];for(let k=0;k<=32;k++){const a=k/32*PI*2;P.push([X+Math.cos(a)*3.6,H+1.0,Z+Math.sin(a)*3.6])}K.tube('#2E2A2C',P,.04,4);const Q=P.map(q=>[q[0],H+.5,q[2]]);K.tube('#2E2A2C',Q,.025,4);for(let k=0;k<16;k++){const a=k/16*PI*2;K.cyl('#2E2A2C',X+Math.cos(a)*3.6,H+.5,Z+Math.sin(a)*3.6,.03,1.0,{n:4})}}
 yield; K.sub(X,H+6.0,Z,.6,0,0,()=>{K.tube('#2E2A2C',[[-.5,0,0],[.1,.05,0],[.5,.3,0],[.62,.55,0]],[.06,.09,.05,.03],5);K.tube('#2E2A2C',[[-.1,.02,0],[.1,-.35,0]],.02,3);K.plate('#2E2A2C',-.6,0,0,[[0,0],[.4,.12],[.4,-.1]],.02,{})});
 yield; K.sub(-64.1,.56,-95.8,0,0,0,()=>{for(const q of [[0,-1.4,1,2.4],[PI,0,1.2,2.4,'3A'],[PI/2,0,1.2,2.7,'2C'],[-PI/2,0,1.2,2.7]])LM.hwin(q[0],q[1],.95,q[2],1.2,q[3],g,q[4],1);K.planter(-1.4,0,2.75,1.2,{fl:['#D9364A','#E85A5A']});K.bench(-.1,3.4,{w:1.4,t:0});
  K.sub(3.4,0,2.0,0,0,0,()=>{for(const s of [-1,1])K.box('#5E4735',s*.55,1.0,0,.12,2.0,.12,{e:.02});K.box('#5E4735',0,2.05,0,1.3,.14,.16,{e:.02});K.lathe('#B8862E',0,1.35,0,[[.12,.62],[.28,.5],[.36,.12],[.4,0],[0,0]],10)})})};
LM.safe('lighthouse',null);

// ==== Glass Conservatory ====
V21.arrive.conservatory={you:[111,82],cam:[102.5,2.4,80],look:[122,3.6,82],snd:'plip'};
LM.camCons=(p,F)=>{const q=(lx,lz)=>toWorld(p,lx,lz);let c=q(0,0);flBox(c.x,c.z,p.ry,3.6,6.1,0,6.8,p);for(const s of [-1,1]){c=q(s*4.9,0);flBox(c.x,c.z,p.ry,1.3,4.1,0,3.8,p)}};
LM.K_conservatory=function*(p,grp){K.job='landmarks';K.at(p).seed(33);const PI=Math.PI,Wh='#F6F4EE',Br='#A8553F';
 yield; const ribs=(x0,x1,z0,z1,h,roofH,fan)=>{const w=x1-x0,cx=(x0+x1)/2,r=w/2;K.wall(x0,x1,0,.7,z1,0,'brick',Br,null,{});K.sub(0,0,0,PI,0,0,()=>K.wall(-x1,-x0,0,.7,-z0,0,'brick',Br,null,{}));K.sub(0,0,0,PI/2,0,0,()=>K.wall(-z1,-z0,0,.7,x1,0,'brick',Br,null,{}));K.sub(0,0,0,-PI/2,0,0,()=>K.wall(z0,z1,0,.7,-x0,0,'brick',Br,null,{}));
  K.box('#E6E0D2',cx,.74,z0,w+.1,.1,.2,{e:.02});K.box('#E6E0D2',cx,.74,z1,w+.1,.1,.2,{e:.02});
  const arc=n=>Array.from({length:n+1},(_,i)=>{const a=PI-i/n*PI;return[cx+Math.cos(a)*r,h+Math.sin(a)*roofH]});const A=arc(12);
  for(let z=z0;z<z1-.01;z+=1){const za=z,zb=Math.min(z1,z+1);for(const x of [x0,x1])K.face('glas','#ffffff',x===x0?[[x,.75,za],[x,.75,zb],[x,h,zb],[x,h,za]]:[[x,.75,zb],[x,.75,za],[x,h,za],[x,h,zb]],LM.U4);for(let i=0;i<A.length-1;i++)K.face('glas','#ffffff',[[A[i][0],A[i][1],za],[A[i+1][0],A[i+1][1],za],[A[i+1][0],A[i+1][1],zb],[A[i][0],A[i][1],zb]].reverse(),LM.U4)}
  for(let z=z0;z<=z1+.01;z+=1){K.tube(Wh,[[x0,.75,z],[x0,h,z]].concat(A.map(q=>[q[0],q[1],z])).concat([[x1,h,z],[x1,.75,z]]),.028,4)}
  for(const x of [x0,x1])K.beam(Wh,z0,z1,h,0,.1,.1,{});K.sub(0,0,0,-PI/2,0,0,()=>{for(const x of [x0,x1]){K.beam(Wh,z0,z1,h,-x,.12,.12,{});K.beam(Wh,z0,z1,1.9,-x,.06,.06,{})}K.beam(Wh,z0,z1,h+roofH+.05,-cx,.16,.22,{})});
  for(const z of [z0,z1]){const sgn=z===z1?1:-1;for(let i=0;i<A.length-1;i++){const q=[[A[i][0],A[i][1],z],[A[i+1][0],A[i+1][1],z],[cx,h,z]];K.face('glas','#ffffff',sgn>0?q:q.reverse())}K.face('glas','#ffffff',sgn>0?[[x0,.75,z],[x1,.75,z],[x1,h,z],[x0,h,z]]:[[x1,.75,z],[x0,.75,z],[x0,h,z],[x1,h,z]],LM.U4);for(let x=x0+1;x<x1-.01;x+=1)K.box(Wh,x,(h+.75)/2,z,.04,h-.75,.04,{e:0,j:0});
   if(fan&&sgn>0){for(let k=0;k<=8;k++){const a=PI-k/8*PI;K.tube(Wh,[[cx+Math.cos(a)*r*.5,h+Math.sin(a)*roofH*.5,z+.03],[cx+Math.cos(a)*r*.92,h+Math.sin(a)*roofH*.92,z+.03]],.035,4)}const P=[];for(let k=0;k<=16;k++){const a=PI-k/16*PI;P.push([cx+Math.cos(a)*r*.5,h+Math.sin(a)*roofH*.5,z+.04])}K.tube(Wh,P,.05,4);
    K.box('#E6E0D2',cx,h,z+.04,w,.14,.14,{e:.02});for(const s of [-1,1])K.box(Wh,cx+s*.75,1.3,z+.06,.12,2.6,.12,{e:.02});K.box(Wh,cx,2.66,z+.06,1.7,.14,.14,{e:.02});K.box('#2F6B4F',cx,1.3,z+.02,1.4,2.5,.05,{e:0})}}};
 yield; ribs(-3.5,3.5,-6,6,3.2,3.4,1);for(const s of [-1,1])ribs(s<0?-6:3.5,s<0?-3.5:6,-4,4,2.4,1.25,0);
 yield; K.lit('night',0,4,0,7,1.4,()=>{K.box('#6E4A30',0,.4,0,3.2,.3,6.0,{e:.04});K.box(LM.earth,0,.56,0,3.0,.04,5.8,{e:0});
  for(const [x,z,h] of [[-.6,-1.6,5.2],[.7,.6,4.4],[-.3,2.4,3.6]]){K.tube('#8A6A48',[[x,.5,z],[x+.15,h*.5,z+.1],[x+.3,h,z]],[.2,.16,.12],6);for(let k=0;k<8;k++){const a=k/8*PI*2,l=1.6;K.tube(K.jit('#3F7A4A',.08),[[x+.3,h,z],[x+.3+Math.cos(a)*l*.6,h+.35,z+Math.sin(a)*l*.6],[x+.3+Math.cos(a)*l,h-.5,z+Math.sin(a)*l]],[.12,.16,.04],3)}}
  for(let k=0;k<5;k++){const a=k/5*PI*2;K.plate('#5E9A4A',1.2+Math.cos(a)*.3,2.0,-2.6+Math.sin(a)*.3,[[0,0],[.25,.4],[.2,1.3],[0,1.6],[-.2,1.3],[-.25,.4]],.03,{ry:-a,rx:-.5})}K.cyl('#7E9A50',1.2,1.0,-2.6,.12,1.6,{n:6});
  for(let k=0;k<12;k++)K.tuft(K.rr(-2.8,2.8),.75,K.rr(-5.4,5.4),K.rr(.5,.8),K.pk(['#4F7E4A','#5E8E50','#3F6E42']),12);for(const s of [-1,1])for(let k=0;k<4;k++)K.tuft(s*4.75+K.rr(-.6,.6),.75,K.rr(-3.4,3.4),.6,'#5E8E50',12)});
 yield; 
 yield; {const q=K.text('Glass Conservatory',{font:'serif',px:22,fill:'#F4EFE6'});K.box('#2F4F6B',2.35,1.6,6.12,1.5,.42,.04,{e:.01});K.card(q.uv,2.35,1.6,6.15,1.36,1.36/q.a)}
 yield; V21.seg.push(...[[-6,-4],[6,-4],[6,4],[3.5,4],[3.5,6],[-3.5,6],[-3.5,4],[-6,4]].map((q,i,a)=>{const A=toWorld(p,q[0],q[1]),B=toWorld(p,a[(i+1)%a.length][0],a[(i+1)%a.length][1]);return[A.x,A.z,B.x,B.z]}))};
LM.safe('conservatory',null);

// ==== the station's platform: slabs with joints, a strip of studs along the yellow line (on top of the old bare block) ====
LM.plat=function*(){K.at(byId.station).seed(140);const B=LM.bx,z=-9.41,y=.905;for(let i=0;i<20;i++){const x=-24.7+i*2.6;B('#6B6258',x,y,-7.28,2.6,.02,4.16,'u');B('#C99A34',x,y+.012,z+.21,2.58,.02,.42,'u');for(let k=0;k<8;k++)for(const q of [.11,.31])B('#EBC25C',x-1.14+k*.325,y+.026,z+q,.15,.02,.12,'u');
 for(let r=0;r<3;r++)for(let k=0;k<2;k++)B(K.jit('#948A7D',.07),x+(k-.5)*1.3+(r%2?.3:0)-(r%2&&i>18&&k?.15:0),y+.012,-8.33+r*1.23,(r%2&&i>18&&k)?.97:1.27,.02,1.2,'u');if(i%5==4)yield}};

// ==== the arcade's deck ====
V21.std.arcadeDeck=0;
LM.later('arcade',function*(){K.at(null).seed(25);K.face('vc','#2A211C',[[-97,.04,-35],[-78,.04,-35],[-78,.04,-15],[-97,.04,-15]].reverse());yield*LM.deck(-97,-78,-35,-15,.15);for(const z of [-35.1,-14.9])K.beam('#5E4735',-97,-78,-.05,z,.3,.24);for(let x=-96;x<=-79;x+=4.25)for(const z of [-34.8,-15.2])LM.pile(x,z,-1.8,.4,.2)});

// ==== The Fogwell, 1926. Windows burn with their unit's WLT slot (condoB). The body is built at boot; two late dressings show in one frame when both are done (LM.fogTick: only near, or from the lookout) ====
V21.build.fogwell=(p,grp)=>{condoB(p,grp);K.job='landmarks';K.at(p);const D=p.d/2;for(const s of [-1,1])K.awn('fogwell',s*6.1,3.62,4.1,{z:D,c:'#2F5A4E',c2:'#F0E6D0',out:1.25,drop:.55,always:1});
 LM.glow(p.x,3.4,p.z+D+1.5,'#FFC27A',3.2,.45);LM.pool(p.x,p.z+D+2.4,3.4,'#FFC27A',.5);
 scene.add(LM.fogP[0]=K.part(()=>{for(const q of LM.fog(p,0));}));LM.Q.unshift(...[1,2].map(m=>['fogwell'+m,()=>LM.fog(p,m),null,g=>{g.visible=false;LM.fogP[m]=g},200]))};
LM.fogP=[];
LM.fogTick=()=>{const [,a,b]=LM.fogP,c=camera.position,x=c.x-30,z=c.z+62,d=Math.hypot(x,z);if(!b)return;const up=c.y>9&&z<-36,n=d<(LM.fogN?80:74);LM.fogN=n;const f=n&&z>-9,r=up||n&&(z<9||Math.abs(x)>11);if(a.visible!==f||b.visible!==r){a.visible=f;b.visible=r;shcDirty('landmarks')}};
// a sharp box with only the faces named (f b l r u d), 2 triangles each
LM.bx=(c,x,y,z,w,h,d,F,rz=0,ry=0)=>{const P=[],N=[],I=[],a=w/2,b=h/2,e=d/2;for(const k of F){const o=P.length/3,i='rludfb'.indexOf(k),s=i%2?-1:1,n=[0,0,0];n[i>>1]=s;for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...(i<2?[s*a,v*b,-s*u*e]:i<4?[u*a,s*b,-s*v*e]:[s*u*a,v*b,s*e]));N.push(...n)}I.push(o,o+1,o+2,o,o+2,o+3)}K.push(x,y,z,ry,0,rz);K.put('vc',P,N,K.col(c),null,I,null);K.pop()};
// a sash in the plane z. Body (m 0): lit room and curtains. Dressing: glass and frame. u = unit, s = slot
LM.pane=(m,x,y,w,h,z,s,u,c)=>{const x0=x-w/2,x1=x+w/2,y1=y+h,B=LM.bx,V=(a,b,e,f,g,j,k,l,t)=>[[a,b,z+t],[e,f,z+t],[g,j,z+t],[k,l,z+t]],Z=(b,t)=>V(x0,b,x1,b,x1,y1,x0,y1,t);
 if(!m){const n=u?u.charCodeAt(0)*5+u.charCodeAt(1)*3:0,cu=['#DCC09A','#C46A5E','#8FA58E','#CF9A58','#9A86AE','#D8B0A0'][n%6],rm=['#7A5A40','#80563C','#74503E'][n%3];return K.lit(s,x,y+h*.62,z+.3,Math.max(w,h)*1.05,1.12,()=>{const e=z>1?.4:0;K.face('vc',[K.dim(rm,.55),K.dim(rm,.55),rm,rm],V(x0-e,y-e,x1+e,y-e,x1+e,y1+e,x0-e,y1+e,0));
  if(n%4===1)K.face('vc',cu,Z(y1-h*.42,.02));else for(const q of [-1,1]){const a=q<0?x0:x1,d=-q*w,Q=V(a,y,a+d*.2,y,a+d*.36,y1,a,y1,.02);K.face('vc',[K.dim(cu,.72),K.dim(cu,.9),cu,K.dim(cu,.86)],q<0?Q:Q.reverse())}})}
 K.glas(Z(y,.05));for(const q of [-1,1])B(c,x+q*(w/2-.04),y+h/2,z+.08,.08,h,.07,q<0?'fr':'fl');B(c,x,y+.05,z+.08,w,.1,.07,'fu');B(c,x,y1-.04,z+.08,w,.08,.07,'fd');B(c,x,y+h*.52,z+.08,w,.075,.08,'fu');B(c,x,y+h*.76,z+.08,.04,h*.48,.05,'f')};
// iron: a rail; one floor f of an escape (f0 = the lowest, with the ladder)
LM.iron=(x0,x1,z,y)=>{const c='#33363C',L=x1-x0,n=Math.ceil(L/.55);for(const h of [.12,.95])LM.bx(c,(x0+x1)/2,y+h,z,L,.055,.055,'fbud');for(let i=0;i<=n;i++)LM.bx(c,x0+L*i/n,y+.5,z,i%n?.03:.06,.9,.03,i%n?'fb':'fblr')};
LM.escape=(z,f,f0,W)=>{const c='#33363C',B=LM.bx,y=f*4.4+.42,T=(P,r,n)=>K.tube(c,P,r,n);for(let k=0;k<4;k++)B(K.jit(c,.06),0,y,z+.16+k*.3,W,.05,.2,'fud');for(const s of [-1,1]){const x=s*W*.46;B(c,x,y-.06,z+.6,.08,.1,1.25,'flrd');T([[x,y-.1,z+1.15],[x,y-.85,z+.03]],.035,3);K.sub(s*W/2,0,z+.62,Math.PI/2,0,0,()=>LM.iron(-.6,.6,0,y))}LM.iron(-W/2,W/2,z+1.24,y);
 if(f<4){const s=(f%2?1:-1)*W*.36;for(const q of [.72,1.12])T([[-s,y,z+q],[s,y+4.4,z+q]],.035,4);for(let i=1;i<10;i++)B(c,s*(i/4.75-1),y+4.4*i/9.5,z+.92,.26,.035,.42,'fud')}
 if(f===f0){for(const q of [-.2,.2])B(c,-W*.36+q,y-1.2,z+1.1,.05,2.6,.05,'flr');for(let i=0;i<6;i++)B(c,-W*.36,y-2.3+i*.4,z+1.1,.4,.04,.04,'fu')}};
// block letters, unit height 1: [width, strokes [x0,y0,x1,y1]]. LM.word: raised letters lit after dark, middle at x 0, gives the half width; t = stroke
LM.ABC={F:[.55,[0,0,0,1],[0,1,.55,1],[0,.54,.42,.54]],O:[.62,[0,.1,0,.9],[.62,.1,.62,.9],[.1,0,.52,0],[.1,1,.52,1]],G:[.62,[0,.1,0,.9],[.1,1,.6,1],[.1,0,.52,0],[.62,.1,.62,.46],[.36,.46,.62,.46]],W:[.84,[0,1,.2,0],[.2,0,.42,.74],[.42,.74,.64,0],[.64,0,.84,1]],E:[.55,[0,0,0,1],[0,1,.55,1],[0,.52,.44,.52],[0,0,.55,0]],L:[.52,[0,0,0,1],[0,0,.52,0]],T:[.6,[.3,0,.3,1],[0,1,.6,1]],H:[.58,[0,0,0,1],[.58,0,.58,1],[0,.5,.58,.5]],' ':[.2]};
LM.word=(S,h,t,c,c2,d,k)=>{const A=LM.ABC;let w=-.3*h,x;for(const q of S)w+=(A[q][0]+.3)*h;x=-w/2;K.glow('night',k,()=>{for(const q of S){for(const [a,b,d1,e] of A[q].slice(1)){const X=(d1-a)*h,Y=(e-b)*h,l=Math.hypot(X,Y)+t*.9;for(const s of c2?[1,-1]:[1])LM.bx(s>0?c:c2,x+(a+d1)/2*h,(b+e)/2*h,s*d*.6,l,t,d,s>0?'flrud':'b',Math.atan2(Y,X))}x+=(A[q][0]+.3)*h}});return w/2};
// m: 0 the body, 1 the street side, 2 the other three sides
LM.fog=function*(p,m){K.at(p).seed(1926);const PI=Math.PI,W=p.w/2,D=p.d/2,H=p.h,FH=4.4,br='#A2543F',st='#D8CAAE',tr='#E6DAC0',cu='#6C9084',fr='#EFE6D2',ir='#33363C',lob='fogwell:lobby',B=LM.bx,sl=(u,k)=>'fogwell:'+u+(k?'b':'a'),S=!m;
 const crs=(c,L,y,z,h,d,F)=>{const n=Math.ceil(2*L/2.6),w=2*L/n;for(let i=0;i<n;i++)B(c,-L+(i+.5)*w,y,z,w,h,d,F)};
 // sides: turn, half length, distance, windows [x,unit letter,k], street windows [x,slot]
 const SD=[[0,W,D,[[-3.6,'B',0],[-1.4,'B',1],[1.4,'C',0],[3.6,'C',1]],[]],[-PI/2,D,W,[[-4.4,'A',1],[0,'A',0],[4.4,'A',0]],[[-4.4,0],[0,0],[4.4,lob]]],[PI/2,D,W,[[-4.6,'D',0],[0,'C',0],[4.4,'C',1]],[[-4.4,lob],[0,0],[4.4,0]]],[PI,W,D,[[-7.8,'C',1],[-5.2,'C',0],[-1.3,'B',0],[1.3,'B',1],[5.2,'A',0],[7.8,'A',1]],[[-6.5,0],[6.5,0]]]];
 for(const [ry,L,z,win,g] of S?SD:m<2?SD.slice(0,1):SD.slice(1)){const w=1.5,h=2.35,go=f=>K.sub(0,0,0,ry,0,0,f),R=(x,w,y,h,c)=>K.reveal(x-w/2,x+w/2,y,y+h,z,.2,K.dim(c,.8));
  if(S){const Hs=[];for(let f=1;f<5;f++)for(const q of win)Hs.push([q[0]-w/2,q[0]+w/2,f*FH+1.05,f*FH+1.05+h]);go(()=>K.wall(-L,L,0,FH,z,0,'stone',st,g.map(q=>[q[0]-.7,q[0]+.7,1.5,3.3]),{foot:.25}));yield;for(const [a,b] of [[1,3],[3,5]]){go(()=>K.wall(-L,L,FH*a,FH*b,z,0,'brick',br,Hs.filter(q=>q[2]>FH*a&&q[2]<FH*b),{}));yield}go(()=>K.wall(-L,L,H+.27,H+1.15,z,0,'brick',br));
   go(()=>{const a=K.dim(tr,.8),b=K.dim(tr,1.04),y=H-.28;K.sweep(tr,-L-.33,L+.33,[[y,z,a],[y+.12,z+.12],[y+.30,z+.24,a],[y+.42,z+.35,b],[y+.55,z]]);crs(tr,L,H-.62,z+.03,.7,.08,'fd');crs(tr,L+.17,H+1.2,z-.08,.14,.5,'fubd')})}
  else go(()=>{K.sweep(tr,-L-.25,L+.25,[[FH-.22,z],[FH-.18,z+.12],[FH+.02,z+.14],[FH+.12,z+.26],[FH+.2,z+.26],[FH+.24,z]]);for(const f of [2,3,4])crs(K.dim(br,1.16),L,f*FH+.12,z+.02,.2,.07,'fud');const n=Math.round(L*2/.85);for(let i=0;i<n;i++)B(K.dim(tr,.94),-L+(i+.5)*2*L/n,H-.09,z+.17,.24,.22,.14,'flrd')});yield;
  go(()=>{for(const q of g){LM.pane(m,q[0],1.5,1.4,1.8,z-.2,q[1],'',cu);if(!S){R(q[0],1.4,1.5,1.8,st);K.box(tr,q[0],1.44,z+.06,1.7,.12,.2,{no:'b',e:.02})}}});
  for(let f=1;f<5;f++){yield;go(()=>{for(const q of win){const x=q[0],y=f*FH+1.05,u=(f+1)+q[1];LM.pane(m,x,y,w,h,z-.2,sl(u,q[2]),u,fr);const F=S?'f':'udlr';B(tr,x,y-.07,z+.07,w+.36,.14,.22,F);B(tr,x,y+h+.16,z+.03,w+.4,.32,.1,F);if(!S){R(x,w,y,h,br);B(tr,x,y+h+.18,z+.07,.26,.42,.12,'flrd')}}})}}
 // the two copper bays: units A and D
 if(m<2)for(const bx of [-W+2.5,W-2.5]){const u=bx<0?'A':'D',A=[[-2.15,0],[-1.2,1.1],[1.2,1.1],[2.15,0]];for(let f=0;f<5;f++){yield;K.sub(bx,0,D,0,0,0,()=>{for(let i=0;i<3;i++){const a=A[i],b=A[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);K.sub((a[0]+b[0])/2,0,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]),0,0,()=>{const F=(l,y0,y1,z,k)=>K.face('vc',[K.dim(cu,k),K.dim(cu,k),K.dim(cu,k+.18),K.dim(cu,k+.18)],[[-l,y0,z],[l,y0,z],[L/2,y1,0],[-L/2,y1,0]]),y=f*FH+.62,q=(f+1)+u,n=i===1?2:1,ww=(L-.16)/n;if(!f){if(S)F(L*.32,FH+.1,y+FH,-.75,.6);return}
   if(S)F(L/2,y,y+FH,0,.82);for(let k=0;k<n;k++)LM.pane(m,(k-(n-1)/2)*ww,y+1.02,ww-.1,2.5,.02,sl(q,i===1?k:i>1?1:0),q,fr);if(S)return;K.box(K.jit(cu,.06),0,y+.52,.02,L-.34,.62,.06,{no:'b',e:.03});B(tr,0,y+.95,.08,L+.1,.12,.22,'fud');B(tr,0,y+3.66,.06,L+.06,.18,.18,'fud');for(const e of [-1,1])B(K.dim(cu,1.15),e*(L/2-.03),y+2.3,.05,.12,2.6,.12,'flr')})}})}}
 yield;if(m<2)for(const s of [-1,1])K.sub(s*6.1,0,D+.03,0,0,0,()=>{for(let k=0;k<3;k++)LM.pane(m,(k-1)*1.2,.78,1.14,2.5,0,lob,'2'+'ABC'[k],cu);if(S)return;K.box(tr,0,.62,.05,4.2,.2,.3,{no:'b',e:.03});for(const q of [-1,1])K.box(tr,q*1.95,2.05,.04,.3,2.7,.18,{no:'b',e:.02});K.planter(0,.12,.25,3.3,{h:.36,d:.36,c:'#4A5A52',fl:SEASON_KEY==='winter'?0:undefined})});
 yield;if(m===1){for(let f=2;f<5;f++){LM.escape(D,f,2,4.9);yield}
  K.door(0,2.6,2.8,{z:D,y:.44,c:'#2F5A4E',out:.32,tr:.5,slot:lob,tile:0});for(let i=0;i<2;i++)K.box('#ADA596',0,.11+i*.22,D+.45+(1-i)*.5,3.6-i*.6,.22,.8,{e:.03});yield;
  K.bulbs([-2.2,-1.1,0,1.1,2.2].map(x=>[x,3.97,D+2.06]),{r:.085,slot:'night'});yield;
  K.disk(tr,0,H+1.6,D+.03,.62,18);K.plate('#C9A24E',.05,H+1.62,D+.06,K.SHAPE.moon.map(q=>[q[0]*.36,q[1]*.36]),.05);for(const k of [0,1])K.tube('#7F9AA6',[-.5,-.25,0,.25,.5].map((x,i)=>[x,H+1.36-k*.16+(i%2)*.05,D+.07]),.025,3);
  for(const s of [-1,1]){const x=s*(W-.3),y=H+1.55,z=D+.05,g='#A9A49C';K.sph(g,x,y,z,.42,{sy:1.1,n:8,m:5});K.sph(g,x,y+.52,z+.3,.31,{n:8,m:5});for(const e of [-1,1]){K.lathe(g,x+e*.17,y+.72,z+.22,[[.1,0],[0,.3]],4);K.plate(g,x+e*.36,y+.1,z-.1,[[0,0],[e*.55,.5],[e*.5,-.05],[e*.2,-.2]],.06)}}}
 if(m>1){for(const [x,z] of [[3,-4.6],[4.2,-4.4],[8.6,3.6]]){K.cyl('#8E979C',x,H+1,z,.22,1.1,{n:8});K.cyl('#A5ADB0',x,H+1.62,z,.34,.2,{n:8})}for(const sx of [-1,1])for(const sz of [-1,1])for(let i=0;i<8;i++)K.box(K.jit(tr,.05),sx*(W-.12),.35+i*.54,sz*(D-.12),i%2?.75:.5,.46,i%2?.5:.75,{e:.03,no:'d'});for(let f=1;f<5;f++){yield;K.sub(0,0,0,-PI/2,0,0,()=>LM.escape(W,f,1,4.6))}}
 if(!S)return;
 // the roof, its letters toward the lookout
 K.wall(-2.6,2.6,H+1.1,H+2.3,D,0,'brick',br);K.beam(tr,-2.75,2.75,H+2.36,D-.05,.16,.5,{e:.03});for(let i=0;i<8;i++)for(let j=0;j<5;j++){const x=-W+i*2.5,z=-D+j*2.8,y=H+.5;K.face('vc',K.jit('#6A6468',.05),[[x,y,z+2.8],[x+2.5,y,z+2.8],[x+2.5,y,z],[x,y,z]])}
 K.box(br,7.2,H+1.6,-3.6,3.2,2.3,3,{e:0});K.box('#4A4448',7.2,H+2.82,-3.6,3.6,.16,3.4,{e:0});yield;
 {const x=-2.6,z=4.4,y=H+.5,wd='#9A6B48',lg='#4A3A30';for(const a of [-1,1])for(const b of [-1,1])K.tube(lg,[[x+a*1.35,y,z+b*1.35],[x+a*1.1,y+3.2,z+b*1.1]],.1,4);for(const a of [0,1])for(const q of [-1,1])K.sub(x,0,z,a*PI/2,0,0,()=>K.tube(lg,[[-1.3,y+.4,q*1.25],[1.12,y+2.9,q*1.12]],.045,3));K.cyl(lg,x,y+3.25,z,1.9,.16,{n:14});for(let i=0;i<16;i++){const a=(i+.5)/16*PI*2;B(K.jit(wd,.16),x+Math.sin(a)*1.66,y+4.85,z+Math.cos(a)*1.66,.67,2.96,.05,'f',0,a)}for(const h of [3.7,4.6,5.5])K.cyl(ir,x,y+h,z,1.76,.09,{n:12,open:1});K.lathe('#5E4A44',x,y+6.3,z,[[1.5,-.02],[2.0,0],[1.98,.08],[.12,1.45],[0,1.5]],16);K.sph(K.BRASS,x,y+7.9,z,.14,{n:6,m:4})}
 yield;K.sub(...LM.sgAt,()=>{const h=1.65,w=LM.word('FOGWELL',h,.22,'#D8452F','#B23A2A',.1,2.1);for(const y of [-.12,h+.12])K.beam(ir,-w-.3,w+.3,y,-.12,.08,.08,{e:0});for(let i=0;i<=6;i++){const x=w*(i/3-1);B(ir,x,h/2-1,-.12,.07,h+2.6,.07,'fblr');K.tube(ir,[[x,h,-.12],[x,-2.3,-1.4]],.035,3)}});
 // the marquee and the name, there from the first frame
 K.box('#2B3A36',0,4.2,D+1.05,4.7,.34,2.1,{e:.03});K.box(K.BRASS,0,4.4,D+1.05,4.8,.07,2.2,{e:.02});for(const s of [-1,1]){K.tube(K.IRON,[[s*2.1,4.4,D+1.9],[s*2.1,6.3,D+.04]],.03,4);K.cyl(K.IRON,s*2.1,2.05,D+1.9,.05,4,{n:6})}K.box('#E8DCCB',0,4.36,D+2.14,3.8,.96,.06,{e:.02});B('#2B2A33',0,4.36,D+2.16,3.68,.84,.06,'f');K.sub(0,4.19,D+2.2,0,0,0,()=>LM.word('THE FOGWELL',.35,.075,'#F0E2C8',0,.03,1.35))};
LM.sgAt=[-2.8,24.9,-2.9,-2.18,0,0];
LM.safe('fogwell',null);

// ==== The Fogwell's lobby, 1926 (room frame of B39: y 0 = its floor, front +z, 19.4 x 13.4). Built late, once, kept; block B hangs it into floor 1 ====
LM.lobG=new THREE.Group();LM.lobG.name='lmlobby';
// what stands in the way: x0, z0, x1, z1
LM.lobS=[[2.5,-1.45,5.9,-.55],[2.1,-3.8,6.3,-3.35],[-9.4,-3.6,-8,-1],[-7.05,-6.7,-3.95,-5.85],[-3.5,-3.75,-2.4,-2.75],[-3.5,-1.85,-2.4,-.85],[-6,-2.8,-4.9,-1.7],[-.7,.2,.7,1.6],[-9.5,.4,-8.55,2.2],[8.75,.3,9.6,2.3],[6.1,1.55,7.6,2.65],[-9.6,-5.2,-8.6,-4.2],[9,-4.7,9.6,-1.3],[-2.3,5.85,-1.5,6.5],[-5.4,2.1,-3,3.1]];
{const B=(...a)=>LM.bx(...a),ZB=-6.66,wd='#6B3F2B',dk='#4B2A1F',br='#C2914A',PI=Math.PI,L=(n,f)=>LM.later('lob'+n,function*(){K.at(null).seed(1900+n);yield*f()},LM.lobG,g=>g.traverse(o=>{o.castShadow=n>1}),200,ROOMM);
 // rug (below the light pools at .03): border, field, a row of diamonds
 const rug=(x,z,w,d,a,b,c)=>{B(a,x,-.001,z,w,.02,d,'u');B(c,x,.004,z,w-.3,.02,d-.3,'u');B(b,x,.008,z,w-.44,.02,d-.44,'u');const n=Math.round((w>d?w:d)/.9);for(let i=0;i<n;i++){const t=((i+.5)/n-.5)*((w>d?w:d)-.7);B(i%2?c:a,x+(w>d?t:0),.012,z+(w>d?0:t),.42,.02,.42,'u',0,PI/4)}};
 // a stuffed seat, w wide, facing +z
 const sofa=(x,z,ry,w,c)=>K.sub(x,0,z,ry,0,0,()=>{const d=K.dim(c,.82);K.box(d,0,.27,0,w,.3,.9,{e:.05});K.box(c,0,.66,-.36,w-.1,.78,.24,{e:.1});for(const s of [-1,1]){K.box(c,s*(w/2-.11),.47,.02,.24,.5,.9,{e:.1});for(const q of [-.34,.34])K.box(dk,s*(w/2-.14),.06,q,.09,.13,.09,{no:'ud',e:0})}const n=Math.max(1,Math.round((w-.4)/.8)),cw=(w-.46)/n;for(let i=0;i<n;i++){K.box(K.jit(c,.06),(i-(n-1)/2)*cw,.5,.08,cw-.02,.18,.74,{no:'d',e:.06});for(const q of [-.2,.2])K.sph(d,(i-(n-1)/2)*cw+q,.82,-.23,.03,{n:5,m:3})}});
 // a lamp with a pleated shade, h high; standing on y
 const lamp=(x,y,z,h,r,c)=>{K.lathe(br,x,y,z,[[r*.6,0],[r*.6,.04],[.03,.09],[.025,h]],8);K.glow('on',1.05,()=>K.lathe(c||'#EDA468',x,y+h-.04,z,[[r,0],[r*.62,r*.95],[0,r*.95]],10))};
 L(1,function*(){for(let j=0;j<11;j++){for(let i=0;i<16;i++)B(K.jit((i+j)%2?'#A87E5C':'#C6A782',.05),-9.7+(i+.5)*1.2125,-.008,-6.7+(j+.5)*1.21818,1.2125,.02,1.2182,'u');if(j%4==3)yield}
  for(let i=0;i<24;i++)B(i%2?'#B98C62':'#C49A70',-9.7+(i+.5)*19.4/24,2.68,ZB,19.4/24,2.5,.02,'f');yield;
  for(let i=0;i<12;i++){const x=-9.7+(i+.5)*19.4/12;K.box(K.jit(wd,.05),x,.72,ZB+.03,1.5,1.3,.08,{no:'bd',e:.03});K.box(K.dim(wd,1.14),x,.76,ZB+.07,1.1,.86,.06,{no:'bd',e:.03})}yield;
  rug(0,3.6,2.2,5.4,'#6E2E2A','#8E3F35','#D9A95B');rug(4.2,.55,4.4,1.6,'#2F4A44','#42635A','#D9B873');rug(-5.6,-2.4,5.6,4.6,'#5E2A2A','#7E3B34','#E0B56B');rug(6.9,3.4,3.2,2.4,'#2F4A44','#42635A','#D9B873')});
 // the fire corner
 L(2,function*(){const x=-5.5,z=-6.4,st='#CDB592';for(const s of [-1,1]){K.box(st,x+s*1.15,.65,z+.1,.42,1.3,.6,{no:'bd',e:.03});K.box(K.dim(st,.9),x+s*1.15,.14,z+.14,.52,.28,.66,{no:'bd',e:.03})}K.box(st,x,1.32,z+.1,2.72,.34,.6,{no:'b',e:.03});K.box(wd,x,1.54,z+.14,3.0,.1,.76,{no:'b',e:.03});K.plate(br,x,1.33,z+.41,K.SHAPE.moon.map(q=>[q[0]*.14,q[1]*.14]),.03);
  B('#2A1C1A',x,.6,z-.1,1.9,1.2,.02,'f');B('#8A7A68',x,.03,z+.75,2.6,.06,.7,'fu');yield;for(const [a,b,c] of [[-.25,.17,.1],[.25,.17,-.1],[0,.33,.5]])K.cyl('#5E3A28',x+a,b,z+.12,.1,1.0,{rz:PI/2,ry:c,n:6});
  K.glow('on',1.5,()=>{for(const [a,h,r,c] of [[-.3,.5,.13,'#FF9A3C'],[0,.78,.17,'#FF8E22'],[.28,.55,.14,'#FF8A34'],[.08,.42,.1,'#FFB040']])K.lathe(c,x+a,.3,z+.16,[[r*.6,0],[r,h*.25],[r*.5,h*.65],[0,h]],6)});
  K.good('clock',x,1.59,z+.15);for(const s of [-1,1])lamp(x+s*1.1,1.59,z+.15,.34,.15);yield;
  sofa(-8.7,-2.3,PI/2,2.5,'#4F6E5C');yield;sofa(-2.95,-3.25,-PI/2,1.05,'#B0603F');sofa(-2.95,-1.35,-PI/2,1.05,'#B0603F');yield;K.box('#D9A441',-8.62,.72,-3.05,.16,.42,.42,{rz:.3,e:.06});K.box('#B0603F',-8.62,.72,-1.6,.16,.42,.42,{rz:.3,e:.06});
  K.table(-5.45,-2.25,1.1,0,{c:wd,on:h=>{h.add('teapot',-.15,0,.05);h.add('mug',.25,0,.15);h.add('mug',.1,0,-.28)}});lamp(-9.05,0,-4.7,1.7,.36);for(const [a,w] of [[-7.9,.7],[-3.1,.7]])lamp(a,1.85,ZB+.16,.24,.16)});
 // the desk with the letter boxes behind it (their names are B39's own picture), a table with flowers, luggage, a piano
 L(3,function*(){K.counter(4.2,-1,3.3,{c:'#7A4632',step:0,on:h=>{h.add('clock',-1.25,0,0);h.add('fern',1.3,0,-.05)}});K.lathe(br,4.55,.9,-.8,[[.11,0],[.11,.02],[.1,.05],[.05,.1],[0,.11]],10);K.box('#F2E6CF',3.85,.915,-.88,.5,.03,.34,{ry:.1,e:0});lamp(5.05,.9,-1.05,.36,.2,'#5FA277');yield;
  K.box(dk,4.2,1.15,-3.6,4.0,2.3,.34,{e:.04});K.box(wd,4.2,2.36,-3.58,4.2,.14,.46,{e:.04});for(const s of [-1,1])K.box(wd,4.2+s*1.88,1.1,-3.42,.2,2.2,.1,{no:'b',e:.03});K.goods(h=>{h.add('hatbox',2.9,2.43,-3.6);h.add('suitcase',4.1,2.43,-3.6);h.add('globe',5.5,2.43,-3.6)});yield;
  K.cyl('#42635A',0,.018,.9,1.25,.02,{n:20,e:0});K.cyl('#D9B873',0,.014,.9,1.3,.02,{n:20,e:0});K.table(0,.9,1.3,0,{c:wd});K.goods(h=>{h.bucketOf('tulip',3,0,.72,.9,{t:'#E0503A+#F2B63E'})});yield;
  for(const q of [-.5,.5]){for(const a of [-.42,.42])K.cyl('#33363C',6.85+q,.09,2.1+a*.9,.09,.05,{rx:PI/2,n:8});K.tube(br,[[6.85+q*1.2,.2,2.1],[6.85+q*1.2,1.55,2.1],[6.85+q*.8,1.85,2.1],[6.85,1.95,2.1]],.03,6)}K.box('#7E2E2A',6.85,.2,2.1,1.35,.1,.85,{e:.03});K.goods(h=>{h.add('suitcase',6.6,.25,2.05,{s:1.5,ry:.1});h.add('suitcase',7.1,.25,2.25,{s:1.35,ry:1.4});h.add('hatbox',6.6,.75,2.05,{s:1.2})});yield;
  K.sub(-9.05,0,1.3,PI/2,0,0,()=>{K.box(dk,0,.62,-.1,1.6,1.24,.5,{e:.04});K.box(dk,0,.68,.26,1.6,.12,.34,{e:.03});B('#F4EAD8',0,.75,.28,1.4,.02,.24,'u');for(let i=0;i<10;i++)if(i%7!==2&&i%7!==6)B('#2A2226',-.63+i*.14,.775,.22,.06,.03,.14,'uf');for(const s of [-1,1])K.box(dk,s*.7,.31,.36,.09,.62,.09,{no:'ud',e:0});K.box('#F2E6CF',0,1.05,.2,.5,.34,.02,{rx:-.2,e:0});lamp(-.55,1.24,-.1,.3,.15)});K.stool(-8.1,1.3,{c:'#8E3F35'});rug(-4.2,2.6,3,2.4,'#2F4A44','#42635A','#D9B873');K.table(-4.2,2.6,1,0,{c:wd,on:h=>h.add('mug',.3,0,.15)});B('#2A2226',-4.2,.74,2.6,.5,.03,.5,'fu');for(let i=0;i<8;i++)B('#E4CFA6',-4.38+(i%4)*.12,.758,2.42+(i>>2)*.24+(i%2)*.12,.12,.01,.12,'u');for(const q of [-1,1])K.chair(-4.2+q*.95,2.6,{ry:-q*PI/2,c:'#8A5A3C'});yield;
  K.sub(9.2,0,1.3,-PI/2,0,0,()=>{K.box(wd,0,.4,0,1.9,.08,.6,{e:.02});for(const s of [-1,1])K.box(wd,s*.85,.18,0,.09,.36,.5,{no:'ud',e:0});K.box('#4F6E5C',0,.5,0,1.8,.14,.56,{e:.05});K.box(wd,0,.85,-.3,1.9,.5,.08,{e:.03})});
  K.lathe('#3E5E6A',-1.9,0,6.15,[[.2,0],[.2,.55],[.23,.6],[.17,.6],[.17,.1]],10);for(const [a,c] of [[-.07,'#B0603F'],[.08,'#42635A']])K.tube(c,[[-1.9+a,.1,6.15],[-1.9+a*2,.95,6.15],[-1.9+a*2.6,1.02,6.2]],[.05,.025,.02],5)})}

LM.tA=performance.now()-LMT0;
