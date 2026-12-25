const F=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/feel/film.js');
(async()=>{const [dir,out,date,hour,pre]=process.argv.slice(2);const X=await F.start({dir,date,hour:+hour,save:F.save14(),dsf:1.2,wait:9000});const{p,ev}=X;
console.log('state',await ev("JSON.stringify([__LMP.arr,__LMP.un,__LMP.err,S.lmp,S.hc,S.gn,camS.mode,renderer.info.memory.geometries])"));
await ev("try{KR.metNow&&KR.metNow()}catch(e){}F6.on&&f6Close();CAM.S.length&&CAM.S.slice().forEach(e=>CAM.pop(e.owner));__LMP.arr=0;__LMP.s0=0;__LMP.w0=0;"+(pre||'')+";1");await X.man(true);await X.step(2);let k=0;
const m=async n=>{await X.shot(out+'-'+String(k++).padStart(2,'0')+n+'.png');console.log(n,await ev("(()=>{const r=polMeasure();return [r.draws,Math.round(r.tris/1000),'arr',__LMP.arr,__LMP.at&&__LMP.at.toFixed(1),'on',__LMP.on,__LMP.t.toFixed(1),'geo',renderer.info.memory.geometries,'act',G.act&&G.act.fx,G.mode,'hc',S.hc&&S.hc.i].join(' ')})()"))};
for(const s of [10,45,45,45,50]){await X.step(s);await m('open')}
await X.step(120);await m('street');
if(await ev("__LMP.un?1:0")){await ev("__LMP.start();1");for(const s of [30,50,45,60,60,60,60,60,60,60,45]){await X.step(s);await m('run')}}
await X.step(90);await m('end');
console.log('errs',X.errs.length,X.errs[0]||'',await ev("JSON.stringify([__LMP.err,HRT.err,BDY&&BDY.err,OTR&&OTR.err])"));await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack.slice(0,500));process.exit(1)});
