// a child on Main Street: put one with its parent before the lens and film the walk from the side
await ev(fs.readFileSync('fc.js','utf8'));await put(10,3.5,1.57,60);
let k=await ev(`(()=>{const P=__PX.P.filter(p=>p.on&&p.kid&&p.lead);return P.map(p=>[p.i,p.x.toFixed(1),p.z.toFixed(1),p.lead.i,p.walk].join()).join(' ')})()`);log('kids',k);
if(!k)log(await ev(`(()=>{const F=__PX.P.filter(p=>!p.on),L=__PX.P.filter(p=>p.on&&!p.role&&!p.mate&&!p.dog&&!p.fix&&!p.seat&&p.ps!=="seat");if(!F[0]||!L[0])return 'none';const p=F[0],l=L[0];__PX.kid(p,1);__PX.put(p,l.x+.8,l.z,l.ry);p.lead=l;l.mate=p;return [p.i,l.i].join()})()`));
await ev(`window.KD=__PX.P.find(p=>p.on&&p.kid&&p.lead);if(KD){const l=KD.lead;l.poi&&(l.poi.by=null);l.poi=null;l.st='idle';__PX.go(l,-20,3.6)}1`);await step(40);
await ev(`FC=()=>{const p=KD,y=p.ry+1.4;return[p.x+Math.sin(y)*4.4,p.g.position.y+1.5,p.z+Math.cos(y)*4.4,p.x,p.g.position.y+.85,p.z,34]};1`);
for(let i=0;i<12;i++){await step(2);await shot('kd'+i,0)}log(await ev(`JSON.stringify([KD.walk,KD.ps,KD.sv,KD.lead.walk,KD.u.al&&KD.u.al.sk,KD.u.wk.mode,KD.u.st.mv,KD.d,KD.vis])`));await ev('FC=null;1');sheet('kid',12,160,'.0,.2,1,.9')
