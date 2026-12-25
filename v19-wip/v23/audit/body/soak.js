// errors, programs, draws and cost in the running game with the layer: node soak.js DIR date hour [new]
const {run,S}=require('./rig');const [dir,date,hour,nw]=process.argv.slice(2);
run({dir,hour:+hour,date,save:nw?null:undefined,w:390,h:844,dsf:1},async R=>{await R.ev(`YOU.x=-14;YOU.z=4.5;YOU.yaw=1.57;stp(200);1`);await R.ev('settle(4)');const st=`JSON.stringify([GFX.calls,Math.round(GFX.tris/1000),renderer.info.programs.length])`;console.log(date,hour,'draws/ktri/programs',await R.ev(st));
for(const [x,z,s] of [[-14,4.5,900],[30,4,900],[-34,-4,900],[60,30,600]]){await R.ev(`YOU.x=${x};YOU.z=${z};stp(${s});1`);console.log(x,z,await R.ev('settle(2)')&&await R.ev(st))}
console.log(await R.ev(`typeof BDY==='undefined'?'-':JSON.stringify({err:BDY.err,last:BDY.last,n:BDY.cnt,ms:+(BDY.acc/BDY.cnt).toFixed(4),hab:BDY.hab,L:BDY.L.length})`))});
