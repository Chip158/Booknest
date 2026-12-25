await boot({hour:14.2,date:'2027-01-09',dsf:2,wait:1500});
await go(55,64,3.0);await sim(2.5);await fgrab();
await go(60,70,2.4);await sim(2);await fgrab();
await go(47,69,2.2);await sim(2);await fgrab();
await go(56,73,1.2);await sim(2);await fgrab();
await fend('a1',4);log(await J1());
