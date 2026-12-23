// F5: every note opens as a readable card (>=15px) in the sender's hand; 24 friends x (friend, close friend) = 48 different gifts, never repeated; keepsake shelf
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const ok=[];const A=(c,m)=>ok.push((c?'PASS ':'FAIL ')+m);const o=await open({dir,hour:14});const p=o.p;try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
await p.evaluate(()=>{__mocha.S.q19.wl=1});// no welcome card in the way
const card=()=>p.evaluate(()=>{const c=document.querySelector('#q5w.on .q5c');if(!c)return null;const t=c.querySelector('.q5t'),cs=getComputedStyle(t);return{text:t.textContent,fs:parseFloat(cs.fontSize),font:cs.fontFamily.slice(0,30),gift:(c.querySelector('.q5g')||{}).textContent||'',sig:(c.querySelector('.q5s')||{}).textContent||''}});
const close=()=>p.evaluate(()=>{while(__mocha.Q5.cur){__mocha.q5Close()}__mocha.Q5.q.length=0;return 1});
// 1) the door-note pill (LF5 near button path) and the note on your cabin door
await p.evaluate(()=>__mocha.ntc?__mocha.ntc('📝 “out at the café -M”'):null);
let c=await card();if(!c){await p.evaluate(()=>{window.__q5t=1});}
const r1=await p.evaluate(()=>{const M=__mocha;const f=M.ntcPush||null;return !!f});
// call through the page's own notice function name via a test hook
await p.evaluate(()=>__mocha.q19note('📝 “out at Rain City Records -M”'));c=await card();console.log('pill',JSON.stringify(c));A(c&&c.fs>=15&&/Rain City Records/.test(c.text)&&/Mocha/.test(c.sig),'door-note pill opens as a card in Mocha\'s hand ('+(c&&c.fs)+'px)');await close();
await p.evaluate(()=>__mocha.q19note('📝 a note on your door: "jam\'s on the porch! from my sister Hazel. -W"'));c=await card();A(c&&c.fs>=15&&/Wendell/.test(c.sig),'cabin door note opens as a card in Wendell\'s hand');await close();
await p.evaluate(()=>__mocha.q19note('🕯 a little candle in your window: Mocha was here. "came by! you were out. -M"'));c=await card();A(c&&/came by/.test(c.text),'candle note opens as a card');await close();
// 2) gifts: everyone to close friend in one go
const g=await p.evaluate(()=>{const M=__mocha,ids=Object.keys(M.Q5G),out=[];M.S.you.store=M.S.you.store||'';for(const id of ids){M.youRelAdd(id,999)}
  const V=M.S.visYou;return{ids:ids.length,gf:ids.map(id=>M.S.q19.gf[id]),ks:M.S.q19.ks.filter(k=>k[2]!=='n').map(k=>k[1]+k[2]),mbLast:V.mb.slice(-8).map(x=>x[1]),store:JSON.stringify(M.S.you.store).slice(0,3000)}});
console.log('gf',JSON.stringify(g.gf),'ks',g.ks.length);A(g.ids===24&&g.gf.every(b=>b===10),'24 friends each gave at friend AND close friend (bits 2+8)');
A(g.ks.length===48&&new Set(g.ks).size===48,'48 gifts on the keepsake shelf, none twice');
const names=await p.evaluate(()=>{const M=__mocha;const n=[];for(const id in M.Q5G)for(const x of M.Q5G[id])n.push(x[1]);return n});A(new Set(names).size===48,'no two friends give the same thing (48 distinct)');
A(!g.mbLast.some(t=>/friends trade!|framed photo of us/.test(t)),'generic "friends trade"/"framed photo" notes muted');
const codes=await p.evaluate(()=>{const M=__mocha;const L=[];for(const id in M.Q5G){const c=M.Q5G[id][0][0];L.push([c,!!(M.catHas?M.catHas('o',c):true)])}return L});console.log('codes',JSON.stringify(codes));
A(codes.every(c=>c[1]),'every friend-tier gift is owned in the catalog (placeable in the cabin)');
// again: no repeat
const g2=await p.evaluate(()=>{const M=__mocha;const n0=M.S.q19.ks.length,m0=M.S.visYou.mb.length;for(const id in M.Q5G){M.youRelAdd(id,10);M.q5Gift(id,2);M.q5Gift(id,4)}M.q5Catch();return{d:M.S.q19.ks.length-n0}});A(g2.d===0,'gifts never repeat (more hearts, re-calls, catch-up: +'+g2.d+')');
// non-24 person: a note, no gift object, nothing generic
const v=await p.evaluate(()=>{const M=__mocha;M.youRelAdd('vesper',999);return M.S.visYou.mb.slice(-2).map(x=>x[1])});console.log(v);A(v.every(t=>/-Vesper$/.test(t)&&!/friends trade|framed photo/.test(t)),'others send a personal note (no repeated gift)');
// 3) mailbox: tap opens cards (gift shown)
await p.evaluate(()=>{const M=__mocha;M.S.you.home.mb=2;M.cabinAct(M.CB.A.find(a=>a.act==='mail'))});await p.waitForTimeout(500);c=await card();console.log('mail',JSON.stringify(c));A(c&&c.fs>=15,'mailbox opens its notes as cards');
await p.screenshot({path:'/tmp/v19/trackQ/f5-mail.png'});await close();
// 4) shelf: every item opens at >=15px
const sh=await p.evaluate(async()=>{const M=__mocha;M.openTab('you');await new Promise(r=>setTimeout(r,600));const bs=[...document.querySelectorAll('#q5shelf button[data-k]')];const out=[];for(const b of bs){b.click();const c=document.querySelector('#q5w.on .q5t');out.push(c?parseFloat(getComputedStyle(c).fontSize):0);while(M.Q5.cur)M.q5Close();M.Q5.q.length=0}return out});
A(sh.length>=48&&sh.every(f=>f>=15),'keepsake shelf: '+sh.length+' items, every one opens as text >=15px');
await p.evaluate(()=>{document.querySelector('#q5shelf').scrollIntoView()});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v19/trackQ/f5-shelf.png'});
await p.evaluate(()=>{document.querySelector('#q5shelf button[data-k]').click()});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v19/trackQ/f5-gift.png'});
const sz=await p.evaluate(()=>JSON.stringify(__mocha.S.q19).length);console.log('q19 bytes',sz);
}catch(e){console.log('ERR',e)}console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
