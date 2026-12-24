// how often and how soon he comes, in fast time (updateMocha stepped at 20/s, the clock moved along). node care.js N -> steps for q.py
const N=+process.argv[2]||20;
const js=`(async()=>{const D=Date.now.bind(Date);let off=window.__off||0;Date.now=()=>D()+off;const adv=(s,f)=>{const n=Math.round(s/.05);for(let i=0;i<n;i++){off+=50;T+=.05;updateMocha(.05,T);if(f&&f())return(i+1)*.05}return-1};
 const S0=S.needs;const out={};const log=[];
 for(const kind of ['seat','stand','seatNoWords']){let came=0,first=0,n=0,at=[],firstTry=0,other=[],late=0,durs=[];
  for(let k=0;k<${N};k++){YOU.seat&&youStand();V21P.cf=null;V21P.hush=0;BJ.t=0;
   // go to him while he is doing something outdoors, awake
   off=0;G.sleep=false;G.ride=null;for(const n in S.needs)S.needs[n]=45+Math.random()*50;const OA=window.__oa||(window.__oa=ACTS.filter(a=>!a.fx&&!a.npc&&byId[a.p]&&!byId[a.p].solid&&known(byId[a.p])&&!/home|needle|lighthouse|train|ferry|station/.test(a.p)));const pk=OA[Math.floor(Math.random()*OA.length)];
   G.act=null;G.mode='idle';G.timer=99;const sp=spotWorld(pk.p,pk.s);G.x=sp.x+1;G.z=sp.z+1;startAct(pk);let ok=adv(60,()=>G.mode==='activity')>0;if(ok){if(k%2)G.timer=Math.min(G.timer,Math.random()*G.timer);const pl=placeOf(G.x,G.z);if(pl&&inBuilding(pl,G.x,G.z))ok=0}
   if(!ok){other.push('skip');continue}
   if(kind!=='stand'){const b=SEATS.filter(s=>s.cap>=2&&!s.occ[0]&&!s.occ[1]&&!(s.y0>3)&&!/deck|chair|patio/.test(s.tag||'')&&Math.hypot(s.x-G.x,s.z-G.z)<30).sort((a,b)=>Math.hypot(a.x-G.x,a.z-G.z)-Math.hypot(b.x-G.x,b.z-G.z))[0];if(!b){other.push('nobench');continue}camS.mode='walk';youSit(b,0)}
   else{const a=Math.random()*6.3;YOU.x=G.x+Math.sin(a)*4;YOU.z=G.z+Math.cos(a)*4}
   n++;const act0=G.act&&G.act.doing,t0=G.timer,tm=G.timer,tgt=JSON.stringify(G.target),md=G.mode;
   if(kind!=='seatNoWords'){localReply('i had a rough day');if(G.timer!==tm||G.mode!==md||JSON.stringify(G.target)!==tgt||(G.act&&G.act.doing)!==act0)log.push('PLAN TOUCHED')}
   let nc=0,last=G.act;const t=adv(360,()=>{if(G.act!==last&&G.act){last=G.act;nc++;if(nc===1&&G.act.v21c)firstTry++}return G.act&&(G.act.v21c||G.act.fx==='benchjoin')&&G.mode==='activity'});if(t>0){came++;at.push(Math.round(t));}else other.push((G.act&&G.act.doing)||'idle');
   if(t>0){const s=adv(200,()=>!(G.act&&(G.act.v21c||G.act.fx==='benchjoin')));durs.push(Math.round(s))}
   await new Promise(r=>setTimeout(r,0))}
  at.sort((a,b)=>a-b);out[kind]={trials:n,came,pct:Math.round(came/n*100),firstChoice:firstTry,median:at[at.length>>1],p80:at[Math.floor(at.length*.8)],in60:at.filter(x=>x<=60).length,in120:at.filter(x=>x<=120).length,stays:durs.slice(0,8),else:other.slice(0,8)}}
 window.__off=off;Date.now=()=>D()+off;return JSON.stringify(out)+' '+log.join()})()`;
require('fs').writeFileSync(__dirname+'/_care.json',JSON.stringify([{js},{errs:1}]));
