// one held browser for the critic. node repl.js DIR HOUR DATE SAVE W H [PORT]; drive with q.sh; dies after 14 min idle
const {open}=require('/tmp/v21/tools/lib');const http=require('http'),fs=require('fs');(async()=>{const [dir,h,date,sv,w,hh]=process.argv.slice(2);
let save=null;const f=sv||'/tmp/v21/saves/save14.json';if(f!=='-'){save=JSON.parse(fs.readFileSync(f,'utf8'));if(save.state)save=JSON.parse(save.state);if(save.r16===0)save.r16=1}
const o=await open({dir,hour:h==null?13:+h,date:date||'2026-12-22',w:+w||390,h:+hh||844,save,touch:true});const p=o.p;if(process.env.RM)await p.emulateMedia({reducedMotion:'reduce'});
const ev=x=>p.evaluate(q=>{try{const r=window.__ev(q);if(r&&r.then)return r.then(z=>typeof z==='string'?z:JSON.stringify(z));return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message+' '+(e.stack||'').slice(0,400)}},x);
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:120000});await p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:120000});
if(!process.env.KEEP)await ev("try{F6.on&&f6Close();F6.pend=0}catch(e){}try{panelOpen(false)}catch(e){}try{R16.on&&r16Done&&r16Done()}catch(e){}setCamMode('walk')");
const cdp=await p.context().newCDPSession(p);let last=Date.now();const bye=async()=>{await o.close();process.exit(0)};setInterval(()=>{if(Date.now()-last>840000)bye()},5000);
http.createServer(async(q,r)=>{last=Date.now();let b='';for await(const c of q)b+=c;let out='';try{const S=JSON.parse(b);for(const s of S){
 if(s.js)out+=await ev(s.js)+'\n';if(s.wait)await p.waitForTimeout(s.wait);if(s.tap)await p.touchscreen.tap(...s.tap);if(s.tapsel){const bb=await p.locator(s.tapsel).first().boundingBox();if(!bb)out+='no box '+s.tapsel+'\n';else await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2)}
 if(s.fill)await p.locator(s.fill[0]).first().fill(s.fill[1]);if(s.key)await p.keyboard.press(s.key);
 if(s.swipe){const [x0,y0,x1,y1,ms]=s.swipe;const T=(t,L)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:L});await T('touchStart',[{x:x0,y:y0,id:1}]);const n=s.n||7;for(let i=1;i<=n;i++){await T('touchMove',[{x:x0+(x1-x0)*i/n,y:y0+(y1-y0)*i/n+Math.sin(i/2)*4,id:1}]);await p.waitForTimeout((ms||350)/n)}await T('touchEnd',[])}
 if(s.reload){await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__ev&&window.__ev('BOOT.shown||0')>0,null,{timeout:120000})}
 if(s.snap)await p.screenshot({path:s.snap,timeout:120000});if(s.errs)out+='errs '+JSON.stringify(o.errs)+'\n';if(s.quit){r.end(out+'errs '+JSON.stringify(o.errs));return bye()}}}catch(e){out+='FAIL '+e.message}r.end(out)}).listen(7790,()=>console.log('ready'))})().catch(e=>{console.log('DEAD',e.message);process.exit(1)});
