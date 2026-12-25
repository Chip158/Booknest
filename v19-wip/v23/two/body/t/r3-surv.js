// K.ids list, K.pre name: everybody who can be talked to where he stands now; he walks up to him from the front
await ev('try{S.set.ti=0}catch(e){}1');
for(const id of (K.ids?K.ids.split(' '):JSON.parse(await ev('JSON.stringify(Object.keys(TN))')))){
 const inP=await ev(`TN['${id}'].inP||0`),vis=await ev(`CASTB['${id}']&&CASTB['${id}'].obj?1:0`);if(!vis){log(id,'no body');continue}
 if(inP){if(await ev('IN.on?IN.pid:0')!==inP)await room(inP,50)}else if(await ev('IN.on?1:0')){await put(10,3.5,0,8)}
 const pos=await ev(`(()=>{const o=CASTB['${id}'].obj,v=o.getWorldPosition(new THREE.Vector3()),a=o.rotation.y;for(const d of [0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,3.14])for(const r of [2.1,1.7,2.6]){const x=v.x+Math.sin(a+d)*r,z=v.z+Math.cos(a+d)*r;if(youFree(x,z)){__mocha.you(x,z);YOU.x=x;YOU.z=z;const y=Math.atan2(-(v.x-x),-(v.z-z));YOU.yaw=y+Math.PI;if(!IN.on){__mocha.cam({yaw:y,tx:x,tz:z});CTL.h=ctlN(y);camS.yaw=y;FL.snap=1}return [d,r,v.x.toFixed(1),v.z.toFixed(1)].join()}}return 'no place '+[v.x.toFixed(1),v.z.toFixed(1)]})()`);
 await step(30);const ok=await ev(`talkOpen('${id}',{})?1:0`);await step(60);K.files2=K.files;await shot(K.pre+id,K.uion?1:0);
 log(id,inP||'out',pos,ok,await ev(`(()=>{const s=TK.shot||{};const L=[];const v=new THREE.Vector3();for(const x of [-1,0,1]){v.set(x,-1,-1).unproject(camera);const g=navFloor(v.x,v.z);if(v.y<g-.02)L.push(x+':'+(v.y-g).toFixed(2))}const f=(g,h)=>{const b=new THREE.Vector3(g.position.x,g.position.y,g.position.z);if(g.parent&&g.parent!==scene)g.parent.localToWorld(b);b.y+=h;b.project(camera);return [+(b.x*.5+.5).toFixed(2),+(.5-b.y*.5).toFixed(2)]};return JSON.stringify({hit:s.hit&&+s.hit.toFixed(1),hid:EYET.hid.map(h=>h.o.name||h.o.uuid.slice(0,4)).join(),peel:EYET.peel.filter(p=>p.w).length,near:+camera.near.toFixed(2),hole:L.join(' '),you:f(visitor,WKIT.wkEye(visitor,1.5)),he:f(CASTB['${id}'].obj,WKIT.wkEye(CASTB['${id}'].obj,1.4))})})()`));
 await ev('talkClose()');await step(8)}
sheet(K.pre+'sheet',7,K.sw||280)
