module.exports=async(p,T)=>{await T.enter('petstore');
const r=await T.ev(()=>__ev(`(()=>{const P=byId.petstore,out={};const cam=camera;const v=new THREE.Vector3();
 P.obj.traverse(o=>{if(!o.isMesh||!o.visible)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(!m||!m.color)continue;const c=m.color;const vc=!!m.vertexColors;
  let hot=Math.max(c.r,c.g,c.b)>.8;if(vc&&o.geometry.attributes.color){const ca=o.geometry.attributes.color;let n=0;for(let i=0;i<ca.count;i++)if(ca.getX(i)>.85)n++;if(n)hot=true;
   if(hot){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;b.getCenter(v);v.applyMatrix4(o.matrixWorld).project(cam);const k='VC '+m.type+' '+(m.name||'')+' '+(o.name||'');out[k]=(out[k]||[]).concat([[Math.round((v.x+1)*195),Math.round((1-v.y)*422),n]]);}continue}
  if(!hot)continue;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;b.getCenter(v);v.applyMatrix4(o.matrixWorld).project(cam);const k=m.type+' #'+c.getHexString()+' '+(m.name||'')+' '+(o.name||'')+' p:'+(o.parent&&o.parent.userData.kind||'');(out[k]=out[k]||[]).push([Math.round((v.x+1)*195),Math.round((1-v.y)*422)])}});return out})()`));
for(const k in r)console.log(k,JSON.stringify(r[k].slice(0,6)),r[k].length)};
