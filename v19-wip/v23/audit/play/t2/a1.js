await load({hour:13.2});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1);log(await ev('IN.on'));
await go(94.2,43.6,0);await sim(1);await shot('a1-0');log(await tags());
const J1=()=>ev(`[YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err,SNW.men.map(m=>[m.b,m.d]),SNW.mo&&SNW.mo.ph,!!SNW.ed]`);
await walkTo(94.2,41,{near:.5,max:4});await fgrab();for(const [x,z] of [[99,41],[105,42],[108,46],[104,48.5]]){await walkTo(x,z,{max:8});await fgrab();log(await J1())}
fend('a1-roll',5);
await sim(1);await tag('snowball');await sim(.4);await fgrab();for(const [x,z] of [[98,48],[93,46],[97,43],[103,45]]){await walkTo(x,z,{max:8});await fgrab();log(await J1())}fend('a1-roll2',5);
