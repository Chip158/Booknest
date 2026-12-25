// ==== V22 SPEED: the start ==== the town shows as soon as what can be seen from the opening place is ready; the rest follows behind it in steps of a few milliseconds
{const old=pfBoot,khr=()=>!!renderer.getContext().getExtension('KHR_parallel_shader_compile');
 // the order of the places: nearest to the opening place first. `stop` is set once everything within 55 units is baked
 const init=function*(near){const it=pfInit(),L=PLACES.slice(),P=new Map(L.map(p=>[p,Math.hypot(p.x-camS.tx,p.z-camS.tz)-(p.w||0)/2])),n=L.filter(p=>P.get(p)<55).length;L.sort((a,b)=>P.get(a)-P.get(b));
  const o=PLACES.slice();PLACES.splice(0,PLACES.length,...L);let i=0,r;try{while(!(r=it.next()).done){if(++i>=n)break;PLACES.splice(0,PLACES.length,...o);yield;PLACES.splice(0,PLACES.length,...L)}}finally{PLACES.splice(0,PLACES.length,...o)}
  return[it,L,o,!!r.done]};
 pfBoot=function*(){if(!khr()||!BOOT.el||SET.slowStart){yield*old();return}
  const t0=performance.now();FSTA.log.at=Math.round(t0-BOOT.t0);PF.L=[];for(const p of PLACES)if(p.obj)PF.seen.add(p.obj);for(const g of [visitor,mocha,wObj,HOL.g,WORLD])if(g)PF.seen.add(g);const [it,L,o,all]=yield*init();FSTA.log.near=Math.round(performance.now()-t0);PF.scan=performance.now()+9e3;
  camera.updateMatrixWorld();yield*compG(null,null,null,null,1);/* every shader is handed over, nobody waits for it */
  const F=new THREE.Frustum();F.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));F.flat=1;const V=[];pfSync();scene.updateMatrixWorld();PF.rn=1;scene.traverseVisible(q=>{if((q.isMesh||q.isSprite||q.isPoints)&&q.material&&q.layers.test(camera.layers)&&(!q.frustumCulled||q.isSprite||F.intersectsObject(q)))V.push(q)});PF.rn=0;
  FSTA.log.kick=Math.round(performance.now()-t0);yield*compG([{traverse:f=>V.forEach(f)}]);FSTA.log.comp=Math.round(performance.now()-t0);yield*pfWarm();FSTA.log.warm=Math.round(performance.now()-t0);
  // the rest, once the town stands on the screen
  const g=(function*(){let r={done:all};while(!r.done){const s=PLACES.slice();PLACES.splice(0,PLACES.length,...L);PF.defer=1;try{r=it.next()}finally{PF.defer=0;PLACES.splice(0,PLACES.length,...s)}yield}
   const V=new THREE.Vector3(),d=new Map(PF.Q.map(q=>{const o=q.idn?q.src[0]:q.root;let x;if(q.idn){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();x=V.copy(o.geometry.boundingSphere.center)}else x=o.getWorldPosition(V);return[q,Math.hypot(x.x-camS.tx,x.z-camS.tz)]}));PF.Q.sort((a,b)=>d.get(a)-d.get(b));
   while(PF.Q.length){if(PF.job){yield'w';continue}const q=PF.Q.shift();if(yield*pfBakeG(q)){if(q.gain<1&&!q.idn){for(const m of q.mesh){q.root.remove(m);m.geometry.dispose()}}else PF.L.push(q)}yield}
   PF.scan=performance.now()+2500;FSTA.log.rest=Math.round(performance.now()-t0);yield*compG();FSTA.log.all=Math.round(performance.now()-t0)})();
  const run=()=>{if(BOOT.el){setTimeout(run,60);return}const t=performance.now();let r;try{do r=g.next();while(!r.done&&r.value!=='w'&&performance.now()-t<4)}catch(e){r={done:true};FSTA.log.err=String(e&&e.message||e)}FSTA.log.mx=Math.max(FSTA.log.mx||0,Math.round(performance.now()-t));if(!r.done)setTimeout(run,r.value==='w'?60:16);else FSTA.done=1};setTimeout(run,200)}}
// bodies for people nobody sees yet wait until the town is on the screen
{const f=WKIT.wkFrame;WKIT.wkFrame=function(dt){if(BOOT.el&&khrV()){for(const u of WKIT.WKQ){const g=u.wk&&u.wk.near&&u.wk.near.parent;if(!g)continue;let v=!(u.wk.bn&&u.wk.bf);for(let p=g;v&&p;p=p.parent)if(!p.visible)v=false;if(v&&g.getWorldPosition(spdV).distanceTo(camera.position)<40)return f.apply(this,arguments)}return}return f.apply(this,arguments)}}
function khrV(){return !!FSTA.log.near}
// ==== V22 SPEED: the start END ====
