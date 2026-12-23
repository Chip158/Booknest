JSON.stringify(Object.keys(window.__mocha).slice(0,400))
//--
(()=>{const out=[];const b=new THREE.Box3(),near=(b)=>b.max.x>-60&&b.min.x<-14&&b.max.z>-72&&b.min.z<-2;const w=(o,d,path)=>{if(d>6)return;if(o.isMesh||o.isInstancedMesh||o.isPoints||o.isLine){try{b.setFromObject(o)}catch(e){return}const s=b.getSize(new THREE.Vector3());if(near(b)&&s.x<70&&s.z<120){out.push([path+'/'+(o.name||o.type),o.isInstancedMesh?'I'+o.count:'',o.geometry.index?o.geometry.index.count/3:(o.geometry.attributes.position||{}).count/3,b.min.x.toFixed(1),b.min.z.toFixed(1),b.max.x.toFixed(1),b.max.z.toFixed(1),b.min.y.toFixed(1),b.max.y.toFixed(1),o.visible].join(' '))}}o.children.forEach(c=>w(c,d+1,path+'/'+(o.name||'')))};w(scene,0,'');return out.length+'\n'+out.slice(0,260).join('\n')})()
//--
(()=>{const g=(x,z)=>COL.hit(x,z,.35);let s='';for(let z=-72;z<=0;z+=1){let l='';for(let x=-62;x<=-8;x+=1){const h=g(x,z);l+=!walkable(x,z)?'#':h?(h===3?'d':'x'):'.'}s+=String(z).padStart(4)+' '+l+'\n'}return s})()
//--
(()=>JSON.stringify(PLACES.map(p=>[p.id,p.x,p.z,+(p.ry||0).toFixed(2),p.w,p.d,p.h])))()
