// ==== V23 ROOM LIGHT (sample, one block) ====
// By day the light of the street falls through the shop's windows into every room: panes, the letters on the glass, the plants on the sill, rain that runs down, snow, and everybody who walks past outside throws a shadow
// on the floor, the counter, the back wall and on whoever stands there. After dark it is the blue of the street, and the tram's lamps swing the whole pattern across the room.
// One small picture (RLT.c) in the plane of the windows, read by the light patch of every toon material: no draw, no program. Beams and dust: one instanced draw with the material of the lamp pools.
const RLT={on:1,k:0,pid:null,err:null,W:256,H:128,tk:0,P:[],nx:0,tram:0,trT:0,flk:[],sp:null,cfg:{day:1.75,gold:1.8,grey:.85,night:.62,amb:.86,ambN:.45,lamp:.85}};
{const R=RLT,U=LUM.U,cl=clamp,C=new THREE.Color(),W=R.W,H=R.H;const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};R.c=mk();R.b=mk();const g=R.c.getContext('2d'),b=R.b.getContext('2d');
 R.t=new THREE.CanvasTexture(R.c);R.t.generateMipmaps=false;R.t.minFilter=R.t.magFilter=THREE.LinearFilter;U.tlP.value=R.t;
 const E=f=>{try{return f()}catch(e){if(!R.err){R.err=String(e&&e.message||e);console.error('room light',e)}}};
 // where the light comes from: s = wall (f front, l left, r right, b back), sk = how much it goes sideways, el = how steep, y0 y1 = sill and head of the windows, n = panes across, tx = letters on the glass
 const SP=R.SP={cafe:{tx:'DRIZZLE & BEAN',sk:.5},library:{s:'b',sk:.35,el:.75},nursery:{s:'b',sk:-.5,el:.7},
  home:{s:'f',sk:.45,el:.24,win:[[-13,-8,1.6,3.9],[-5.6,-1.6,1.6,3.9],[1.6,5.6,1.6,3.9],[7,13,1.6,3.9]],n:3},cabin:{s:'f',sk:.42,el:.33,win:[[-4.7,-2.5,1.1,2.55],[2.5,4.7,1.1,2.55],[-.3,.3,1.5,2.1,1]],n:2},market:{s:'f',sk:.5,el:.36,tx:'SALMON STREET'},records:{tx:'RECORDS'},bookstore:{tx:'RAINY DAY BOOKS'},thrift:{tx:'SECOND STORY'},phones:{tx:'CASCADE'},bikes:{tx:'SPOKE & SPROCKET'},
  studio:{tx:'FOG & EASEL'},grocery:{tx:'PUGET PANTRY'},petstore:{tx:'WAG & WHISKER'},bakery:{tx:'PUDDLE & CRUMB'},threads:{tx:'DRIZZLE THREADS'},evergreen:{tx:'EVERGREEN'},lantern:{tx:'LANTERN & WICK'},station:{tx:'RAIN CITY STATION'},townhall:{},neighbor:{},arcade:{k:.35},cinema:{k:0},fogwell:{}};
 R.spec=p=>{const o=SP[p.id]||{},s=o.s||'f',side=s==='l'||s==='r',L=side?p.d:p.w,D=side?p.w:p.d,h=p.h||6,ex=o.h||(p.id==='cabin'?4.2:Math.min(h,8)),fy=p.id==='fogwell'&&typeof FGW==='object'?FWY[FGW.cur||1]-FWY[1]:0;let win=o.win;
  if(!win){const dr=s==='f'?(p.door||{x:0,w:1.8}):null,y0=1.0,y1=Math.min(5.6,ex*.70);win=[];const cut=(a,c)=>{const n=Math.max(1,Math.round((c-a)/3)),q=(c-a)/n;for(let i=0;i<n;i++)if(q>1)win.push([a+i*q+.14,a+(i+1)*q-.14,y0,y1])};if(dr&&s==='f'){cut(-L/2+.5,dr.x-dr.w/2-.35);cut(dr.x+dr.w/2+.35,L/2-.5);win.push([dr.x-.62,dr.x+.62,1.3,2.7,1]);win.push([dr.x-.8,dr.x+.8,3.2,y1,2])}else cut(-L/2+.8,L/2-.8)}
  return{p,o,s,L,D,h:ex,win,n:o.n||2,sk:o.sk==null?.42:o.sk,el:o.el||.34,ry:p.ry+(s==='b'?Math.PI:s==='l'?-Math.PI/2:s==='r'?Math.PI/2:0),k:p.id==='fogwell'&&FGW.cur===6?0:o.k==null?1:o.k,fy,fl:p.id==='fogwell'?FGW.cur:0}};
 const X=(S,u)=>(u/S.L+.5)*W,Y=(S,y)=>(1-y/S.h)*H;
 // the still part: panes, letters, what stands on the sill
 R.base=S=>{const t=mk(),q=t.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,W,H);const px=W/S.L,r=seeded(hashS(S.p.id)+5);if(S.o.cv){S.o.cv(q,X,Y,S);b.globalAlpha=1;b.drawImage(t,0,0);return}
  for(const [u0,u1,y0,y1,k] of S.win){const nx=k===1?1:Math.max(1,Math.round((u1-u0)/1.3)),ny=k===1?1:k===2?1:Math.max(2,Math.round((y1-y0)/1.5)),m=.085,w=(u1-u0)/nx,h=(y1-y0)/ny;q.fillStyle='#fff';
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)q.fillRect(X(S,u0+i*w+m),Y(S,y0+(j+1)*h-m),(w-2*m)*px,(h-2*m)*H/S.h);
   if(!k){// a plant or a jar on the sill
    q.fillStyle='rgba(0,0,0,.86)';const n=1+(r()*2.4|0);for(let i=0;i<n;i++){const u=u0+(.15+.7*r())*(u1-u0),s=.8+r()*.5,x=X(S,u),y=Y(S,y0);if(r()<.65){q.fillRect(x-.16*s*px,y-.26*s*px,.32*s*px,.3*s*px);for(let j=0;j<7;j++){const a=-1.57+(j-3)*.36+(r()-.5)*.2,l=(.45+r()*.4)*s*px;q.save();q.translate(x,y-.24*s*px);q.rotate(a);q.beginPath();q.ellipse(l*.6,0,l*.5,.085*s*px,0,0,7);q.fill();q.restore()}}
     else{q.beginPath();q.ellipse(x,y-.17*s*px,.2*s*px,.17*s*px,0,0,7);q.fill();q.fillRect(x-.05*s*px,y-.46*s*px,.1*s*px,.2*s*px)}}}}
  if(S.o.tx&&S.s==='f'){const A=S.win.filter(v=>!v[4]&&v[1]<(S.p.door?S.p.door.x:0)),B=S.win.filter(v=>!v[4]&&v[0]>(S.p.door?S.p.door.x:0));q.fillStyle='rgba(0,0,0,.82)';q.textAlign='center';q.textBaseline='middle';for(const V of [A,B])if(V.length){const a=V[0][0],c=V[V.length-1][1],y=(V[0][2]+V[0][3])/2-.1,wd=S.o.tx.split(' ');let fs=1;q.font='900 20px Georgia,serif';const ln=wd.length>1&&(c-a)<5?[wd.slice(0,Math.ceil(wd.length/2)).join(' '),wd.slice(Math.ceil(wd.length/2)).join(' ')]:[S.o.tx];fs=Math.min(...ln.map(l=>(c-a-.5)*px/q.measureText(l).width*20),1.05*px);q.font=`900 ${fs.toFixed(1)}px Georgia,serif`;ln.forEach((l,i)=>q.fillText(l,X(S,(a+c)/2),Y(S,y)+(i-(ln.length-1)/2)*fs*.95))}}
  // soft edges: down to a half and up again
  b.globalCompositeOperation='source-over';b.imageSmoothingEnabled=true;b.fillStyle='#000';b.fillRect(0,0,W,H);b.globalAlpha=.5;b.drawImage(t,.5,.5);b.globalAlpha=.5;b.drawImage(t,-.5,-.5);b.globalAlpha=1};
 // somebody walks past outside: ears tell who
 const EAR=['bear','rabbit','cat','fox','otter','ghost','dog'],pick1=a=>a[Math.random()*a.length|0];
 R.walk=(k,o)=>{const S=R.sp;if(!S)return;const d=Math.random()<.5?1:-1;R.P.push(Object.assign({k:k||pick1(EAR),d,u:-d*(S.L/2+1),v:1+Math.random()*.6,s:1.75+Math.random()*.55,f:Math.random()*6,umb:/rain|drizzle/.test(WEATHER.kind)&&Math.random()<.8||WEATHER.kind==='snow'&&Math.random()<.3},o||{}))};
 const fig=(S,a)=>{const px=W/S.L,s=a.s*px,x=X(S,a.u),bob=Math.abs(Math.sin(a.f*5))*.06*s,y=Y(S,.75)-bob,E1=(cx,cy,rx,ry,ro)=>{g.beginPath();g.ellipse(x+cx*s,y-cy*s,rx*s,ry*s,ro||0,0,7);g.fill()};g.fillStyle='rgba(0,0,0,.93)';
  if(a.k==='ghost'){E1(0,.98,.44,.5);g.fillRect(x-.44*s,y-.98*s,.88*s,.9*s);for(let i=0;i<3;i++)E1(-.29+i*.29,.08,.15,.1);return}
  const lg=Math.sin(a.f*5)*.14;g.fillRect(x+(-.17+lg)*s,y-.3*s,.14*s,.42*s);g.fillRect(x+(.04-lg)*s,y-.3*s,.14*s,.42*s);E1(0,.52,.29,.36);E1(0,1.2,.46,.42);
  if(a.k==='bear'){E1(-.34,1.56,.15,.15);E1(.34,1.56,.15,.15)}else if(a.k==='otter'){E1(-.4,1.42,.09,.09);E1(.4,1.42,.09,.09);E1(-a.d*.42,.3,.32,.08,a.d*.4)}else if(a.k==='rabbit'){E1(-.17,1.86,.1,.36,-.12);E1(.19,1.84,.1,.36,.16)}else if(a.k==='dog'){E1(-.45,1.2,.12,.3,.2);E1(.45,1.2,.12,.3,-.2)}
  else if(a.k==='horns'){for(const q of [-1,1]){g.lineWidth=.1*s;g.strokeStyle=g.fillStyle;g.beginPath();g.moveTo(x+q*.2*s,y-1.5*s);g.quadraticCurveTo(x+q*.5*s,y-1.95*s,x+q*.2*s,y-2.2*s);g.stroke()}E1(-a.d*.35,.75,.36,.42)}
  else for(const q of [-1,1]){g.beginPath();g.moveTo(x+q*.1*s,y-1.52*s);g.lineTo(x+q*.4*s,y-1.36*s);g.lineTo(x+q*.36*s,y-(a.k==='fox'?1.92:1.8)*s);g.fill()}
  if(a.k==='cat'||a.k==='fox')E1(-a.d*.42,.42,.26,a.k==='fox'?.13:.06,a.d*.7);
  if(a.umb){g.beginPath();g.ellipse(x+a.d*.1*s,y-1.72*s,.78*s,.46*s,0,Math.PI,0);g.fill();g.fillRect(x+(a.d*.1-.02)*s,y-1.75*s,.05*s,1*s)}};
 R.draw=(S,dt,na)=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(R.b,0,0);const wk=WEATHER.kind,h=hourAt(Date.now());
  for(const a of R.P){a.u+=a.d*a.v*dt;a.f+=dt*a.v;fig(S,a)}R.P=R.P.filter(a=>Math.abs(a.u)<S.L/2+2);
  if(R.tram&&!(na>.4)){const x=X(S,R.tram.u),l=9*W/S.L;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-l/2,Y(S,3.3),l,Y(S,.5)-Y(S,3.3));g.fillStyle='rgba(150,150,150,1)';g.globalCompositeOperation='multiply';g.globalCompositeOperation='source-over'}
  if(wk==='rain'||wk==='drizzle'){// water runs down the glass: dark beads with a bright rim, each its own way
   for(const f of R.flk){f.y-=f.v*dt*(.4+.6*Math.max(0,Math.sin(T*f.q+f.a)));if(f.y<.6){f.y=S.h*(.5+.25*Math.random());f.u=(Math.random()-.5)*S.L}const x=X(S,f.u+Math.sin(f.y*5+f.a)*.05),y=Y(S,f.y);g.fillStyle='rgba(0,0,0,.34)';g.fillRect(x-.6,y-9*f.s,1.3,9*f.s);g.beginPath();g.arc(x,y,1.7*f.s,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-.4,y+1.2*f.s,1,1.4)}}
  else if(wk==='snow'){g.fillStyle='rgba(0,0,0,.5)';for(const f of R.flk){f.y-=f.v*.55*dt;f.u+=Math.sin(T*.7+f.a)*.12*dt;if(f.y<.4){f.y=S.h*.75;f.u=(Math.random()-.5)*S.L}g.beginPath();g.arc(X(S,f.u),Y(S,f.y),1.5*f.s,0,7);g.fill()}}
  else if(na<.5){// a branch before the glass sways
   g.strokeStyle='rgba(0,0,0,.5)';g.fillStyle='rgba(0,0,0,.42)';const px=W/S.L;for(const e of [-1,1]){const w=Math.sin(T*.6+e)*.05+Math.sin(T*1.7+e*2)*.02;g.save();g.translate(X(S,e*S.L*.46),Y(S,S.h*.74));g.rotate((e>0?Math.PI-.35:.35)+w);g.lineWidth=.07*px;g.beginPath();g.moveTo(0,0);g.lineTo(2.6*px,0);g.stroke();for(let i=0;i<9;i++){g.save();g.translate((.5+i*.26)*px,0);g.rotate((i%2?1:-1)*(.7+w*3));g.beginPath();g.ellipse(.26*px,0,.26*px,.085*px,0,0,7);g.fill();g.restore()}g.restore()}}
  if(S.o.dots){// the mirror ball of the thrift shop: small lights wander over the walls
   g.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const a=i*2.399+T*.35,x=((i*.618+T*.035*(i%2?1:.8))%1)*W,y=H*(.10+.62*((i*.377)%1)),k=.5+.5*Math.sin(a*2);g.fillStyle=`rgba(${i%3?255:210},${i%3?236:225},${i%3?205:255},${(.55*k*(na>.4?1:.5)).toFixed(2)})`;g.beginPath();g.ellipse(x,y,2.1,2.9,0,0,7);g.fill()}g.globalCompositeOperation='source-over'}
  R.t.needsUpdate=true};
 // beams and dust: quads with the pools' soft round picture
 const NB=5,ND=44,im=R.im=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2),POOLS.m.clone(),NB+ND);im.material.opacity=1;im.material.polygonOffset=false;im.frustumCulled=false;im.renderOrder=3;im.visible=false;im.name='roomdust';for(let i=0;i<NB+ND;i++)im.setColorAt(i,C.setRGB(0,0,0));scene.add(im);
 R.D=Array.from({length:ND},()=>({x:0,y:0,z:0,a:Math.random()*7,s:.010+Math.random()*.013,q:.2+Math.random()*.4}));
 const M4=new THREE.Matrix4(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),v3=new THREE.Vector3(),pv=new THREE.Vector3();
 const inW=(S,x,y,z,d)=>{const t=(z-S.D/2)/d.z;if(t<0)return 0;const u=x-d.x*t,v=y-d.y*t;for(const q of S.win)if(u>q[0]&&u<q[1]&&v>q[2]&&v<q[3])return 1;return 0};
 // three lamps of the room that really light walls, faces and floor after dark (the three moving lights of the town's light picture rest indoors)
 const LP=[];R.lamps=p=>{LP.length=0;{const H=HEARTHBY[p.id];if(!(R.SP[p.id]&&R.SP[p.id].lp)&&H&&H.lit&&H.x!=null&&(p.id!=='home'||!nestWant()))LP.push({x:0,z:0,wx:H.x,wz:H.z+(p.id==='cabin'?Math.cos(p.ry)*1.1:0),y:1.5,c:new THREE.Color('#FF9A48'),h:H,q:1.25})}const own=R.SP[p.id]&&R.SP[p.id].lp;if(own){for(const [x,y,z,c,w0,q,fire] of own){const w=toWorld(p,x,z);LP.push({x,z,y,wx:w.x,wz:w.z,c:new THREE.Color(c),w:w0,q,h:fire?{}:null})}return}const L=LIGHTSPOTS.filter(l=>l.pid===p.id).map(l=>({x:l.lx,y:l.ly,z:l.lz,c:new THREE.Color(l.color||'#ffcf80'),k:l.kind}));const H=HEARTHBY[p.id];const K=p.keeperAt;const sc=l=>(K?-Math.hypot(l.x-K[0],l.z-K[1]):0)-Math.abs(l.z)*.2;L.sort((a,b)=>sc(b)-sc(a));for(const l of L){if(LP.length>=3)break;if(LP.some(q=>Math.hypot(q.x-l.x,q.z-l.z)<1.9))continue;const w=toWorld(p,l.x,l.z);LP.push({x:l.x,z:l.z,wx:w.x,wz:w.z,y:l.y,c:l.c})}};
 // the walls of the room do not stand in the light's way (it comes through their windows); given back when he leaves
 const WS=[];R.walls=p=>{for(const m of WS)m.castShadow=true;WS.length=0;if(!p)return;const B=new THREE.Box3(),c=new THREE.Vector3(),z=new THREE.Vector3();p.obj.updateMatrixWorld(true);for(const o of p.obj.children.concat(p.inner&&p.inner.children||[]))if(o.isMesh&&o.castShadow){B.setFromObject(o);B.getSize(z);if(Math.max(z.x,z.z)>Math.min(p.w,p.d)*.7&&z.y>3){WS.push(o);o.castShadow=false}}for(const w of p.walls||[])if(w[0].castShadow){WS.push(w[0]);w[0].castShadow=false}};
 const dl=new THREE.Vector3(),LC=new THREE.Color();
 R.tick=()=>{const p=IN.on?byId[IN.pid]:null,on=R.on&&p&&!SET.saver&&TIER.n>=0;if(!on){if(R.k||R.pid){R.k=0;R.pid=null;R.walls(null);U.tlF.value.w=0;im.visible=false;U.tlK.value.x=Math.min(U.tlK.value.x,U.tlK.value.x)}return}
  const now=performance.now(),dt=Math.min(.1,(now-(R.l||now))/1000);R.l=now;if(R.pid!==p.id||R.so!==R.SP[p.id]||R.sp.fl!==(p.id==='fogwell'?FGW.cur:0)){R.pid=p.id;R.so=R.SP[p.id];R.walls(p);const S=R.sp=R.spec(p);R.base(S);R.P=[];R.nx=T+1.5;R.trT=T+14+Math.random()*30;R.tram=0;R.flk=Array.from({length:46},()=>({u:(Math.random()-.5)*S.L,y:Math.random()*S.h*.75,v:.5+Math.random()*1.1,s:.6+Math.random()*.6,a:Math.random()*7,q:.5+Math.random()*1.5}));R.lamps(p);for(const d of R.D){d.x=(Math.random()-.5)*7;d.y=.5+Math.random()*4;d.z=(Math.random()-.5)*S.D*.8}R.tk=0}
  const S=R.sp,h=hourAt(Date.now()),na=nightAmt,F=R.cfg,wk=WEATHER.kind,ov=cl((WEATHER.over-.2)/.35,0,1),go=RIMS.gold*(1-ov*.7),t01=cl((h-SUN.rise)/(SUN.set-SUN.rise),0,1);
  // the way of the light: low in the morning and before evening, from the other side after noon
  let sk=(S.s==='f'?(t01<.5?1:-1):1)*S.sk,el=S.el*lerp(1,.62,go);if(na>.5){sk=-S.sk*.8;el=S.s==='f'?.20:S.el*.7}
  // the tram: by night its lamps swing the pattern through the room
  if(!R.tram&&T>R.trT&&S.s==='f'){const d=Math.random()<.5?1:-1;R.tram={u:-d*(S.L/2+7),d,t:0}}let sw=0;if(R.tram){const a=R.tram;a.t+=dt;a.u+=a.d*5.5*dt;if(na>.4){const q=a.t/3.4;sw=q<1?Math.sin(q*Math.PI):0;if(q<1)sk=lerp(1.25,-1.25,q)*-a.d}if(Math.abs(a.u)>S.L/2+8&&a.t>3.5){R.tram=0;R.trT=T+45+Math.random()*70}}
  dl.set(sk,-el,-1);const c=Math.cos(S.ry),s=Math.sin(S.ry);U.tlR.value.set(p.x,p.z,c,s);U.tlD.value.set(sk,-el,-1,S.D/2);U.tlN.value.set(-S.L/2,1/S.L,S.fy,1/S.h);
  C.set('#FFE3B4').lerp(LC.set('#FFAE62'),go).lerp(LC.set('#C6D8EE'),ov*.9).lerp(LC.set('#86A6FF'),na);if(sw)C.lerp(LC.set('#FFD9A0'),sw);
  let str=lerp(lerp(F.day,F.gold,go),F.grey*(wk==='snow'?1.15:1),ov);str=lerp(str,F.night*(S.s==='b'?.62:1),na)+sw*.75;R.k+=(1-R.k)*Math.min(1,dt*3+.02);str*=S.k*(R.kk==null?1:R.kk);U.tlF.value.set(C.r,C.g,C.b,str);if(LP.length)U.tlK.value.x=Math.max(U.tlK.value.x,.0045);
  // the sun stands where the light comes from, so tables, lamps and people throw their shadow into it
  {const wx=dl.x*c+dl.z*s,wz=-dl.x*s+dl.z*c,l=60/Math.hypot(wx,dl.y,wz);sun.position.set(camS.tx-wx*l,-dl.y*l,camS.tz-wz*l);sun.target.position.set(camS.tx,0,camS.tz);sun.target.updateMatrixWorld();if(now>(R.sh||0)){R.sh=now+(sw?0:45);sun.shadow.needsUpdate=true}}
  // the rest of the room steps back a little: by day cooler, in the evening darker, so the light has something to do
  hemi.intensity*=S.k?lerp(lerp(F.amb,.9,ov),F.ambN,na):1;if(na<.6)hemi.color.lerp(LC.set(ov>.5?'#DDE6F2':'#F6F4EE'),.72*(1-na)*(1-.7*go));sun.intensity*=lerp(.26,.5,na);
  // who walks past
  if(T>R.nx){R.nx=T+(h>7&&h<21?3+Math.random()*7:25+Math.random()*40);R.walk(SEASON.snowy&&Math.random()<.03?'horns':0)}
  if(now>R.tk){const d=Math.min(.2,(now-(R.tl||now))/1000);R.tl=now;R.tk=now+70;R.draw(S,d,na)}
  // beams and dust
  im.visible=true;const wd=(x,y,z,o)=>o.set(p.x+x*c+z*s,y,p.z-x*s+z*c);wd(0,0,0,v1);const bk=str*(S.s==='f'?.028:.060)*(1-.5*na),cam=camera.position;let n=0;
  for(const q of S.win){if(n>=NB)break;if(q[4])continue;const u=(q[0]+q[1])/2,v=(q[2]+q[3])/2,len=Math.min(v/el,S.D*.95)*Math.hypot(sk,el,1),dn=dl.clone().normalize();wd(u+dn.x*len*.5,v+dn.y*len*.5,S.D/2+dn.z*len*.5,pv);wd(dn.x,dn.y,dn.z,v1);v1.x-=p.x;v1.z-=p.z;v2.subVectors(cam,pv).normalize();v3.crossVectors(v1,v2).normalize();v2.crossVectors(v3,v1);M4.makeBasis(v1.clone().multiplyScalar(len*.62),v3.clone().multiplyScalar((q[1]-q[0])*.62),v2);M4.setPosition(pv);im.setMatrixAt(n,M4);im.setColorAt(n,LC.copy(C).multiplyScalar(bk*R.k));n++}
  for(;n<NB;n++){M4.makeScale(0,0,0);im.setMatrixAt(n,M4)}
  v3.setFromMatrixColumn(camera.matrixWorld,0);v2.setFromMatrixColumn(camera.matrixWorld,1);const yx=(YOU.x-p.x)*c-(YOU.z-p.z)*s,yz=(YOU.x-p.x)*s+(YOU.z-p.z)*c;
  for(const d of R.D){d.a+=dt*d.q;d.x+=Math.sin(d.a)*.05*dt+.02*dt;d.y+=(Math.sin(d.a*.7+d.s*900)*.05-.012)*dt;d.z+=Math.cos(d.a*.9)*.05*dt;const ox=S.s==='l'?-yz:S.s==='r'?yz:S.s==='b'?-yx:yx,oz=S.s==='l'?yx:S.s==='r'?-yx:S.s==='b'?-yz:yz;if(d.x>ox+4)d.x-=8;if(d.x<ox-4)d.x+=8;if(d.z>oz+3)d.z-=8;if(d.z<oz-5)d.z+=8;if(d.y<.35)d.y+=3.6;if(d.y>4.2)d.y-=3.6;
   const lit=inW(S,d.x,d.y,d.z,dl);d.l=(d.l||0)+((lit?1:0)-(d.l||0))*Math.min(1,dt*2.5);wd(d.x,d.y,d.z,pv);const z=d.s;M4.makeBasis(v1.copy(v3).multiplyScalar(z),pv.clone().copy(v2).multiplyScalar(z),v1.clone().crossVectors(v3,v2));wd(d.x,d.y,d.z,pv);M4.setPosition(pv);im.setMatrixAt(n,M4);im.setColorAt(n,LC.copy(C).multiplyScalar(cl(d.l*str*1.3*(.55+.45*Math.sin(d.a*2.3)),0,1)));n++}
  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true};
 FXM.nb=1;STYLE.skyHooks.push(()=>E(R.tick));
 // the three lamps
 {const f=b8Frame;b8Frame=function(){f.apply(this,arguments);if(!IN.on||!R.pid||!R.on)return;E(()=>{const na=nightAmt,k=R.cfg.lamp*(.25+.75*na),M=U.tlM.value,D=U.tlC.value;U.tlK.value.x=Math.max(U.tlK.value.x,.0045);for(let i=0;i<3;i++){const l=LP[i];if(!l){D[i].set(0,0,0);continue}M[i].set(l.wx,l.wz,Math.max(1.6,l.y-.9),l.w||.34);const fl=l.h?.92+.10*Math.sin(T*9.1)*Math.sin(T*5.3+1)+.06*Math.sin(T*17.3):1+.03*Math.sin(T*7+i*2)*Math.sin(T*3.1+i);D[i].set(l.c.r,l.c.g*.92,l.c.b*.8).multiplyScalar(k*fl*(l.q||1))}})}}
 window.__rl=R;const HK=m=>{m.roomLight2=()=>({on:R.on,pid:R.pid,err:R.err,F:U.tlF.value.toArray().map(v=>+v.toFixed(2)),D:U.tlD.value.toArray().map(v=>+v.toFixed(2)),win:R.sp&&R.sp.win,pass:R.P.length,lamps:LP.map(l=>[l.x,l.y,l.z])})};STYLE.hooks.push(HK);if(window.__mocha)HK(window.__mocha)}
;1
