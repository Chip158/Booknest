// ==== V22 ALIVE, start (sample): built in small steps once the town runs; one person at most every other frame
(()=>{const PX=window.__PX,Q=[];PX.later=f=>Q.push(f);let g=PX.build(),n=0,t0=performance.now();const ms=PX.bms=[];
 const xmDay=()=>{const d=new Date();return d.getMonth()===11&&d.getDate()<=26},eve=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return d.getMonth()===11&&d.getDate()===24&&h>=16&&h<22.75};
 {const a0=WX.at;WX.at=function(t){const d=new Date(t==null?Date.now():t);return d.getMonth()===11&&d.getDate()===24&&d.getHours()>=16?'snow':a0.apply(this,arguments)}}// it always snows on Christmas Eve
 const st=()=>{if(performance.now()-t0<1500||(++n&1))return;const a=performance.now();if(g){if(g.next().done){g=null;Q.push(()=>PX.partTram(),()=>{if(xmDay()&&PX.partXmas)PX.partXmas()},()=>{if(PX.X&&eve())PX.X.start()})}}else if(Q.length)Q.shift()();else{V21.tick.splice(V21.tick.indexOf(st),1);PX.done=performance.now()-t0}ms.push(+(performance.now()-a).toFixed(1))};V21.tick.push(st);
 let wk=0;V21.night.push(()=>{if(!PX.X||!PX.X.on)return;const d=new Date();if(!eve())return;const m=d.getMinutes();if(m%30<2&&wk!==d.getHours()*60+(m-m%30)&&Math.abs((PX.foc||[0,99])[1])<30){wk=d.getHours()*60+(m-m%30);PX.X.walk(-40)}});
})();
