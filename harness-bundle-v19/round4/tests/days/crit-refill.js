// node test-refill.js <dir> [save=/tmp/r4/saves/save60.json] [date=2026-12-24] [hour=10]: a full-diary save opened a day or more later.
// Prints diary length, queue, archive pages after flush, all pages known, duplicates in the archive, and whether every page of the save is still known somewhere.
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,sv,date,hour]=process.argv.slice(2);const save=JSON.parse(fs.readFileSync(sv||'/tmp/r4/saves/save60.json','utf8'));
(async()=>{const o=await open({dir,hour:+(hour||10),date:date||'2026-12-24',save});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:180000});
  const early=await o.p.evaluate(()=>({n:__mocha.S.diary.length,q:__mocha.f8.q(),ws:__mocha.ws?__mocha.ws():null}));
  await o.p.waitForTimeout(8000);await o.p.evaluate(()=>__mocha.f8.flush());await o.p.waitForTimeout(1500);
  const r=await o.p.evaluate(async(old)=>{const m=__mocha,F=m.f8,S=m.S;const L=await F.load();const pages=F.pages();const k=e=>new Date(+e.t).toDateString()+'|'+e.tag+'|'+String(e.text).toLowerCase().slice(0,40);
    const known=new Set(pages.map(k));const dupP=(()=>{const c=new Map();for(const e of pages){const kk=e.t+'|'+e.tag+'|'+e.text;c.set(kk,(c.get(kk)||0)+1)}return[...c.values()].filter(v=>v>1).length})();const missing=old.filter(e=>!known.has(k(e)));
    // duplicates inside the archive itself
    const arch=await new Promise(res=>{const q=indexedDB.open('mocha-pages',1);q.onsuccess=()=>{const db=q.result;const tx=db.transaction('m','readonly');const g=tx.objectStore('m').getAll();g.onsuccess=()=>res(g.result)};q.onerror=()=>res([])});
    let n=0;const c=new Map();for(const rec of arch||[])for(const e of rec.e||[]){n++;const kk=e.t+'|'+e.tag+'|'+e.text;c.set(kk,(c.get(kk)||0)+1)}
    const dup=[...c.values()].filter(v=>v>1).length;const inBoth=S.diary.filter(e=>c.has(e.t+'|'+e.tag+'|'+e.text)).length;
    return{dupPages:dupP,pagesN:pages.length,diary:S.diary.length,q:F.q(),archive:n,archDup:dup,diaryAlsoArchived:inBoth,all:F.all(),missingFromSave:missing.length,missing:missing.slice(0,5).map(e=>({t:new Date(+e.t).toString().slice(4,21),tag:e.tag,x:String(e.text).slice(0,120),near:pages.filter(p=>p.tag===e.tag&&new Date(+p.t).toDateString()===new Date(+e.t).toDateString()).map(p=>new Date(+p.t).toString().slice(16,21)+' '+String(p.text).slice(0,120))})),oldest:new Date(Math.min(...S.diary.map(e=>+e.t))).toISOString(),rf:m.ws&&m.ws().rf}},save.diary);
  console.log(JSON.stringify({early,after:r,saveDiary:save.diary.length}));console.log('errs',o.errs)}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
