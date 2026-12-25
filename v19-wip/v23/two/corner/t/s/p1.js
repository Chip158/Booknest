// the night without power, evening 8+
await load({wx:'cloudy',SX:{lmp:[20,20270124],hc:{i:8,d:20829,s:1,c:2,a:1}},date:'2027-01-24',dsf:1.5,hour:19.2});await outdoors();
log(await ev("(()=>{WX_FORCED=null;const o=[];for(let d=20;d<28;d++){const k=dkey(new Date(2027,0,d,20)),q=wdOut(k);if(q)o.push([k,new Date(q.t0).toString().slice(0,21),new Date(q.t1).toString().slice(16,21)])}return JSON.stringify(o)})()"));
await corner();await put(47.2,60.4,2.4);await sec(1);await shot('');
await ev("(()=>{const q=wdOut(dkey(Date.now()))||{key:dkey(Date.now()),t0:Date.now(),t1:Date.now()+3e6};const o={key:q.key,t0:Date.now()-6e4,t1:Date.now()+3e6};wdOut=()=>o;wdOutAt=t=>t<o.t1?o:null;wdOutStart(o,0);return 1})()");await sec(3);await shot('');await sec(5);await shot('');await corner();await sec(18);await shot('');await put(52,58.6,1.9);await sec(1.5);await shot('');sheet('p1',5);log(await ev("JSON.stringify([wdO.on,hrOn(),G.act&&G.act.doing])"));await says();log(await st());
