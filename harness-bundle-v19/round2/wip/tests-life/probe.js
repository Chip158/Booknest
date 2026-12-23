// node probe.js <file> <js-expression-file>
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r2/life',q:process.argv[2],hour:+(process.argv[4]||13)});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(8000);
const r=await p.evaluate(fs.readFileSync(process.argv[3],'utf8')).catch(e=>'ERR '+e.message);console.log(typeof r==='string'?r:JSON.stringify(r,null,0));console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
