// LIFE-3: save60.json and save-v18.json load in index.html with no page errors and nothing lost (LIFE-3 adds no save fields)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{for(const f of ['/tmp/r2/save60.json','/tmp/r2/save-v18.json']){const s=JSON.parse(fs.readFileSync(f,'utf8'));const o=await open({dir:'/tmp/r2/life',q:'index.html',hour:15,save:s});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(12000);
  const r=await p.evaluate(()=>{const M=__mocha;try{M.inside.enter('home',{fade:false});M.inside.tick(20,.05);M.inside.enter('grocery',{fade:false});M.inside.tick(20,.05);M.inside.enter('cabin',{fade:false});M.inside.tick(20,.05)}catch(e){return{err:String(e)}}
    const S=M.S;return{keys:Object.keys(S),diary:(S.diary||[]).length,coins:S.coins,you:S.you&&S.you.coins,bonds:S.bonds?Object.keys(S.bonds).length:0,l3:M.life3&&M.life3().err}});
  const lostKeys=Object.keys(s).filter(k=>!r.keys.includes(k));const newKeys=r.keys.filter(k=>!(k in s));
  ok(!o.errs.length&&!r.err&&!r.l3,`${f}: loads with no page errors ${JSON.stringify(o.errs.slice(0,3))} ${r.err||''} ${r.l3||''}`);
  ok(!lostKeys.length&&r.diary>=(s.diary||[]).length,`${f}: nothing lost (top-level keys lost: ${JSON.stringify(lostKeys)}; diary ${(s.diary||[]).length} -> ${r.diary}; bonds ${s.bonds?Object.keys(s.bonds).length:0} -> ${r.bonds}; new keys from other code: ${JSON.stringify(newKeys)})`);
  await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
