// node d.js DIR save14|b12|new|old [idle] : one browser, commands from q/*.txt, log w/d.log, pictures /dev/shm/rooms/p
// name|room|weather|hour|js|frames  or  !js  or  @file  or  hot  or  strip:name|n|every|js  or quit
const F=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/feel/film.js');const fs=require('fs');const S='/tmp/claude-0/s/506499491324/scratchpad/';const QD=process.env.QD||'q',Q=__dirname+'/'+QD+'/',LOG=__dirname+'/w/'+QD+'.log',PD='/dev/shm/rooms/p/',TAG=process.env.TAG||'';
const log=(...a)=>fs.appendFileSync(LOG,a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')+'\n');
const save=k=>{if(k==='new')return null;if(k==='b12'){const s=JSON.parse(fs.readFileSync(S+'look/build-sys/out-base/B12.save.json','utf8'));return s.state?JSON.parse(s.state):s}const v=F.save14();if(k==='old'){delete v.v2fresh;delete v.homeItems;delete v.nest}return v};
const hot=async ev=>{await ev("(()=>{const a=window.__rl,b=window.__rdx;if(a){a.on=0;try{a.tick()}catch(e){}a.im.visible=false}if(b)b.drop();return 1})()");for(const f of ['1-light.js','2-rooms.js','3-more.js']){const p=__dirname+'/../'+f;if(fs.existsSync(p)){const r=await ev(fs.readFileSync(p,'utf8')+'\n;1');if(r!==1)log('HOT',f,r)}}};
(async()=>{fs.writeFileSync(LOG,'');for(const f of fs.readdirSync(Q))fs.unlinkSync(Q+f);const [dir,sv='save14',idle=100]=process.argv.slice(2);
 const X=await F.start({dir,date:process.env.DATE||'2026-12-28',hour:+process.env.HOUR||13,save:save(sv),dsf:+process.env.DSF||2,w:390,h:844});const{p,ev}=X;
 await p.evaluate(()=>{const D0=Date;window.__toff=0;class E extends D0{constructor(...a){if(a.length)super(...a);else super(D0.now()+window.__toff)}static now(){return D0.now()+window.__toff}}window.Date=E});
 await ev("try{__LMP.arr=3}catch(e){};try{for(const e of CAM.S.slice())CAM.pop(e.owner);document.body.classList.remove('krcine')}catch(e){};setCamMode('walk');try{KR.metNow&&KR.metNow()}catch(e){}try{drS().y=2026;drS().h=100}catch(e){}window.__quiet=()=>{try{if(G.act&&G.act.fx==='measure'){drStop&&drStop('off');G.act=null}}catch(e){}};1");await X.man(true);await X.step(20);let H=+process.env.HOUR||13,cur=null,last=Date.now();log('ready',await ev("JSON.stringify([LM.built,nestWant(),FL.err||0])"));
 const step=async st=>{const [name,id,wx,hour,after,fr]=st.split('|').map(q=>q.trim());
  if(hour&&+hour!==H){H=+hour;await p.evaluate(h=>{const t=new Date(),d=new Date();t.setHours(Math.floor(h),Math.round(h%1*60),0,0);window.__toff+=t-d},H);cur=null}
  if(wx)await ev(`__mocha.weather('${wx}');WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['${wx}'];1`);
  if(id&&(id!==cur||hour)){await ev(`(()=>{if(YOU.seat)youStand();const d=inDoorOf('${id}');YOU.x=d.wx+d.nx*1.2;YOU.z=d.wz+d.nz*1.2;__mocha.you(YOU.x,YOU.z);inStart('${id}','you',d,'in',{fade:false});return IN.pid})()`);cur=id;await X.step(20)}
  if(after){const r=await ev(after);if(r!==1&&r!==undefined)log(name,'after',r)}
  await X.step(+(fr||60));await X.draw();await p.waitForTimeout(100);await X.step(10);await X.draw();await X.step(2);await X.shot(PD+TAG+name+'.png');
  log(name,await ev(`(()=>{const q=polMeasure();return JSON.stringify({on:IN.pid,dr:q.draws,tr:Math.round(q.tris/1000),pr:renderer.info.programs.length,tex:renderer.info.memory.textures,geo:renderer.info.memory.geometries,err:FL.err||0,rl:window.__rl?__rl.err:'-',rd:window.__rdx?__rdx.err:'-',hemi:+hemi.intensity.toFixed(2),na:+nightAmt.toFixed(2),yaw:+(camS.yaw-byId[IN.pid].ry).toFixed(2)})})()`))};
 for(;;){const L=fs.readdirSync(Q).filter(f=>f.endsWith('.txt')).sort();if(!L.length){if(Date.now()-last>+idle*1000){log('idle, closing');break}await new Promise(r=>setTimeout(r,200));continue}
  const f=Q+L[0],T=fs.readFileSync(f,'utf8').split('\n').filter(l=>l.trim());fs.renameSync(f,f+'.done');let q=0;for(const l of T){try{if(l==='quit'){q=1;break}if(l==='hot'){await hot(ev);log('hot');continue}
   if(l[0]==='!')log('>',await ev(l.slice(1)));else if(l[0]==='@')log('@',await ev(fs.readFileSync(__dirname+'/'+l.slice(1),'utf8')));
   else if(l.startsWith('strip:')){const [n,k,e,js]=l.slice(6).split('|');if(js)await ev(js);for(let i=0;i<+k;i++){await X.step(+e);await X.shot(PD+TAG+n+'-'+i+'.png')}log('strip',n)}
   else await step(l)}catch(e){log('ERR',l.slice(0,80),e.message.slice(0,300))}}
  log('done',L[0],X.errs.length?X.errs.slice(-2):'');last=Date.now();if(q)break}
 log('errs',X.errs.length,X.errs.slice(0,3));await X.close();log('closed');process.exit(0)})().catch(e=>{log('FAIL',e.stack.slice(0,500));process.exit(1)})
