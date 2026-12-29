const MODE='A';
await GO('xA',{date:'2027-01-08',hour:12.4,dir:'/dev/shm/grow/a2/test'});await K.ev("if(HAP.au)HAP.au.on=0;WEATHER.kind='clear';WEATHER.t=1e7;WEATHER.over=0;1");
let r=7;const rn=()=>{r=(r*16807)%2147483647;return r/2147483647};
for(const [n,lv] of [[1,1],[0,0],[2,3],[3,5],[4,7]]){if(lv)await AT(lv,6,64);else await AT(null,6,64);await K.ev(`GRW.play(${n})`);const t0=K.t;let e=0,i=0,last='',L=[];
 while(K.t-t0<230){const x=60+rn()*270,y=260+rn()*330;if(MODE==='A'){const q=i%3;if(q===0)await K.drag(x,560,x+10,360,.35);else if(q===1)await K.drag(70,y,320,y+8,.35);else await K.drag(320,y,70,y-8,.35)}else await K.tapAt(x,y);i++;await K.adv(MODE==='A'?2.6:1.1);
  const s=await K.ev("GRW.on?(GRW.F.on?'fly':GRW.SC.tp||''):'OUT'");if(s!==last){L.push([s,+(K.t-t0).toFixed(0)]);last=s}if(i%6===0)await K.shot();if(s==='OUT'){e=1;break}}
 log('WRONG THUMB',MODE,'step',n+1,+(K.t-t0).toFixed(0)+'s',e?'ends':'STILL RUNNING',L,await K.ev("JSON.stringify([GRW.step(),GRW.err])"));if(!e)await K.ev("GRW.finish('later');1");await K.adv(1)}
K.sheet(12,165);await END();await K.close();
