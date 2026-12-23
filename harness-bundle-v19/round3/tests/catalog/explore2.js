const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,save,w,h,tag,cats]=process.argv;
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:+w,h:+h,touch:+w<700,dsf:2,q:file==='index.html'?'':file,save:save&&save!=='-'?JSON.parse(fs.readFileSync(save,'utf8')):null});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(10000);
await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)});});
for(const c of (cats||'seat,lite,clo').split(',')){
const t=await p.evaluate(c=>{const M=__mocha;const t0=performance.now();M.catPage(c);const el=document.querySelector('#catPg .catGrid');el.scrollIntoView();return performance.now()-t0},c);
await p.waitForTimeout(4000);await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-x-${c}.png`});console.log(c,t,JSON.stringify(await p.evaluate(()=>[__mocha.catThumbs(),__mocha.fmb?(s=>{delete s.st;return s})(__mocha.fmb.state()):null,__mocha.fmb?__mocha.fmb.state().st.slice(-4):null])));}
console.log('errs',JSON.stringify(o.errs.slice(0,4)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
