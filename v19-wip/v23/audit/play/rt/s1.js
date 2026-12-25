K.tag='s';await K.open({dir:'mine',date:'2026-12-26',hour:13.2,save:K.load(K.S14),prof:'s',fresh:1,wait:7000});
await K.free();await K.put(38.6,67.2,0);await ev('S.you.gear|=1;1');await W(1500);
log(await ev(`JSON.stringify({e:SNW.err,L:SNW.L.map(b=>[b.x,b.z,b.r]),fl:floorType(38.6,64),sn:SNOWG.value,men:SNW.men.length})`));await K.shot('start');
await K.go(0,1,3.0,1);await K.shot('r1');await K.go(.5,1,2.5,1);await K.shot('r2');log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err])`));await K.go(-1,.3,3,1);await K.shot('r3');await K.up();await K.shot('r4');log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err])`));
log(K.errs.slice(0,3));K.keep=1;K.sheet(5,300);
