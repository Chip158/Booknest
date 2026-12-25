for(const [d,h] of [['2027-04-20',11],['2027-07-20',15]]){await boot({hour:h,date:d,dsf:1,wait:1500});for(let i=0;i<16;i++){if(await ev('LKV.done|0')==='1')break;await sim(2);await wt(1200)}await ev('(()=>{for(const q of (LKV.far||[]).splice(0)){const it=q[1]();while(!it.next().done);}return 1})()');log(d,await ev(ALL));
log(await ev('JSON.stringify([PF.L.filter(g=>g.idn).length,PF.L.length])'));
for(const [x,z,y] of [[-43.5,3.6,.3],[52,64.8,1.57],[57.5,67.6,1.57],[-31,24,-1.2],[54,67,-1.57],[-57,20,1.57]]){await go(x,z,y);await sim(2);await wt(300);await fgrab();log(await ev('JSON.stringify(FLX.tw.map(t=>[+t.x.toFixed(0),+t.z.toFixed(0),t.maple?1:0,t.flPl.on,t.flPl.op]))'))}}
await fend('q22',6);await shut_();
