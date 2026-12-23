module.exports=async(p,T)=>{for(const pid of ['bookstore','neighbor']){await T.enter(pid);
 const r=await p.evaluate(pid=>{const M=__mocha,P=M.byId[pid],c=Math.cos(P.ry),s=Math.sin(P.ry);M.inside.tapGo(P.x+0*c+1*s,P.z-0*s+1*c);M.inside.tick(260,.05);const y0=M.cam().yaw;M.cam({yaw:y0+.5});M.inside.tick(3,.02);
  const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};P.obj.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(P.obj.matrixWorld).invert(),m=new THREE.Matrix4(),v=new THREE.Vector3(),xl=-P.w/2+.3,xr=P.w/2-.3,h=P.h,out=[];
  const wl=new Set(P.walls.slice(0,4).map(w=>w[0]));for(const [mesh,ax,sg] of P.walls.slice(0,3)){if(ax!=='x'||mesh.visible)continue;
   P.obj.traverse(o=>{if(!o.isMesh||wl.has(o)||!vis(o))return;const pa=o.geometry.attributes.position;if(!pa)return;m.multiplyMatrices(inv,o.matrixWorld);let n=0,ys=[],zs=[];
    for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m);const d=sg<0?v.x-xl:xr-v.x;if(d<.04||d>.27||v.z<-P.d/2+.75)continue;const y=v.y;if((y>1.47&&y<1.62)||(y>4.55&&y<4.67)||(y>h-.34&&y<h-.01)){n++;ys.push(+y.toFixed(2));zs.push(+v.z.toFixed(2))}}
    if(n){const ch=[];for(let q=o;q&&q!==P.obj;q=q.parent)ch.push((q.name||q.type)+(q.userData.kind?':'+q.userData.kind:'')+(q.userData.rmWall?':rmW':''));out.push({n,ch,mat:(o.material&&(o.material.name||o.material.type)),ys:[...new Set(ys)].slice(0,6),zs:[Math.min(...zs),Math.max(...zs)],d:o.isInstancedMesh})}})}
  M.cam({yaw:y0});return{walls:M.inside().walls,out}},pid);console.log(pid,JSON.stringify(r))}};
