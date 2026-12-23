const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,q:'before.html'});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(3000);
const r=await p.evaluate(()=>{const M=__mocha;const P=Object.values(M.byId);const Z={lake1:[96,44],lake2:[73,22],fruitM:[-36,-25.6],fruitC1:[30,85],fruitC2:[50,85],patch:[5,70],sq:[-30,41],f1:[30,94],f3:[121,22],f4:[-50,58],pier:[-100,14]};
 const out={};for(const k in Z){const [x,z]=Z[k];out[k]=P.map(q=>[q.id,q.name,Math.hypot(q.x-x,q.z-z)|0]).sort((a,b)=>a[2]-b[2]).slice(0,3)}
 out.pools={};for(const id of ['arcade','bakery','bikes','bookstore','cafe','evergreen','grocery','lantern','market','nursery','petstore','phones','records','studio','threads','thrift','library'])out.pools[id]=M.byId[id]?M.byId[id].name:'?';return out});
console.log(JSON.stringify(r,null,0));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
