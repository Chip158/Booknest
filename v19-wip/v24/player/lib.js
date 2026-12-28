// what stands before the two faces: rays from the lens to points of each face; returns [mocha covered 0..1, by, guy covered 0..1, by, mocha facing the lens (cos), in picture m, y]
K.covInit=()=>K.p.evaluate(()=>{window.__cov=()=>{const E=window.__ev;return E(`(()=>{try{
 const cam=camera,R=window.__RC||(window.__RC=new THREE.Raycaster()),c=new THREE.Vector3(),v=new THREE.Vector3(),d=new THREE.Vector3();cam.updateMatrixWorld();cam.getWorldPosition(c);
 const chain=o=>{let q=o,s=[];while(q&&q!==scene){const n=(q.userData&&(q.userData.castId||q.userData.id))||q.name||'';if(n)s.push(n);q=q.parent}return s.slice(0,3).join('<')||o.type+':'+(o.geometry&&o.geometry.attributes.position?o.geometry.attributes.position.count:0)};
 const under=(o,r)=>{for(let q=o;q;q=q.parent)if(q===r)return true;return false};
 const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};
 const test=(obj,ys,w)=>{if(!obj.visible)return[-1,'hidden',0,0];const p=obj.position,rx=Math.cos(camS.yaw),rz=-Math.sin(camS.yaw);let n=0,h=0,by={};v.set(p.x,p.y+ys[0],p.z).project(cam);const inn=Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1?1:0,sx=v.x,sy=v.y;
  for(const y of ys)for(const u of [-w,0,w]){v.set(p.x+rx*u,p.y+y,p.z+rz*u);d.copy(v).sub(c);const L=d.length();d.normalize();R.set(c,d);R.near=cam.near;R.far=L-.35;R.camera=cam;n++;let H=[];try{H=R.intersectObjects(scene.children,true)}catch(e){}
   for(const q of H){const o=q.object;if(!vis(o)||!(o.layers.mask&cam.layers.mask))continue;if(under(o,mocha)||under(o,visitor))if(under(o,obj))break;else{h++;by[under(o,mocha)?'MOCHA':'GUY']=1;break}const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m||m.visible===false||m.transparent&&m.opacity<.35||o.isSprite||o.isPoints||o.isLine||m.depthWrite===false)continue;by[chain(o)]=1;h++;break}}
  return[+(h/n).toFixed(2),Object.keys(by).slice(0,2).join('+'),inn,+sx.toFixed(2),+sy.toFixed(2)]};
 const a=test(mocha,[.45,.75],.32),b=test(visitor,[1.3,1.5],.12);const fy=mocha.rotation.y,cs=Math.cos(Math.atan2(Math.sin(Math.atan2(c.x-mocha.position.x,c.z-mocha.position.z)-fy),Math.cos(Math.atan2(c.x-mocha.position.x,c.z-mocha.position.z)-fy)));
 return JSON.stringify({m:a,y:b,face:+cs.toFixed(2),d:+hhD().toFixed(1),cam:CAM.cur&&CAM.cur.owner,cd:+c.distanceTo(visitor.position).toFixed(1),near:window.__NR?[__NR.on,+__NR.k.toFixed(2)]:0,clk:new Date().toTimeString().slice(0,8)})}catch(e){return 'ERR '+e.message}})()`)};return 1});
K.cov=async()=>{const r=await K.p.evaluate(()=>{if(!window.__cov)return'none';return __cov()});if(r==='none'){await K.covInit();return K.cov()}try{return JSON.parse(r)}catch(e){return{err:r}}};
K.ready=async()=>{for(let i=0;i<30&&!(await K.ev('__LMP.arr>1&&!BOOT.el?1:0')==='1');i++)await K.adv(3)};
K.new=t=>{K.tag=t;K.n=0;K.files=[];K.sn=0;K.dn=0;K.keep=0};

// longest silence of Mocha while he is near (8 steps), nobody talks, no page open
K.silOn=()=>K.ev(`(()=>{if(window.__SIL)return 0;const S=window.__SIL={L:[],t:0,m:0};V21.tick.push(dt=>{const near=hhD()<8&&mocha.visible&&!G.sleep&&camS.mode==='walk',talk=bubbleT>0||TK.open||(window.__FLW&&__FLW.full())||KR.on||V2D.on;if(!near||talk){if(S.t>40)S.L.push([Math.round(S.t),new Date().toTimeString().slice(0,8),G.act&&(G.act.doing||G.act.fx),IN.on?IN.pid:'out']);S.t=0}else S.t+=dt});return 1})()`);
K.silOut=async()=>log('SILENCE >40s',await K.ev(`(()=>{const S=window.__SIL;if(!S)return 'off';if(S.t>40)S.L.push([Math.round(S.t),'now']);return JSON.stringify(S.L.sort((a,b)=>b[0]-a[0]).slice(0,12))})()`));
