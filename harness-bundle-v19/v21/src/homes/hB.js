// v21 homes B: his door's leaf gets real iron (fern hinges), the knocker, the slot and the ghost window that glows when he is home; his lanterns join the porch light
function hmLeaf(){const d=DBY.home;if(!d||!d.leaves.length)return;const L=d.leaves[0],w=L.lw,h=L.lh,fy=.66-(d.y0||0),I=HMC.iron,z=.064;
  const g=K.part(()=>{K.seed(7);
    for(const [y,ox,k] of [[.62,0,1],[h-.84,.17,.82]]){K.box(I,ox+.48*k,y,z+.012,.9*k,.075,.024,{e:.006});K.box(I,ox+.05*k,y,z+.02,.12,.17,.04,{e:.01});for(let i=0;i<3;i++)K.sph(I,ox+(.14+i*.28)*k,y,z+.03,.022,{n:5,m:3});// v21 critic: the top hinge rides above the ghost window, moved in and shortened to stay on the lancet
      const rib=[];for(let i=0;i<=8;i++){const t=i/8;rib.push([ox+(.92+t*.52)*k,y+Math.sin(t*2.4)*.15,z+.012])}K.tube(I,rib,.016,4);
      for(let i=1;i<8;i++){const [x,yy]=rib[i],l=.17*k*(1-i/9.5);for(const s of [-1,1]){const a=s*.75+Math.PI/2,dx=Math.cos(a)*l,dy=Math.sin(a)*l;K.face('vc',I,s>0?[[x,yy,z+.024],[x+.03,yy,z+.024],[x+dx+.015,yy+dy,z+.024]]:[[x+.03,yy,z+.024],[x,yy,z+.024],[x+dx+.015,yy+dy,z+.024]])}}
      const e=rib[8],sp=[];for(let q=0;q<=10;q++){const a=q/10*Math.PI*1.7,r=.085*k*(1-q/15);sp.push([e[0]+Math.sin(a)*r,e[1]+.085-Math.cos(a)*r,z+.012])}K.tube(I,sp,.014,4)}
    // letter slot (BODY.slot) and the little ghost knocker (BODY.knock), both above the floor at the door
    K.box(HMC.brass,w*.5,fy+BODY.slot,z+.015,.38,.1,.03,{e:.01});K.box('#3A2A1E',w*.5,fy+BODY.slot,z+.032,.3,.026,.01,{e:0});
    const ky=fy+BODY.knock;K.plate('#E4E6EE',w*.5,ky+.07,z+.03,[[-.1,-.11],[-.1,.04],[-.065,.12],[0,.15],[.065,.12],[.1,.04],[.1,-.11],[.05,-.07],[0,-.11],[-.05,-.07]],.045,{e:.012});for(const s of [-1,1])K.sph('#26324A',w*.5+s*.036,ky+.09,z+.056,.015,{n:5,m:3});K.sph('#F2A7BC',w*.5,ky+.035,z+.056,.012,{n:5,m:3});
    K.tube(HMC.brass,Array.from({length:13},(_,i)=>{const a=i/12*Math.PI*2;return[w*.5+Math.sin(a)*.075,ky-.11+Math.cos(a)*.075,z+.075]}),.013,5);
    // the ghost window's iron frame (the glass is its own little mesh below)
    const gy=fy+1.9,G=HMS.G;K.plate(I,w*.5,gy,z+.01,G.map(([x,y])=>[x*1.3,y*1.24+(y>0?.02:-.01)]),.03,{e:.008,holes:[G]});K.box(I,w*.5,gy,z+.03,.022,.5,.02,{e:0});
    if(hmSeason()==='winter'){const P=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI*2;P.push([w*.5+Math.sin(a)*.34,gy-.02+Math.cos(a)*.34,z+.09])}K.tube('#2F5A3E',P,.07,6);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;K.tuft(w*.5+Math.sin(a)*.34,gy-.06+Math.cos(a)*.34,z+.1,.12,'#3E7048',5)}K.box('#C94F4F',w*.5,gy-.36,z+.14,.16,.12,.04,{e:.01});for(const s of [-1,1])K.box('#C94F4F',w*.5+s*.07,gy-.46,z+.14,.05,.16,.03,{rz:s*.3,e:0})}
  },false,hmVM());
  HMS.winM=lam('#2E3552',{emissive:'#ffc070',emissiveIntensity:0});const gw=K.part(()=>K.plate('#ffffff',w*.5,fy+1.9,z+.004,HMS.G,.012,{e:0}),false,{vc:HMS.winM});
  const grp=new THREE.Group();grp.name='hmLeaf';grp.add(g,gw);L.piv.add(grp);HMS.leafG=grp;HMS.door=d;
  const q=toWorld(byId.home,0,d.s.z+byId.home.d/2+.1);HMS.winGlow=glowPt(q.x,d.y0+fy+1.9,q.z,'#FFC878',1.1,.5,0,'home');glowSet(HMS.winGlow,0)}
