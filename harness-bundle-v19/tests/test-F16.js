// F16: the opening card, brand-new saves only; one tap into town; never returns; an existing save never sees it
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackR',shots=process.argv[3]||'';
(async()=>{let fail=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m,x!==undefined?JSON.stringify(x):'');if(!c)fail++};
let o=await open({dir,hour:15});let p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(6000);
let r=await p.evaluate(()=>{const c=document.querySelector('#r16');const t=c&&c.innerText;const ps=[...document.querySelectorAll('#r16 p')].map(x=>[x.textContent,parseFloat(getComputedStyle(x).fontSize)]);const b=document.querySelectorAll('#r16 button');const br=b[0]&&b[0].getBoundingClientRect();return{on:!!(c&&c.classList.contains('on')),st:__mocha.r16.st(),ps,btns:b.length,bh:br&&br.height,t}});
ok(r.on&&r.st.r16===0,'a brand-new save sees the opening card',r.st);ok(r.ps.length===3&&r.ps.every(x=>x[1]>=13)&&r.btns===1&&r.bh>=44,'three short lines (13px+) and one 44px button',{ps:r.ps,btns:r.btns,bh:r.bh});
ok(/whether you're watching or not/.test(r.t)&&/Watch/.test(r.t)&&/text/.test(r.t)&&/walk over/.test(r.t),'it says who he is, that he lives his own life, and the three ways',r.t);
if(shots)await p.screenshot({path:shots+'-card.png'});
// one tap into town
const bb=await p.evaluate(()=>{const r=document.querySelector('#r16 .r16go').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await p.touchscreen.tap(bb[0],bb[1]);await p.waitForTimeout(800);
r=await p.evaluate(()=>({on:document.querySelector('#r16').classList.contains('on'),st:__mocha.r16.st(),saved:JSON.parse(localStorage.getItem('mocha-seattle-v1')||'{}').r16,busy:__mocha.SEATS?0:0}));
ok(!r.on&&r.st.r16===1&&r.saved===1,'one tap and it is gone, remembered in the save',r);
// it never returns: reload the same browser
await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(6000);
r=await p.evaluate(()=>({on:!!document.querySelector('#r16.on'),st:__mocha.r16.st()}));ok(!r.on&&!r.st.shown,'it never returns after a reload',r);
const old=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(__mocha.S));delete s.r16;return s});await o.close();
// an existing save (no r16 field, like every save before v19) never sees it
o=await open({dir,hour:15,save:old});p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(7000);
r=await p.evaluate(()=>({on:!!document.querySelector('#r16.on'),st:__mocha.r16.st()}));ok(!r.on&&!r.st.shown&&r.st.r16===undefined,'an existing save never sees it',r);
console.log('errs',o.errs);await o.close();console.log(fail?'F16 FAIL '+fail:'F16 ALL PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
