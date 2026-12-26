const D0='/tmp/claude-0/s/506499491324/scratchpad/v23/j5/test';
for(const [T,DATE,H,P] of [['tk1','2026-12-26',13,[[2,48],[-6,20],[-20,4.5],[-30,8],[-30,24]]],['tk2','2026-12-28',18.6,[[-24,4.5],[-40,4],[-57,3],[-30,24]]]]){K.tag=T;K.n=0;K.files=[];K.sn=0;K.dn=0;await K.open({dir:D0,date:DATE,hour:H,save:K.s14(),dsf:1.5});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.until('__LMP.arr>1&&!BOOT.el?1:0',90);await K.adv(6);
if((await K.ev('__LMP.bo?1:0'))==='1'){await K.tap('Light',2);await K.adv(26)}
let n=0;const seen={};for(const [x,z] of P){let hit='';const chk=async()=>{const r=await K.p.evaluate(()=>{const o=[...document.querySelectorAll('.v22tag')].map(b=>b.textContent.trim()).filter(t=>/^💬[A-Z]/.test(t)&&!/Mocha|Krampus/.test(t));return o[0]||''});if(r&&!seen[r]){hit=r;return true}};
 if((await K.ev('TK.open?1:0'))==='1'){await K.ev('talkClose()');await K.adv(1)}
 await K.walk(x,z,{max:60,ev:.6,each:chk});for(let i=0;i<8&&!hit;i++){await K.adv(1);await chk()}
 if(!hit)continue;const nm=hit.replace('💬','').trim();seen[hit]=1;log('talks with',nm);if(!await K.tap(nm,1))continue;await K.adv(2.5);await K.shot(nm);
 for(let k=0;k<3;k++){await K.adv(3);await K.shot(nm);const b=await K.p.evaluate(k=>{const L=[...document.querySelectorAll('#talkCard button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>40&&r.height>20&&b.textContent.trim().length>3&&!/^Bye/.test(b.textContent)});if(!L.length)return 0;const b=L[k%L.length],r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,b.textContent.slice(0,40)]},k);if(!b)break;log('  says:',b[2]);await K.tapAt(b[0],b[1])}
 await K.adv(3);await K.shot(nm);const c=await K.find('Bye');if(Array.isArray(c))await K.tapAt(c[0],c[1]);await K.adv(2);await K.shot('after');if(++n>4)break}
await K.asks();K.sheet(10,200);await K.close()}
