// ---- KP 6: RINGS ON HIS HORNS. Five rings, two horns, one thumb: flick up from the lower half. He stands like a post and does not help. (He helps.) ----
function kpHoop(){const m=new Date().getMonth(),s=m===11||m<2?0:m<5?1:m<8?2:3;if(KP.hg&&KP.hs===s)return KP.hg;const P=[];
 if(s===0){P.push({g:'t:.2,.046,7,18',c:'#3D7350'});for(let i=0;i<14;i++){const a=i/14*6.283,r=i%2?.225:.175;P.push({g:'k',c:i%3?'#4F8A5F':'#33634A',p:[Math.cos(a)*r,Math.sin(a)*r,(i%2?1:-1)*.03],s:[.032,.09,.032],r:[(i%2?1:-1)*.7,0,a+.9]})}for(let i=0;i<6;i++){const a=i/6*6.283+.4;P.push({g:'sp:6,4',c:'#D23B2E',p:[Math.cos(a)*.2,Math.sin(a)*.2,.048],s:.022})}for(const k of [-1,1])P.push({g:'sp:6,4',c:'#D23B2E',p:[k*.05,-.2,.055],s:[.05,.035,.022],r:[0,0,k*.4]})}
 else if(s===1){P.push({g:'t:.2,.03,6,18',c:'#A8B45A'},{g:'t:.205,.018,5,18',c:'#7E8F3E',p:[0,0,.022]});for(let i=0;i<6;i++){const a=i/6*6.283;P.push({g:'sp:6,4',c:'#F2A9C0',p:[.2+Math.cos(a)*.035,Math.sin(a)*.035,.035],s:[.026,.026,.014]})}P.push({g:'sp:6,4',c:'#F2C94E',p:[.2,0,.05],s:.017})}
 else if(s===2)P.push({g:'t:.2,.052,8,20',c:'#D8463A',c2:'#FBF3E4',ck:[8,1]});
 else P.push({g:'t:.2,.036,6,18',c:'#C9A26B'},{g:'t:.2,.037,5,18',c:'#A87E4A',c2:'#D9B684',ck:[18,1]},{g:'t:.045,.02,5,10',c:'#8A5F36',p:[0,-.21,.02],r:[0,1.2,0]});
 KP.hs=s;return KP.hg=mergeParts(P,null)}
