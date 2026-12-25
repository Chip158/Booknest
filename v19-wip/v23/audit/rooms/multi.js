// node multi.js DIR PREFIX SAVEMOD 'step;step;...'  step = name|room|weather|hour|after-code|frames  (one browser, many rooms and hours). SAVEMOD: '' or 'old' (house from before the empty-house days) or js on v
const F=require('../../../v22/audit/feel/film.js');const fs=require('fs');
(async()=>{const [dir,pre,mod,steps]=process.argv.slice(2);const v=F.save14();if(mod==='old'){delete v.v2fresh;delete v.homeItems;delete v.nest}else if(mod)new Function('v',mod)(v);
 const X=await F.start({dir,date:process.env.DATE||'2026-12-28',hour:13,save:v,dsf:+process.env.DSF||2,w:390,h:844});const{p,ev}=X;
 await p.evaluate(()=>{const D0=Date;window.__toff=0;class E extends D0{constructor(...a){if(a.length)super(...a);else super(D0.now()+window.__toff)}static now(){return D0.now()+window.__toff}}window.Date=E});
 await ev("setCamMode('walk');try{KR.metNow&&KR.metNow()}catch(e){}window.__toast=toast;1");await X.man(true);await X.step(20);let H=13,cur=null;
 for(const st of steps.split(';')){const [name,id,wx,hour,after,fr]=st.trim().split('|');try{
  if(hour&&+hour!==H){H=+hour;await p.evaluate(h=>{const d=new Date();const t=new Date(d);t.setHours(Math.floor(h),Math.round(h%1*60),0,0);window.__toff+=t-d},H);cur=null}
  if(wx)await ev(`__mocha.weather('${wx}');WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['${wx}'];1`);
  if(id&&id!==cur){await ev(`(()=>{if(YOU.seat)youStand();const d=inDoorOf('${id}');YOU.x=d.wx+d.nx*1.2;YOU.z=d.wz+d.nz*1.2;__mocha.you(YOU.x,YOU.z);inStart('${id}','you',d,'in',{fade:false});return IN.pid})()`);cur=id;await X.step(20)}
  if(after){const r=await ev(after);if(r!==1&&r!==undefined)console.log(name,'after',typeof r==='string'?r:JSON.stringify(r))}
  await X.step(+(fr||70));await X.draw();await p.waitForTimeout(120);await X.step(12);await X.draw();await X.step(2);await X.shot(`${pre}-${name}.png`);
  console.log(name,await ev(`(()=>{const q=polMeasure();return JSON.stringify({on:IN.pid,dr:q.draws,tr:Math.round(q.tris/1000),prog:renderer.info.programs.length,err:FL.err||0,rl:window.__mocha.roomLight2?[__mocha.roomLight2().err,__mocha.roomLight2().F]:0,hemi:+hemi.intensity.toFixed(2),na:+nightAmt.toFixed(2),occ:[...(OCC.get(IN.pid)||[])]})})()`))}catch(e){console.log(name,'ERR',e.message.slice(0,200))}}
 console.log('errs',X.errs.length,X.errs.slice(0,2));await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack.slice(0,500));process.exit(1)})
