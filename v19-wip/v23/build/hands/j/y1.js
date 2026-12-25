K.tag='y';await opn(13.2,'2026-12-29');K.files=[];await outd();
log(await ev(`JSON.stringify({wx:WEATHER.kind,st:SNOWG.value,circ:V21.circ.filter(c=>c[0]>28&&c[0]<54&&c[1]>58&&c[1]<72),tr:trees.filter(t=>t.x>22&&t.x<60&&t.z>50&&t.z<84).map(t=>[+t.x.toFixed(1),+t.z.toFixed(1),t.s,t.maple?1:0]),seg:V21.seg.filter(s=>s[0]>28&&s[0]<54&&s[1]>56&&s[1]<72)})`));
log(await ev(`(()=>{const R=[];for(let z=59;z<=70;z+=.75){let r=z.toFixed(1)+' ';for(let x=27;x<=54;x+=.75){const w=walkable(x,z),h=COL.hit(x,z,.35);r+=!w?'~':h?'#':youFree(x,z)?floorType(x,z)==='grass'?'.':floorType(x,z)[0]:'x'}R.push(r)}return R.join('\\n')})()`));
await ev("window.zzc=setInterval(()=>{},1000);CAM.push('tst',{prio:50,target:()=>({x:40,y:0,z:64}),dist:22,pitch:.95,yaw:0,range:[2,90],ease:50,lock:true});1");await W(2500);await K.shot();
await ev("CAM.push('tst',{prio:50,target:()=>({x:40,y:0,z:64}),dist:17,pitch:.5,yaw:3.14,range:[2,90],ease:50,lock:true});1");await W(2500);await K.shot();await ev("CAM.pop('tst');1");
await K.put(51.8,61.6,Math.atan2(51.8-44,61.6-63.6)-.1);await W(2500);await K.shot();
await K.put(40,68.4,0);await W(2500);await K.shot();
K.sheet(4,380);
