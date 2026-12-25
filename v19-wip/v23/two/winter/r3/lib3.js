// shared harness: open(opts) -> {b,p,errs}. opts: file dir, hour (local PT), date 'YYYY-MM-DD', w,h, touch, dsf, save (object)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
function serve(dir){return new Promise(r=>{const s=http.createServer((q,a)=>{const f=path.join(dir,q.url.split('?')[0].split('#')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(d)})}).listen(0,'127.0.0.1',()=>r({s,port:s.address().port}))})}
// at most SLOTS test browsers at once (lock files hold the pid; a dead pid frees its slot)
const SLOTS=Math.min(6,+process.env.MOCHA_SLOTS||6),LK=require('os').tmpdir()+'/mocha-slot-';
function unslot(f){try{if(+fs.readFileSync(f,'utf8')===process.pid)fs.unlinkSync(f)}catch(e){}}
async function slot(){for(;;){for(let i=0;i<SLOTS;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>unslot(f));return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}
if(pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,120))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
let BR=null,LKF=null,CX=null;
exports.shut=async()=>{try{if(BR)await BR.close()}finally{BR=null;CX=null;if(LKF)unslot(LKF);LKF=null}};
exports.open2=async(o={})=>{if(!BR){LKF=await slot();BR=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})}
if(CX)await CX.close();const {s,port}=await serve(o.dir);const c=CX=await BR.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dsf||1,hasTouch:true,isMobile:true,timezoneId:'America/Los_Angeles'});c.on('close',()=>s.close());
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&/V2|snw|fsh/i.test(m.text()))errs.push('CE '+m.text())});
const date=o.date||'2026-12-22',hour=o.hour==null?13:o.hour;const hh=String(Math.floor(hour)).padStart(2,'0'),mm=String(Math.round(hour%1*60)).padStart(2,'0');
await p.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false})});await p.addInitScript(({iso,save})=>{const R=Date;const t0=new R(iso).getTime(),r0=R.now();const off=t0-r0;window.__add=0;class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off+window.__add)}static now(){return R.now()+off+window.__add}}window.Date=D;const pn=performance.now.bind(performance);window.__pn=pn;performance.now=()=>pn()+window.__add;if(save)try{localStorage.setItem('mocha-seattle-v1',JSON.stringify(save))}catch(e){}},{iso:date+'T'+hh+':'+mm+':00',save:o.save||null});
await p.goto('http://127.0.0.1:'+port+'/',{waitUntil:'load',timeout:120000});return{b:BR,p,errs,close:async()=>{}}};
