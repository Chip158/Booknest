// node walk.js DIR OUTPREFIX hour date 'name|x,z,yaw[,pitch,dist]' ... ; 'eval:js' ; 'wait:ms'. SV=save (default save14), W,H (390x844), DSF
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const [dir,out,hour,date,...L]=process.argv.slice(2);
const sv=process.env.SV==='-'?null:JSON.parse(fs.readFileSync(process.env.SV||'/tmp/v21/saves/save14.json','utf8'));const s0=sv&&sv.state?JSON.parse(sv.state):sv;
const o=await open({dir,hour:+hour,date,w:+process.env.W||390,h:+process.env.H||844,save:s0,touch:false,dsf:+process.env.DSF||1});const ev=x=>o.p.evaluate(q=>{try{const r=window.__ev(q);return r}catch(e){return 'ERR '+e.message}},x);
const kill=setTimeout(()=>{console.log('TIMEOUT');process.exit(2)},+process.env.TMO||300000);
try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:90000});await o.p.waitForTimeout(2500);
await ev("try{F6.on&&f6Close();F6.pend=0;panelOpen(false)}catch(e){};setCamMode('walk')");await o.p.addStyleTag({content:'body>*:not(canvas):not(#c):not(#wrap){opacity:0!important}canvas{opacity:1!important}'});
for(const q of L){if(q.startsWith('eval:')){console.log('eval',JSON.stringify(await ev(q.slice(5))));await o.p.waitForTimeout(400);continue}if(q.startsWith('wait:')){await o.p.waitForTimeout(+q.slice(5));continue}
const [n,v]=q.split('|');const [x,z,yaw,pitch,dist]=v.split(',').map(Number);
await ev(`(()=>{YOU.x=${x};YOU.z=${z};YOU.yaw=${yaw}+Math.PI;const M=window.__mocha;M.you(${x},${z});M.cam({yaw:${yaw},tx:${x},tz:${z},pitch:${isNaN(pitch)?.18:pitch},dist:${isNaN(dist)?8:dist}});M.cam.tick&&M.cam.tick(80,.05);return 1})()`);await o.p.waitForTimeout(+process.env.WT||2500);
const r=await ev("JSON.stringify(polMeasure())");await o.p.screenshot({path:out+n+'.png',timeout:120000});console.log(n,r)}
}catch(e){console.log('FAIL',e.message.slice(0,300))}console.log('errs',o.errs.length,JSON.stringify(o.errs.slice(0,3)).slice(0,600));clearTimeout(kill);await o.close();process.exit(0)})()
