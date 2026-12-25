await boot({hour:19.6,date:'2027-01-09',dsf:1.5,wait:1500});
for(const m of [0,.34,.6]){await ev(`LKX.moon=${m};1`);await go(52,70,-.6);await sim(1.5);await fgrab();await go(88,46,2.2);await sim(1.5);await fgrab();await go(12,70,1.2);await sim(1.5);await fgrab()}
await fend('n1',9);log(await ev('[renderer.info.programs.length,LKR.k,WEATHER.over]'));
