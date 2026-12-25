// ==== the crowd, start: built in small steps once the town runs. While he walks one step every other picture, while he stands one in each; none is longer than 8 ms ====
(()=>{const PX=window.__PX,Q=[];PX.later=f=>Q.push(f);let g=PX.build(),n=0,t0=performance.now();const ms=PX.bms=[];
 const xmDay=()=>{const d=new Date();return d.getMonth()===11&&d.getDate()<=26},eve=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return d.getMonth()===11&&d.getDate()===24&&h>=16&&h<22.75};
 const run=f=>{const r=f();if(r&&typeof r.next==='function')g=r};// a part may be a function or a generator that yields between its pieces
 const st=()=>{if(performance.now()-t0<1500||(++n&1)&&YOU.moving>.08)return;const a=performance.now();if(g){if(g.next().done)g=null}else if(Q.length)run(Q.shift());else{V21.tick.splice(V21.tick.indexOf(st),1);PX.done=performance.now()-t0+1}ms.push(+(performance.now()-a).toFixed(1))};PX.rush=()=>{t0-=2e3;for(let i=0;i<900&&!PX.done;i++){n=1;st()}return PX.done};// rush: all of it at once (tests)
 Q.push(()=>PX.partTram&&PX.partTram(),()=>{if(xmDay()&&PX.partXmas)return PX.partXmas()},()=>{if(PX.X&&PX.X.start&&eve())return PX.X.start()});V21.tick.push(st);
 let wk=0;V21.night.push(()=>{if(!PX.X||!PX.X.on||!PX.X.walk)return;const d=new Date();if(!eve())return;const m=d.getMinutes();if(m%30<2&&wk!==d.getHours()*60+(m-m%30)&&Math.abs((PX.foc||[0,99])[1])<30){wk=d.getHours()*60+(m-m%30);PX.X.walk(-40)}});
})();
