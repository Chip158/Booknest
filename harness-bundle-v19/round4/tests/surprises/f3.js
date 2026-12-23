module.exports=[
["(()=>{const [s]=wxfMake('mocha');s.position.set(0,.3,0);scene.add(s);s.updateMatrixWorld(true);const out=[];s.traverse(o=>{if(o.isMesh){let v=true;for(let q=o;q&&q!==s;q=q.parent)if(!q.visible)v=false;const b=new THREE.Box3().setFromObject(o);out.push([o.name||o.material.type,v?1:0,+b.min.y.toFixed(2),+b.max.y.toFixed(2),+b.min.x.toFixed(2),+b.max.x.toFixed(2)])}});scene.remove(s);return JSON.stringify(out)})()"],
];
