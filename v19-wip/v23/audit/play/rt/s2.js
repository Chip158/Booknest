const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
await where(38.6,67.2,0);await W(2500);
log(await ev(`JSON.stringify({e:SNW.err,L:SNW.L.map(b=>[b.x,b.z,b.r]),fl:floorType(38.6,64),y:[YOU.x,YOU.z,CTL.h,camS.yaw],men:SNW.men.length,why:[[38.6,64.2],[38.6,67],[36,66]].map(q=>solidWhy(q[0],q[1]))})`));K.files=[];await K.shot('start');
await K.go(0,1,3.0,1);await K.shot('r1');await K.go(.5,1,2.5,1);await K.shot('r2');log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err])`));await K.go(-1,.3,3,1);await K.shot('r3');await K.up();await K.shot('r4');log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err])`));
log(K.errs.slice(0,3));K.sheet(5,300);
