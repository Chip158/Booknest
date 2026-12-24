// node tour.js DIR OUT w h hour save : real touches and clicks through the main things; prints errors after each step
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const [dir,out,w,h,hour,sv]=process.argv.slice(2);let save=sv&&sv!=='-'?JSON.parse(fs.readFileSync(sv,'utf8')):null;if(save&&save.state)save=JSON.parse(save.state);if(save&&save.r16===0)save.r16=1;
const o=await open({dir,hour:+hour,date:'2026-12-22',w:+w,h:+h,save,touch:+w<1000});const p=o.p;const T=+w<1000;let n=0;
const snap=async k=>{await p.screenshot({path:`${out}/${w}-${String(n++).padStart(2,'0')}-${k}.png`,timeout:120000});console.log(w,k,'errs',o.errs.length,o.errs.slice(-2).map(e=>e.slice(0,160)))};
const ev=x=>p.evaluate(q=>{try{return window.__ev(q)}catch(e){return 'ERR '+e.message}},x);const wt=ms=>p.waitForTimeout(ms);
const tap=async sel=>{const el=await p.$(sel);if(!el){console.log(w,'MISSING',sel);return}const b=await el.boundingBox();if(!b){console.log(w,'HIDDEN',sel);return}if(T)await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);else await p.mouse.click(b.x+b.width/2,b.y+b.height/2)};
const closeAll=async()=>{for(let i=0;i<4;i++){await p.keyboard.press('Escape');await wt(250)}await ev("F6.on&&f6Close();document.querySelector('#b29dsp').classList.add('hidden');mapOpen&&document.querySelector('#mapBtn')&&0")};
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await wt(16000);await snap('start');await closeAll();if(await ev('R16.on'))await tap('.r16go');await wt(800);
await tap('#modeBtn');await wt(5000);await snap('walk');
if(T){const c=await p.context().newCDPSession(p);const x=70,y=+h-110;await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});for(let i=1;i<=6;i++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+3*i,y:y-9*i,id:1}]});await wt(60)}const a=await ev('[YOU.x,YOU.z]');await wt(7000);const b=await ev('[YOU.x,YOU.z]');await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});console.log(w,'walked',Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(1))}
else{const a=await ev('[YOU.x,YOU.z]');await p.keyboard.down('w');await wt(6000);await p.keyboard.up('w');const b=await ev('[YOU.x,YOU.z]');console.log(w,'walked',Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(1))}
await snap('walked');
for(const t of['diary','mocha','town','you','set']){await ev(`openTab('${t}')`);await wt(2500);await snap('tab-'+t)}await ev("panelOpen(false)");await wt(500);
await ev("lookOpen('t')");await wt(5000);await snap('look');await ev('lookClose()');await wt(1500);
await ev("document.querySelector('#mapBtn').click()");await wt(3000);await snap('map');await closeAll();await ev("try{mapClose&&mapClose()}catch(e){}");await wt(800);
await ev("(()=>{const P=byId.furniture||PLACES.find(p=>/Evergreen/.test(p.name)),s=P.spots.main,k=toWorld(P,s[0],s[1]);YOU.x=k.x;YOU.z=k.z})()");await wt(6000);await snap('furn');
await ev("(()=>{YOU.x=W.x!=null?W.x+1.6:YOU.x;YOU.z=W.z!=null?W.z+1.2:YOU.z})()");await wt(5000);await snap('wendell');
console.log(w,'info',JSON.stringify(await ev("({c:renderer.info.render.calls,t:renderer.info.render.triangles,p:renderer.info.programs.length,g:renderer.info.memory.geometries,x:renderer.info.memory.textures,mode:camS.mode,wk:Object.keys(WKIT.FOLKB).length})")));
console.log('PROGS',JSON.stringify(await ev("renderer.info.programs.map(p=>p.name+'|'+(p.cacheKey||'').length+'|'+String(p.cacheKey||'').replace(/[^a-zA-Z0-9.,]/g,'').slice(-60))")));console.log(w,'ALL errs',JSON.stringify(o.errs));await o.close();process.exit(0)})().catch(e=>{console.log('TOUR FAIL',e.message.slice(0,300));process.exit(1)})
