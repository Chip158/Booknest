// node scenes.js DIR OUT : every scene of the others once: does anybody wave, scratch or lean in the middle of it?
const {run}=require('./rig');const fs=require('fs');const [dir,out]=process.argv.slice(2);
run({dir,hour:+(process.env.HR||17.5),date:process.env.DT||'2026-12-28',w:300,h:430,dsf:1},async R=>{
console.log(await R.ev(`WEATHER.kind='snow';WEATHER.t=9999;try{KR.metNow&&KR.metNow()}catch(e){};YOU.x=43.2;YOU.z=61.6;YOU.yaw=0;stp(400);window.ZH=n=>{const h0=JSON.stringify(BDY.hab),a0=visitor.userData.al,s=new Set(),c=new Set();for(let i=0;i<n;i+=30){stp(30);if(a0&&(a0.hb||a0.tp))s.add((a0.hb||'')+'/'+(a0.tp?a0.tp.pl.k:''));for(const k of BDY.quiet)if(document.body.classList.contains(k))c.add(k);for(const b of BDY.L)if(!b.u.you&&T-b.t<.3&&/hello|stretch/.test(b.hb))s.add('other:'+b.hb)}return [...c].join(',')+' => he: '+([...s].join(' ')||'still')+' sc '+BDY.W.sc};1`));
for(const c of fs.readFileSync(process.argv[4]||__dirname+'/scenes.txt','utf8').split('\n----\n'))console.log(await R.ev(c));
console.log(await R.ev('BDY.err+BDY.last'))});
