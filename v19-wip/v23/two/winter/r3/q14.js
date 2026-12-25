await boot({hour:18.1,date:'2027-01-02',dsf:1,wait:1500});await sim(3);
await go(50,64.9,1.57);await sim(2.5);await fgrab();await go(47,62.9,1.57);await sim(2);await fgrab();await go(44.5,65,1.57);await sim(2);await fgrab();await go(10,3.5,1.57);await sim(2);await fgrab();await go(-34,44,.2);await sim(2);await fgrab();
// the yard, turning to the street: the fir in the right third
await go(54,67,-1.57);await sim(2.5);await fgrab();
await fend('q14',6);
