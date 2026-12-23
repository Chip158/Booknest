// node explore.js <file> <save|-> <w> <h> <tag>
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,save,w,h,tag]=process.argv;
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:+w,h:+h,touch:+w<700,q:file==='index.html'?'':file,save:save&&save!=='-'?JSON.parse(fs.readFileSync(save,'utf8')):null});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(10000);
await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}});
const info=await p.evaluate(()=>{const M=__mocha,C=M.CAT;const cats={};C.items.forEach(i=>{cats[i.cat]=(cats[i.cat]||0)+1});return{n:C.items.length,cats,cc:C.cats.map(c=>c[0]+':'+c[1]),th:M.catThumbs(),fn:M.fieldNotes().map(h=>h.hab+':'+h.e.length+'/'+h.e.filter(e=>e.got).length)}});
console.log(JSON.stringify(info));
const r=await p.evaluate(()=>{const M=__mocha;const x=M.catPage('seat');const el=document.querySelector('#catPg');el.scrollIntoView();return x});console.log(JSON.stringify(r));
await p.waitForTimeout(5000);await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-cat-seat.png`});
console.log(JSON.stringify(await p.evaluate(()=>__mocha.catThumbs())));
await p.evaluate(()=>{__mocha.catPage('lite');document.querySelector('#catPg').scrollIntoView()});await p.waitForTimeout(5000);await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-cat-lite.png`});
await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(1500);await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-fn.png`});
console.log('errs',JSON.stringify(o.errs.slice(0,4)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
