// ==== V23 TOWN: small repairs of places that belong to nobody ====
// the ticket hut on the pier stood as a pale pane over half the picture while he was behind it: now one hardly sees it
{const p=FLX.L.find(p=>p.id==='booth');if(p)p.op=.03}
// the troll under the bridge was a black hill after dark: somebody leaves three lanterns for him every evening
{const L=[[117.5,-49.9],[117.2,-42.8],[118.3,-51.4]],on=()=>nightAmt;for(const [x,z] of L)LUM.add({x,z,r:7,c:'#FFAE5C',i:.56,pw:0,k:on});LUM.add({x:120.5,z:-46.5,r:7.5,c:'#FFA85A',i:.42,pw:0,k:on});let n=0;
 V21.tick.push(()=>{if(n||!LM.built)return;n=1;try{const g=K.part(()=>{K.seed(23);for(const [x,z] of L){const y=navFloor(x,z);K.box('#2B2A2E',x,y+.04,z,.30,.07,.30,{e:.01});K.box('#FFD893',x,y+.24,z,.20,.32,.20,{key:'win',e:.01});for(const a of [-1,1])for(const b of [-1,1])K.box('#2B2A2E',x+a*.12,y+.24,z+b*.12,.025,.34,.025,{e:0});K.cyl('#2B2A2E',x,y+.47,z,.20,.13,{r2:.05,n:6});K.cyl('#2B2A2E',x,y+.57,z,.035,.09,{n:5});glowPt(x,y+.28,z,'#FFB45E',1.7,.5,1,'troll')}},false);g.name='trollights';g.traverse(m=>{if(m.isMesh)m.castShadow=false});worldAdd(g)}catch(e){console.error('trollights',e)}})}
