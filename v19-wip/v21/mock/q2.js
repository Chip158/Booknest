JSON.stringify({ds:DSITES.filter(d=>d.x>-62&&d.x<-9&&d.z>-48&&d.z<-2).map(d=>[d.id,d.x,d.z,d.r]),seats:SEATS.filter(s=>s.x>-62&&s.x<-9&&s.z>-48&&s.z<-2).map(s=>[s.id,s.x,s.z]),trees:trees.filter(t=>t.x>-62&&t.x<-9&&t.z>-50&&t.z<-2).map(t=>[t.x,t.z,t.maple?1:0]),lamps:LAMPS.pts.filter(([x,z])=>x>-62&&x<-9&&z>-50&&z<8),pools:[POOLS.n,POOLS.N],glow:[GLOWPTS.n,GLOWPTS.N],tier:TIER.n})
//--
(()=>{const b=new THREE.Box3().setFromObject(visitor),m=new THREE.Box3().setFromObject(mocha);const o={you:+(b.max.y-b.min.y).toFixed(2),mocha:[+(m.max.x-m.min.x).toFixed(2),+(m.max.y-m.min.y).toFixed(2)]};for(const T of TOWN.set){if(/gus|ambrose|juniper|hollis/.test(T.c.id)){T.c.obj.visible=true;const q=new THREE.Box3().setFromObject(T.c.obj);o[T.c.id]=[+(q.max.y-q.min.y).toFixed(2),T.n.st,T.n.verb,T.n.inP,T.n.hide]}}return JSON.stringify(o)})()
//--
(()=>{const n=navNear?navNear(-40,-24.4):0;return JSON.stringify(n)})()
//--
JSON.stringify(tPlan('gus').slice(0,14))
