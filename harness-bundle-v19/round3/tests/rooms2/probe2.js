module.exports=async(p,T)=>{
const r=await T.ev(()=>__ev(`(()=>{const out={};for(const id of ['petstore','grocery','records','nursery']){const P=byId[id];const L=[];P.obj.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width>=P.w-.1&&o.geometry.parameters.depth>=P.d-.1){const m=o.material;L.push([o.position.y,o.parent===P.obj?'obj':o.parent.name||o.parent.type,m.type,m.map?m.map.image.width:0,m.color&&m.color.getHexString(),m.name||''])}});out[id]=L}
 const C=byId.cabin;out.cabin={x:C.x,z:C.z,ry:C.ry,w:C.w,d:C.d,gi:!!(CB&&CB.gi),giPos:CB&&CB.gi?[CB.gi.position.x,CB.gi.position.y,CB.gi.position.z]:null};
 out.home={x:byId.home.x,z:byId.home.z,homeWin:RM3.homeWin,nest:NEST.on};return out})()`));
console.log(JSON.stringify(r,null,0))};
