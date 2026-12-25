// q.js : answers the questions in QF (one expression per line)
const fs=require('fs');module.exports=async({ev,p})=>{await p.waitForTimeout(1500);for(const l of fs.readFileSync(process.env.QF,'utf8').split('\n'))if(l.trim())console.log('> '+l.slice(0,60)+'\n  '+await ev(l))};
