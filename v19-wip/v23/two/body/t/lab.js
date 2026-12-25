// node lab.js PORT DIR DATE HOUR SAVE(save14|b12|new) [DSF] : one browser, a clock stepped by hand (Date and performance move together), commands by POST (node code). closes itself after 150 s without a command
const {open}=require('./lib3');const fs=require('fs'),http=require('http'),cp=require('child_process');const S='/tmp/claude-0/s/506499491324/scratchpad/';
const [port,dir,date,hour,sv='save14',dsf=2]=process.argv.slice(2);const PD=process.env.PD||'/dev/shm/town/p/';fs.mkdirSync(PD,{recursive:true});
const load=k=>{if(k==='new')return null;const f=k==='b12'?S+'look/build-sys/out-base/B12.save.json':k==='save14'?S+'wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json':k;const s=JSON.parse(fs.readFileSync(f,'utf8'));const v=s.state?JSON.parse(s.state):s;if(k==='save14'){if(v.r16===0)v.r16=1;v.xm={y:2026,o:65535,u:1}}return v};
const boot=async(K,dir,date,hour,sv,dsf)=>{const old=K.h;if(old)await old.soft();const h=await open({dir,hour:+hour,date,dsf:+dsf||2,w:+process.env.W||390,h:+process.env.H||844,save:load(sv),b:old&&old.b,lk:old&&old.lk});const p=h.p;K.h=h;K.p=p;const log=K.log=(...a)=>K.out.push(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));
const ev=K.ev=x=>p.evaluate(async z=>{try{const r=await window.__ev(z);return r&&typeof r==='object'?JSON.stringify(r):r}catch(e){return 'ERR '+e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|').slice(0,200)}},x);
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:150000});for(let i=0;i<120;i++){if(!process.env.OPEN)await ev("try{__LMP.arr=3;1}catch(e){0}");if(await ev('LM.built&&!BOOT.el&&GFX.calls>0&&(typeof LKV==="undefined"||LKV.done)?1:0')===1)break;await p.waitForTimeout(500)}
await p.waitForTimeout(1500);
await p.evaluate(()=>{const rAF=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),pn=performance.now.bind(performance);const D0=Date;let vt=0,man=false,q=[],id=1e6,off=0;window.__toff=0;const e0=()=>man?(vt-(pn()+off)):0;
 class E extends D0{constructor(...a){if(a.length)super(...a);else super(E.now())}static now(){return D0.now()+window.__toff+e0()}}window.Date=E;
 performance.now=()=>man?vt:pn()+off;window.requestAnimationFrame=cb=>{if(man){q.push([++id,cb]);return id}return rAF(t=>cb(performance.now()))};window.cancelAnimationFrame=i=>{if(i>1e6)q=q.filter(e=>e[0]!==i);else caf(i)};
 window.__man=on=>{if(on&&!man){vt=pn()+off;man=true}else if(!on&&man){off=vt-pn();man=false;const L=q;q=[];L.forEach(e=>window.requestAnimationFrame(e[1]))}};
 window.__step=(n,ms)=>{for(let i=0;i<n;i++){vt+=ms;const L=q;q=[];for(const e of L)e[1](vt)}return vt}});
