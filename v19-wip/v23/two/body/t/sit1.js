const L=JSON.parse(await ev(`JSON.stringify(SEATS.map((s,i)=>[i,s.tag||'-',s.x,s.z,s.yaw,s.h,s.b,PLACES.filter(p=>p.interior&&p.w&&p.kind!=='lot'&&inBuilding(p,s.x,s.z)).map(p=>p.id)[0]||0]))`));const S1={};let n=0;
for(const [i,t,x,z,y,h,b,pid] of L){const k=t+h+b+pid;if(Math.abs(x)>500)continue;S1[k]=(S1[k]||0)+1;if(S1[k]>(K.per||1))continue;if(K.from&&n<K.from){n++;continue}if(files.length>=(K.max||16))break;n++;
 if(pid){if(await ev('IN.on?IN.pid:0')!==pid)await room(pid,20)}else{if(await ev('IN.on?1:0'))await put(10,3.5,0,8)}
 await ev(`YOU.x=${x}+Math.sin(${y})*1;YOU.z=${z}+Math.cos(${y})*1;__mocha.you(YOU.x,YOU.z);1`);await step(12);const r=await ev(`(()=>{const r=youSit(SEATS[${i}]);return (r?1:0)+' '+(YOU.seat?1:0)})()`);await step(75);await shot('s'+i,0);log(i,k,x.toFixed(1),z.toFixed(1),'->',r,await ev(`YOU.seat?'sits '+visitor.position.y.toFixed(2)+' '+(CAM.cur&&CAM.cur.owner):'no'`));await ev('YOU.seat&&youStand();1');await step(14)}
sheet(K.nm2||'sit',8,240)
