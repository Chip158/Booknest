// node daemon.js DIR SAVEMOD [idle s] : one browser, commands from q/*.txt (one step per line), log w/d.log; closes itself when idle
// line = name|room|weather|hour|js|frames   or  !js  (eval only)  or  @file.js (eval a file)  or  strip:name|n|every|js   or  quit
const F=require('../../../v22/audit/feel/film.js');const fs=require('fs');const Q=__dirname+"/"+(process.env.QD||"q")+"/",LOG=__dirname+'/w/'+(process.env.LOG||'d.log');const TAG=process.env.TAG||'';
const log=(...a)=>fs.appendFileSync(LOG,a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')+'\n');
(async()=>{fs.writeFileSync(LOG,'');const [dir,mod,idle=170]=process.argv.slice(2);const v=F.save14();if(mod==='old'){delete v.v2fresh;delete v.homeItems;delete v.nest}else if(mod)new Function('v',mod)(v);
 const X=await F.start({dir,date:process.env.DATE||'2026-12-28',hour:13,save:v,dsf:+process.env.DSF||2,w:390,h:844});const{p,ev}=X;
 await p.evaluate(()=>{const D0=Date;window.__toff=0;class E extends D0{constructor(...a){if(a.length)super(...a);else super(D0.now()+window.__toff)}static now(){return D0.now()+window.__toff}}window.Date=E});
 await ev("setCamMode('walk');try{KR.metNow&&KR.metNow()}catch(e){}1");await X.man(true);await X.step(20);let H=13,cur=null,last=Date.now();log('ready');
 const step=async st=>{const [name,id,wx,hour,after,fr]=st.split('|').map(q=>q.trim());
  if(hour&&+hour!==H){H=+hour;await p.evaluate(h=>{const d=new Date();const t=new Date(d);t.setHours(Math.floor(h),Math.round(h%1*60),0,0);window.__toff+=t-d},H);cur=null}
  if(wx)await ev(`__mocha.weather('${wx}');WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['${wx}'];1`);
  if(id&&id!==cur){await ev(`(()=>{if(YOU.seat)youStand();const d=inDoorOf('${id}');YOU.x=d.wx+d.nx*1.2;YOU.z=d.wz+d.nz*1.2;__mocha.you(YOU.x,YOU.z);inStart('${id}','you',d,'in',{fade:false});return IN.pid})()`);cur=id;await X.step(20)}
  if(after){const r=await ev(after);if(r!==1&&r!==undefined)log(name,'after',r)}
  await X.step(+(fr||60));await X.draw();await p.waitForTimeout(100);await X.step(10);await X.draw();await X.step(2);await X.shot(`${__dirname}/p/${TAG}${name}.png`);
  log(name,await ev(`(()=>{const q=polMeasure();return JSON.stringify({on:IN.pid,dr:q.draws,tr:Math.round(q.tris/1000),pr:renderer.info.programs.length,err:FL.err||0,rl:window.__mocha.roomLight2?__mocha.roomLight2().err:0,hemi:+hemi.intensity.toFixed(2),na:+nightAmt.toFixed(2)})})()`))};
 for(;;){const L=fs.readdirSync(Q).filter(f=>f.endsWith('.txt')).sort();if(!L.length){if(Date.now()-last>+idle*1000){log('idle, closing');break}await new Promise(r=>setTimeout(r,300));continue}
  const f=Q+L[0],T=fs.readFileSync(f,'utf8').split('\n').filter(l=>l.trim());fs.renameSync(f,f+'.done');let q=0;for(const l of T){try{if(l==='quit'){q=1;break}
   if(l[0]==='!')log('>',await ev(l.slice(1)));else if(l[0]==='@')log('@',await ev(fs.readFileSync(__dirname+'/'+l.slice(1),'utf8')));
   else if(l.startsWith('strip:')){const [n,k,e,js]=l.slice(6).split('|');if(js)await ev(js);for(let i=0;i<+k;i++){await X.step(+e);await X.shot(`${__dirname}/p/${TAG}${n}-${i}.png`)}log('strip',n)}
   else await step(l)}catch(e){log('ERR',l.slice(0,80),e.message.slice(0,300))}}
  log('done',L[0],X.errs.length?X.errs.slice(-2):'');last=Date.now();if(q)break}
 log('errs',X.errs.length,X.errs.slice(0,3));await X.close();process.exit(0)})().catch(e=>{log('FAIL',e.stack.slice(0,500));process.exit(1)})
