const {run}=require('./rig');
run({dir:process.argv[2],hour:14.5,date:'2026-12-22',w:390,h:560,dsf:1.5},async R=>{
console.log(await R.ev(`JSON.stringify([Object.keys(WKIT.FOLKB).map(k=>k+(WKIT.FOLKB[k]&&WKIT.FOLKB[k].make?'*':'')).join(' '),WKIT.FOLKB.crowd.length,Object.keys(CASTB).join(' '),typeof BDY,BDY.err])`));
console.log(await R.ev(`(()=>{const D=[];for(const id in CASTB){const o=CASTB[id].obj;const u=o&&o.userData;if(!u)continue;D.push(id+':'+(u.wk?u.wk.id+'/'+(u.wk.L.sp)+'/'+(u.wk.L.eyeRest||'')+'/'+(u.wk.F&&u.wk.F.F?Object.keys(u.wk.F.F).join(','):''):'nowk'))}return D.join('\\n')})()`));
await R.film('/tmp/claude-0/s/506499491324/scratchpad/v23/build/body/f/start.jpg','1',{n:3,k:20,cw:390,ch:560,ui:1});
});
