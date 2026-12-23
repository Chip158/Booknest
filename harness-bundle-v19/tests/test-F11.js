// F11: 14 cabin projects (15-120 coins), done by 3 taps, visible, survive reload, noticed once; <= +2 draws for all 14; 0 new programs
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const ok=[];const A=(c,m)=>ok.push((c?'PASS ':'FAIL ')+m);let o=await open({dir,hour:13});let p=o.p;let saved=null;try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
const meta=await p.evaluate(()=>__mocha.Q11.map(q=>[q[0],q[2]]));A(meta.length===14&&meta.every(q=>q[1]>=15&&q[1]<=120),'14 projects, all 15-120 coins');
// camera on the cabin yard, freeze-ish, measure draws with none built
const view=()=>{const M=__mocha;M.setCamMode('walk');M.you(40,61);M.CAM.push('q11t',{prio:9,tx:40,ty:1,tz:68,dist:16,pitch:.5,yaw:Math.PI+.25,ease:99});return 1};
await p.evaluate(view);await p.waitForTimeout(3000);
const samp=async()=>{const L=[];for(let i=0;i<6;i++){await p.waitForTimeout(400);L.push(await p.evaluate(()=>__mocha.drawInfo()))}return{min:Math.min(...L.map(x=>x.calls)),progs:Math.max(...L.map(x=>x.progs))}};
const d0=await samp();
// do every project by hand: start + 3 taps (coins up front)
const res=await p.evaluate(()=>{const M=__mocha,out=[];M.S.you.coins=2000;for(let i=0;i<14;i++){const c0=M.S.you.coins;M.q11Start(i);const c1=M.S.you.coins;const card=!!document.querySelector('#q11w.on');M.q11Tap();M.q11Tap();const r=M.q11Tap();out.push({k:M.Q11[i][0],paid:c0-c1,card,done:!!(r&&r.done),has:M.q11Has(M.Q11[i][0])})}return out});
A(res.every(r=>r.card&&r.done&&r.has&&r.paid===meta.find(m=>m[0]===r.k)[1]),'each project: card opens, 3 taps, paid its price, built ('+res.filter(r=>r.done).length+'/14)');
await p.waitForTimeout(2500);const d1=await samp();
const ms=await p.evaluate(()=>{let n=0,v=0;__mocha.scene?0:0;const L=[];const g=__mocha.CB.grp;g.traverse(o=>{if(o.isMesh&&/^q11/.test(o.name)){n++;v+=o.geometry.attributes.position.count}});return{n,v}});
const tog=v=>p.evaluate(v=>{__mocha.Q11G.F.visible=v;__mocha.Q11G.B.visible=v;return 1},v);const D=[];for(let i=0;i<5;i++){await tog(false);await p.waitForTimeout(500);const a=await p.evaluate(()=>__mocha.drawInfo().calls);await tog(true);await p.waitForTimeout(500);const b=await p.evaluate(()=>__mocha.drawInfo().calls);D.push(b-a)}
D.sort((a,b)=>a-b);const dd=D[2];console.log('draws',d0,d1,'toggle deltas',D,'meshes',ms);A(ms.n===2,'all 14 merged into 2 meshes ('+ms.n+', '+ms.v+' verts)');A(dd<=2,'draw delta with all 14 built: '+dd+' (<=2)');A(d1.progs===d0.progs,'no new shader programs ('+d0.progs+' -> '+d1.progs+')');
await p.screenshot({path:'/tmp/v19/trackQ/f11-all.png'});
// noticed once: Mocha's visit end runs q11Notice
const n1=await p.evaluate(()=>{const M=__mocha;const a=[];for(let i=0;i<16;i++){const r=M.q11Notice(false);a.push(r&&r.k)}return{a,diary:M.S.diary.slice(0,3).map(e=>e.text)}});
console.log(JSON.stringify(n1));A(n1.a.slice(0,14).every(Boolean)&&new Set(n1.a.slice(0,14)).size===14&&!n1.a[14]&&!n1.a[15],'each project noticed exactly once (14 lines, then none)');
A(n1.diary.every(t=>/cabin has .* now! I told/.test(t)),'his diary says what he saw');
// the you tab section
await p.evaluate(()=>{__mocha.q11Section&&0;const b=[...document.querySelectorAll('button')].find(x=>x.id==='b-you'||x.dataset&&x.dataset.tab==='you');return 1});
saved=await p.evaluate(()=>{__mocha.save&&__mocha.save();return localStorage.getItem('mocha-seattle-v1')});
}catch(e){console.log('ERR',e)}await o.close();
// reload with the saved state
try{o=await open({dir,hour:13,save:JSON.parse(saved)});p=o.p;await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
const r2=await p.evaluate(()=>{const M=__mocha;let n=0;M.CB.grp.traverse(o=>{if(o.isMesh&&/^q11/.test(o.name))n++});return{pj:M.S.q19.pj,pn:M.S.q19.pn,all:M.Q11.every(q=>M.q11Has(q[0])),n,again:M.q11Notice(false)}});
console.log(JSON.stringify(r2));A(r2.all&&r2.n===2,'all 14 survive a reload (2 meshes rebuilt)');A(!r2.again,'not noticed again after reload');
}catch(e){console.log('ERR2',e)}
console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
