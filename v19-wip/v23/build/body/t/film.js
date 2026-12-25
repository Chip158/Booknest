// node film.js DIR OUT date hour N K 'code;;code' 'cam' [cols] [ui] : a strip of N pictures, one every K steps
const {run}=require('./rig');const [dir,out,date,hour,N,K,code,cam,cols,ui]=process.argv.slice(2);
run({dir,hour:+hour,date,w:+(process.env.W||390),h:+(process.env.H||560),dsf:+(process.env.DSF||1.5)},async R=>{
for(const c of code.split(';;'))if(c.trim())console.log(await R.ev(c));
await R.film(out,`FC=${cam==='null'||cam.includes('=>')?cam:`()=>[${cam}]`};1`,{n:+N,k:+K,cw:+(process.env.CW||195),ch:+(process.env.CH||280),cols:+(cols||N),ui:+ui||0});
if(process.env.END)for(const c of process.env.END.split(';;'))console.log(await R.ev(c));
console.log(await R.ev(`JSON.stringify([BDY.err,BDY.last,MFI.err,BDY.tch,BDY.hab])`))});
