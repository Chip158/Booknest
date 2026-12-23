// WONDER-3 simulation harness. A test copy (page + one eval hook, never shipped) on a movable fake clock, the REAL frame loop with drawing off,
// virtual timers, LIFE.pause/resume between visits (the game's own resume catch-up). Shares lib.js's 3-browser lock files.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
function mksim(src,out){fs.mkdirSync(out,{recursive:true});let h=fs.readFileSync(path.join(src,'index.html'),'utf8');const i=h.lastIndexOf('})();\n</script>');if(i<0)throw new Error('no closure end');
  h=h.slice(0,i)+'window.__ev=x=>eval(x);\n'+h.slice(i);fs.writeFileSync(path.join(out,'index.html'),h);fs.copyFileSync(path.join(src,'three.min.js'),path.join(out,'three.min.js'));return out}
function serve(dir){return new Promise(r=>{const s=http.createServer((q,a)=>{const u=q.url.split('?')[0].split('#')[0];const f=path.join(dir,u==='/'?'index.html':decodeURIComponent(u));fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(d)})}).listen(0,'127.0.0.1',()=>r({s,port:s.address().port}))})}
const SLOTS=+process.env.MOCHA_SLOTS||3,LK=require('os').tmpdir()+'/mocha-slot-';let held=null;
async function slot(){for(;;){for(let i=0;i<SLOTS;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});held=f;process.on('exit',()=>{try{fs.unlinkSync(f)}catch(e){}});return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}
  if(pid&&pid!==process.pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,800+Math.random()*800))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
// t0: ms epoch of the fake "now" at page load; save: object for localStorage
async function open(o){const dir=o.dir;if(!held)await slot();const {s,port}=await serve(dir);
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:1,hasTouch:true,isMobile:true,timezoneId:'America/Los_Angeles'});
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message+' '+String(e.stack||'').split('\n').slice(1,3).join(' | ')));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text().slice(0,300))});
  await p.addInitScript(({t0,save})=>{const R=Date,RP=performance.now.bind(performance);let T0=t0;try{const v=+localStorage.getItem('__simT');if(v>0)T0=v}catch(e){}const C=window.__clk={off:T0-R.now(),poff:0};
    class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+C.off)}static now(){return R.now()+C.off}}window.Date=D;performance.now=()=>RP()+C.poff;
    if(save&&!localStorage.getItem('__simT'))try{localStorage.setItem('mocha-seattle-v1',typeof save==='string'?save:JSON.stringify(save))}catch(e){}},{t0:o.t0,save:o.save||null});
  await p.goto('http://127.0.0.1:'+port+'/',{waitUntil:'load',timeout:180000});
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:180000});
  return{b,p,errs,close:async()=>{await b.close();s.close()}}}
