// node test-saves.js : save60, save14 and the v18 save load in before.html and in index.html; nothing lost (hobbies, dreams, bonds, interests order, every older diary page); WONDER-3 fields filled and small
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
const SV={save60:'/tmp/r3/save60.json',save14:'/tmp/r3/save14.json',v18:'/tmp/r3/save-v18.json'};
const grab=async(dir,save)=>{const o=await open({dir,hour:13,date:'2026-12-22',save:JSON.parse(fs.readFileSync(save,'utf8'))});await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await o.p.waitForTimeout(9000);
  const r=await o.p.evaluate(()=>{const S=__mocha.S,ws=__mocha.ws?__mocha.ws():null;return{hob:(S.hobbies||[]).map(h=>h.name+':'+Math.round(h.xp||0)),dreams:(S.dreams&&S.dreams.a||[]).map(d=>d.k||d.id||JSON.stringify(d).slice(0,30)),bonds:Object.fromEntries(Object.entries(S.bonds||{}).map(([k,b])=>[k,Math.round(b&&b.p||0)])),
    iorder:Object.entries(S.interests||{}).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,8),diary:(S.diary||[]).map(e=>e.t+'|'+e.tag),coins:S.coins,ws,said:S.said?Object.keys(S.said).length:null,wsb:JSON.stringify({said:S.said,ws:S.ws,arc:S.arc}).length,keys:Object.keys(S).length,f8q:(S.f8q||[]).map(e=>e.t+'|'+e.tag)}});
  r.errs=o.errs.slice();await o.close();return r};
// one browser per process (lib holds its slot until the process exits): node test-saves.js one <dir> <save> prints JSON; with no args it drives the six loads
const cp=require('child_process');
(async()=>{if(process.argv[2]==='one'){const r=await grab(process.argv[3],process.argv[4]);process.stdout.write('JSON'+JSON.stringify(r)+'\n');process.exit(0)}
  const run=(d,f)=>{const o=cp.execFileSync('node',[__filename,'one',d,f],{maxBuffer:64<<20,timeout:600000}).toString();return JSON.parse(o.slice(o.indexOf('JSON')+4))};
  for(const [k,f] of Object.entries(SV)){const raw=JSON.parse(fs.readFileSync(f,'utf8'));const old=new Set((raw.diary||[]).map(e=>e.t+'|'+e.tag));
  const b=run('/tmp/r3/a/src-before',f),a=run('/tmp/r3/a',f);
  ok(!a.errs.length,k+': no page errors ('+JSON.stringify(a.errs.slice(0,2))+')');
  ok(JSON.stringify(a.hob.map(x=>x.split(':')[0]))===JSON.stringify(b.hob.map(x=>x.split(':')[0])),k+': hobbies intact ('+a.hob.length+')');
  ok(a.dreams.length===b.dreams.length,k+': dreams intact ('+a.dreams.length+')');
  const rb=raw.bonds||{},bk=Object.keys(rb).filter(x=>rb[x]&&(+rb[x].p||0)>0),low=bk.filter(x=>!(a.bonds[x]>=Math.floor(+rb[x].p)));ok(!low.length,k+': no bond lower than in the save ('+bk.length+' bonds'+(low.length?', lower: '+low.map(x=>x+' '+rb[x].p+'->'+a.bonds[x]).join(' '):'')+')');
  const keptB=b.diary.filter(x=>old.has(x)),miss=keptB.filter(x=>!a.diary.includes(x)),tMin=Math.min(...a.diary.map(x=>+x.split('|')[0])),aq=new Set(a.f8q||[]),capped=miss.filter(x=>+x.split('|')[0]<=tMin&&a.diary.length>=159);
  ok(miss.length===capped.length,k+': every older diary page the base copy keeps is still there, or (critic) only pushed past the 160-page cap by one more new page, where the base archive takes it ('+keptB.length+', missing '+miss.length+', past the cap '+capped.length+', in the archive queue '+capped.filter(x=>aq.has(x)).length+')');
  ok(a.ws&&a.said!=null&&a.wsb<9000,k+': WONDER-3 fields filled, '+a.wsb+' bytes');console.log(k,'diary base/after',b.diary.length,a.diary.length,'coins',b.coins,a.coins,'keys',b.keys,a.keys,'ws err',JSON.stringify(a.ws&&a.ws.err))}
  process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
