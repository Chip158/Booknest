const DD='/dev/shm/eyes/fin/test';const W=[
['y4','2026-12-27',17.4,{from:'g26',wait:110,tags:['Roll it','Roll a'],hf:12,roll:1}],
['y5','2026-12-30',18.3,{wait:3,nolamp:1,go:[[102,34,2],[108,26,2],[96,33,2]]}],
['y6','2027-01-01',10,{wait:5,js:"await K.walk(-30,8,{max:90});for(let k=0;k<8;k++){await K.stick(0,1,.4)}await K.up();await K.adv(3);await K.shot('caf');await K.walk(-24.6,18.4,{max:20});for(let i=0;i<6;i++){await K.stick(Math.cos(i),Math.sin(i),.5)}await K.up();await K.shot('caf');"}],
['y8','2026-12-26',13,{wait:4,js:"await K.walk(40,65,{max:60});for(let k=0;k<6;k++){const q=JSON.parse(await K.ev('(()=>{const x=40-YOU.x,z=74-YOU.z,s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=Math.hypot(x,z)||1;return JSON.stringify([(x*c-z*s)/l,-(x*s+z*c)/l])})()'));await K.stick(q[0],q[1],.4)}await K.up();await K.adv(3);await K.stick(0,1,.9);await K.up();await K.tap('Decorate',4);await K.adv(2);await K.shot('deco');"}]];
