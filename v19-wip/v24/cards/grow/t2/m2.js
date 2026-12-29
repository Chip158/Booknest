await GO('m2',{date:'2027-01-02',hour:12.4});await K.ev("if(HAP.au)HAP.au.on=0;WEATHER.kind='clear';WEATHER.t=1e7;WEATHER.over=0;WEATHER.wet=0;1");
for(const [n,lv] of [[0,0],[1,1],[2,3]]){K.new('m2_'+n);if(lv)await AT(lv,6,64);else await AT(null,6,64);log(await K.ev(`JSON.stringify([GRW.play(${n}),GRW.err,GRW.step()])`));await TH({every:2.4,max:170,pick:1});await K.adv(1.5);await K.shot('end');K.sheet(9,230);await END();if(await K.ev("GRW.on?1:0")==='1'){await K.ev("GRW.finish('later');1");await K.adv(1)}}
await K.close();
