await boot({hour:13,date:'2026-12-28',dsf:1,wait:2500});await sim(4);log(await ev('LKV.done+" "+(LKR.done|0)+" far "+(LKV.far?LKV.far.length:-1)+" "+LKX.err'));
log(await ev('(()=>{let n=0;for(const q of (LKV.far||[]).splice(0)){const it=q[1]();while(!it.next().done);n++}return n})()'));
log(await ev(ALL));
