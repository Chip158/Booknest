const S='/tmp/v21/play/shots/';
const st=[{js:"JSON.stringify({g:[G.x,G.z],mode:G.mode,act:G.act&&G.act.doing,IN:IN.on,pid:IN.pid,you:[YOU.x,YOU.z]})"},
{js:"(()=>{const L=SEATS.filter(s=>s.p==='home').map(s=>[s.id,s.x.toFixed(1),s.z.toFixed(1),s.cap,s.tag,s.occ.join('|')]);return JSON.stringify(L)})()"},
{js:"(()=>{const N=300;let a=0,b=0;const sv=YOU.seat;const s=SEATS.find(q=>q.cap>=2&&!q.occ[0]&&!q.occ[1]&&Math.hypot(q.x-G.x,q.z-G.z)<25&&q.tag!=='deck');if(!s)return 'no';const q=seatSlot(s,0);YOU.seat={s,i:0,x:q.x,z:q.z};const cf=V21P.cf;V21P.cf=null;for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)a++}V21P.cf={t:Date.now(),k:'sit'};const W={};for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)b++;else if(r.act){const k=r.act.doing;W[k]=(W[k]||0)+1}}V21P.cf=cf;YOU.seat=sv;return JSON.stringify({without:a/N,with:b/N,top:Object.entries(W).sort((x,y)=>y[1]-x[1]).slice(0,4)})})()"}];
module.exports=st;
