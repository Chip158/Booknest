// node shots.js DIR OUTPREFIX date hour "name,x,z,yaw[,wait];..." [dsf] [w h]  : phone pictures in walk mode + draws/tris
const {open}=require('/tmp/claude-0/s/506499491324/scratchpad/h/lib');const fs=require('fs');const S='/tmp/claude-0/s/506499491324/scratchpad/';const s14=JSON.parse(fs.readFileSync(S+'wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json','utf8'));
(async()=>{const [dir,out,date,h,vs,dsf=2,w=390,hh=844]=process.argv.slice(2);const t0=Date.now();const o=await open({dir,hour:+h,date,w:+w,h:+hh,dsf:+dsf,save:s14.state?JSON.parse(s14.state):s14});const wn=[];o.p.on('console',m=>{if(/SGN|LM late|seaplane/.test(m.text()))wn.push(m.text().slice(0,120))});const ev=x=>o.p.evaluate(z=>{try{const r=window.__ev(z);return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message}},x);
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(12000);
await ev("try{KR.metNow&&KR.metNow()}catch(e){}F6.on&&f6Close();F6.pend=0;f6Due=()=>false;setCamMode('walk');window.zzk=setInterval(()=>{try{EYE.rest.idle=0}catch(e){}},300);1");
if(process.env.PRE)console.log('pre',await ev(process.env.PRE));
await o.p.waitForTimeout(+process.env.LATE||5000);
for(let i=0;i<60;i++){if(await ev('LM.built?1:0')==='1')break;await o.p.waitForTimeout(1000)}
for(const v of vs.split(';')){const q=v.split(',');const n=q[0],a=q.slice(1).map(Number);
 if(n[0]==='@'){// free camera: @name,cx,cy,cz,tx,ty,tz
  const nn=n.slice(1);await ev(`(()=>{const C=[${a.slice(0,3)}],T=[${a.slice(3,6)}];YOU.x=${a[6]!=null?a[6]:a[3]};YOU.z=${a[7]!=null?a[7]:a[5]};window.__fc=()=>{camera.position.set(C[0],C[1],C[2]);camera.lookAt(T[0],T[1],T[2]);camera.updateMatrixWorld()};if(!window.__fcR){window.__fcR=1;const r=renderer.render.bind(renderer);renderer.render=function(s,c){if(window.__fc&&c===camera)window.__fc();return r(s,c)}}return 1})()`);}
 else await ev(`window.__fc=null;YOU.x=${a[0]};YOU.z=${a[1]};YOU.yaw=${a[2]}+Math.PI;__mocha.you(${a[0]},${a[1]});__mocha.cam({yaw:${a[2]},tx:${a[0]},tz:${a[1]}});CTL.h=${a[2]};CTL.oy=CTL.oyc=0;1`);
 await o.p.waitForTimeout(n[0]==='@'?4500:(a[3]||4200));
 if(process.env.EACH)console.log(await ev(process.env.EACH));
 const m=await ev("(()=>{const r=polMeasure();return [r.draws,Math.round(r.tris/1000),+camS.yaw.toFixed(2),+YOU.x.toFixed(1),+YOU.z.toFixed(1)].join(' ')})()");
 await o.p.screenshot({path:out+'-'+n.replace('@','')+'.jpg',type:'jpeg',quality:88,timeout:120000});console.log(n,m)}
console.log('programs',await ev("renderer.info.programs.length+' tier '+(typeof TIER!=='undefined'?TIER.n||TIER.name:'')"),'warn',JSON.stringify(wn),'errs',JSON.stringify(o.errs).slice(0,600),((Date.now()-t0)/1000).toFixed(0)+'s');
if(process.env.POST)console.log('post',await ev(process.env.POST));
await o.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
