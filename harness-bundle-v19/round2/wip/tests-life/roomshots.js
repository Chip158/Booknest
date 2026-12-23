// node roomshots.js <file: index.html|before.html> <hour> <outdir> <tag> [rooms,comma] [weather] [save60 0/1]
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,hour,out,tag,rl,wx,sv]=process.argv;const rooms=(rl||'home,neighbor,cafe,bookstore,library,thrift,grocery,petstore,records,nursery,studio,arcade,evergreen,lantern,cabin').split(',');
(async()=>{let save=null;if(sv==='1'){save=JSON.parse(fs.readFileSync('/tmp/r2/save60.json','utf8'));const pnow=Date.parse('2026-12-22T'+String(Math.floor(+hour)).padStart(2,'0')+':00:00-08:00');save.lastSeen=pnow-2*36e5;if(save.presence)save.presence.l=pnow-2*36e5}
const o=await open({dir:'/tmp/r2/life',q:file,hour:+hour,w:390,h:844,save});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}const st=document.createElement('style');st.textContent='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';document.head.appendChild(st)});
if(wx)await p.evaluate(w=>{try{__mocha.weather(w)}catch(e){}},wx);
const info={};
for(const r of rooms){try{const res=await p.evaluate(pid=>{const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}const r=M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return {on:r.on,pid:r.pid}},r);
  await p.waitForTimeout(3500);const d=await p.evaluate(()=>{const M=__mocha;let dc=null;try{dc=M.drawCalls()}catch(e){}return{dc,walls:M.inside().walls}});info[r]=Object.assign(res,d);
  await p.screenshot({path:`${out}/${tag}-${r}.png`});console.log(r,JSON.stringify(info[r]))}catch(e){console.log('ERR',r,e.message)}}
console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
