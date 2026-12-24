const C={market:[[[-34,-2],[-32,2.8,7],[-35,5,-14]],[[-43.5,3.6],[-41.5,2.6,12.5],[-38,5,-10]]],
needle:[[[9,-33],[10,2.6,-27],[7,24,-70]],[[-6,-40],[-10,2.6,-34],[7,22,-70]]],
wheel:[[[-57.5,29],[-53,2.8,34],[-84,12,14]],[[-58,4],[-54,2.8,-2],[-84,12,14]]],
ferry:[[[-66,48],[-61.5,2.6,49.5],[-92,3.5,46]],[[-58.5,40],[-54,2.8,37],[-92,4,47]]],
lighthouse:[[[-58,-86],[-54,2.8,-80],[-64,8,-104]],[[-50,-94],[-44,2.8,-90],[-64,8,-104]]],
troll:[[[106,-44],[101,2.6,-42],[122,3,-46]],[[116,-36],[114,2.6,-30],[122,2.5,-46]]],
hill:[[[-42,-110],[-47.5,13.6,-116],[8,12,-70]],[[-42,-110],[-46,13.2,-115],[8,9,-70]]],
conservatory:[[[108,82],[101,2.6,81],[122,4,82]],[[112,70],[107,2.6,64],[122,4,82]]],
park:[[[80,30],[74,2.8,34],[96,1.5,20]]],square:[[[-24,24],[-19,3,20],[-31,2.5,35]]],station:[[[124,2],[112,2.6,3],[140,6,-1]]],
library:[[[26,-6],[27.5,2.4,1],[26,5.5,-17]]],home:[[[42,58],[44,2.6,68],[40,4.5,48]]],gumwall:[[[-46.6,-24.4],[-50.6,2.3,-24],[-36,1.5,-24.8]]]};
const ids=(process.env.IDS||Object.keys(C).join(',')).split(',');const out=[];
for(const id of ids)C[id].forEach((s,i)=>{out.push({js:`V21.arrive.${id}={you:${JSON.stringify(s[0])},cam:${JSON.stringify(s[1])},look:${JSON.stringify(s[2])}};fmGoPlace(byId.${id},"card");JSON.stringify({k:"${id}${i}",you:[YOU.x,YOU.z].map(v=>+v.toFixed(1)),ok:V21P.arv&&V21P.arv.ok,free:youFree(${s[0][0]},${s[0][1]}),wk:walkable(${s[0][0]},${s[0][1]})})`,wait:+process.env.WT||2000,snap:`/tmp/v21/play/shots/tune-${id}${i}.png`})});
out.push({js:"fmGoPlace(byId.cafe,'card');'cafe'",wait:2000,snap:'/tmp/v21/play/shots/tune-cafe0.png'},{js:"fmGoPlace(byId.bakery,'card');'bakery'",wait:2000,snap:'/tmp/v21/play/shots/tune-bakery0.png'});
module.exports=out;
