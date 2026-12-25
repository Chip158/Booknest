await boot({hour:13,date:'2026-12-28',dsf:1,wait:2500});await sim(4);
for(let i=0;i<12;i++){log(await ev('[LKV.done|0,LM.built|0,LM.Q&&LM.Q.length,LKR.done|0,LKX.err,LKV.o.length,LKX.q.length]'));if(await ev('LKV.done|0')==='1')break;await sim(2);await wt(1200)}
log(await ev('(()=>{let n=0;for(const q of (LKV.far||[]).splice(0)){const it=q[1]();while(!it.next().done);n++}return [n,LKV.o.length]})()'));
log(await ev(ALL));
await go(-43.5,3.6,.3);await sim(3);await wt(300);await fgrab();log(await ev('JSON.stringify(FLX.tw.map(t=>[+t.x.toFixed(1),+t.z.toFixed(1),t.flPl&&t.flPl.on,t.flPl.k]))'));await go(-54,-104,1.57);await sim(3);await wt(300);await fgrab();await go(-57.2,20.6,1.57);await sim(.3);await fgrab();await sim(1);await fgrab();await fend('m1',4);
