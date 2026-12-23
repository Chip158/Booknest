module.exports=[["1",8000],
[`(()=>{const rc=new THREE.Raycaster(),D=new THREE.Vector3(0,-1,0),O=new THREE.Vector3(),m={};const objs=[];scene.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.visible&&o!==wxT.mesh)objs.push(o)});
for(let x=-40;x<=20;x+=1)for(let z=0;z<=45;z+=1){if(!wxOut(x,z))continue;O.set(x,2.2,z);rc.set(O,D);rc.far=2.5;const h=rc.intersectObjects(objs,false)[0];if(!h)continue;const mt=h.object.material,gs=mt&&mt.userData?mt.userData.gsnow:undefined;if(h.point.y>.62)continue;const k=(mt&&mt.name||'?')+'|'+(h.object.name||'')+'|gs='+gs+'|y='+h.point.y.toFixed(2);if(!m[k])m[k]=[0,x+','+z];m[k][0]++}
return Object.entries(m).filter(e=>e[0].indexOf('gs=undefined')>=0).sort((a,b)=>b[1][0]-a[1][0]).slice(0,25).map(e=>e[0]+' '+e[1].join('@')).join('\\n')})()`]];
