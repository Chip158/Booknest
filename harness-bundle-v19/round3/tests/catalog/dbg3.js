const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(5000);
console.log(await p.evaluate(()=>{const M=__mocha;const allP=['thrift','evergreen','nursery','lantern','market','threads','records','bookstore','grocery','bakery','cafe','studio','arcade','phones','bikes','petstore','library'];const t=performance.now();let n=0;const d0=new Date(2027,0,1,12);
for(let i=0;i<365;i++){const d=new Date(d0.getTime()+i*864e5),k=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();for(const pid of allP){M.stockFor(pid,k);n++}}return [n,performance.now()-t]}));
await o.close()})().catch(e=>{console.error(e);process.exit(1)});
