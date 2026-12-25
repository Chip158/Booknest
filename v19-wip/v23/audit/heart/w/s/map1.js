await load({hour:19.2,date:'2026-12-27',save:'s14',dsf:2,wait:4000});
await ev('window.__PX&&window.__PX.rush();1');await sim(2);
log(await ev(`JSON.stringify(typeof LUM!=='undefined'?Object.keys(LUM):0)`));
log(await ev(`JSON.stringify((typeof LAMPS!=='undefined'?LAMPS:[]).filter(l=>{const x=l.x??l[0],z=l.z??l[1];return x>-10&&x<80&&z>44&&z<72}).map(l=>[l.x??l[0],l.z??l[1],l.h]))`));
await go(44,57,2.4);await sim(1.5);await shot('mr1');
await go(30,56,1.57);await sim(1.5);await shot('mr2');
await go(40,62,3.14);await sim(1.5);await shot('mr3');
await go(46,56,-1.4);await sim(1.5);await shot('mr4');
