const S='/tmp/v21/play/shots/';const P=process.env.PFX||'rough';
const st=[];
const poll=`(()=>{const W=window;const d=Math.hypot(G.x-YOU.x,G.z-YOU.z);if(!W.__go){W.__k=(W.__k||0)+1;
 if((!YOU.seat||d>18)&&W.__k%6===1&&!IN.on&&G.mode!=='trip'){try{if(YOU.seat)youStand()}catch(e){}const b=SEATS.near(G.x,G.z,20,true);if(b&&b.s.cap>=2&&!/deck|chair|dropin/.test(b.s.tag||'')&&!inBuilding(byId[b.s.p]||{},b.s.x,b.s.z)){youSit(b.s,b.i);camS.tx=YOU.x;camS.tz=YOU.z;return 'sat '+b.s.id+' '+b.s.p}return 'SNAPX no bench near him '+G.mode+' '+(G.act&&G.act.doing)}
 if(W.__k%10===0)console.log('poll',d,G.mode,G.act&&G.act.doing,!!YOU.seat,IN.on);if(!(YOU.seat&&G.mode==='activity'&&!G.sleep&&!/nap|sleep|bath/.test(G.act&&G.act.doing||'')&&d<16&&mocha.visible))return '';W.__go=1;W.__n=0;$('#say').value='i had a rough day';$('#chat').requestSubmit();return 'SNAP typed '+JSON.stringify({act:G.act&&G.act.doing,t:+G.timer.toFixed(1),d:+d.toFixed(1)})}
 if(W.__n++<26)return 'SNAP '+JSON.stringify({mode:G.mode,act:G.act&&G.act.doing,v21c:!!(G.act&&G.act.v21c),d:+d.toFixed(1),t:+G.timer.toFixed(1),bub:bubble.classList.contains('show')?bubble.textContent:'',body:V21P.body&&V21P.body.k});return ''})()`;
for(let i=0;i<240;i++)st.push({js:poll,wait:1500,log:0,snapIf:S+P+'-#.png'});
module.exports=st;
