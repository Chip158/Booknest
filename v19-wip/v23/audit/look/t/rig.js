// my own rig: a phone-like browser (4x MSAA on, pixel ratio 1.5 as on a real dpr 3 phone), the clock can be moved while the page runs
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');const S='/tmp/claude-0/s/506499491324/scratchpad';
const LK=os.tmpdir()+'/mocha-slot-';function unslot(f){try{if(+fs.readFileSync(f,'utf8')===process.pid)fs.unlinkSync(f)}catch(e){}}
async function slot(){for(;;){for(let i=0;i<6;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>unslot(f));return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}if(pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,500+Math.random()*500))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
function serve(dir){return new Promise(r=>{const s=http.createServer((q,a)=>{const n=decodeURIComponent(q.url.split('?')[0]),f=path.join(dir,n==='/'?'index.html':n);fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(d)})}).listen(0,'127.0.0.1',()=>r({s,port:s.address().port}))})}
const iso=(date,h)=>date+'T'+String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0')+':00';
exports.S=S;exports.boot=async(o)=>{const lk=exports.held||await slot();if(o.hold)exports.held=lk;const {s,port}=await serve(o.dir);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dsf||2,hasTouch:true,isMobile:true,timezoneId:'America/Los_Angeles'});const p=await c.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
 let save=null;if(o.save!==null){const raw=JSON.parse(fs.readFileSync(o.save||S+'/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json','utf8'));save=raw.state?JSON.parse(raw.state):raw}
 await p.addInitScript(({iso,save,hw})=>{const R=Date;let off=new R(iso).getTime()-R.now();class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)}static now(){return R.now()+off}}window.Date=D;window.__setNow=i=>{off=new R(i).getTime()-R.now()};if(save)try{localStorage.setItem('mocha-seattle-v1',JSON.stringify(save))}catch(e){}
  if(hw){const P=WebGL2RenderingContext.prototype,g=P.getParameter;P.getParameter=function(n){return n===37446?'Adreno (TM) 650':g.call(this,n)}}},{iso:iso(o.date||'2026-10-20',o.hour==null?13:o.hour),save,hw:o.hw!==false});
 const t0=Date.now();await p.goto('http://127.0.0.1:'+port+'/'+(o.q||''),{waitUntil:'load',timeout:120000});
 const ev=async x=>{const r=await p.evaluate(z=>{try{const r=window.__ev(z);return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message+' '+(e.stack||'').slice(0,200)}},x);if(typeof r==='string'&&r.startsWith('ERR'))console.log(r,'<<',x.slice(0,140));return r};
 await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:160000});await p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:160000});const ready=Date.now()-t0;
 await ev("ADAPT.from=1e15;TIER.noAdapt=1;fsAdapt=()=>{};1");await p.waitForTimeout(o.wait||3000);await ev("F6.on&&f6Close();F6.pend=0;f6Due=()=>false;try{panelOpen(false)}catch(e){};setCamMode('walk');try{KR.metNow&&KR.metNow()}catch(e){};window.zzk=setInterval(()=>{try{EYE.rest.idle=0}catch(e){}},300);1");
 if(o.bare!==false)await p.addStyleTag({content:'body>*:not(canvas):not(#c):not(#wrap){opacity:0!important}canvas{opacity:1!important}'});
 const now=(d,h)=>p.evaluate(i=>window.__setNow(i),iso(d,h));
 // weather: pins kind, wetness and cloud cover at their full value
 const wx=k=>ev(`(()=>{const K='${k}';WX.at=()=>K;WEATHER.kind=K;WEATHER.t=1e9;WEATHER.slow=0;WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}[K];WEATHER.wet=K==='rain'?1:K==='drizzle'?.5:K==='snow'?.9:0;B41.W=K==='rain'?1:K==='drizzle'?.5:0;B41.acc=9;B41.acc2=99;keysDay=-1;return 1})()`);
 const at=(x,z,y,op)=>ev(`(()=>{const x=${x},z=${z},y=${y};YOU.x=x;YOU.z=z;YOU.yaw=y+Math.PI;__mocha.you(x,z);__mocha.cam({yaw:y,tx:x,tz:z${''}});CTL.h=y;CTL.oy=CTL.oyc=0;${op||''};return 1})()`);
 return{b,p,errs,ev,at,now,wx,ready,close:async()=>{try{await b.close()}finally{s.close();if(exports.held!==lk)unslot(lk)}}}};
exports.V={west:[10,3.5,1.57],east:[10,3.5,-1.57],corner:[-43.5,3.6,.3],cafe:[-30,3.6,3.14],fog:[20,-44,1.57],gate:[40,56,0],square:[-30,42,.2],prom:[-57,-2,1.57],needle:[6,-60,0],alley:[-41,-24.5,1.57],lookout:[-43,-110,2.24],
station:[118,1,-1.57],lake:[96,6,3.14],lakeS:[96,38,.1],cem:[11.5,72,3.14],cons:[106,78,-1.4],ferry:[-60,45,1.57],willa:[-28,58,3.14],cabin:[40,60,3.14],lot:[52,3,-2.6],maple:[14,54,3.14],mapleE:[30,54,-1.57],fogw:[-4,-44,1.57],library:[26,-1,0],prom2:[-57,-24,3.0],eastend:[70,3,1.57],hill:[-20,-90,.6],square2:[-18,34,1.2],meadow:[60,30,.8],park2:[82,20,-2.3]};
