const sv=SAVES.s14();sv.you.snw=[{"x":98,"z":43.5,"r":0.66,"b":[0.62,0.46,0.39],"i":"A2cSkWgAB2gAgcgAC1S0jegAC1tTnTgAD1gAtxgAP2g467gAJ0jam_gAA2jtkXgAA1gAm8gAA1gAfHgA","l":"2a7cibgbmcMaec5ZUd0YqeyYHfwXmguX5htYYirY5jcZ7kLbFk5cP","n":"Tim","d":20270105}];sv.you.snw1=20270105;
await load({hour:14.4,date:'2027-01-13',save:sv});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1);await ev('S.trip=null;G.mode="idle";krlCoal=()=>0;1');await sim(3);await wt(300);await sim(3);
log(await ev(`JSON.stringify([SNW.err,S.you.snw1,SNW.nb(),SNW.men.map(m=>[m.n,+m.x.toFixed(1),+m.z.toFixed(1),+m.ry.toFixed(2),m.ag,m.g.geometry.attributes.position.count/3|0])])`));
const L=JSON.parse(await ev(`JSON.stringify(SNW.men.map(m=>[m.x,m.z,m.ry]))`));
for(const [x,z,r] of L){const d=3.4;await go(x+Math.sin(r)*d,z+Math.cos(r)*d,r);await sim(1.6);await fgrab()}fend('n1-morning',6);await says();
