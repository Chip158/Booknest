// E4: sitting only on a clear request; the cabin card's honest next-upgrade line
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackR';
(async()=>{const o=await open({dir,hour:15});const p=o.p;let fail=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m,x!==undefined?JSON.stringify(x):'');if(!c)fail++};
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const m=__mocha;try{m.r16.done()}catch(e){}m.setCamMode('walk')});await p.waitForTimeout(1500);
// 1) standing still right beside a free bench for 3 s never sits you
let r=await p.evaluate(()=>{const m=__mocha,s=m.SEATS[9],b0=m.r4().blocked;const q=m.seatSlot(s,0);m.you(q.x+1.1,q.z);const y=m.youSim(3);return{seat:y.seat,blocked:m.r4().blocked-b0}});
ok(r.seat===null&&r.blocked>0,'pause beside a bench does not sit (the 1 s auto-sit is refused)',r);
// 2) walking past a bench (joystick along it) never sits you
r=await p.evaluate(()=>{const m=__mocha,s=m.SEATS[12];m.you(s.x+1.2,s.z-4);const a=m.youSim(1.6,0,-1);const b=m.youSim(1.5);return{a:a.seat,b:b.seat,x:b.x,z:b.z}});
ok(r.a===null&&r.b===null,'walking past a bench does not sit',r);
// 3) a tap on the bench walks you there but does not sit (tapWorld's own seat call); the 🪑 Sit button appears
r=await p.evaluate(async()=>{const m=__mocha,s=m.SEATS[9];m.you(s.x+5,s.z+3);const st=m.SEATS.near(s.x,s.z,1.4,true);m.r4tap(st.s.id,st.i);const y=m.youSim(5);await new Promise(r=>setTimeout(r,900));const n=document.querySelector('#near');return{seat:y.seat,going:y.going,near:n&&n.style.display!=='none'?n.textContent:''}});
ok(r.seat===null&&/Sit/.test(r.near),'tap on a bench: walk there, then offer 🪑 Sit',r);
// 4) the 🪑 Sit button is a clear request
r=await p.evaluate(async()=>{const n=document.querySelector('#near');n.click();await new Promise(r=>setTimeout(r,300));return __you().seat});
ok(r&&r.id===9,'the Sit button sits you',r);
await p.evaluate(()=>__you().stand());
// 5) the 😊 fan's sit is a clear request
r=await p.evaluate(()=>{const m=__mocha,s=m.SEATS[14];m.you(s.x+1.2,s.z);m.youSim(.2);const e=m.youEmote('sit');return{e,seat:__you().seat}});
ok(r.e&&r.e.r==='seat'&&r.seat,'the emote fan sit sits you',r);await p.evaluate(()=>__you().stand());
// 6) a cabin chair you tap (cabinAct 'sit') still sits you when you arrive
r=await p.evaluate(()=>{const m=__mocha;try{__you().stand()}catch(e){}return m.r4cab(10)});
ok(r&&r.seat!=null,'a tapped cabin seat sits you on arrival',r);await p.evaluate(()=>{try{__you().stand()}catch(e){}});
// 7) the cabin card: cost, what it gives, shifts
r=await p.evaluate(async()=>{const m=__mocha;m.S.you.home.jar=120;m.S.you.coins=40;m.openTab('you');document.body.classList.add('panelOpen');try{m.cabin&&0}catch(e){}await new Promise(r=>setTimeout(r,600));const el=document.querySelector('#cabCard .r4up');return{t:el?el.textContent:null,line:m.r4().line}});
ok(r.t&&/600 🪙/.test(r.t)&&/480 to go/.test(r.t)&&/35 shifts/.test(r.t)&&/12 days/.test(r.t)&&/gives you/.test(r.t),'cabin card upgrade line',r.t);
r=await p.evaluate(()=>{const m=__mocha,h=m.S.you.home;h.jar=600;return m.r4().line.replace(/<[^>]+>/g,'')});ok(/jar is full/.test(r),'full jar line',r);
r=await p.evaluate(()=>{const m=__mocha,h=m.S.you.home;const lv=h.lv;h.lv=6;const l=m.r4().line;h.lv=lv;return l});ok(r==='','all built: no line',r);
console.log('errs',o.errs);await o.close();console.log(fail?'E4 FAIL '+fail:'E4 ALL PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
