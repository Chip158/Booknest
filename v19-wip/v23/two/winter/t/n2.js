await boot({hour:14.2,date:'2027-01-09',dsf:2,wait:1500});
log(await ev("JSON.stringify(trees.filter(t=>!t.maple&&Math.hypot(t.x-90,t.z-46)<12).map(t=>[t.x,t.z,t.s]))"));
await go(88,46,2.2);await sim(1.5);await fgrab();await go(53.4,62.5,3.4);await sim(1.5);await fgrab();await go(94,44,2.5);await sim(1.5);await fgrab();await fend('n2',3);
