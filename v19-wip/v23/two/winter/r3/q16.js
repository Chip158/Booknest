for(const [d,h,n] of [['2027-04-20',11,'ap'],['2027-07-20',15,'ju'],['2026-11-10',13,'no']]){await boot({hour:h,date:d,dsf:1,wait:1500});
for(let i=0;i<16;i++){if(await ev('LKV.done|0')==='1')break;await sim(2);await wt(1200)}log(d,await ev('(()=>{let n=0;for(const q of (LKV.far||[]).splice(0)){const it=q[1]();while(!it.next().done);n++}return [LKV.done|0,n,LKV.o.length]})()'));log(await ev(ALL));
for(const [x,z,y] of [[-30,42,.2],[-43.5,3.6,.3],[10,3.5,1.57],[54,67,-1.57],[62,61.5,1.57],[-33,23.4,-2.18]]){await go(x,z,y);await sim(2);await wt(300);await fgrab()}log(await ev('[SNW.err,FL.err||0,LKX.err,renderer.info.programs.length]'))}
await fend('q16',6);await shut_();
