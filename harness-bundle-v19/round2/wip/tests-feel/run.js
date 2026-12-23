// generic runner: node run.js <file: index.html|before.html> <steps.js> [hour] [w] [h] [save.json] [date]
// steps.js exports async (p, o, ctx) => any ; ctx.shot(name) saves into /tmp/r2/feel/shots/
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs'),path=require('path');
const [,,file,steps,hour,w,h,save,date]=process.argv;
(async()=>{const sv=save&&save!=='-'?JSON.parse(fs.readFileSync(save,'utf8')):null;
const o=await open({dir:'/tmp/r2/feel',hour:hour==null?15:+hour,w:+(w||390),h:+(h||844),touch:+(w||390)<700,q:file==='index.html'?'':file,save:sv,date:date||undefined});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(8000);
await p.evaluate(()=>{try{const M=__mocha;if(M.r16&&M.r16.done)M.r16.done();M.S.r16=1}catch(e){}try{if(__mocha.f6&&__mocha.f6.close)__mocha.f6.close()}catch(e){}});
const ctx={shot:async(n,opt)=>{await p.screenshot(Object.assign({path:path.join('/tmp/r2/feel/shots',n)},opt||{}))},file};
let r;try{r=await require(path.resolve(steps))(p,o,ctx)}catch(e){console.log('STEPERR',e.message)}
if(r!==undefined)console.log(typeof r==='string'?r:JSON.stringify(r,null,1));console.log('errs',JSON.stringify(o.errs.slice(0,8)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
