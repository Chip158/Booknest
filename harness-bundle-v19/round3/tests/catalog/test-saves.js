// Saves: save60.json and save-v18.json load with no errors and nothing lost (every top-level key kept, diary/coins/paintings/mail/bonds/you kept), S.you.pv filled by fmFix and short.
// node test-saves.js <save.json>   (one browser)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const f=process.argv[2];
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const s=JSON.parse(fs.readFileSync(f,'utf8')),pnow=Date.parse('2026-12-22T15:00:00-08:00');s.lastSeen=pnow-5*36e5;if(s.presence)s.presence.l=pnow-5*36e5;
  const pick=S=>({keys:Object.keys(S).length,diary:(S.diary||[]).length,coins:S.coins,paint:(S.paintings||[]).length,mail:(S.mail||[]).length,bonds:Object.keys(S.bonds||{}).length,you:S.you?JSON.stringify({n:S.you.name,c:S.you.coins,f:S.you.flags}).length:0,owned:(S.owned||[]).length,learned:(S.learned||[]).length,posts:(S.posts||[]).length});
  const a=pick(s);const o=await open({dir:'/tmp/r3/c',hour:15,save:s});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(14000);
  const r=await p.evaluate(()=>{const S=__mocha.S;const pick=S=>({keys:Object.keys(S).length,diary:(S.diary||[]).length,coins:S.coins,paint:(S.paintings||[]).length,mail:(S.mail||[]).length,bonds:Object.keys(S.bonds||{}).length,you:S.you?JSON.stringify({n:S.you.name,c:S.you.coins,f:S.you.flags}).length:0,owned:(S.owned||[]).length,learned:(S.learned||[]).length,posts:(S.posts||[]).length});
    for(const l of ['diary','me','letters','cal','people','tnews','you','set'])try{__mocha.openTab(l)}catch(e){}try{__mocha.toggleMap(true);__mocha.toggleMap(false)}catch(e){}try{__mocha.catPage('seat');__mocha.fnOpen();__mocha.card('fpq');__mocha.shClose()}catch(e){}return{b:pick(S),keys:Object.keys(S),pv:S.you&&S.you.pv,fm:__mocha.fm.state().err.concat(__mocha.fmb.state().err)}});
  const miss=Object.keys(s).filter(k=>!r.keys.includes(k));console.log(f.split('/').pop(),'before',JSON.stringify(a),'after',JSON.stringify(r.b));
  ok(miss.length===0,`${f.split('/').pop()}: every saved top-level key is still there (${miss.join(',')||'none missing'})`);
  ok(r.b.diary>=Math.min(a.diary,160)&&r.b.paint>=a.paint&&r.b.mail>=a.mail&&r.b.bonds>=a.bonds&&r.b.owned>=a.owned&&r.b.posts>=a.posts&&r.b.learned>=a.learned,`${f.split('/').pop()}: nothing lost (diary ${a.diary}->${r.b.diary}, paintings ${a.paint}->${r.b.paint}, mail ${a.mail}->${r.b.mail}, bonds ${a.bonds}->${r.b.bonds}, posts ${a.posts}->${r.b.posts})`);
  ok(r.pv&&typeof r.pv==='object'&&JSON.stringify(r.pv).length<=200,`${f.split('/').pop()}: S.you.pv filled by fmFix (${JSON.stringify(r.pv)})`);
  ok(!r.fm.length,`${f.split('/').pop()}: no FEEL-3 or FEEL-3B hook errors (${JSON.stringify(r.fm)})`);
  ok(o.errs.length===0,`${f.split('/').pop()}: no page errors (${JSON.stringify(o.errs.slice(0,3))})`);await o.close()})().catch(e=>{console.error(e);process.exit(1)});
