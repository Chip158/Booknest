// ==== V27 LEAN 3 ==== the empty piece of gum is told that it will have colours: one shader program less
try{scene.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&o.material.name==='gum'&&!g.attributes.color)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(9),3))})}catch(e){}
