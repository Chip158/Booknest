const fs=require('fs');let code=fs.readFileSync(__dirname+'/gumpaint.js','utf8');code=code.replace(/ \/\/ ---- /g,m=>" __t();// ---- ").replace(' return A}',' __t();return A}');
const {gumPaint}=new Function('__t',code+'\nreturn {gumPaint,GP}')((()=>{let a=process.hrtime.bigint(),n=0;return()=>{const b=process.hrtime.bigint();console.log(n++,(Number(b-a)/1e6).toFixed(0));a=b}})());
for(let k=0;k<2;k++){const g=gumPaint(2048);while(!g.next().done);console.log('--')}
