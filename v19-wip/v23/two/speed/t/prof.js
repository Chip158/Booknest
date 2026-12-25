// node prof.js DIR DATE HOUR [save14|new] [cpu] : every piece of work after the first picture (timers and pictures), who did it, how long; with cpu = a sampled profile of start and late building
const L=require('./lib2');const fs=require('fs');
const init=()=>{const T=window.__TL=[];let dep=0;const now=()=>performance.now();
 const lab=(k,f)=>{if(typeof f!=='function')return f;const g=function(...a){const t=now();const n0=T.length;dep++;try{return f.apply(this,a)}finally{dep--;const d=now()-t;if(d>.3&&!(T.length>n0&&T[T.length-1][1]>d-.5))T.push([+t.toFixed(1),+d.toFixed(1),k,(f.name||'')+'|'+Function.prototype.toString.call(f).slice(0,110).replace(/\s+/g,' '),window.__cur||''])}};return g};
 for(const k of ['setTimeout','setInterval','requestAnimationFrame']){let c=window[k],was=0;const nat=c;Object.defineProperty(window,k,{configurable:true,get(){const me=c;return !was?nat:function(f,...a){return me.call(window,lab(k==='requestAnimationFrame'?'raf':'tm',f),...a)}},set(v){was=1;c=v}})}
};
(async()=>{const [dir,date,h,sv='save14',cpu,q='']=process.argv.slice(2);
const o=await L.open({dir,date,hour:+h,save:L.sv(sv),q,init,pre:async(p,c)=>{if(cpu==='cpu'){await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:500});await c.send('Profiler.start')}}});
const R={};for(let i=0;i<500;i++){const r=await o.ev("JSON.stringify([+(performance.now()/1000).toFixed(2),typeof PF!=='undefined'&&PF.rdy==1&&!BOOT.el?1:0,LM.built?1:0,LM.Q?LM.Q.length:-1,BOOT.shown?+((BOOT.t0+BOOT.shown)/1000).toFixed(2):0])");let a;try{a=JSON.parse(r)}catch(e){await o.p.waitForTimeout(150);continue}if(a[1]&&!R.first){R.first=a[0];R.shown=a[4]}if(a[2]&&!R.built){R.built=a[0]}if(a[2]&&a[3]===0)break;await o.p.waitForTimeout(150)}
await o.p.waitForTimeout(cpu==='cpu'?500:6000);
let prof;if(cpu==='cpu'){prof=(await o.cdp.send('Profiler.stop')).profile;fs.writeFileSync(process.env.OUT||'/dev/shm/speed/prof.cpuprofile',JSON.stringify(prof))}
const T=await o.p.evaluate(()=>window.__TL);const X=await o.ev("JSON.stringify({ld:LM.ld,sum:LM.lsum,lt:LM.lt,fr:FRO.lt,mk:V21.mk&&V21.mk.lt,fsta:typeof FSTA!=='undefined'?FSTA.log:0,boot:{ms:BOOT.ms,shown:BOOT.shown,mx:BOOT.mx},log:BOOT.tl,cur:LM.tl})");
console.log(dir,date,JSON.stringify(R));fs.writeFileSync((process.env.OUT||'/dev/shm/speed/prof')+'.json',JSON.stringify({R,T,X:JSON.parse(X)}));
const f=R.shown*1000,b=R.built*1000;const by={};let raf=[],tot=0;for(const [t,d,k,l,c] of T){if(t<f-50||t>b+6000)continue;if(k==='raf'){raf.push([t,d]);continue}const n=l.slice(0,100);(by[n]=by[n]||{n:0,s:0,mx:0,a:1e9,z:0});const y=by[n];y.n++;y.s+=d;y.mx=Math.max(y.mx,d);y.a=Math.min(y.a,t-f);y.z=t-f;tot+=d}
console.log('pictures',raf.length,'work in them',Math.round(raf.reduce((a,x)=>a+x[1],0)),'ms; late work',Math.round(tot),'ms; window',Math.round(b-f));
for(const [n,y] of Object.entries(by).sort((a,b)=>b[1].s-a[1].s).slice(0,26))console.log(String(Math.round(y.s)).padStart(6),'ms n',String(y.n).padStart(4),'max',y.mx.toFixed(0).padStart(4),'from',Math.round(y.a),'to',Math.round(y.z),'|',n);
console.log('LM',X.slice(0,3500));console.log('errs',o.errs.slice(0,5));
await o.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
