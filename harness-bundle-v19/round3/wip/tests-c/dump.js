const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,q:'before.html'});const p=o.p;
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(3000);
const r=await p.evaluate(()=>{const M=__mocha;return M.CAT.items.map(i=>[i.code,i.cat,i.name,i.pool.join('/'),i.season.join('/'),i.price,i.b,i.sets.join('/')].join('|'))});
fs.writeFileSync('/tmp/r3/c/tests/items.txt',r.join('\n'));
const s=await p.evaluate(()=>{const M=__mocha;return Object.keys(M.byId||{}).length});console.log('byId',s);
console.log(await p.evaluate(()=>{const M=__mocha;return Object.keys(M).filter(k=>/byId|PLACES|keeper|stock|DISPLAY/.test(k)).join(',')}));
await o.close()})().catch(e=>{console.error(e);process.exit(1)});