// installs the stepper, the virtual timers and the loggers inside the closure
const SETUP=`(()=>{if(window.__sim)return 'again';const VT=[];let vid=9e6;const rSI=setInterval,rCI=clearInterval,rST=setTimeout,rCT=clearTimeout;
  window.setInterval=(fn,ms,...a)=>{const id=vid++;ms=Math.max(16,+ms||0);VT.push({id,fn,ms,due:Date.now()+ms,rep:1,a});return id};
  window.setTimeout=(fn,ms,...a)=>{if(typeof fn!=='function')return rST(fn,ms);const id=vid++;VT.push({id,fn,ms:+ms||0,due:Date.now()+(+ms||0),rep:0,a});return id};
  window.clearInterval=window.clearTimeout=id=>{const i=VT.findIndex(v=>v.id===id);if(i>=0)VT.splice(i,1);else{rCI(id);rCT(id)}};
  const Q=[];window.requestAnimationFrame=cb=>{if(cb!==frame)Q.push(cb);return 1};window.cancelAnimationFrame=()=>{};
  renderer.render=function(){};fsRender=function(){};
  LIFE.pause('sim');hiddenAt=0;LIFE.resume('sim');// LIFE intervals become virtual
  const L=window.__simlog={pl:[],st:[],ch:[],sp:[],chat:[],di:new Map(),vis:[],err:[],ws:[]};
  const lc=localChoose;localChoose=function(at){const r=lc.apply(this,arguments);try{const t=at==null?Date.now():+at,a=r&&r.act;const n=S.needs||{};L.ch.push([t,isQuiet?1:0,a?(a.p||'')+'.'+(a.s||a.doing||'')+(a.fx?'#'+a.fx:''):'explore',a&&a.doing||'',S.heart&&S.heart.m||'',Math.round(n.energy),Math.round(n.snack),Math.round(n.social),Math.round(n.fun),Math.round(n.curious),a&&a.wsArc?a.wsArc:'',wxKind(t),isDark(hourAt(t))?1:0])}catch(e){}return r};
  {const dsc=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');Object.defineProperty(bubble2,'textContent',{configurable:true,get(){return dsc.get.call(this)},set(v){try{const x=String(v),F=L.wf||'';if(!/›\s*$/.test(x)&&!(F&&F!==x&&F.endsWith(x))){L.sp.push([Date.now(),'wendell',x]);L.wf=x}}catch(e){}dsc.set.call(this,v)}})}
  L.ms=[];const sy=say;say=function(t,d,k){try{if(t)L.ms.push([Date.now(),'mocha',String(t)])}catch(e){}return sy.apply(this,arguments)};
  const ks=kSay;kSay=function(k,t,d){try{L.sp.push([Date.now(),k&&k.id||'?',String(t)])}catch(e){}return ks.apply(this,arguments)};
  const tc=tChatStart;tChatStart=function(a,b){const r=tc.apply(this,arguments);try{if(r)L.chat.push([Date.now(),a,b,r.lines.slice(),r.news?1:0])}catch(e){}return r};
  const av=arrive;arrive=function(){const a=G.act;const r=av.apply(this,arguments);try{if(a&&G.mode==='activity'){a.__a=Date.now();a.__tm=G.timer;L.pl.push([Date.now(),(a.p||'')+'.'+(a.s||''),a.doing||'',a.fx||'',Math.round(G.timer),typeof WS!=='undefined'&&WS.st&&WS.st.a===a?WS.st.k:''])}}catch(e){}return r};
  const fa=finishAct;finishAct=function(){const a=G.act;try{if(a&&a.__a)L.st.push([a.__a,Date.now()-a.__a,(a.p||'')+'.'+(a.s||''),a.doing||'',a.fx||'',Math.round(a.__tm||0)])}catch(e){}return fa.apply(this,arguments)};
  {let c=S.coins;L.cin=0;L.cout=0;Object.defineProperty(S,'coins',{enumerable:true,configurable:true,get(){return c},set(v){const d=(+v||0)-(+c||0);if(d>0)L.cin+=d;else L.cout-=d;c=v}})}
  window.__sim={VT,Q,
    step(sec,dt){dt=dt||.08;const n=Math.round(sec/dt);for(let i=0;i<n;i++){__clk.off+=dt*1000;__clk.poff+=dt*1000;const now=Date.now();
      for(let j=0;j<VT.length;j++){const v=VT[j];if(v.due<=now){if(v.rep)v.due=now+v.ms;else{VT.splice(j,1);j--}try{v.fn(...v.a)}catch(e){L.err.push(String(e&&e.message||e))}}}
      try{frame(performance.now())}catch(e){L.err.push('frame '+String(e&&e.message||e))}const q=Q.splice(0);for(const f of q)try{f(performance.now())}catch(e){}}return n},
    jump(ms){LIFE.pause('hidden');__clk.off+=ms;__clk.poff+=ms;LIFE.resume('visible')},
    snap(){for(const e of S.diary){if(!e)continue;L.di.set(e.t+'|'+e.tag,[e.t,e.tag,e.text,e.place||'',e.big?1:0])}},
    state(){const I=S.interests||{},B=S.bonds||{};return{t:Date.now(),coins:S.coins|0,I:Object.fromEntries(Object.entries(I).map(([k,v])=>[k,+(+v).toFixed(2)])),bonds:Object.fromEntries(Object.entries(B).map(([k,b])=>[k,Math.round(b&&b.p||0)])),mood:S.heart&&S.heart.m,needs:S.needs,hobbies:(S.hobbies||[]).map(h=>h.name),arc:S.arc||null,ws:S.ws?JSON.stringify(S.ws).length:0,said:S.said?Object.keys(S.said).length:0,size:JSON.stringify(S).length,home:(S.homeItems&&S.homeItems.home||'').split(';').filter(Boolean).length,dreams:(S.dreams&&S.dreams.a||[]).length,sysn:SYS.n,syslast:SYS.last}},
    dump(){const o={ms:(L.ms||[]).splice(0),pl:L.pl.splice(0),cin:L.cin,cout:L.cout,st:L.st.splice(0),ch:L.ch.splice(0),sp:L.sp.splice(0),chat:L.chat.splice(0),err:L.err.splice(0),ws:window.__mocha.wsT?__mocha.wsT.take():[]};return o},
    diary(){const a=[...L.di.values()];L.di.clear();return a}};
  try{if(__mocha.r16){__mocha.r16.done();S.r16=1}}catch(e){}try{__mocha.wsT&&__mocha.wsT.log(true)}catch(e){}
  return 'ok'})()`;
module.exports={mksim,open,SETUP,slot:async()=>{if(!held)await slot()}};
