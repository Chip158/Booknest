const S='/tmp/v21/play/shots/';
const st=[{js:"(()=>{putItem('pie',0);putItem('ccj',0);S.gifts.d.mocha='';return 'items'})()"}];
for(let i=0;i<200;i++)st.push({js:"(()=>{if(G.mode==='trip'||G.sleep||G.mode!=='activity'||G.timer<25||Math.hypot(G.x-40,G.z-44)>12)return '';return 'DONE home '+JSON.stringify({act:G.act.doing,g:[G.x,G.z]})})()",wait:1500,log:0,skipIfDone:1});
st.push({js:"(()=>{fmGoPlace(byId.home,'quiet');const d=inDoorOf('home');inStart('home','you',d,'in');return 'in'})()",wait:6000},
{js:"(()=>{YOU.x=G.x+Math.sin(G.yaw)*2.2;YOU.z=G.z+Math.cos(G.yaw)*2.2;YOU.yaw=Math.atan2(G.x-YOU.x,G.z-YOU.z);camS.tx=YOU.x;camS.tz=YOU.z;return JSON.stringify({IN:IN.on,pid:IN.pid,see:IN.see('mocha'),d:Math.hypot(G.x-YOU.x,G.z-YOU.z)})})()",wait:2500},
{js:"(()=>{talkOpen('mocha');return JSON.stringify({open:TK.open,id:TK.id})})()",wait:2500,snap:S+'give-0.png'},
{js:"(()=>{const r=giveTo('mocha','pie',0);if(r.ok)tkSay(r.say);return JSON.stringify(r)})()",wait:500,snap:S+'give-1.png'},
{wait:1100,snap:S+'give-2.png'},{wait:1400,snap:S+'give-3.png'},{wait:1500,snap:S+'give-4.png'},{wait:1300,snap:S+'give-5.png'},{wait:1200,snap:S+'give-6.png',js:"JSON.stringify({held:!!P21G.g,t:P21G.t,eat:P21G.eat,r:P21G.r,mine:S.mine.slice(-1)})"});
module.exports=st;
