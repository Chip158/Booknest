await load({hour:14.6,date:'2027-01-05',dsf:2});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1);await ev('S.trip=null;G.mode="idle";krlCoal=()=>0;1');log(await ev('[SNW.ms,FSH.ms]'));
await go(104.4,43.4,.2);await sim(3);await fgrab();
await walkTo(104.2,40.6,{near:.35,max:4});await walkTo(109,39.5,{max:8});await fgrab();for(const [x,z] of [[115,39.5],[119,42]])await walkTo(x,z,{max:8});await fgrab();for(const [x,z] of [[115,44.5],[112,43.5]])await walkTo(x,z,{max:6});await fgrab();await sim(1.2);
await walkTo(116,41,{max:6});await sim(2.4);log(await tags());await tag('snowball');await sim(.4);
for(const [x,z] of [[118.5,44],[114,47.5],[108,47],[105.5,44.5]])await walkTo(x,z,{max:8});await fgrab();
const big=JSON.parse(await ev(`(()=>{const b=SNW.L.filter(b=>b!==SNW.cur&&b.r>.5).sort((a,b)=>b.r-a.r)[0];return [b.x,b.z,b.r]})()`));log('big',big,await ev('SNW.cur&&SNW.cur.r'));await ev(`G.x=${big[0]}+1.6;G.z=${big[1]}+3.4;G.mode='idle';G.act=null;G.target=null;G.route=null;HG.seen=Date.now();1`);
await walkTo(big[0],big[1],{max:12,near:.2,until:'!!SNW.hop',dt:.1});await sim(.25);await fgrab();for(let i=0;i<16;i++){await sim(.7);const s=JSON.parse(await ev('[SNW.mo&&SNW.mo.ph,!!SNW.ed,SNW.mo&&SNW.mo.b?1:0]'));if(s[0]==='see'&&i<2||s[0]==='roll'&&i%2===0||s[0]==='put')await fgrab();if(s[1])break}await sim(1.8);await fgrab();
fend('film1-roll',5);log(await ev('[SNW.men.map(m=>m.b),SNW.err]'));
