// LIFE-3 Accept: Mocha's bedroom window at 13:00 clear, 18:00 rain, 21:00 snow, 23:00 clear -> four clearly different pictures, a visible floor light patch in >= 3.
// node test-window.js <index.html|before.html> <tag>   (screens into /tmp/r2/life/shots/win-<tag>-<h>.png; crops compared with python)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const file=process.argv[2]||'index.html',tag=process.argv[3]||'after',D='/tmp/r2/life/shots';
const C=[[13,'clear'],[18,'rain'],[21,'snow'],[23,'clear']];
(async()=>{const o=await open({dir:'/tmp/r2/life',q:file,hour:13});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
 await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}const st=document.createElement('style');st.textContent='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';document.head.appendChild(st)});
 const res=[];
 for(const [h,wx] of C){const r=await p.evaluate(([h,wx])=>{const M=__mocha;M.shotMode('mocha-home',{h,wx});const P=M.byId.home;M.inside.tapGo(P.x+7.2,P.z-1.4);M.inside.tick(300,.05);return{on:M.inside().on,pid:M.inside().pid}},[h,wx]);
  await p.waitForTimeout(3500);const info=await p.evaluate(()=>{const M=__mocha;return M.life3?M.life3():null});
  const f=`${D}/win-${tag}-${h}.png`;await p.screenshot({path:f});let f2=null;
  if(info){await p.evaluate(()=>__mocha.life3.patchOn(false));await p.waitForTimeout(700);f2=`${D}/../work/win-${tag}-${h}-nopatch.png`;await p.screenshot({path:f2});await p.evaluate(()=>__mocha.life3.patchOn(true))}
  res.push({h,wx,r,state:info&&info.state,patchCol:info&&info.patchCol,ms:info&&info.ms,f,f2});console.log(JSON.stringify(res[res.length-1]))}
 fs.writeFileSync(`/tmp/r2/life/work/win-${tag}.json`,JSON.stringify(res));console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
