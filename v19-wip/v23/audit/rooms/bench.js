// node bench.js DIR DATE HOUR PREFIX id[,id..] [PRE code] : enters each room through its door like a walker, steps 3 s, draws, saves; prints draws / triangles / who is there
const F=require('../../../v22/audit/feel/film.js');const fs=require('fs');
(async()=>{const [dir,date,hour,pre,ids,extra]=process.argv.slice(2);const X=await F.start({dir,date,hour:+hour,save:F.save14(),dsf:+process.env.DSF||2,w:390,h:844});const{p,ev}=X;
 await ev("setCamMode('walk')");await p.waitForTimeout(1500);await X.man(true);await X.step(30);await ev('try{KR.metNow&&KR.metNow()}catch(e){}1');if(extra)console.log('extra',await ev(extra));
 const L=ids==='all'?JSON.parse(await ev('JSON.stringify(inEnt().map(q=>q.id))')):ids.split(',');console.log(L.join());
 for(const id of L){try{const r=await ev(`(()=>{if(YOU.seat)youStand();const d=inDoorOf('${id}');if(!d)return 'nodoor';YOU.x=d.wx+d.nx*1.2;YOU.z=d.wz+d.nz*1.2;__mocha.you(YOU.x,YOU.z);return doorLocked(d)?'locked':'open'})()`);await X.step(4);
  const g=await ev(`(()=>{const d=inDoorOf('${id}');inStart('${id}','you',d,'in',{fade:false});return IN.pid})()`);if(process.env.AFTER)console.log(await ev(process.env.AFTER));await X.step(+process.env.N||90);await X.draw();await p.waitForTimeout(150);await X.step(20);await X.draw();
  await X.shot(`${pre}-${id}.png`);
  const m=await ev(`(()=>{const q=polMeasure();const o=[...(OCC.get('${id}')||[])];const P=byId['${id}'];return JSON.stringify({on:IN.pid,rl:window.__mocha.roomLight2?__mocha.roomLight2():0,dr:q.draws,tr:Math.round(q.tris/1000),occ:o,you:[+YOU.x.toFixed(1),+YOU.z.toFixed(1)],cam:[+camS.dist.toFixed(1),+camS.pitch.toFixed(2),+camS.yaw.toFixed(2)],prog:renderer.info.programs.length,err:FL.err||0})})()`);console.log(id,r,m)}catch(e){console.log(id,'ERR',e.message.slice(0,200))}}
 console.log('errs',X.errs.length,X.errs.slice(0,2));await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack.slice(0,500));process.exit(1)})
