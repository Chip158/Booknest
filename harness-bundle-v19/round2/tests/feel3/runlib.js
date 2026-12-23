// shared test runner: argv[2] page file (index.html default), argv[3] save json or '-', argv[4] hour, argv[5] w, argv[6] h. fn(p,o,ctx,ok)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs'),path=require('path');
module.exports=(fn,opt={})=>{(async()=>{const file=process.argv[2]||'index.html',save=process.argv[3]&&process.argv[3]!=='-'?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):(opt.save||null);
  const hour=process.argv[4]!=null?+process.argv[4]:(opt.hour!=null?opt.hour:15),w=+(process.argv[5]||opt.w||390),h=+(process.argv[6]||opt.h||844);
  const o=await open({dir:'/tmp/r2/feel',hour,w,h,touch:w<700,q:file==='index.html'?'':file,save,date:opt.date});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(opt.wait||8000);
  await p.evaluate(()=>{try{const M=__mocha;if(M.r16&&M.r16.done)M.r16.done();M.S.r16=1}catch(e){}try{__mocha.f6.close()}catch(e){}});
  let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c){fails++;process.exitCode=1}};
  const ctx={file,shot:async(n,o2)=>p.screenshot(Object.assign({path:path.join('/tmp/r2/feel/shots',n)},o2||{}))};
  try{await fn(p,o,ctx,ok)}catch(e){console.log('FAIL step error: '+e.message);process.exitCode=1}
  const errs=o.errs.filter(e=>!/favicon|manifest|icon-192|Failed to load resource/.test(e));ok(errs.length===0,'no page errors ('+errs.length+(errs.length?': '+errs.slice(0,3).join(' | '):'')+')');await o.close()})().catch(e=>{console.error(e);process.exit(1)})};
