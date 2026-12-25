// node ba.js DIR OUT date hour N K 'code' 'before film' 'cam' cols : the same place with the old bodies and with the new ones
const {run}=require('./rig');const {execFileSync}=require('child_process');const [dir,out,date,hour,N,K,code,bef,cam,cols]=process.argv.slice(2);
run({dir,hour:+hour,date,w:+(process.env.W||300),h:+(process.env.H||430),dsf:+(process.env.DSF||1.3)},async R=>{for(const c of code.split(';;'))if(c.trim())console.log(await R.ev(c));
for(const on of [0,1]){console.log(await R.ev(`BDY.on=${on};stp(${process.env.PRE||60});${bef||1};1`));await R.film(out+'-'+on+'.jpg',`FC=${cam==='null'||cam.includes('=>')?cam:`()=>[${cam}]`};1`,{n:+N,k:+K,cw:+(process.env.CW||200),ch:+(process.env.CH||287),cols:+(cols||N),ui:+(process.env.UI||0),each:process.env.EACH})}
execFileSync('python3',[__dirname+'/ab.py',out+'.jpg',out+'-0.jpg',out+'-1.jpg']);console.log(await R.ev(`JSON.stringify([BDY.err,BDY.last,BDY.tch,BDY.hab])`))});
