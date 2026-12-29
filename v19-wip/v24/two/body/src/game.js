// what the layer knows of the town (read only; 5 times a second)
BDY.T=()=>T;BDY.feed=(W,t)=>{const h=hourAt(Date.now()),k=WEATHER.kind;W.out=IN.on?0:1;W.cold=SEASON_KEY==='winter'||k==='snow'?1:0;W.wet=WEATHER.wet>.2&&/rain|drizzle|snow/.test(k)?1:0;W.late=h>=21||h<6?1:0;const v=visitor;W.you=v&&v.visible&&camS.mode==='walk'?[YOU.x,v.position.y+1.7,YOU.z]:null;W.moc=mocha.visible&&G.mode!=='trip'?[mocha.position.x,mocha.position.y+.9*(mocha.scale.y||1),mocha.position.z]:null;const c=camera.position;W.cam=[c.x,c.y,c.z];for(const al of BDY.L){const n=TN[al.g.userData.castId];al.inr=n&&n.inP?1:0}/* who works behind a shop window does not freeze */
  {const o=F2W.who;if(o&&o!==BDY.bw&&T<F2W.whoT)try{BDY.bump(o,YOU.x,YOU.z)}catch(e){}BDY.bw=o}
  // the tram comes: heads go with it
  const tr=BDY.tr||(BDY.tr=scene.getObjectByName('tram')||0);if(tr&&tr.visible!==false&&!IN.on){const x=tr.position.x,m=Math.abs(x-(BDY.tx||x));BDY.tx=x;if(m>.15&&m<6){if(W.hey&&W.hey.tr){W.hey[0]=x;W.hey[3]=t+.6}else if(t>(BDY.tn||0)){BDY.hey(x,1.7,0,.6,13);W.hey.tr=1;BDY.tn=t+9}}else if(W.hey&&W.hey.tr)W.hey.tr=0}};
{const hh=()=>{try{return HH.w>.02||HH.on&&HH.late}catch(e){return 0}},hg=()=>{try{return HG.w>.02}catch(e){return 0}};
// the walker keeps still while something of the town has him: a gesture, a talk, a hand to hold, the ice, the rod
const CALM=/^(seat|room|firepit|sitwhile|rainseat|hang|sea|crowd|tramw?)$/;/* cameras under which nothing has him: in a room, on a bench, by the fire */
BDY.hush=(u,g)=>u.you?!!(Y18.g||TK.open||hh()||hg()||SK.on||YOU.moving>.05||CAM.cur&&!CALM.test(CAM.cur.owner)):TK.open&&TK.c&&TK.c.obj===g;
BDY.busy=(q,i)=>q===visitor.userData.wk&&(hg()||hh()&&i===HH.arm);BDY.still=u=>u.you?(hg()?1:hh()?1:SK.on?1:0):0}
// in a talk the neighbour speaks as long as his line is, not as long as the letters run; and what the player answers, his guy says
{let full='',me='',tN=0,tY=0,q=0;BDY.says=(u,g)=>{if(!TK.open)return false;if(T>q||T<q-1){q=T+.15;const f=TK.full||'',y=($('#tkYou')||{}).textContent||'';if(f!==full){full=f;tN=T+Math.min(5.5,.4+f.length*.052)}if(y!==me){me=y;if(y)tY=T+Math.min(2.4,.5+y.length*.05)}}return u.you?T<tY:TK.c&&TK.c.obj===g?T<tN&&T>tY-.2:false}}

// the glow of his own lantern lay over half his jacket and bleached it: outdoors it is a third weaker (indoors it was turned down long ago)
{const f=chibiAnim;chibiAnim=function(g){if(g===visitor)try{const l=g.userData.lglow;if(l&&l.visible&&!IN.on&&BDY.on)l.material.opacity*=.44}catch(e){}return f.apply(this,arguments)}}
