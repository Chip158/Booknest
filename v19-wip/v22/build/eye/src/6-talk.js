// ---- talking: five points of each head must be free (centre, both cheeks, chin, crown). What is still in the way in the best picture is put away while the two talk ----
{const f=v2Cheek;v2Cheek=function(ry,yw){f.apply(this,arguments);if(!EYE.fl)return;for(let i=0;i<2;i++){V2CK.copy(TKH[i]);V2CK.y-=.34;ry(V2CK,.3)}}}
const EYET={hid:[],peel:[],n:0,rc:new THREE.Raycaster(),o:new THREE.Vector3(),d:new THREE.Vector3(),m:new THREE.Matrix4(),z:new THREE.Matrix4().makeScale(0,0,0)};
function eyTalkBack(){for(const h of EYET.hid){if(h.i!=null){h.o.setMatrixAt(h.i,h.m);h.o.instanceMatrix.needsUpdate=true}else h.o.visible=h.v}EYET.hid.length=0;for(const P of EYET.peel)P.w=0}
function eyTalkClear(b){const X=EYET,m=tkMid(),c=Math.cos(b.pitch),o=X.o.set(m.x+Math.sin(b.yaw)*c*b.dist,Math.max(1.5,m.y+Math.sin(b.pitch)*b.dist),m.z+Math.cos(b.yaw)*c*b.dist),L=V2TR.L;if(!L)return 0;const rx=Math.cos(b.yaw)*.3,rz=-Math.sin(b.yaw)*.3;let n=0;
  for(let i=0;i<2;i++)for(const [a,h] of [[0,0],[1,.02],[-1,.02],[0,.38]]){for(let g=0;g<3;g++){X.d.set(TKH[i].x+rx*a-o.x,TKH[i].y+h-o.y,TKH[i].z+rz*a-o.z);const l=X.d.length();X.rc.set(o,X.d.multiplyScalar(1/l));X.rc.near=2;X.rc.far=l-.45;TKRC.set(o,X.d);TKRC.far=X.rc.far;if(!tkHit(L))break;
      let best=null;for(const q of L){if(!q.parent)continue;let ok=1;for(let p=q;p;p=p.parent)if(!p.visible){ok=0;break}if(!ok)continue;const H=X.rc.intersectObject(q,false);if(H.length&&(!best||H[0].distance<best.distance))best=H[0]}
      if(!best||best.point.y<TKH[i].y-.45&&best.distance>l-1.6)break;/* the counter somebody stands behind is no obstacle */const q=best.object,s=q.geometry.boundingSphere;n++;
      if(q.isInstancedMesh&&best.instanceId!=null&&q.count<=200){const w=new THREE.Matrix4();q.getMatrixAt(best.instanceId,w);X.hid.push({o:q,i:best.instanceId,m:w});q.setMatrixAt(best.instanceId,X.z);q.instanceMatrix.needsUpdate=true}
      else if(!q.isInstancedMesh&&s&&s.radius*q.matrixWorld.getMaxScaleOnAxis()<1.7){X.hid.push({o:q,v:q.visible});q.visible=false}
      else if(!q.isInstancedMesh){const p=best.point,root=IN.on?IN.P.obj:WORLD,k=Math.round(p.x*1.4)+','+Math.round(p.y)+','+Math.round(p.z*1.4);let P=X.peel.find(e=>e.key===k);if(!P){if(X.peel.length>40)break;P=flPeel({id:'talk:'+k,key:k,x:p.x,z:p.z,hw:.85,hd:.85,y0:Math.max(.12,p.y-1.1),y1:p.y+1.5,op:0,root,lamp:1});X.peel.push(P)}if(P.w)break;P.w=1}
      if(X.hid.length)V2TR.L=null;break}}
  X.n+=n;return n}
{const f=tkShot;tkShot=function(){eyTalkBack();const b=f.apply(this,arguments);if(EYE.fl&&b&&!EYET.off)try{eyTalkClear(b)}catch(e){EYE.err='talk '+e.message}return b}}
{const f=talkClose;talkClose=function(){const r=f.apply(this,arguments);if(!TK.open)eyTalkBack();return r}}
{const f=b12Frame;b12Frame=function(dt){const r=f.apply(this,arguments);for(const P of EYET.peel)if(P.w||P.on)try{flPeelTick(P,!!P.w&&TK.open,dt)}catch(e){EYE.err='peel '+e.message;P.w=0;P.on=0}return r}}
// ---- sitting down and standing up are movements, not cuts: his picture glides to the seat in a third of a second with a small dip (only the drawing moves; the seat logic stays as it is). The rides take the lens along instead of cutting ----
{const Z=EYE.sit={k:1,x:0,z:0,r:0},go=(x,z,r)=>{const dx=x-YOU.x,dz=z-YOU.z,d=Math.hypot(dx,dz);if(EYE.rm||d<.05||d>3)return;Z.k=0;Z.x=dx;Z.z=dz;Z.r=ctlN(r-YOU.yaw)};
 const a=youSit;youSit=function(){const x=YOU.x,z=YOU.z,q=YOU.yaw,r=a.apply(this,arguments);if(r&&EYE.fl)go(x,z,q);return r};const b=youStand;youStand=function(){const s=YOU.seat,x=YOU.x,z=YOU.z,q=YOU.yaw,r=b.apply(this,arguments);if(s&&EYE.fl)go(x,z,q);return r};
 const f=placeCam;placeCam=function(dt){const r=f.apply(this,arguments);if(Z.k<1&&camS.mode==='walk'){Z.k=Math.min(1,Z.k+dt/.34);const e=1-Z.k*Z.k*(3-2*Z.k);visitor.position.x+=Z.x*e;visitor.position.z+=Z.z*e;visitor.position.y+=Math.sin(Z.k*Math.PI)*.1;visitor.rotation.y+=Z.r*e}return r};
 const R={k:1,was:null,p:new THREE.Vector3(),q:new THREE.Quaternion(),lp:new THREE.Vector3(),lq:new THREE.Quaternion(),pn:0};EYE.ride=R;
 const g=fsBend;fsBend=function(){const r=g.apply(this,arguments);const on=P21R.on,n=performance.now(),dt=Math.min(.1,(n-R.pn)/1000);R.pn=n;if(!EYE.fl)return r;if(on!==R.was){R.was=on;R.k=EYE.rm||R.lp.distanceTo(camera.position)>34?1:0;R.p.copy(R.lp);R.q.copy(R.lq)}
  if(R.k<1){R.k=Math.min(1,R.k+dt/.8);const e=R.k*R.k*(3-2*R.k);camera.position.lerpVectors(R.p,camera.position,e);R.lq.copy(R.q).slerp(camera.quaternion,e);camera.quaternion.copy(R.lq);skyDome.position.copy(camera.position)}
  R.lp.copy(camera.position);R.lq.copy(camera.quaternion);return r}}
try{EYE.f={eyTurn,eyLift,eyPick,eyHeavy,eyTalkClear};window.__eye=EYE;EYE.ms=+(performance.now()-eyT0).toFixed(1)}catch(e){}
