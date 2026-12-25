// ==== V23 SEEN: he and the one he talks with stay clear in the picture ====
// the halos of lamps between the lens and these two fade (the points' shader asks for the two places)
{const U=GLOWPTS.u.uYou.value,f=b8Frame;b8Frame=function(){const r=f.apply(this,arguments);try{const v=visitor,on=v&&v.visible&&camS.mode==='walk';U[0].set(YOU.x,(v?v.position.y:0)+1,YOU.z,on?1:0);const g=TK.open?(TK.c&&TK.c.obj||(TK.id==='mocha'?mocha:null)):null;if(g)U[1].set(g.position.x,g.position.y+1,g.position.z,1);else U[1].w=0}catch(e){}return r}}
// both of them stand whole in the picture in every talk: the shot is chosen as before, then the lens slides sideways, and only if that is not enough a step back, until there is room beside both heads. Soft, a cut only where the old one cut
{const E=BDY.two={x:0,b:0,on:0,a:0},va=new THREE.Vector3(),mi=new THREE.Matrix4(),pt=[[0,0],[0,0]];
 const head=(o,y,i)=>{o.getWorldPosition(va);va.y+=y;va.applyMatrix4(mi);pt[i][0]=va.x;pt[i][1]=-va.z};
 const f=fsBend;fsBend=function(){const r=f.apply(this,arguments);try{if(BDY.on)BDY.late();const c=CAM.cur,g=TK.open&&TK.id!=='board'?(TK.id==='mocha'?mocha:TK.c&&TK.c.obj):null,on=!!(g&&c&&c.owner==='talk'&&camS.mode==='walk'&&visitor.visible),now=performance.now(),dt=Math.min(.1,(now-(E.t||now))/1000);E.t=now;
  if(!on&&Math.abs(E.x)+E.b<.004){E.x=E.b=0;E.on=0;return r}let tx=0,tb=0;
  if(on){camera.updateMatrixWorld();mi.copy(camera.matrixWorld).invert();const m=TK.id==='mocha',R=.52,Rm=m?.62*Math.max(.7,mocha.scale.y||1):.56;head(visitor,WKIT.wkEye(visitor,1.5),0);head(g,m?.5:WKIT.wkEye(g,1.4),1);
   const L=pt[0][0]<pt[1][0]?0:1,H=1-L,q=Math.tan(camera.fov*Math.PI/360)*camera.aspect*.965,rl=L?Rm:R,rh=L?R:Rm,x1=pt[L][0],z1=pt[L][1],x2=pt[H][0],z2=pt[H][1];if(z1>1&&z2>1){tb=Math.min(2.4,Math.max(0,(x2-x1+rl+rh)/(2*q)-(z1+z2)/2));const lo=x2+rh-q*(z2+tb),hi=x1-rl+q*(z1+tb);tx=lo>hi?(lo+hi)/2:Math.min(hi,Math.max(lo,0));tx=Math.max(-2.2,Math.min(2.2,tx))}
   if(!E.on){E.on=1;if(!E.b&&!E.x&&camS.tx!==undefined&&Math.abs(tx)<9){E.x=tx*.5;E.b=tb*.5}}}
  const k=1-Math.exp(-dt*(on?5:7));E.x+=(tx-E.x)*k;E.b+=(tb-E.b)*k;
  camera.translateX(E.x);camera.translateZ(E.b);camera.updateMatrixWorld();skyDome.position.copy(camera.position)}catch(e){if(!E.err){E.err=e.message;console.error('two '+e.message)}}return r}}
