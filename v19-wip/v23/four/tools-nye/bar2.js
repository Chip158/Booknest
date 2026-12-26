log(await K.ev(`(()=>{const L=FLX.L,W=L.filter(P=>P.id==='lens:wf');const o=[];for(const P of W){o.push({x:P.x,z:P.z,on:P.on,st:P.st,k:P.k,own1:P.own1,parts:(P.parts||[]).map(q=>[q.o.name||q.o.type,q.hit.length,q.o.uuid.slice(0,4)])})}
// the mesh with the beams
const r=new THREE.Raycaster(new THREE.Vector3(-49,6.75,1),new THREE.Vector3(-1,0,0),0,6);const H=r.intersectObjects(scene.children,true).map(h=>[h.object.name||h.object.type,h.object.uuid.slice(0,4),h.faceIndex,h.object.visible,+h.point.y.toFixed(2),h.object.parent&&h.object.parent.name]);
const f=[];for(const h of r.intersectObjects(scene.children,true)){const fi=h.faceIndex;for(const P of L)for(const q of P.parts||[]){if(q.o===h.object){const ix=q.hit;let c=0;for(const v of ix)if(v===fi||v===fi*3)c=1;if(c)f.push([P.id,P.x,P.z,P.st,P.on,fi])}}}
return JSON.stringify({o,H,f,n:L.length,pk:Object.keys(W[0]),want:String(W[0].want).slice(0,400)})})()`));
