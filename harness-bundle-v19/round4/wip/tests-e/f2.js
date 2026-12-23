module.exports=[
["JSON.stringify({ms:mocha.scale.toArray(),bs:body.scale.toArray(),bp:body.position.toArray(),kids:body.children.length,mb:(()=>{const b=new THREE.Box3().setFromObject(mocha);return [b.min.y-mocha.position.y,b.max.y-mocha.position.y].map(v=>+v.toFixed(2))})(),kip:(()=>{const c=CAST.find(c=>c.id==='kip');return c.obj.scale.toArray().concat([c.obj.userData.top])})(),wend:(()=>{const c=CAST.find(c=>c.id==='wendell');return c&&c.obj?[c.obj.userData.top,c.obj.scale.y]:null})(),names:body.children.map(o=>o.name||o.type).join(',')})"],
];
