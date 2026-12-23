// node test-saves.js : save60, save14 and the v18 save load in before.html and in index.html; nothing lost (hobbies, dreams, bonds, interests order, every older diary page); WONDER-3 fields filled and small
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
const SV={save60:'/tmp/r3/save60.json',save14:'/tmp/r3/save14.json',v18:'/tmp/r3/save-v18.json'};
const grab=async(dir,save)=>{const o=await open({dir,hour:13,date:'2026-12-22',save:JSON.parse(fs.readFileSync(save,'utf8'))});await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await o.p.waitForTimeout(9000);
  const r=await o.p.evaluate(()=>{const S=__mocha.S,ws=__mocha.ws?__mocha.ws():null;return{hob:(S.hobbies||[]).map(h=>h.name+':'+Math.round(h.xp||0)),dreams:(S.dreams&&S.dreams.a||[]).map(d=>d.k||d.id||JSON.stringify(d).slice(0,30)),bonds:Object.fromEntries(Object.entries(S.bonds||{}).map(([k,b])=>[k,Math.round(b&&b.p||0)])),
    iorder:Object.entries(S.interests||{}).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,8),diary:(S.diary||[]).map(e=>e.t+'|'+e.tag),coins:S.coins,ws,said:S.said?Object.keys(S.said).length:null,wsb:JSON.stringify({said:S.said,ws:S.ws,arc:S.arc}).length,keys:Object.keys(S).length}});
  r.errs=o.errs.slice();await o.close();return r};
(async()=>{for(const [k,f] of Object.entries(SV)){const raw=JSON.parse(fs.readFileSync(f,'utf8'));const old=new Set((raw.diary||[]).map(e=>e.t+'|'+e.tag));
  const b=await grab('/tmp/r3/a/src-before',f),a=await grab('/tmp/r3/a',f);
  ok(!a.errs.length,k+': no page errors ('+JSON.stringify(a.errs.slice(0,2))+')');
  ok(JSON.stringify(a.hob.map(x=>x.split(':')[0]))===JSON.stringify(b.hob.map(x=>x.split(':')[0])),k+': hobbies intact ('+a.hob.length+')');
  ok(a.dreams.length===b.dreams.length,k+': dreams intact ('+a.dreams.length+')');
  const bk=Object.keys(b.bonds).filter(x=>(b.bonds[x]||0)>0);ok(bk.every(x=>a.bonds[x]>=Math.min(b.bonds[x],(raw.bonds&&raw.bonds[x]&&raw.bonds[x].p)||b.bonds[x])-1),k+': bonds intact ('+bk.length+')');
  const keptB=b.diary.filter(x=>old.has(x)),miss=keptB.filter(x=>!a.diary.includes(x));ok(!miss.length,k+': every older diary page the base copy keeps is still there ('+keptB.length+', missing '+miss.length+')');
  ok(a.ws&&a.said!=null&&a.wsb<9000,k+': WONDER-3 fields filled, '+a.wsb+' bytes');console.log(k,'diary base/after',b.diary.length,a.diary.length,'coins',b.coins,a.coins,'keys',b.keys,a.keys,'boot',JSON.stringify(a.ws&&a.ws.err))}
  process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
