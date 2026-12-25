await load({hour:14.2,date:'2027-01-05'});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1);await ev('S.trip=null;G.mode="idle";krlCoal=()=>0;1');
const J1=()=>ev(`[+YOU.x.toFixed(1),+YOU.z.toFixed(1),SNW.cur&&SNW.cur.r,SNW.err,SNW.men.map(m=>[m.b,m.d]),SNW.mo&&SNW.mo.ph,!!SNW.ed,G.mode,mocha.visible,+hhD().toFixed(1)]`);
await go(99,46,0);await sim(1);
await ev(`SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;SNW.mk(98,43.5,.62);SNW.mk(101.6,44.4,.40);1`);await sim(.5);log(await bring(3.4));await ev('G.x=95.5;G.z=45.5;1');
await walkTo(101.2,44.2,{near:.4,max:3});await thumb.down();for(let i=0;i<40;i++){const q=JSON.parse(await ev(`(()=>{const y=camS.yaw,dx=98-YOU.x,dz=43.5-YOU.z,d=Math.hypot(dx,dz),c=Math.cos(y),s=Math.sin(y);return [d,(c*dx-s*dz)/(d||1),(s*dx+c*dz)/(d||1),SNW.hop?1:0]})()`));if(q[3])break;await thumb.to(q[1]*46,q[2]*46);await sim(.15)}await thumb.up();
for(let i=0;i<14;i++){await sim(.8);await fgrab();log(await J1());if((await ev('!!SNW.ed'))==='true')break}
await sim(2);await fgrab();await fend('ed-mocha',5);await says();log(await ev(`SNW.ed&&SNW.ed.I.map(t=>[t.k,...(p=>[p.x|0,p.y|0])(project(t.g.position.x,t.g.position.y,t.g.position.z))])`));
