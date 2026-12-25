K.tag='y2';K.files=[];
log(await ev(`(()=>{const R=[];for(let z=59;z<=84;z+=1){let r=z.toFixed(0).padStart(3)+' ';for(let x=8;x<=74;x+=1){const w=walkable(x,z),h=COL.hit(x,z,.5);r+=!w?'~':h?'#':youFree(x,z)?floorType(x,z)==='grass'?'.':floorType(x,z)[0]:'x'}R.push(r)}return R.join('\\n')})()`));
await ev("CAM.push('tst',{prio:50,target:()=>({x:57,y:0,z:67}),dist:20,pitch:.8,yaw:0.0,range:[2,90],ease:50,lock:true});1");await W(2200);await K.shot();
await ev("CAM.push('tst',{prio:50,target:()=>({x:57,y:0,z:67}),dist:17,pitch:.35,yaw:3.14,range:[2,90],ease:50,lock:true});1");await W(2200);await K.shot();
await ev("CAM.push('tst',{prio:50,target:()=>({x:57,y:0,z:67}),dist:14,pitch:.35,yaw:2.0,range:[2,90],ease:50,lock:true});1");await W(2200);await K.shot();await ev("CAM.pop('tst');1");
await K.put(54,61.6,3.14+.3);await W(1500);await K.shot();
K.sheet(4,380);
