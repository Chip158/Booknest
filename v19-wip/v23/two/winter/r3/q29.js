await boot({hour:15.1,date:'2027-01-06',dsf:1,wait:1500});await ev("setInterval(()=>{WEATHER.kind='rain'},300);1");await go(-29.5,6.6,1.57);await sim(3);await fgrab();await go(-31.5,7,1.57);await sim(3);await fgrab();await go(-20,6.4,1.2);await sim(3);await fgrab();await go(-24,4.8,3.1);await sim(3);await fgrab();
await fend('q29',4);log(await ev('[LKX.err,FL.err||0,SNW.err]'));await shut_();
