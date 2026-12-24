const S='/tmp/v21/play/shots/';
const st=[{js:"(()=>{const s=SEATS[24];const ok=youSit(s,1);camS.tx=YOU.x;camS.tz=YOU.z;camS.yaw=YOU.yaw+Math.PI;return JSON.stringify({ok,g:[G.x,G.z],mode:G.mode,act:G.act&&G.act.doing,t:G.timer})})()",wait:1000},
{js:"(()=>{const N=300;let b=0;V21P.cf={t:Date.now(),k:'sit'};for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)b++}const u0=userBias;userBias=function(a){const v=u0.apply(this,arguments);return a&&a.v21c?Math.max(0,v-1.1):v};let c=0;for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)c++}userBias=u0;V21P.cf=null;return JSON.stringify({withNudge:b/N,careWithoutUserBiasTerm:c/N})})()"}];
// wait until he is about to choose, near you (staging the moment, not his choice)
for(let i=0;i<1;i++)st.push({js:"(window.__go||!(Math.hypot(G.x-YOU.x,G.z-YOU.z)<22&&(G.mode==="activity"||G.mode==="idle")))?'':(window.__go=1,$('#say').value='i had a rough day',$('#chat').requestSubmit(),'SENT '+JSON.stringify({mode:G.mode,act:G.act&&G.act.doing,t:G.timer}))",wait:1500,log:0});
st.push({js:"window.__go?'typed':'never typed'",snap:S+'rough-1.png'},{wait:1500,snap:S+'rough-2.png'},{js:"JSON.stringify({bub:bubble.textContent,cf:V21P.cf,mode:G.mode,act:G.act&&G.act.doing})"});
for(let i=0;i<16;i++)st.push({wait:5000,js:"JSON.stringify({mode:G.mode,act:G.act&&G.act.doing,v21c:!!(G.act&&G.act.v21c),d:+Math.hypot(G.x-YOU.x,G.z-YOU.z).toFixed(1),timer:+G.timer.toFixed(1),bub:bubble.classList.contains('show')?bubble.textContent:''})",snap:S+'rough-w'+String(i).padStart(2,'0')+'.png'});
module.exports=st;
