await GO('m3',{date:'2027-01-23',hour:18.2,dir:'/dev/shm/grow/a2/test'});await K.ev("if(HAP.au)HAP.au.on=0;WEATHER.kind='clear';WEATHER.t=1e7;1");await AT(8,8,60);await K.adv(8);
for(let i=0;i<3;i++)log('one pieces',await K.ev("(()=>{const R=()=>__vt.real(),a=[];GRW.X.ok='';const g=GRW.dbg.oneG();for(;;){const t=R(),r=g.next();a.push(+(R()-t).toFixed(1));if(r.done)break}return JSON.stringify(a)})()"));
log(await K.ev("JSON.stringify([GRW.err])"));await K.close();
