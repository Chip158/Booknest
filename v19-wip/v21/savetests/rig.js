// one browser, a pretend account in node (A), any number of devices. Each device: own storage, own version (old/new/site), own clock.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const SC='/tmp/claude-0/s/506499491324/scratchpad/',W=SC+'m15/saves/t/';const DIRS={old:W+'old',new:SC+'m14/test',site:SC+'m14/site',v18:SC+'m6/v18',fix:SC+'v21/save-move/fix',fix2:SC+'v21/save-move/fix2',my:SC+'m15/saves/test',mysite:SC+'m15/saves/site'};
const KEY='mocha-seattle-v1',DOC='data/users/u1/mocha';
const SLOTS=4,LK=os.tmpdir()+'/mocha-slot-';const unslot=f=>{try{if(+fs.readFileSync(f,'utf8')===process.pid)fs.unlinkSync(f)}catch(e){}};
async function slot(){for(;;){for(let i=0;i<SLOTS;i++){const f=LK+i;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>unslot(f));return f}catch(e){let pid=0;try{pid=+fs.readFileSync(f,'utf8')}catch(_){}if(pid){try{process.kill(pid,0)}catch(_){try{fs.unlinkSync(f)}catch(__){}}}}}await new Promise(r=>setTimeout(r,700))}}
for(const g of['SIGTERM','SIGINT'])process.on(g,()=>process.exit(143));
const cache={};const rd=f=>cache[f]||(cache[f]=fs.readFileSync(f));
async function rig(){const lk=await slot();setTimeout(()=>{console.log('WATCHDOG: stopped');process.exit(2)},+process.env.LIMIT||120000).unref();const s=http.createServer((q,a)=>{const v=q.headers['x-ver']||'new',u=q.url.split('?')[0];if(u==='/seed.html'){a.writeHead(200,{'content-type':'text/html','set-cookie':'__off='+(q.headers['x-off']||0)+'; Path=/'});return a.end('<html></html>')}
  const f=path.join(DIRS[v==='new'&&process.env.NEWDIR||v],u==='/'?'index.html':decodeURIComponent(u));let d;try{d=rd(f)}catch(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html; charset=utf-8','cache-control':'no-store','set-cookie':'__off='+(q.headers['x-off']||0)+'; Path=/'});a.end(d)});
 await new Promise(r=>s.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+s.address().port+'/';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 // the pretend account. mode per device: ok | offline (calls hang then 'unavailable') | hang (never answers) | refused (use('db') rejects) | nodb (null) ; lose: a write arrives but the answer never comes
 const A={docs:{},log:[],delay:[40,160],mode:{},cap:256*1024,hook:null};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));const lag=()=>wait(A.delay[0]+Math.random()*(A.delay[1]-A.delay[0]));
 const devs=[];
 const dev=async(who,o={})=>{const D={who,ver:o.ver||'new',now:o.now||Date.parse('2026-12-22T14:00:00-08:00'),acct:o.acct!==false,errs:[],cons:[],bad:[],p:null};devs.push(D);
  const c=D.c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,timezoneId:'America/Los_Angeles'});c.setDefaultNavigationTimeout(120000);c.setDefaultTimeout(120000);
  D.hdr=()=>c.setExtraHTTPHeaders({'x-ver':D.ver,'x-off':String(Math.round(D.now-Date.now()))});
  await c.exposeFunction('__use',async k=>{await lag();const m=A.mode[who]||'ok';if(m==='refused')return{err:'not_granted'};if(m==='nodb'&&k!=='sample')return{none:1};if(m==='hang')await wait(1e8);return{}});
  await c.exposeFunction('__db',async(op,p,d)=>{const m=A.mode[who]||'ok';await lag();if(m==='offline'){await wait(1500);return{err:'unavailable'}}if(m==='hang')await wait(1e8);if(m==='refused'||m==='revoked')return{err:'revoked'};if(A.hook){const h=await A.hook(who,op,p,d);if(h)return h}
   if(op==='get'){const x=A.docs[p];const v=x&&JSON.parse(x);if(p===DOC)A.log.push([who,'get',(()=>{try{return sum(JSON.parse(v.state))}catch(e){return null}})()]);return{ex:!!x,d:v||undefined,cache:m==='cache'}}
   if(op==='set'){const j=JSON.stringify(d);if(Buffer.byteLength(j)>A.cap)return{err:'invalid_argument'};A.docs[p]=j;if(p===DOC){let s=null;try{s=JSON.parse(d.state)}catch(e){}(A.hist=A.hist||[]).push(d.state);A.log.push([who,'set',sum(s),Buffer.byteLength(j)])}else A.log.push([who,'set',p.split('/').slice(-2).join('/'),j.length]);if(m==='lose')await wait(1e8);return{}}
   if(op==='del'){delete A.docs[p];return{}}});
  await c.addInitScript(()=>{const R=Date;let off=0;try{off=+((document.cookie.match(/__off=(-?\d+)/)||[])[1]||0)}catch(e){}try{off+=+sessionStorage.getItem('__ff')||0}catch(e){}class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)}static now(){return R.now()+off}}window.Date=D;window.__ff=ms=>{off+=ms;try{sessionStorage.setItem('__ff',(+sessionStorage.getItem('__ff')||0)+ms)}catch(e){}};
   window.__v='visible';Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>window.__v});Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__v==='hidden'})});
  if(D.acct)await c.addInitScript(()=>{const E=x=>Object.assign(new Error(x),{code:x}),call=async(...a)=>{const r=await window.__db(...a);if(r.err)throw E(r.err);return r};
   const mk=path=>({id:path.split('/').pop(),path,get:async()=>{const r=await call('get',path);return{exists:r.ex,id:path.split('/').pop(),data:()=>r.d,metadata:{fromCache:!!r.cache,hasPendingWrites:false}}},set:async d=>{await call('set',path,JSON.parse(JSON.stringify(d)))},delete:async()=>{await call('del',path)},collection:n=>({doc:i=>mk(path+'/'+n+'/'+i)})});
   window.claude={use:async k=>{const r=await window.__use(k);if(r.err)throw E(r.err);if(r.none)return null;if(k==='db')return{doc:p=>mk(p)};if(k==='user')return{id:async()=>'u1'};return null}}});
  const pg=async()=>{await D.hdr();const p=await c.newPage();p.on('pageerror',e=>D.errs.push(D.ver+' '+e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')D.cons.push(D.ver+' '+m.text().slice(0,200))});p.navs=0;p.on('framenavigated',f=>{if(f===p.mainFrame())p.navs++});return p};
  D.seed=async ls=>{const p=await pg();await p.goto(url+'seed.html');await p.evaluate(ls=>{for(const k in ls)localStorage.setItem(k,typeof ls[k]==='string'?ls[k]:JSON.stringify(ls[k]))},ls);await p.close()};
  D.ls=async()=>{const p=await pg();await p.goto(url+'seed.html');const r=await p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});await p.close();return r};
  D.arch=async()=>{const p=await pg();await p.goto(url+'seed.html');const r=await p.evaluate(async()=>{const L=await indexedDB.databases();if(!L.some(d=>d.name==='mocha-pages'))return{m:[],s:[]};const db=await new Promise((r,j)=>{const q=indexedDB.open('mocha-pages');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});const all=n=>new Promise(r=>{const q=db.transaction(n).objectStore(n).getAll();q.onsuccess=()=>r(q.result)});const keys=n=>new Promise(r=>{const q=db.transaction(n).objectStore(n).getAllKeys();q.onsuccess=()=>r(q.result)});const o={m:[].concat(...(await all('m')).map(x=>x.e||[])),mk:await keys('m'),s:await keys('s')};db.close();return o});await p.close();return r};
  D.up=async(p,ms=3000)=>{for(let i=0;;i++){try{await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:110000});break}catch(e){if(i>3)throw e;await wait(400)}}try{await p.evaluate(()=>{try{__mocha.GOV.off.render=1}catch(e){}})}catch(e){}await p.waitForTimeout(ms)};
  D.open=async(ms,q)=>{const p=await pg();await p.goto(url+(q||''),{waitUntil:'load'});await D.up(p,ms);D.p=p;return p};
  D.page=pg;D.shut=async p=>{p=p||D.p;await p.goto('about:blank');await p.close()};// a real leave: beforeunload + pagehide run
  D.ev=(x,p)=>(p||D.p).evaluate(q=>{try{const r=window.__ev(q);return r}catch(e){return 'ERR '+e.message}},x);
  D.st=async()=>{for(let i=0;;i++){try{return await D.p.evaluate(()=>JSON.parse(JSON.stringify(__mocha.S)))}catch(e){if(i>25)throw e;await wait(600)}}};
  D.vis=(v,p)=>(p||D.p).evaluate(v=>{window.__v=v;document.dispatchEvent(new Event('visibilitychange'))},v);
  D.touch=p=>(p||D.p).evaluate(()=>{dispatchEvent(new Event('pointerdown'))});
  D.lsv=async()=>{const r=await D.p.evaluate(k=>localStorage.getItem(k),KEY);return r&&JSON.parse(r)};
  return D};
 return{b,A,url,dev,wait,acc:()=>{try{return A.docs[DOC]?JSON.parse(JSON.parse(A.docs[DOC]).state):null}catch(e){return null}},setAcc:(s,t)=>{A.docs[DOC]=JSON.stringify({state:typeof s==='string'?s:JSON.stringify(s),t:t||1})},close:async()=>{try{await b.close()}finally{s.close();unslot(lk)}}}}
const sum=s=>s?{c:s.coins,y:s.you&&s.you.coins,it:(s.items||[]).length,di:(s.diary||[]).length,r:s.sv&&s.sv.r,seen:s.lastSeen&&new Date(s.lastSeen).toISOString().slice(5,19)}:null;
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''))};
module.exports={rig,ok,sum,KEY,DOC,W,SC,fs,done:async R=>{await R.close();console.log(bad?bad+' FAILED':'ALL PASS');process.exit(0)}};
