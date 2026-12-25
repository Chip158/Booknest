const sv=SAVES.s14();sv.you.snw=[{"x":98,"z":43.5,"r":0.66,"b":[0.62,0.46,0.39],"i":"A2cSkWgAB2gAgcgAC1S0jegAC1tTnTgAD1gAtxgAP2g467gAJ0jam_gAA2jtkXgAA1gAm8gAA1gAfHgA","l":"2a7cibgbmcMaec5ZUd0YqeyYHfwXmguX5htYYirY5jcZ7kLbFk5cP","n":"Tim","d":20270109}];sv.you.snw1=20270105;
await load({hour:15.4,date:'2027-01-12',save:sv,dsf:2});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(3);await ev('S.trip=null;krlCoal=()=>0;1');await sim(3);
const L=JSON.parse(await ev(`JSON.stringify(SNW.men.map(m=>[m.x,m.z,m.ry,m.H]))`));log(L.length);
for(const [x,z,r,H] of L){await go(x+Math.sin(r)*1.2+Math.cos(r)*1.5,z+Math.cos(r)*1.2-Math.sin(r)*1.5,r);await ev(`CAM.push('zz',{prio:9,target:()=>({x:${x},y:${H*.5+.1},z:${z}}),dist:5.2,pitch:.12,yaw:${r}+.1,ease:20,lock:true});document.body.classList.add('sktop','snwon');1`);await sim(1.4);await fgrab();await ev("CAM.pop('zz');1")}
fend('n2-town',4);
