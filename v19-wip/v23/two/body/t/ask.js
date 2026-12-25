// node ask.js DIR date hour file : runs the pieces (separated by a line ----) and prints
const {run}=require('./rig');const fs=require('fs');const [dir,date,hour,file]=process.argv.slice(2);
run({dir,hour:+hour,date,w:300,h:400,dsf:1,wait:+(process.env.WAIT||2500)},async R=>{for(const c of fs.readFileSync(file,'utf8').split('\n----\n'))console.log(await R.ev(c))});
