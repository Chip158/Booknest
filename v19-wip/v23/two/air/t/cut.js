(()=>{const io=THREE.Frustum.prototype.intersectsObject;const M=new Map(),C=new THREE.Vector3();const A={};for(const k in FAR.L)A[k]=FAR.L[k];const base={string:50,strand:50,pf:70,yldeco:60,awning:60,gd:46,gdl:46,sgn:60,sign:60,glas:60,gum:45,folk:60,r1:38,r4:60,big:138,high:230};
const m=()=>{const r=polMeasure();return r.draws+'/'+Math.round(r.tris/1000)};const out=[];const reset=()=>scene.traverse(o=>{o._far=null});
const set=o=>{Object.assign(FAR.L,base,o);reset()};
set({});out.push('rule '+m());for(const q of [{pf:95},{r4:95},{r4:95,pf:95},{r4:120,pf:95},{string:80,strand:80},{big:160},{big:200},{awning:95,yldeco:95},{sgn:95,sign:95},{r1:60},{glas:90}]){set(q);out.push(JSON.stringify(q)+' '+m())}
set({});return out.join(' | ')})()
