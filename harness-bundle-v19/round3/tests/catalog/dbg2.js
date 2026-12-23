const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844,dsf:2,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(10000);
await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)});window.__fl=[];const pn=document.querySelector('#panel');new MutationObserver(()=>__fl.push(pn.className+'@'+Math.round(performance.now()))).observe(pn,{attributes:true})});
await p.evaluate(()=>{__mocha.catPage('seat');document.querySelector('#catPg .catGrid').scrollIntoView()});
for(let i=0;i<5;i++){await p.waitForTimeout(1000);console.log(JSON.stringify(await p.evaluate(()=>[[...document.querySelectorAll('#catPg img.fmbI')].map(im=>(im.getAttribute('src')?1:0)).join(''),__mocha.fmb.state().queued,__mocha.fmb.state().cached,__mocha.fmb.state().freed])))}
console.log(JSON.stringify(await p.evaluate(()=>__fl)));
await o.close()})().catch(e=>{console.error(e);process.exit(1)});
