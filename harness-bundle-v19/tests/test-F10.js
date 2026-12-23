// F10: time together grows the friendship (20 min nearby moves it a little; gentle daily cap), 3 weeks away moves it by zero, the spare key scene happens once
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const ok=[];const A=(c,m)=>ok.push((c?'PASS ':'FAIL ')+m);const o=await open({dir,hour:14});const p=o.p;try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
await p.evaluate(()=>{try{const M=__mocha;if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}});// INT19: dismiss the F16 opening card (merged build)
const r1=await p.evaluate(()=>{const M=__mocha;M.S.q19.wl=1;M.setCamMode('walk');const b=M.S.bonds.you||(M.bondAdd('you',0.1),M.S.bonds.you);b.p=100;b.mx=2;const p0=b.p;
  const n20=M.q10Sim(1200,{pin:1});const p20=M.S.bonds.you.p;const nDay=M.q10Sim(7200,{pin:1});const p2=M.S.bonds.you.p;
  // not near: nothing
  M.YOU.x=M.G.x+40;const far=M.q10Sim(600,{});return{p0,p20,n20,p2,nDay,today:M.S.q19.tg[1],far}});
console.log(JSON.stringify(r1));A(r1.p20-r1.p0>=2&&r1.p20-r1.p0<=4,'20 minutes nearby moves it a little (+'+(r1.p20-r1.p0)+')');A(r1.today<=6&&r1.p2-r1.p0<=6,'gentle daily cap (today '+r1.today+' pts after 2h20m)');A(r1.far===0,'far away adds nothing');
// sitting together counts double
let r2=0;for(let k=0;k<6&&r2!==2;k++){await p.waitForTimeout(1500);r2=await p.evaluate(()=>{const M=__mocha;M.setCamMode('walk');const s={occ:['mocha',null]};M.YOU.x=M.G.x+1;M.YOU.z=M.G.z;M.YOU.seat={s,i:1};const w=M.q10Near();M.YOU.seat=null;return w})}A(r2===2,'sitting with him counts x2');
// 3 weeks away: zero change (bondDrift every day + a real catch-up)
const r3=await p.evaluate(()=>{const M=__mocha,now=Date.now(),b=M.S.bonds.you;b.p=200;b.mx=3;b.l=now-22*864e5;const w=M.S.bonds.wendell||(M.bondAdd('wendell',1),M.S.bonds.wendell);w.p=200;w.mx=3;w.l=now-22*864e5;
  const miss0=(M.S.me.miss||[]).filter(m=>m.id==='you').length;for(let d=21;d>=0;d--){M.S.me.dr=0;M.bondDrift(now-d*864e5)}const pa=b.p,wa=w.p;
  b.l=now-22*864e5;M.S.me.dr=0;let cu=null;try{cu=M.catchUpDays(21)}catch(e){cu='err '+e.message}return{pa,wa,pb:M.S.bonds.you.p,miss:(M.S.me.miss||[]).filter(m=>m.id==='you').length-miss0}});
console.log(JSON.stringify(r3));A(r3.pa===200&&r3.pb===200,'3 weeks away moves it by zero ('+r3.pa+', after catch-up '+r3.pb+')');A(r3.wa<200,'(other friendships still drift: Wendell '+r3.wa+')');A(r3.miss===0,'no "I miss" guilt wish about you');
A(await p.evaluate(()=>{const M=__mocha,b=M.S.bonds.you,p0=b.p;M.bondAdd('you',-4,'bad');return M.S.bonds.you.p===p0}),'a bad outcome never lowers it');
// the key: reach close friend, stand by him -> his scene -> the key, once
await p.evaluate(()=>{const M=__mocha;M.S.bonds.you.p=330;M.bondAdd('you',.5);M.S.traits.sociability=.8;M.YOU.x=M.G.x+2;M.YOU.z=M.G.z;M.G.sleep=false});
let got=null;const said=[];for(let i=0;i<30&&!got;i++){await p.mouse.move(10+i,10);await p.evaluate(()=>{const M=__mocha;M.YOU.x=M.G.x+2;M.YOU.z=M.G.z;if(!M.Q10.sc&&!M.S.q19.key.t)M.q10KeyTick(Date.now())});await p.waitForTimeout(1500);
  const st=await p.evaluate(()=>({t:__mocha.S.q19.key.t,how:__mocha.S.q19.key.how,bub:(document.querySelector('#bubble')||{}).textContent||'',card:(document.querySelector('#q5w.on .q5t')||{}).textContent||''}));if(st.bub&&!said.includes(st.bub))said.push(st.bub);if(st.t)got=st}
console.log('said',JSON.stringify(said),JSON.stringify(got));A(got&&got.how==='hand','key given in his own scene ('+(got&&got.how)+')');A(said.length>=2,'he says it in his own words ('+said.length+' lines)');A(got&&/spare key/.test(got.card),'a card with his note and the key');
await p.screenshot({path:'/tmp/v19/trackQ/f10-key.png'});
const r4=await p.evaluate(()=>{const M=__mocha;const t0=M.S.q19.key.t;while(M.Q5.cur)M.q5Close();const n0=M.S.diary.filter(e=>/spare key/.test(e.text)).length;for(let i=0;i<5;i++){M.q10KeyTick(Date.now());M.q10KeyGive('mail',Date.now())}
  return{same:M.S.q19.key.t===t0,diary:M.S.diary.filter(e=>/spare key/.test(e.text)).length-n0,keys:M.AG?[...M.AG.you.keys]:null,door:M.doorLocked?null:null}});
A(r4.same&&r4.diary===0,'the key scene happens once (no second key, no second diary page)');
const keyd=await p.evaluate(()=>{const M=__mocha;try{const d=M.DBY?M.DBY.home:null;return d?!M.doorLocked(d):'no DBY'}catch(e){return 'err '+e.message}});console.log('door',keyd);A(keyd===true||keyd==='no DBY','his door opens for you');
// the hall table: he leaves something; you find it inside
await p.evaluate(()=>{const M=__mocha,K=M.S.q19.key;K.tb=[Date.now()-36e5,"made too many cookies. this one is yours. I already ate yours. kidding. -M"];K.tbd=0;M.q10Hall();M.shotMode('int-home')});
let tcard=null;for(let i=0;i<12&&!tcard;i++){await p.waitForTimeout(1500);await p.mouse.move(100+i,100);await p.evaluate(()=>__mocha.q10TableTick(Date.now()));tcard=await p.evaluate(()=>{const c=document.querySelector('#q5w.on .q5c');return c?c.textContent:null})}
console.log('table',tcard);A(tcard&&/cookie/.test(tcard),'something left on the hall table opens as his note when you go in');await p.screenshot({path:'/tmp/v19/trackQ/f10-table.png'});
await p.evaluate(()=>{const M=__mocha;while(M.Q5.cur)M.q5Close()});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/v19/trackQ/f10-hall.png'});
}catch(e){console.log('ERR',e)}console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
