const F=require('../../../v22/audit/feel/film.js');
(async()=>{const X=await F.start({dir:'/tmp/claude-0/s/506499491324/scratchpad/v23/test',date:'2026-12-29',hour:13,save:F.save14(),dsf:1});
const r=await X.ev(`JSON.stringify(PLACES.map(p=>({id:p.id,n:p.name,k:p.kind||'',x:p.x,z:p.z,w:p.w,d:p.d,h:p.h,ry:+(p.ry||0).toFixed(2),hrs:p.hours||0,int:!!p.interior,rm:p.rooms?Object.keys(p.rooms):0,inn:!!(p.inner&&p.inner.isObject3D),dr:!!inDoorOf(p.id),lot:!!p.lot,lay:!!LAYOUTS[p.id],rs:!!RS[p.id]})))`);
require('fs').writeFileSync('ids.json',r);for(const p of JSON.parse(r))console.log(p.id.padEnd(11),(p.k||'-').padEnd(9),[p.x,p.z,'w',p.w,'d',p.d,'h',p.h].join(' '),'int',+p.int,'inn',+p.inn,'dr',+p.dr,'lay',+p.lay,'rs',+p.rs,'hrs',p.hrs,p.rm?p.rm.join('/'):'',p.n);
console.log(X.errs.length);await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack.slice(0,500));process.exit(1)})
