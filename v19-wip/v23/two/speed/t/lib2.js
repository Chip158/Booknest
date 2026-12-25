// like h/lib.js (same six places for browsers), with a hook before the page is opened: o.pre(page,cdp)
const {chromium}=require('/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
function serve(dir){return new Promise(r=>{const s=http.createServer((q,a)=>{const f=path.join(dir,q.url.split('?')[0].split('#')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(d)})}).listen(0,'127.0.0.1',()=>r({s,port:s.address().port}))})}
const SLOTS=6,LK=require('os').tmpdir()+'/mocha-slot-';
function unslot(f){try{if(+fs.readFileSync(f,'utf8')===process.pid)fs.unlinkSync(f)}catch(e){}}
async function slot(){const z=Date.now();for(let k=0;;k++){if(k===20)console.log('(waiting for a browser slot)');for(let i=0;i<SLOTS;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>unslot(f));return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}
if(pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,500+Math.random()*500))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
exports.S='/tmp/claude-0/s/506499491324/scratchpad/';
exports.save14=()=>{const s=JSON.parse(fs.readFileSync(exports.S+'wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json','utf8'));return s.state?JSON.parse(s.state):s};
exports.sv=k=>k==='new'?null:k==='x'?Object.assign(exports.save14(),{xm:{y:2026,o:65535,u:1}}):exports.save14();
exports.open=async(o={})=>{const dir=path.resolve(o.dir);const lk=await slot();const {s,port}=await serve(dir);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist',...(o.args||[])]});
const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dsf||1,hasTouch:true,isMobile:true,timezoneId:'America/Los_Angeles'});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
const date=o.date||'2026-12-22',hour=o.hour==null?13:o.hour;const hh=String(Math.floor(hour)).padStart(2,'0'),mm=String(Math.round(hour%1*60)).padStart(2,'0');
await p.addInitScript(({iso,save})=>{const R=Date;const t0=new R(iso).getTime(),r0=R.now();const off=t0-r0;class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)}static now(){return R.now()+off}}window.Date=D;if(save)try{localStorage.setItem('mocha-seattle-v1',JSON.stringify(save))}catch(e){}},{iso:date+'T'+hh+':'+mm+':00',save:o.save||null});
if(o.init)await p.addInitScript(o.init,o.initArg);const cdp=await c.newCDPSession(p);if(o.pre)await o.pre(p,cdp);
await p.goto('http://127.0.0.1:'+port+'/'+(o.q||''),{waitUntil:'commit',timeout:120000});
const ev=x=>p.evaluate(z=>{try{const r=window.__ev(z);return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message}},x);
return{b,p,errs,cdp,ev,close:async()=>{try{await b.close()}finally{s.close();unslot(lk)}}}};
