K.job='landmarks';
// v21 landmarks, behaviour: the moving cabins, the lift capsules, the hubcap's glint, the ferry's wake, the beam
try{LM.cabTick()}catch(e){}
V21.tick.push(dt=>{const w=byId.wheel;if(w&&w.obj&&Math.hypot(camera.position.x-w.x,camera.position.z-w.z)<230)LM.cabTick()});
// the lift: a white and gold capsule instead of the plain glass tube, and its twin on the other side going the other way
try{const N=NEL,cap=()=>K.part(()=>{K.cyl('#F4F1EA',0,-.95,0,.8,.42,{n:14});K.cyl('#C9A06A',0,-.68,0,.82,.12,{n:14});K.face&&0;K.cyl('#9EC3CF',0,.05,0,.74,1.35,{n:14,open:1});for(let k=0;k<6;k++){const a=k/6*Math.PI*2;K.box('#E9E3D6',Math.cos(a)*.74,.05,Math.sin(a)*.74,.07,1.35,.07,{e:0})}K.cyl('#C9A06A',0,.78,0,.82,.12,{n:14});K.lathe('#F4F1EA',0,.84,0,[[.8,0],[.6,.22],[.2,.32],[0,.34]],14);K.glow('night',1.3,()=>K.cyl('#FFE9B8',0,-.62,0,.6,.04,{n:10}))});
 N.m.material.visible=false;N.m.castShadow=false;N.m.add(cap());const p=N.p,q=toWorld(p,-2.2,0),g=cap();g.position.set(q.x,0,q.z);scene.add(g);LM.cap2=g;
 V21.tick.push(()=>{const k=1-NEL.k,s=k*k*(3-2*k);LM.cap2.position.y=NEL.yb+(NEL.yt-NEL.yb)*s+1.15})}catch(e){console.warn('LM lift',e)}
// the hubcap's glint follows you a little; at night it holds the moon
V21.tick.push(()=>{const g=LM.eye;if(!g)return;const t=byId.troll,dx=camera.position.x-t.x,dz=camera.position.z-t.z;if(dx*dx+dz*dz>3600){g.visible=false;return}g.visible=true;const c=Math.cos(t.ry),s=Math.sin(t.ry),lx=dx*c-dz*s;g.position.x=-1.02+Math.max(-.18,Math.min(.18,lx*.012));g.material.opacity=.55+.4*nightAmt});
// the ferry's foam only while it moves
{let lx=null;V21.tick.push(dt=>{if(!LM.wake)return;const x=ferry.position.x,v=lx==null||dt<=0?0:Math.abs(x-lx)/dt;lx=x;LM.wake.visible=v>.6;LM.wake.scale.z=.6+Math.min(1,v/6)*.6})}
// lights-on hour: as the light goes, the landmarks wake one after another (lighthouse first, then the Needle's band, the conservatory last)
V21.night.push(k=>{const L=[[LM.gN,.22,.32],[LM.gC,.42,.32]];for(const [i,t,a] of L)if(i>=0&&i!=null)glowSet(i,k>t?a*Math.min(1,(k-t)*4):0)});
