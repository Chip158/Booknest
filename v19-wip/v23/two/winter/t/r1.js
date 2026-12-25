await boot({hour:15.2,date:'2027-01-09',dsf:1,wait:1500});await go(-75.2,43.5,3.14);await sim(1.5);await fgrab();log(await tag('Borrow|Fish here',4));await sim(1.8);await fgrab();
for(let k=0;k<2;k++){await cast(k===0);await fight(k===0);await sim(1.9);await wt(300);await fgrab();await btn(k?'Gus':'Back he');await sim(.45);await fgrab();await sim(1.8)}
await btn('Pack up');await sim(1.4);await fgrab();await fend('r1',7);await says(1500);log(await ev('[SNW.err,FSH.err,FL.err,EYE.err,V21.err,S.you.day.fish,document.body.className]'));await shut_();
