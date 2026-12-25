// shared harness: open(opts) -> {b,p,errs}. opts: file dir, hour (local PT), date 'YYYY-MM-DD', w,h, touch, dsf, save (object)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
function serve(dir){return new Promise(r=>{const s=http.createServer((q,a)=>{const f=path.join(dir,q.url.split('?')[0].split('#')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(d)})}).listen(0,'127.0.0.1',()=>r({s,port:s.address().port}))})}
// at most SLOTS test browsers at once (lock files hold the pid; a dead pid frees its slot)
const SLOTS=Math.min(6,+process.env.MOCHA_SLOTS||6),LK=require('os').tmpdir()+'/mocha-slot-';
function unslot(f){try{if(+fs.readFileSync(f,'utf8')===process.pid)fs.unlinkSync(f)}catch(e){}}
async function slot(){for(;;){for(let i=0;i<SLOTS;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>unslot(f));return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}
if(pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,60))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
exports.open=async(o={})=>{const dir=o.dir||process.env.MOCHA_DIR;const lk=await slot();const {s,port}=await serve(dir);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dsf||1,hasTouch:o.touch!==false,isMobile:o.touch!==false,timezoneId:'America/Los_Angeles'});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
const date=o.date||'2026-12-22',hour=o.hour==null?13:o.hour;const hh=String(Math.floor(hour)).padStart(2,'0'),mm=String(Math.round(hour%1*60)).padStart(2,'0');
await p.addInitScript(({iso,save})=>{const R=Date;const t0=new R(iso).getTime(),r0=R.now();const off=t0-r0;class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)}static now(){return R.now()+off}}window.Date=D;
 // time in my hand: window.__vt.go() stops the clocks (page time, frames), __vt.step(ms) moves them on by one picture
 {const P=performance,pn=P.now.bind(P),raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);window.__real=pn;const V=window.__vt={on:0,t:0,d:0,q:new Map(),id:1e9,go(){V.t=V.on?V.t:pn()+V.d;V.on=1;V.w=R.now()+off+V.sh},sh:0,step(ms){V.t+=ms;V.w+=ms;const q=[...V.q.values()];V.q.clear();for(const f of q)try{f(V.t)}catch(e){console.error('step',e)}},jump(ms){V.sh+=ms;if(V.on)V.w+=ms}};
  P.now=()=>V.on?V.t:pn()+V.d;window.requestAnimationFrame=f=>{if(V.on){V.q.set(++V.id,f);return V.id}return raf(t=>{if(V.on)V.q.set(++V.id,f);else f(t+V.d)})};window.cancelAnimationFrame=i=>{if(!V.q.delete(i))caf(i)};
  D.now=()=>V.on?V.w:R.now()+off+V.sh;const D2=D;window.Date=class extends R{constructor(...a){if(a.length)super(...a);else super(D2.now())}static now(){return D2.now()}};}
if(save)try{localStorage.setItem('mocha-seattle-v1',JSON.stringify(save))}catch(e){}},{iso:date+'T'+hh+':'+mm+':00',save:o.save||null});
if(process.env.GFX)await p.addInitScript(g=>{try{localStorage.setItem('mocha-settings',JSON.stringify({gfx:g,saver:g==='low'}))}catch(e){}},process.env.GFX);
await p.goto('http://127.0.0.1:'+port+'/'+(o.q||''),{waitUntil:'load',timeout:120000});
return{b,p,errs,close:async()=>{try{await b.close()}finally{s.close();unslot(lk)}}}};
