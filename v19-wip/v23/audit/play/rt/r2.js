K.tag='b';await K.open({dir:'base',date:'2026-12-26',hour:16.2,save:K.load(K.S14),prof:'b',fresh:1,wait:9000});
await K.free();await K.put(-63.5,-6,1.57);await ev('S.you.gear|=1;1');await W(3000);await K.shot('pier');await K.ui();
log(await ev(`JSON.stringify(fishCast({}))`));for(let i=0;i<8;i++){await W(1200);await K.shot('fish');log(await ev(`JSON.stringify(NAT.fi&&[NAT.fi.ph,NAT.fi.sp])`))}
await K.ui();
