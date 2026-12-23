// Round 3 Job B measurements on one build: node test-r3.js <ev.html|evb.html> <tag>  (eval-enabled test copies made by mkev.sh; never shipped)
// Two opens (13:00 and 21:00, fresh save, 390x844). Writes work/r3-<tag>.json and frames work/r3-<tag>-<h>-<name>.png; judge-r3.py turns before+after into PASS/FAIL.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const file=process.argv[2],tag=process.argv[3],W='/tmp/r3/b/work';
const HIDE='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';
const boot=async hour=>{const o=await open({dir:'/tmp/r3/b',q:file,hour});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
 await p.evaluate(css=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}try{M.prewarmNow()}catch(e){}const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  window.__R={enter(pid){const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return M.inside().pid===pid},
   floor(pid,v){return __ev(`(()=>{const P=byId['${pid}'];let n=0;for(const o of P.obj.children){if(o.isMesh&&Math.abs(o.position.y-.15)<.01&&o.geometry.parameters&&o.geometry.parameters.width>=P.w-.1){o.visible=${v};n++}}return n})()`)},
   proj(pid,pts){return __ev(`(()=>{const P=byId['${pid}'];P.obj.updateMatrixWorld(true);const v=new THREE.Vector3();return ${JSON.stringify(pts)}.map(q=>{v.set(q[0],q[1],q[2]).applyMatrix4(P.obj.matrixWorld).project(camera);return[Math.round((v.x+1)*195),Math.round((1-v.y)*422)]})})()`)},
   cabProj(pts){return __ev(`(()=>{const g=CB.gi;g.updateMatrixWorld(true);const v=new THREE.Vector3();return ${JSON.stringify(pts)}.map(q=>{v.set(q[0],q[1],q[2]).applyMatrix4(g.matrixWorld).project(camera);return[Math.round((v.x+1)*195),Math.round((1-v.y)*422)]})})()`)},
   fireGlow(v){return __ev(`(()=>{if(typeof RM3==='undefined'||!RM3.fire||!RM3.fire.glow)return null;RM3.fire.glow.visible=${v};return 1})()`)},
   info(){return __ev(`(()=>({prog:__mocha.programs().n,nest:NEST.on,homeWin:RM3.homeWin,sill:RM3.sill||null,homeWall:RM3.homeWall||0,wash:(RMW.wash||[]).map(q=>q[0]),hp:!!RM3.hpM,
     wallDepth:(()=>{let mx=0;const P=byId.home;P.obj.traverse(o=>{if(o.name==='rmHomeWall'){o.geometry.computeBoundingBox();mx=Math.max(mx,o.geometry.boundingBox.max.z-(-P.d/2+.255))}});return+mx.toFixed(3)})(),
     lamps:Object.keys(byId).filter(k=>byId[k].pend&&byId[k].pend.length).map(k=>[k,byId[k].pend.length,byId[k].pend.every(q=>{let ok=0;q.o.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.vertexColors&&o.material.color.r>.99&&o.visible!==false)ok=1});return ok})])}))()`)}}},HIDE);return o};
(async()=>{const R={file,tag,h:{}};
 for(const hour of [13,21]){const o=await boot(hour),p=o.p,H=R.h[hour]={};
  for(const pid of ['grocery','petstore','records','nursery']){await p.evaluate(pid=>__R.enter(pid),pid);await p.waitForTimeout(3000);await p.screenshot({path:`${W}/r3-${tag}-${hour}-${pid}.png`});
   await p.evaluate(pid=>__R.floor(pid,false),pid);await p.waitForTimeout(900);await p.screenshot({path:`${W}/r3-${tag}-${hour}-${pid}-nofloor.png`});await p.evaluate(pid=>__R.floor(pid,true),pid);
   H[pid]={dc:await p.evaluate(()=>__mocha.drawCalls())};if(pid==='records')H[pid].posters=await p.evaluate(()=>__R.proj('records',[[-4.25,5.4,-4.68],[4.25,3.4,-4.68]]))}
  // cabin hearth: frame, firebox opening on screen, frame with the floor glow hidden
  await p.evaluate(()=>__R.enter('cabin'));await p.waitForTimeout(3500);await p.screenshot({path:`${W}/r3-${tag}-${hour}-cabin.png`});
  H.cabin={box:await p.evaluate(()=>__R.cabProj([[-2.85,1.325,-4.27],[-1.15,.275,-4.27]])),quad:await p.evaluate(()=>__R.cabProj([[-2.85,1.345,-3.95],[-1.15,1.345,-3.95],[-1.15,.29,-3.95],[-2.85,.29,-3.95]])),hearth:await p.evaluate(()=>__R.cabProj([[-3.4,.3,-1.0],[-.6,.3,-4.4]]))};
  H.cabin.glow=await p.evaluate(()=>__R.fireGlow(false));await p.waitForTimeout(700);await p.screenshot({path:`${W}/r3-${tag}-${hour}-cabin-noglow.png`});await p.evaluate(()=>__R.fireGlow(true));
  // starter home (fresh save): first frame + the bedroom window frame (shotMode)
  await p.evaluate(()=>__R.enter('home'));await p.waitForTimeout(3500);await p.screenshot({path:`${W}/r3-${tag}-${hour}-home.png`});
  H.home={dc:await p.evaluate(()=>__mocha.drawCalls()),info:await p.evaluate(()=>__R.info())};
  await p.evaluate(h=>{const M=__mocha;M.shotMode('mocha-home',{h,wx:'clear'});const P=M.byId.home;M.inside.tapGo(P.x+7.2,P.z-1.4);M.inside.tick(300,.05)},hour);await p.waitForTimeout(3500);
  await p.screenshot({path:`${W}/r3-${tag}-${hour}-bedroom.png`});H.bed={win:await p.evaluate(()=>__R.proj('home',[[7.2-1.15,4.12-1.65,-6.69],[7.2+1.15,4.12+1.65,-6.69],[7.2-.9,4.3-1.35,-6.69],[7.2+.9,4.3+1.35,-6.69]]))};
  try{await p.evaluate(()=>__mocha.life3.patchOn(false));await p.waitForTimeout(700);await p.screenshot({path:`${W}/r3-${tag}-${hour}-bedroom-nopatch.png`});await p.evaluate(()=>__mocha.life3.patchOn(true))}catch(e){}
  H.errs=o.errs.slice(0,6);await o.close()}
 fs.writeFileSync(`${W}/r3-${tag}.json`,JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,1500))})().catch(e=>{console.error(e);process.exit(1)});