HMS.G=[[-.21,-.2],[-.21,.06],[-.16,.18],[-.08,.25],[0,.27],[.08,.25],[.16,.18],[.21,.06],[.21,-.2],[.14,-.13],[.07,-.2],[0,-.13],[-.07,-.2],[-.14,-.13]];
// his lanterns in the porch light (the porch rule decides when they burn; they are found by place, not by an old material)
function hmPorch(){const P=PORCH.home,h=byId.home;if(!P)return;const add=(x,y,z,c,s,a)=>{const i=glowPt(x,y,z,c,s,a,0,'home');if(i>=0){P.glow.push(i);P.ga.push(a)}return i};
  for(const q of HMS.lan||[])add(q[0],q[1],q[2],'#FFD08A',1.6,.75);if(HMS.wallLan){const w=toWorld(h,HMS.wallLan[0],HMS.wallLan[2]);add(w.x,HMS.wallLan[1],w.z,'#D6EAFF',1.5,.8);const l=toWorld(h,.6,h.d/2+2.75);const pi=poolAdd(l.x,l.z,1.9,'#CFE2FF',0,.69,'home');if(pi>=0)P.pool.push(pi)}
  P.cur=-1;// moves the note card to the new lantern
  if(P.cardI!=null&&P.cardI>=0){const nd=DIM.node[P.cardI];if(nd&&HMS.wallLan){nd.position.set(HMS.wallLan[0]+.3,HMS.wallLan[1]-.62,h.d/2+2.2+.06);diSync(P.cardI)}}}
// every frame: the leaf's iron hides with the shell; the ghost window glows when he is home after dark, and his shadow passes it now and then
function hmTick(dt){const L=HMS.leafG;if(!L)return;const h=byId.home,op=h.shell&&h.shell[0]?h.shell[0].opacity:1;
  // what nobody can see is not drawn: the back and sides from the front, the empty-house dressing while the house is shut and you are outside
  {const cp=camera.position,lx=cp.x-h.x,lz=cp.z-h.z,bk=HMS.backG,hw=h.hideW&&h.hideW[0];if(bk){const see=lz<-h.d/2-.2||Math.abs(lx)>h.w/2+.2;if(!see)bk.visible=false;else if(!(hw&&hw[3]))bk.visible=true}
   const out=!IN.on&&op>.99&&!(Math.abs(lx)<h.w/2+.5&&Math.abs(lz-1.05)<h.d/2+1.3&&cp.y<h.h+3);if(HMS.nestH)HMS.nestH.visible=!out;if(HMS.wallH)HMS.wallH.visible=!out&&!!HMS.wallH.userData.on}L.visible=op>.35&&!IN.on;HMS.t+=dt;{const m0=h.shell&&h.shell[0],v=!!(m0&&m0.visible)&&op>.04;for(const m of HMS.glass||[]){m.opacity=op;m.visible=v}}
  if((HMS.acc=(HMS.acc||0)-dt)>0)return;HMS.acc=.1;if((HMS.sy=(HMS.sy||0)+1)%10===0)try{hmSync()}catch(e){}let home=false;try{home=occOf('home').ids.includes('mocha')}catch(e){}
  const want=home?Math.min(1,LX.dark*1.25):0;HMS.wk=(HMS.wk||0)+(want-(HMS.wk||0))*.12;const ph=(HMS.t%23)/23,sh=ph>.82&&ph<.9?Math.sin((ph-.82)/.08*Math.PI):0;
  HMS.winM.emissiveIntensity=HMS.wk*1.25*(1-.75*sh);if(HMS.winGlow>=0)glowSet(HMS.winGlow,+(HMS.wk*.5*(1-.6*sh)).toFixed(3))}
{const t0=performance.now();try{hmSync()}catch(e){}try{hmLeaf()}catch(e){console.error('hmLeaf',e)}try{hmPorch()}catch(e){console.error('hmPorch',e)}HMS.ms+=performance.now()-t0}V21.tick.push(dt=>hmTick(dt));
V21.tick.push(dt=>{try{hmWillaTick(dt)}catch(e){HMS.err++}});V21.night.push((k,h)=>{if(HMW.pool>=0)poolSet(HMW.pool,+(k*.85).toFixed(2))});
V21.tick.push(dt=>{try{hmWendellTick(dt)}catch(e){HMS.err++}});
function hmNestLate(){if(HMS.nestTry)return;HMS.nestTry=1;try{const p=byId.home;if(!p||!HMS.ngLate)return;const w=hmNest(p,HMS.ngLate);w.traverse(o=>{o.userData.bk=1});p.inner.add(w);HMS.nestT=1;nestVis()}catch(e){console.error('hmNest late',e)}}
setTimeout(hmNestLate,1200);V21.tick.push(()=>{if(!HMS.nestTry&&BOOT.shown)hmNestLate()});// v21 critic: on a fast phone the town may show before 1.2 s: then it is built before that first frame is drawn, never after// the empty-house dressing, built just after the start
