const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));
log(await ev("(()=>{const c=new THREE.Color();LAMPS.heads.getColorAt(__LMP.i,c);return JSON.stringify([__LMP.i,LAMPS.na,LWV.k[__LMP.i],c.getHexString(),LWV.off.getHexString(),LWV.on,__LMP.un,__LMP.u0,__LMP.lit,S.lmp,LAMPS.pts.map((p,i)=>[i,p[0],p[1]]).filter(p=>Math.hypot(p[1]-44,p[2]-64)<14)])})()"));
await place(ev,step);
log(await ev("(()=>{const c=new THREE.Color();LAMPS.heads.getColorAt(__LMP.i,c);return JSON.stringify([LWV.k[__LMP.i],c.getHexString(),LWV.off.getHexString(),LWV.on,__LMP.un,__LMP.u0,__LMP.lit,S.lmp])})()"));
await ev("__LMP.start();1");await step(20);
log(await ev("(()=>{const c=new THREE.Color();LAMPS.heads.getColorAt(__LMP.i,c);return JSON.stringify([LWV.k[__LMP.i],c.getHexString(),LWV.off.getHexString(),LWV.on,__LMP.un,__LMP.u0,__LMP.lit,S.lmp])})()"));
// what is drawn round the head of the lamp
log(await ev("(()=>{const rc=new THREE.Raycaster();const p=camera.position,d=new THREE.Vector3(44,4.8,63.6).sub(p).normalize();rc.set(p,d);rc.far=12;const L=[];scene.traverse(o=>{if(!o.isMesh||!o.visible)return;try{const h=rc.intersectObject(o,false);if(h.length)L.push([o.name,o.isInstancedMesh?1:0,+h[0].distance.toFixed(1),(Array.isArray(o.material)?o.material[0]:o.material).type,'#'+((Array.isArray(o.material)?o.material[0]:o.material).color||new THREE.Color()).getHexString(),o.parent&&o.parent.name])}catch(e){}});return JSON.stringify(L)})()"));
