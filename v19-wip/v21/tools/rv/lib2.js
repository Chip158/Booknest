// shared: boot(dir,{hour,date,wx,touch,dsf,mode,w,h}) -> {o,ev,at}
const {open}=require('/tmp/claude-0/s/506499491324/scratchpad/h/lib');const fs=require('fs');const S='/tmp/claude-0/s/506499491324/scratchpad';
exports.S=S;exports.SAVES={s14:S+'/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json',old:S+'/look/build-sys/out-base/B12.save.json',mon:S+'/look/build-sys/atk/out-a/B12.save.json'};
exports.WX={rain:"__mocha.weather('rain');WEATHER.wet=1;WEATHER.over=.8;1",snow:"1",fall:'1'};
exports.COND={fall:[13,'2026-10-20'],snow:[13,'2026-12-22'],rain:[20,'2026-11-10','rain'],morn:[9.97,'2026-10-20'],aft:[15,'2026-10-20'],dusk:[17.5,'2026-10-28'],snownight:[19,'2026-12-22']};
exports.boot=async(dir,q={})=>{const raw=JSON.parse(fs.readFileSync(exports.SAVES[q.save||'s14'],'utf8'));const save=raw.state?JSON.parse(raw.state):raw;
const c=exports.COND[q.cond]||[q.hour||13,q.date||'2026-10-20'];const o=await open({dir,hour:c[0],date:c[1],w:q.w||390,h:q.h||844,save,touch:!!q.touch,dsf:q.dsf||1});const ev=async x=>{const r=await o.p.evaluate(q=>{try{return window.__ev(q)}catch(e){return 'ERR '+e.message+' '+(e.stack||'').slice(0,300)}},x);if(typeof r==='string'&&r.startsWith('ERR'))console.log(r,'<<',x.slice(0,120));return r};
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:90000});
await o.p.waitForTimeout(q.wait||2500);await ev("F6.on&&f6Close();F6.pend=0;panelOpen(false);setCamMode('"+(q.mode||'walk')+"')");if(c[2])await ev(exports.WX[c[2]]);
if(q.bare!==false)await o.p.addStyleTag({content:'body>*:not(canvas):not(#c):not(#wrap){opacity:0!important}canvas{opacity:1!important}'});
await ev(`{const r0=renderer.render;window.__hide=0;renderer.render=function(s,c){if(!window.__hide||s!==scene)return r0.apply(this,arguments);const L=[];s.traverse(o=>{if((o.isSkinnedMesh||o.isPoints||o.isSprite)&&o.visible){L.push(o);o.visible=false}});try{return r0.apply(this,arguments)}finally{for(const o of L)o.visible=true}}};1`);
const at=(x,z,yaw,pitch=.18,dist=8)=>ev(`(()=>{YOU.x=${x};YOU.z=${z};YOU.yaw=${yaw}+Math.PI;if(typeof visitor!=='undefined')visitor.rotation.y=YOU.yaw;const M=window.__mocha;M.you(${x},${z});M.cam({yaw:${yaw},tx:${x},tz:${z},pitch:${pitch},dist:${dist}});M.cam.tick&&M.cam.tick(80,.05);return 1})()`);
return{o,ev,at,p:o.p}};