await ev("try{for(const e of CAM.S.slice())CAM.pop(e.owner);document.body.classList.remove('krcine','lmpon')}catch(e){};F6.on&&f6Close();F6.pend=0;f6Due=()=>false;try{KR.metNow&&KR.metNow()}catch(e){};try{drS().y=2026;drS().h=100}catch(e){};setCamMode('walk');window.__UR=UIQ.render.bind(UIQ);window.__draw=1;UIQ.render=function(a,b){return window.__draw?(__UR(a,b),true):false};1");
await p.evaluate(()=>window.__man(true));
const step=K.step=async(n,ms=1000/30)=>{for(let k=0;k<n;k+=30)await p.evaluate(([n,ms])=>{window.__draw=0;for(let i=0;i<n;i++)window.__step(1,ms)},[Math.min(30,n-k),ms])};
const draw=K.draw=async()=>p.evaluate(ms=>{window.__draw=1;window.__step(1,ms);window.__draw=0},1000/30);
K.shot=async(n,ui=1)=>{await p.evaluate(u=>{let s=document.getElementById('zzno');if(!s){s=document.createElement('style');s.id='zzno';s.textContent='body.noui>*:not(canvas){visibility:hidden!important}';document.head.append(s)}document.body.classList.toggle('noui',!u)},!!ui);await draw();await p.waitForTimeout(40);await draw();await p.waitForTimeout(40);const f=PD+n+'.png';await p.screenshot({path:f,timeout:120000});K.files.push(f);return f};
K.sheet=(n,cols=4,w=390,crop)=>{const f=PD+n+'.jpg';cp.execFileSync('python3',['-c',`
import sys
from PIL import Image
out,cols,w,crop=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];L=sys.argv[5:]
ims=[]
for f in L:
    m=Image.open(f).convert('RGB')
    if crop:
        a=[float(x) for x in crop.split(',')];m=m.crop((int(a[0]*m.width),int(a[1]*m.height),int(a[2]*m.width),int(a[3]*m.height)))
    ims.append(m.resize((w,int(m.height*w/m.width)),Image.LANCZOS))
h=ims[0].height;o=Image.new('RGB',(w*cols+4*(cols-1),(h+4)*(-(-len(ims)//cols))))
for i,m in enumerate(ims):o.paste(m,((i%cols)*(w+4),(i//cols)*(h+4)))
o.save(out,quality=88)`,f,String(cols),String(w),crop||'',...K.files]);K.files=[];log('SHEET',f);return f};
K.put=async(x,z,yaw,n=45)=>{await ev(`(()=>{if(YOU.seat)youStand();YOU.x=${x};YOU.z=${z};__mocha.you(${x},${z});YOU.yaw=${yaw}+Math.PI;__mocha.cam({yaw:${yaw},tx:${x},tz:${z}});CTL.h=ctlN(${yaw});CTL.oy=CTL.oyc=0;camS.yaw=CTL.h;FL.snap=1;return 1})()`);await step(n)};
let H=+hour;K.hour=async h=>{H=h;await p.evaluate(h=>{const t=new Date(),d=new Date();t.setHours(Math.floor(h),Math.round(h%1*60),0,0);window.__toff+=t-d},h);await step(6)};
K.wx=w=>ev(`__mocha.weather('${w}');WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['${w}'];1`);
K.room=async(id,n=60)=>{const r=await ev(`(()=>{if(YOU.seat)youStand();const d=inDoorOf('${id}');YOU.x=d.wx+d.nx*1.2;YOU.z=d.wz+d.nz*1.2;__mocha.you(YOU.x,YOU.z);inStart('${id}','you',d,'in',{fade:false});return IN.pid})()`);await step(n);return r};
K.stat=()=>ev(`(()=>{const q=polMeasure();return JSON.stringify({in:IN.on&&IN.pid,dr:q.draws,tr:Math.round(q.tris/1000),pr:renderer.info.programs.length,geo:renderer.info.memory.geometries,err:FL.err||0,bdy:BDY.err||0,rl:window.__rl?__rl.err:0,rd:window.__rdx?__rdx.err:0,yaw:+camS.yaw.toFixed(2),you:[+YOU.x.toFixed(1),+YOU.z.toFixed(1)]})})()`);
const c=await p.context().newCDPSession(p);let st=0;K.touch=async(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i+1}))});
K.stick=async(dx,dy,n=30)=>{const x=80,y=730;if(!st){await K.touch('touchStart',[[x,y]]);st=1;await step(1);await K.touch('touchMove',[[x+dx*20,y-dy*20]])}await K.touch('touchMove',[[x+dx*60,y-dy*60]]);await step(n)};K.up=async()=>{if(st){await K.touch('touchEnd',[]);st=0}};
K.walk=async(x,z,near=1,max=600)=>{for(let i=0;i<max;i+=6){const q=JSON.parse(await ev(`(()=>{const x=${x}-YOU.x,z=${z}-YOU.z,s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=Math.hypot(x,z)||1;return JSON.stringify([(x*c-z*s)/l,-(x*s+z*c)/l,l])})()`));if(q[2]<near)break;await K.stick(q[0],q[1],6)}await K.up();return ev('[+YOU.x.toFixed(1),+YOU.z.toFixed(1)].join()')};
K.drag=async(x0,y0,x1,y1,n=10)=>{await K.touch('touchStart',[[x0,y0]]);for(let i=1;i<=n;i++){await K.touch('touchMove',[[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]]);await step(1)}await K.touch('touchEnd',[])};
K.find=t=>p.evaluate(t=>{const L=[...document.querySelectorAll('button,[role=button],.fmGo,a,.cabChip,.v22tag,.v22tag *')].filter(b=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b);let op=1,e=b;while(e&&e!==document.body){op*=+getComputedStyle(e).opacity;e=e.parentElement}return op>.3&&c.pointerEvents!=='none'&&r.width>8&&r.height>8&&c.visibility!=='hidden'&&c.display!=='none'&&r.top<innerHeight&&r.bottom>0}).filter(b=>(b.textContent.trim()+' '+(b.getAttribute('aria-label')||'')).includes(t));for(const b of L){const q=b.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,e=document.elementFromPoint(x,y);if(e&&(e===b||b.contains(e)))return [x,y]}return L.length?'covered':''},t);
K.tap=async t=>{for(let i=0;i<20;i++){const r=await K.find(t);if(Array.isArray(r)){await p.touchscreen.tap(r[0],r[1]);await step(2);return 'tapped '+t}await step(6)}return 'NO BUTTON '+t+' '+await K.find(t)};
K.ui=()=>p.evaluate(()=>{const o=[];for(const b of document.querySelectorAll('body *')){const c=getComputedStyle(b),r=b.getBoundingClientRect();if(c.visibility==='hidden'||c.display==='none'||r.width<8||r.height<8||r.bottom<0||r.top>innerHeight)continue;let own='';for(const n of b.childNodes)if(n.nodeType===3)own+=n.textContent;own=own.trim();if(!own)continue;let op=1,e=b;while(e&&e!==document.body){op*=+getComputedStyle(e).opacity;e=e.parentElement}if(op<.2)continue;o.push(own.slice(0,90)+' ['+[r.left|0,r.top|0]+']')}return o.join(' | ')});
K.req=require;K.at=0;K.rel=f=>ev(fs.readFileSync(f,'utf8')+'\n;1');K.fs=fs;K.PD=PD;};
(async()=>{const K={out:[],files:[]};K.boot=(d,da,ho,s,ds)=>boot(K,d||dir,da||date,ho||hour,s||sv,ds||dsf);await K.boot();
const AF=Object.getPrototypeOf(async function(){}).constructor;let busy=Promise.resolve(),last=Date.now(),run=0;
const end=async()=>{await K.h.close();process.exit(0)};setInterval(()=>{if(!run&&Date.now()-last>(+process.env.IDLE||240)*1000)end()},3000);
http.createServer((q,a)=>{let d='';q.on('data',x=>d+=x);q.on('end',()=>{busy=busy.then(async()=>{K.out=[];run=1;const t=Date.now();try{const r=await new AF('K','with(K){'+d+'}')(K);if(r!==undefined)K.log('=>',r)}catch(e){K.log('FAIL',e.message.slice(0,700))}run=0;last=Date.now();if(K.h.errs.length)K.log('ERRS',K.h.errs.length,K.h.errs.slice(-2).join(' || ').slice(0,400));a.end(K.out.join('\n')+'\n('+((Date.now()-t)/1e3).toFixed(1)+'s)\n');if(K.quit)end()})})}).listen(+port,'127.0.0.1',()=>console.log('ready'))})().catch(e=>{console.log('FAIL',e.stack.slice(0,600));process.exit(1)});
