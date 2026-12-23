module.exports=[require('./shots.js'),
["wxShot(30,0,0.6,14,.75)",8000],
["JSON.stringify({vis:wxT.mesh.visible,par:wxT.mesh.parent&&wxT.mesh.parent.name,pv:wxT.mesh.parent&&wxT.mesh.parent.visible,dr:wxT.geo.drawRange,progs:renderer.info.programs.filter(p=>/wx|Shader/.test(p.name)).map(p=>p.name+':'+p.usedTimes),layers:wxT.mesh.layers.mask,mw:wxT.mesh.matrixWorld.elements.slice(12,15),pos0:Array.from(wxT.geo.attributes.position.array.slice(0,12)).map(v=>+v.toFixed(2)),aS:Array.from(wxT.geo.attributes.aS.array.slice(0,6)),aW:Array.from(wxT.geo.attributes.aW.array.slice(0,3)),U:wxT.mat.uniforms.wxU.value.toArray()})"],
["(()=>{let n=0;const v=[];scene.traverseVisible(o=>{if(o===wxT.mesh)n++});return 'inVisibleTraverse '+n})()"],
];
