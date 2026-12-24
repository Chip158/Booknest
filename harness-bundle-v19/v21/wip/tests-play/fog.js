const S='/tmp/v21/play/shots/';
const st=[{js:"WEATHER.kind='rain';WEATHER.t=1e7;setCamMode('follow');'x'",wait:3000}];
for(let i=0;i<200;i++)st.push({js:"(window.__f||!(IN.on&&IN.pid==='home'&&!G.sleep&&wdF.k>0))?'':(window.__f=1,'DONE fog starts '+JSON.stringify({act:G.act&&G.act.doing,k:wdF.k}))",wait:1000,log:0,skipIfDone:1});
st.push({js:"JSON.stringify({f:window.__f,IN:IN.on,pid:IN.pid,sleep:G.sleep,glass:SET.glass,arm:wdL.arm,own:CAM.cur&&CAM.cur.owner,want:wdFWant(),k:wdF.k})",wait:4000,snap:S+'fog-1.png'},
{js:"JSON.stringify({k:+wdF.k.toFixed(2),fog:V21P.fog})",wait:5000,snap:S+'fog-2.png'},
{js:"(()=>{let n=0,m=0;for(let y=0;y<innerHeight;y+=12)for(let x=0;x<innerWidth;x+=12){m++;if(wdFAt(x,y)>.3)n++}return JSON.stringify({k:+wdF.k.toFixed(2),cover:+(n/m).toFixed(3),end:V21P.fog.end?Math.round((V21P.fog.end-Date.now())/1000):0,ft:S.p21.ft})})()",wait:2500,snap:S+'fog-3.png'},
{js:"JSON.stringify({k:+wdF.k.toFixed(2)})",wait:6000},{js:"(()=>{let n=0,m=0;for(let y=0;y<innerHeight;y+=12)for(let x=0;x<innerWidth;x+=12){m++;if(wdFAt(x,y)>.3)n++}return 'FULL '+JSON.stringify({k:+wdF.k.toFixed(2),cover:+(n/m).toFixed(3),end:V21P.fog.end?Math.round((V21P.fog.end-Date.now())/1000):0})})()",snap:S+'fog-3b.png'},{js:"'wipe'",wipe:1,wy:430,wait:1200,snap:S+'fog-4.png'},
{js:"JSON.stringify({k:+wdF.k.toFixed(2),fog:V21P.fog,want:wdFWant()})",wait:4000,snap:S+'fog-5.png'},
{js:"JSON.stringify({k:+wdF.k.toFixed(2),want:wdFWant(),fd:S.p21.fd})"});
module.exports=st;
