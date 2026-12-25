// node look.js DIR OUT date hour 'code' 'cam code list ;;' : pictures at places. cams: name|x,y,z,tx,ty,tz,fov
const {run}=require('./rig');const [dir,out,date,hour,code,...cams]=process.argv.slice(2);
run({dir,hour:+hour,date,w:+(process.env.W||390),h:+(process.env.H||560),dsf:+(process.env.DSF||1.5)},async R=>{
for(const c of code.split(';;'))if(c.trim())console.log(await R.ev(c));
for(const c of cams){const [n,k,s]=c.split('|');console.log(n,await R.ev(`${s?`stp(${s});`:''}FC=${k==="null"||k.includes("=>")?k:`()=>[${k}]`};settle(2)`));await R.p.addStyleTag({content:'body.noui>*:not(canvas){visibility:hidden!important}'});await R.p.evaluate(u=>document.body.classList.toggle('noui',!u),!!process.env.UI);await R.p.screenshot({path:out+'-'+n+'.png',timeout:100000})}
console.log(await R.ev(`JSON.stringify([BDY.err,BDY.last])`))});
