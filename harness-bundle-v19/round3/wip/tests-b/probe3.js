module.exports=async(p,T)=>{await T.enter('records');
const r=await T.ev(()=>__ev(`(()=>{const P=byId.records,R=P.inner,out=[];const inv=new THREE.Matrix4().copy(P.obj.matrixWorld).invert(),B=new THREE.Box3(),m=new THREE.Matrix4();
 P.obj.updateMatrixWorld(true);for(const c of P.obj.children.concat(R?R.children:[])){if(c===R)continue;B.makeEmpty();c.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(inv,o.matrixWorld));B.union(b)});if(B.isEmpty())continue;
  if(B.max.y<1.2&&B.max.x-B.min.x>P.w-1)continue;out.push([c.userData.kind||c.name||c.type,[B.min.x,B.min.y,B.min.z].map(v=>+v.toFixed(2)),[B.max.x,B.max.y,B.max.z].map(v=>+v.toFixed(2))])}
 return {w:P.w,d:P.d,h:P.h,cam:[camera.position.x,camera.position.y,camera.position.z].map(v=>+v.toFixed(1)),list:out}})()`));
console.log(JSON.stringify(r.w),r.d,r.h,JSON.stringify(r.cam));for(const l of r.list)console.log(JSON.stringify(l))};
