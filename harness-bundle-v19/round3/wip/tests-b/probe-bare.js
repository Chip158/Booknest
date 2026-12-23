// starter home back wall, first phone frame: bare runs measured AT the wallpaper face (z=-d/2+.255; the generic test samples 5 cm in front of it)
module.exports=async(p,T)=>{await T.enter('home');const r=await p.evaluate(()=>{const M=__mocha,P=M.byId.home,cam=M.camera;cam.updateMatrixWorld();P.obj.updateMatrixWorld(true);const ray=new THREE.Raycaster(),v=new THREE.Vector3(),d=new THREE.Vector3(),zw=-P.d/2+.255+.002;
 const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};const objs=[];P.obj.traverse(o=>{if(o.isMesh&&vis(o))objs.push(o)});let run=0,best=0,bu=null,cols=0,bare=0;
 for(let u=-13.85+.125;u<13.85;u+=.25){let inF=0,b=0;for(const y of [2.2+.4,3.2+.4,4.2+.4]){v.set(u,y,zw).applyMatrix4(P.obj.matrixWorld);const q=v.clone().project(cam);if(Math.abs(q.x)>1||Math.abs(q.y)>1||q.z>1)continue;inF++;d.copy(v).sub(cam.position);const L=d.length();ray.set(cam.position,d.normalize());ray.far=L-.009;ray.near=.05;
   const hit=ray.intersectObjects(objs,false).find(h=>!(h.object.material&&h.object.material.transparent&&h.object.material.opacity<.5));if(!hit)b++}
  if(!inF){run=0;continue}cols++;if(b===inF){bare++;run++;if(run>best){best=run;bu=u}}else run=0}
 return{longest:best*.25,end:bu,cols,bare}});console.log('home back wall (paper face):',JSON.stringify(r))};
