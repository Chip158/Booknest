const {run}=require('./eng');const S='/tmp/claude-0/s/506499491324/scratchpad/v23/build/sound/w/';
const crowd=n=>({on:1,ready:1,P:Array.from({length:n},(_,i)=>({on:1,x:Math.cos(i*2.4)*(4+i*.9),z:Math.sin(i*2.4)*(3+i*.3)})),TR:{out:1,x:-40,v:0}});
const SC={street_day:{date:'2026-12-28',hour:'13:00',px:crowd(22)},street_eve:{date:'2026-12-24',hour:'19:30',night:1,wx:'snow',px:crowd(30),hol:'winter'},rain:{date:'2027-01-12',hour:'16:10',wx:'rain',px:crowd(12)},empty_night:{date:'2027-01-12',hour:'23:30',night:1,px:crowd(0)},tram:{date:'2026-12-28',hour:'13:00',px:Object.assign(crowd(4),{TR:{out:0,x:-34,v:5.2}}),each:(E,P,t,dt)=>{const q=P.window.__PX.TR;q.x+=5.2*dt}},
 long:{date:'2026-12-28',hour:'13:00',px:crowd(0)},
 sea:{date:'2026-07-20',hour:'15:00',wx:'clear',at:[-62,-20],px:crowd(0)},
 pond:{date:'2026-04-20',hour:'22:00',wx:'clear',night:1,at:[96,24],px:crowd(0)},
 hum:{date:'2026-12-28',hour:'13:00',px:crowd(3),g:[3,2],each:(E,P,t,dt)=>{const q=E.MUS.P[0];if(q)q.s2v=2;P.G.talk=0}},
 shop:{date:'2026-12-28',hour:'13:00',px:crowd(12),byId:{cafe:{id:'cafe',x:4,z:7}}}};
module.exports=SC;if(require.main===module)(async()=>{const [names,secs,which]=process.argv.slice(2);for(const n of names.split(','))for(const w of which.split(',')){try{await run(Object.assign({secs:+secs,out:S+'snd/n'+w+'/'+n,block:w==='new'?S+'../sound.js':w==='start'?S+'../../../start/sound/sound.js':null},SC[n]))}catch(e){console.log(n,w,'FAIL',(e.stack||e).toString().slice(0,900))}}process.exit(0)})();
