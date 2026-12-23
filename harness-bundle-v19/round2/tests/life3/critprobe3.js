const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');
(async()=>{const o=await open({dir:'/tmp/r2/life',q:'index.html',hour:20});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(10000);
for(const pid of ['cafe','neighbor']){console.log(pid,JSON.stringify(await p.evaluate(pid=>{const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return M.life3.haloFlip()},pid)))}
console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})();
