const S='/tmp/v21/play/shots/';
const st=[{js:"(()=>{const s=SEATS[24];const ok=youSit(s,1);camS.tx=YOU.x;camS.tz=YOU.z;camS.yaw=YOU.yaw+Math.PI;return JSON.stringify({ok,you:[YOU.x,YOU.z],g:[G.x,G.z],mode:G.mode,act:G.act&&G.act.doing,cm:chatMode()})})()",wait:3000,snap:S+'rough-0.png'},
{js:"$('#say').value='i had a rough day';$('#chat').requestSubmit();'sent'",wait:1800,snap:S+'rough-1.png'},
{wait:1800,snap:S+'rough-2.png'},{js:"JSON.stringify({bub:bubble.textContent,cf:V21P.cf,body:V21P.body&&V21P.body.k,mode:G.mode,act:G.act&&G.act.doing,timer:+G.timer.toFixed(1)})"}];
for(let i=0;i<30;i++)st.push({wait:6000,js:"JSON.stringify({t:Math.round(performance.now()/1000),mode:G.mode,act:G.act&&G.act.doing,v21c:!!(G.act&&G.act.v21c),d:+Math.hypot(G.x-YOU.x,G.z-YOU.z).toFixed(1),timer:+G.timer.toFixed(1),bub:bubble.classList.contains('show')?bubble.textContent:''})",snap:S+'rough-w'+String(i).padStart(2,'0')+'.png'});
module.exports=st;
