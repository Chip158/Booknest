// inside the page: window.__drive(route,fps,o) plays the game as if the owner held the stick along the route, frame by frame, without waiting for the screen. Returns the processor time of every frame.
exports.src=`(()=>{const now0=performance.now.bind(performance);let V=0,off=0;performance.now=()=>V?V+(now0()-off):now0();
window.__stg=0;window.__ST={};const run0=GOV.run;GOV.run=function(n,f,a,b,c,d){if(!window.__stg)return run0(n,f,a,b,c,d);const t=now0();run0(n,f,a,b,c,d);const e=now0()-t,S=window.__ST;const q=S[n]||(S[n]=[]);q.push(e)};
window.__drive=(R,fps,o)=>{o=o||{};cancelAnimationFrame(GOV.rq);const RAF=window.requestAnimationFrame;window.requestAnimationFrame=f=>0;const out=[],big=[],ABT=[[],[]];let i=1,n=0;const dt=1000/fps;V=now0();off=now0();
 const p0=R[0];YOU.x=p0[0];YOU.z=p0[1];__mocha.you(p0[0],p0[1]);let t=V;let lx=YOU.x,lz=YOU.z,st=0,jumps=0;STICK.id=o.stick===0?null:77;ADAPT.from=1e12;
 try{while(i<R.length&&n<(o.max||6000)){const w=R[i],dx=w[0]-YOU.x,dz=w[1]-YOU.z,d=Math.hypot(dx,dz);if(d<1.6){i++;continue}
   if(o.stick!==0){const want=Math.atan2(-dx,-dz);let e=want-camS.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));camS.yaw+=e*Math.min(1,.12*30/fps);{const ux=dx/d,uz=dz/d,cy=Math.cos(camS.yaw),sy=Math.sin(camS.yaw);JOY.x=cy*ux-sy*uz;JOY.y=sy*ux+cy*uz}STICK.run=!!o.run;lastInput=Date.now()}
   n++;t+=dt;V=t;off=now0();const G=o.ab?Math.floor(n/8)&1:0;if(o.ab&&n%8===0)o.ab(G);const a=now0();last=t-dt;frame(t);const e=now0()-a;out.push(e);if(o.ab&&n%8>1)(ABT[G]).push(e);if(e>(o.big||16))big.push([n,+e.toFixed(1),+YOU.x.toFixed(0),+YOU.z.toFixed(0)]);
   if(o.stick===0){if(n>=(o.n||300))break;continue}
   if(n%30===0){if(Math.hypot(YOU.x-lx,YOU.z-lz)<.8&&++st>1){jumps++;st=0;const k=Math.min(1,4/d);__mocha.you(YOU.x+dx*k,YOU.z+dz*k);YOU.x+=dx*k;YOU.z+=dz*k}else if(Math.hypot(YOU.x-lx,YOU.z-lz)>=.8)st=0;lx=YOU.x;lz=YOU.z}}}
 finally{JOY.x=JOY.y=0;STICK.id=null;V=0;window.requestAnimationFrame=RAF;GOV.kick()}
 const s=out.slice().sort((x,y)=>x-y),q=f=>+s[Math.min(s.length-1,Math.floor(s.length*f))].toFixed(2);
 return JSON.stringify({frames:n,jumps,med:q(.5),p90:q(.9),p95:q(.95),p99:q(.99),max:+s[s.length-1].toFixed(1),mean:+(s.reduce((x,y)=>x+y,0)/s.length).toFixed(2),ab:o.ab?ABT.map(a=>{a.sort((x,y)=>x-y);return{n:a.length,med:+a[a.length>>1].toFixed(2),low:+a[Math.floor(a.length*.2)].toFixed(2),p90:+a[Math.floor(a.length*.9)].toFixed(2),mean:+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2)}}):0,big:big.slice(0,40)})};return 1})()`;
exports.ROUTE=[[70,3.5],[40,3.5],[10,3.5],[-20,3.6],[-43.5,3.6],[-43.5,20],[-36,40],[-10,56],[20,56],[40,56],[60,56],[60,30],[60,3.5],[95,3.5]];