KP.hoops=[];// what he wears: {m, horn 0/1 or -1 = tongue}
function kpHoopsOff(){for(const h of KP.hoops)if(h.m.parent)h.m.parent.remove(h.m);KP.hoops.length=0;KP.hoopT=0}
KR.rings=()=>{if(KR.on)return false;if(TK.open||V21P.arv||popBusy()&&(KP.try_>0||document.body.classList.contains('talking'))){if(KP.try_>14){KP.try_=0;return false}KP.try_++;if(TK.open)try{talkClose()}catch(e){}if(V21P.arv)p21ArvEnd(true);setTimeout(()=>KR.rings(),140);return true}KP.try_=0;
 const B=krB();if(kpNo()||KR.busy()||!B){if(!/asleep|inside/.test(kpNo())&&KR.dist()<20)KR.say(KRRIDE.busy);return false}try{if(YOU.seat)youStand();tapStop()}catch(e){}JOY.x=JOY.y=0;kpHush();
 // a free lane: where you stand now if that is possible, else the next direction round him
 const p=KR.pos(),a0=Math.atan2(YOU.x-p.x,YOU.z-p.z),D=4.5;const W=kpWho(),near=(s,c,L)=>W.some(w=>{const x=w[0]-p.x,z=w[1]-p.z,u=x*s+z*c;return u>.4&&u<L&&Math.abs(x*c-z*s)<1.25});let lane=null;for(let i=0;i<48&&lane==null;i++){const j=i%24,a=a0+(j%2?1:-1)*Math.ceil(j/2)*.262,s=Math.sin(a),c=Math.cos(a);if(kpSeg(p.x+s*1.2,p.z+c*1.2,p.x+s*(D+(i<24?3.3:.4)),p.z+c*(D+(i<24?3.3:.4)),i<24?.42:.3)&&!near(s,c,i<24?9:5.6)&&youFree(p.x+s*D,p.z+c*D)&&Math.abs(navFloor(p.x+s*D,p.z+c*D)-p.y)<.3)lane=a}
 if(lane==null){KR.say(KRRIDE.busy);return false}
 const X=KRTOSS,sx=Math.sin(lane),cz=Math.cos(lane),Y=[p.x+sx*D,p.z+cz*D],rx=cz,rz=-sx,V=Array.from({length:8},()=>new THREE.Vector3());// (rx,rz) = to the right of the picture
 let left=5,score=0,hits=0,ph='in',t=0,fly=null,dn=null,said=0,hint=0,drop=[],best=krS().rt;const cnt=[0,0];kpHoopsOff();
 const mk=()=>{const m=new THREE.Mesh(kpHoop(),CHIBI_MAT);m.castShadow=false;m.scale.setScalar(1.12);return m};let cur=null;const next=()=>{cur=left>0?mk():null;if(cur)scene.add(cur)};
 const lat=v=>(v.x-p.x)*rx+(v.z-p.z)*rz,pill=()=>kpPill(left||fly?`${'●'.repeat(left)}${'○'.repeat(5-left)}  ${hint?'':'flick up'}`:null);
 const toss=(dx,dy)=>{if(ph!=='go'||fly||!cur||left<1)return;hint=1;left--;const len=Math.hypot(dx,dy),ang=kpC(Math.atan2(dx,Math.max(8,-dy)),-.9,.9),hR=B.at('hornR',V[0]),hL=B.at('hornL',V[1]),tg=B.at('tongue',V[2]),hy=(hR.y+hL.y)/2,hx=(Math.abs(lat(hR))+Math.abs(lat(hL)))/2;
   // direction: a flick 20 degrees to the side is a horn; strength: 60 to 190 px is the good range, 85 and straight is the tongue
   const x=ang/.36*hx,pw=kpC((len-125)/125,-1.1,1.6),y=hy+pw*(pw>0?.9:1.15)+.05;let to=null,need=0,k=-1,bd=9;
   for(const [i,h] of [[0,hR],[1,hL]]){const e=lat(h)-x,d=Math.abs(e);if(d<bd){bd=d;k=i;need=e}}
   const okY=pw>-.62&&pw<1.02;if(okY&&bd<.42){to='horn'}else if(Math.abs(ang)<.17&&pw<-.06&&pw>-.72){to='tongue';need=lat(tg)-x}
   const h=k?hL:hR;const e=to==='horn'?[lat(h),h.y+.12]:to==='tongue'?[lat(tg),tg.y+.1]:[x,y];
   fly={t:0,m:cur,to,k,e,lean:to==='horn'&&Math.abs(need)>.2?need:0,a:[YOU.x+rx*.34,navFloor(YOU.x,YOU.z)+1.35,YOU.z+rz*.34],sp:0,d:.75,x,y};cur=null;visitor.rotation.y=YOU.yaw;youGesture('wave',.45);try{sfx('whoosh',{x:YOU.x,z:YOU.z,g:.3})}catch(e){}};
 const down=e=>{if(!KR.on||KR.on.k!=='rings'||!e.target||e.target.id!=='c')return;if(dn&&e.pointerId!==dn.id)return;dn={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}},
  up=e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn=null;if(dy<-26)toss(dx,dy);else if(Math.hypot(dx,dy)>40&&!hint)kpPill(`${'●'.repeat(left)}${'○'.repeat(5-left)}  flick up`)};
 addEventListener('pointerdown',down,true);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
 const R=KR.start('rings',{btn:'Enough',sec:240,toss,ft:()=>fly?fly.t:9,
  you(dt,R){YOU.moving=0;const dx=Y[0]-YOU.x,dz=Y[1]-YOU.z,d=Math.hypot(dx,dz),v=visitor;if(d>.03){const m=Math.min(d,(d>2?6:3.2)*dt);YOU.x+=dx/d*m;YOU.z+=dz/d*m;YOU.yaw+=ctlN((d>.5?Math.atan2(dx,dz):lane+Math.PI)-YOU.yaw)*Math.min(1,dt*10);YOU.moving=d>.15?.6:0}else YOU.yaw+=ctlN(lane+Math.PI-YOU.yaw)*Math.min(1,dt*10);v.position.set(YOU.x,navFloor(YOU.x,YOU.z),YOU.z);v.rotation.set(0,YOU.yaw,0);return true},
  frame(dt,R){t+=dt;if(camS.mode!=='walk'||IN.on||TK.open){KR.stop('left');return}const n=krT();n.ry+=ctlN(lane-n.ry)*Math.min(1,dt*5);KR.o.rotation.y=n.ry;
   if(ph==='in'){if(!said){said=1;KR.say(X.start[0],5.2)}if(t>.5&&(!KR.ps||KR.ps.n!=='toss'))KR.pose('toss',0,{});if(t>1.5&&Math.hypot(Y[0]-YOU.x,Y[1]-YOU.z)<.1){ph='go';next();pill()}}
   if(ph==='end'){if(t>5.4)KR.stop('done')}},
  cam(dt,R){const o=KR.o.position,f=navFloor(YOU.x,YOU.z),q=R.q=Math.min(1,(R.q||0)+dt/1.1),land=innerWidth>innerHeight,cx=Y[0]+sx*3.35+rx*1.32,cz2=Y[1]+cz*3.35+rz*1.32;if(q<=dt/1.1+1e-6)kpGl(1.1,1);
   camera.position.set(cx,f+2.45,cz2);camera.lookAt(o.x+rx*.05,o.y+(land?2.1:2.05),o.z+rz*.05);camera.fov=land?38:44;camera.updateProjectionMatrix();camS.yaw=CTL.h=lane;kpGlide(dt);
   if(cur){const u=visitor.userData;cur.position.set(YOU.x+rx*.36-sx*.2,visitor.position.y+1.18+(wdCalm()?0:Math.sin(R.t*3)*.025),YOU.z+rz*.36-cz*.2);cur.rotation.set(-.35,lane+Math.PI,0)}
   const F=fly;if(F){F.t+=dt;const m=F.m,T1=F.d;if(F.t<T1){const k=F.t/T1,wx=p.x+rx*F.e[0],wz=p.z+rz*F.e[0],far=F.to?1:1.22,tx=F.a[0]+(wx-F.a[0])*far,tz=F.a[2]+(wz-F.a[2])*far;m.position.set(F.a[0]+(tx-F.a[0])*k,F.a[1]+(F.e[1]-F.a[1])*k+Math.sin(Math.PI*k)*(F.to==='tongue'?.35:.75),F.a[2]+(tz-F.a[2])*k);m.rotation.set(-1.15+k*.35,lane+Math.PI,F.t*9);
      if(F.lean&&F.t>T1-.24&&!F.ln){F.ln=1;KR.pose('toss',0,{lean:kpC(-F.lean*.6,-.34,.34)})}}
     else if(F.to==='horn'){const k=Math.min(1,(F.t-T1)/.55);if(!F.h){F.h=1;hits++;score++;F.n=cnt[F.k]++;KP.hoops.push({m,horn:F.k,n:F.n});try{sfx('clink',{x:o.x,z:o.z,g:.7})}catch(e){}KR.bell(.9,1+hits*.05);if(F.lean)setTimeout(()=>{if(KR.on===R&&ph==='go')KR.pose('toss',0,{})},420);say1(hits%2||hits===5?X.hit:null,2.8)}B.ring(m,F.k,k*k*(3-2*k),Math.min(3,F.n));m.rotateZ(F.t*6*(1-k));if(k>=1){fly=null;after()}}
     else if(F.to==='tongue'){if(!F.h){F.h=1;hits++;score+=2;KP.hoops.push({m,horn:-1});try{sfx('boing',{x:o.x,z:o.z,g:.4})}catch(e){}KR.bell(.7);say1(X.tongue,4)}if(F.t>T1+.5){fly=null;after()}}
     else{// past him: into the snow, with a small puff
      const g=F.t-T1,y=navFloor(m.position.x,m.position.z)+.06;if(!F.v){F.v=1;F.q=[(p.x+rx*F.e[0]-F.a[0])*1.22/T1,(p.z+rz*F.e[0]-F.a[2])*1.22/T1];F.y0=m.position.y;say1(Math.random()<.75?X.miss:null,3)}m.position.x+=F.q[0]*dt*.62;m.position.z+=F.q[1]*dt*.62;m.position.y=Math.max(y,F.y0-.8*g-5*g*g);m.rotation.x+=(-1.57-m.rotation.x)*Math.min(1,dt*6);if(m.position.y<=y+.001){try{sfx('tok',{x:m.position.x,z:m.position.z,g:.4,k:1.2})}catch(e){}p21Puffs(m.position.x,y+.05,m.position.z,4,.5);m.rotation.x=-Math.PI/2;drop.push(m);fly=null;after()}}}
   kpTongue()},
  end(why,R){removeEventListener('pointerdown',down,true);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);document.body.classList.remove('kptoss');kpPill(null);const vv=visitor;vv.rotation.set(0,YOU.yaw,0);YOU.moving=0;if(cur)scene.remove(cur);if(fly&&!fly.h)scene.remove(fly.m);if(!KP.tele&&camS.mode==='walk'&&!IN.on){CTL.p=.42;KP.gl={t:0,d:.8,p:camera.position.clone(),q:camera.quaternion.clone(),f:0};if(why!=='talk')KR.hold('kpbye',5)}KP.hoopT=KP.hoops.length?Date.now()+6e5:0;setTimeout(()=>{for(const m of drop)if(m.parent)m.parent.remove(m)},2e4);KR.pass=Math.max(KR.pass,Date.now()+3e4)}});
 if(!R)return false;document.body.classList.add('kptoss');return true;
 function say1(L,s){if(L)KR.say(p21Pick(L),s)}
 function after(){pill();if(left>0){next();return}ph='end';t=0;kpPill(null);KR.pose('toss',0,{peek:1});const K=krS();if(hits)KR.mark('rh',(K.rh|0)+hits);if(score>(K.rt|0))KR.mark('rt',Math.min(9,score));try{if(hits)youRelAdd('krampus',hits>=5?3:1)}catch(e){}
  setTimeout(()=>{if(KR.on!==R)return;KR.say(hits>=5?X.full[0]:hits?X.some[0]:X.none[0],4.6,{n:['none','one','two','three','four','five'][hits]});if(hits>=3){try{setFace(KR.o,'happy',3)}catch(e){}if((krS().rk.krring|0)!==dkey(Date.now())){KR.mark('rk.krring');setTimeout(krlLicorice,1900)}}},900);
  try{if(mocha.visible&&G.mode!=='trip'&&!G.sleep&&hits&&Math.hypot(G.x-p.x,G.z-p.z)<12)emote(mocha,'sparkle',2)}catch(e){}
  if(hits>=5&&!(krS().fl&16))try{KR.mark('fl',16);newsPush('visitor',KRMORE.toss,'square',Date.now(),['krampus'],true)}catch(e){krE(e,'news')}}};
// a ring on the tongue goes where the tongue goes
function kpTongue(){const B=krB();if(!B)return;for(const h of KP.hoops)if(h.horn<0){if(h.m.parent!==scene)scene.add(h.m);B.at('tongue',h.m.position);h.m.position.y+=.02;h.m.rotation.set(-1.2,KR.o.rotation.y,.3);h.m.visible=KR.o.visible}}
{const b0=fsBend;fsBend=function(){if(KP.hoops.length&&!KR.on)try{if(KP.hoopT&&Date.now()>KP.hoopT)kpHoopsOff();else kpTongue()}catch(e){KP.hoops.length=0}return b0.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='body.kptoss #joy{display:none!important}body.kptoss #kppill{left:16px;transform:none;min-height:48px;bottom:calc(28px + env(safe-area-inset-bottom));letter-spacing:.06em}';document.head.appendChild(st)}
