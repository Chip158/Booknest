await load({hour:16.2,date:'2026-12-29'});const out=async()=>{await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1)};await out();
const act=id=>ev(`(()=>{const a=V21.act.find(q=>q.id==='${id}');if(!a)return 'none';a.run();return 'ran'})()`);
log(await ev('JSON.stringify(SHG)'));
for(const k of ['gus','mabel','pearl']){await ev(`B36.mg=0;shiftStart('${k}');1`);await sim(1.2);await fgrab();log(await tags());await tag('Start|Let|Ready|go|Sure|OK',1);await sim(2);await fgrab();await tap(195,480);await sim(1.5);await fgrab();await ev(`B36.mg=0;try{mgOpen(false)}catch(e){};1`);await sim(.5)}
fend('b1-jobs',9);
