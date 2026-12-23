const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(8000);
await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}M.catPage('seat');document.querySelector('#catPg .catGrid').scrollIntoView()});
await p.waitForTimeout(5000);
console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#catPg img.fmbI')].map(im=>(()=>{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");try{g.drawImage(im,0,0,64,64)}catch(e){};const d=g.getImageData(0,0,64,64).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>20)n++;return [im.dataset.fmb,im.naturalWidth,n]})()))));
console.log(JSON.stringify(await p.evaluate(()=>{const s=__mocha.fmb.state();return [s.cached,s.queued,s.pend,s.err]})));
await o.close()})().catch(e=>{console.error(e);process.exit(1)});
