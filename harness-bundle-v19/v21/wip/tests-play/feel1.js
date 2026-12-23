const S='/tmp/v21/play/shots/';
const st=[{js:"(()=>{const b=SEATS.near(G.x,G.z,40,true);if(!b)return 'no seat';const ok=youSit(b.s,b.i);camS.tx=YOU.x;camS.tz=YOU.z;return JSON.stringify({ok,seat:[b.s.x,b.s.z,b.s.p],g:[G.x,G.z],mode:G.mode,act:G.act&&G.act.doing,d:Math.hypot(G.x-YOU.x,G.z-YOU.z)})})()",wait:2500},
{js:"(()=>{const N=300;let a=0,b=0;const cf=V21P.cf;V21P.cf=null;for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)a++}V21P.cf={t:Date.now(),k:'sit'};for(let i=0;i<N;i++){const r=localChoose(Date.now());if(r.act&&r.act.v21c)b++}V21P.cf=cf;return JSON.stringify({without:a/N,with:b/N})})()"},
{js:"chatMode()"},
{js:"$('#say').value='i had a rough day';$('#chat').requestSubmit();'sent'",wait:1600,snap:S+'rough-1.png'},
{wait:1500,snap:S+'rough-2.png'},{js:"JSON.stringify({bub:bubble.textContent,cf:V21P.cf,body:V21P.body&&V21P.body.k,mode:G.mode,act:G.act&&G.act.doing,timer:G.timer})"}];
for(let i=0;i<14;i++)st.push({wait:10000,js:"JSON.stringify({t:Math.round(performance.now()/1000),mode:G.mode,act:G.act&&G.act.doing,v21c:!!(G.act&&G.act.v21c),d:+Math.hypot(G.x-YOU.x,G.z-YOU.z).toFixed(1),timer:+G.timer.toFixed(1)})",snap:S+'rough-w'+i+'.png'});
module.exports=st;
