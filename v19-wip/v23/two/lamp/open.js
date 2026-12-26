// ==== V23 LAMP C ==== The first picture, every time: the whole town from above, and down to the one place that is his. It never waits for anybody and nobody has to wait for it: any touch ends it.
{const M=LMP,LP=M.p,cl=(v,a,b)=>v<a?a:v>b?b:v,sm=x=>{x=cl(x,0,1);return x*x*x*(x*(6*x-15)+10)},ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},hy=Math.hypot,bad=M.bad;
 // three ways down. lamp dark: beside the lamp. By day or when it burns: at his own gate. Back within ten minutes: only a breath from above
 const TOP=[88.5,31.6,81.5,-22,-.4,22,50],TOP2=[86,30,79.5,-21.5,.2,23,50];
 const WAY=M.WAY={
  lamp:{you:[50.3,61.5],face:[LP[0],LP[1]-.6],yaw:1.62,K:[[0,...TOP],[2.0,...TOP2],[4.6,70,13.5,69,14,4,46,48],[6.6,56.6,3.0,61.2,46.6,2.15,61.75,46]]},
  gate:{you:[46.8,60.4],face:[40,53.5],yaw:.95,K:[[0,...TOP],[2.0,...TOP2],[4.6,67,13.5,71,16,4,45,48],[6.6,52.4,3.2,64.4,41.6,2.3,56.7,46]]},
  soon:{K:null}};
 const isSoon=()=>{const a=typeof awayMs==='number'?awayMs:0;return!isNew&&a>0&&a<6e5};
 const setting=()=>SET.open===1;
 const go=M.arrive=(k)=>{const W=WAY[k]||WAY.lamp;M.arr=1;M.ot=0;M.w0=0;M.kind=k;try{if(wdL.arm||wdL.on){if(wdL.on)wdLapseEnd(1);wdDisarm();wdL.lt=Date.now()}B41.glDone=1}catch(e){}/* the hours he missed play when he comes back to an open page; here the town itself comes first */
  if(camS.mode!=='walk')setCamMode('walk');if(IN.on||IN.ph!=='idle')try{inStart(null,'you',null,'out',{fade:false,keep:1})}catch(e){bad(e,'out')}
  const you=W.you||WAY[M.un?'lamp':'gate'].you,fc=W.face||WAY[M.un?'lamp':'gate'].face;YOU.x=you[0];YOU.z=you[1];YOU.yaw=Math.atan2(fc[0]-YOU.x,fc[1]-YOU.z);YOU.moving=0;M.yaw=W.yaw!=null?W.yaw:WAY[M.un?'lamp':'gate'].yaw;
  if(k==='soon'){const y=M.yaw,s=Math.sin(y),c=Math.cos(y);M.OK=[[0,YOU.x+s*15,13.5,YOU.z+c*15,YOU.x-s*8,2,YOU.z-c*8,48],[2.5,YOU.x+s*6.6,3.2,YOU.z+c*6.6,YOU.x-s*3,2.1,YOU.z-c*3,46]]}else M.OK=W.K;
  document.body.classList.add('krcine','lmpon');M.far1(1);if(BOOT.el)try{order()}catch(e){bad(e,'order')}M.look(M.OK[0].slice(1),'lmparr');GOV.poke(9e3,'open')};
 const done=M.arrEnd=cut=>{if(M.arr!==1)return;M.arr=2;INX.fade.style.visibility='';M.words('');document.body.classList.remove('krcine','lmpon');M.far1(0);try{__FAR.k=1}catch(e){}camS.yaw=CTL.h=M.yaw;CTL.p=camS.pitch=EYE.P||.2;camS.dist=5;camS.tx=YOU.x;camS.ty=1.4;camS.tz=YOU.z;try{EYE.h1=CTL.h}catch(e){}M.free('lmparr',cut?.42:.7);camS.tx=YOU.x;camS.tz=YOU.z;if(M.un&&!M.pause&&M.kind!=='gate')try{M.sx=M.sxt=M.wait_().sx}catch(e){bad(e,'wait')}if(M.kind==='gate')try{sfx('click',{x:40,z:58,g:.4})}catch(e){}};
 {const opt={capture:true,passive:true},f=()=>{if(M.arr===1&&BOOT.shown&&M.ot>(window.__fog&&__fog.n>3?1.4:.25))done(1)};addEventListener('pointerdown',f,opt);addEventListener('keydown',f,opt);addEventListener('wheel',f,opt)}
 // what stands in the first picture is built before the fog goes (roofs, the clock tower, the greenhouse), nearest first; what is behind it comes later. At most two and a half seconds
 const seen=id=>{const p=byId[String(id).split(':')[0]],o=M.OK&&M.OK[0];if(!p||!o)return 0;const x=p.x-o[1],z=p.z-o[3],d=hy(x,z),a=Math.abs(ctlN(Math.atan2(x,z)-Math.atan2(o[4]-o[1],o[6]-o[3])));return d<150&&a<.23+(p.w||8)*.6/d?1:0};
 const order=()=>{const L=FRO.L;if(!L||!L.length)return;BOOT.srt=1;const k=new Map(L.map((q,i)=>{const p=byId[String(q[0]).split(':')[0]];return[q,[1-seen(q[0]),p?hy(p.x-YOU.x,p.z-YOU.z):999,i]]}));L.sort((a,b)=>{const p=k.get(a),q=k.get(b);return p[0]-q[0]||p[1]-q[1]||p[2]-q[2]})};
 {const f=BOOT.show;let n=0,t0=0,t1=0,w=0;BOOT.show=function(){if(!BOOT.el||M.arr!==1)return f.apply(this,arguments);t1=t1||performance.now();if(performance.now()-t1<6000&&(IN.on||++n<4))return;/* never longer than six seconds, whatever happens */
  t0=t0||performance.now();let more=performance.now()-t0<2600&&FRO.L.some(q=>seen(q[0]));if(!more&&performance.now()-t0<4200)try{if(!YLD.job&&!YLD.g&&ylDress()&&ylDress()!==YLD.key)YLD.start();if(YLD.job){YLD.step(24);more=!!YLD.job}}catch(e){bad(e,'yl')}/* the garlands of December over his street */if(more){if(!w)w=BOOT.R.setTimeout.call(window,()=>{w=0;BOOT.show()},30);return}
  if(!M.ld){M.ld=1;try{LUM.draw(1)}catch(e){}}/* and the light on the ground is painted once, so it does not come up by itself */
  const c=camS,x=c.tx,z=c.tz;c.tx=YOU.x;c.tz=YOU.z;try{return f.apply(this,arguments)}finally{c.tx=x;c.tz=z}}}
 // his street has a little more warm light on the snow: from Mocha's gate, from his own windows and from the strings over the road (only in the painted light, no draw)
 try{for(const [x,z,r,i] of [[44.5,57.6,6.5,.34],[37,58.2,6,.26],[41.5,67.5,7,.32],[52.5,61.5,7,.22],[34,61.5,7,.22],[60,60.5,7,.2]])LUM.add({x,z,r,c:'#FFB566',i,k:()=>nightAmt})}catch(e){bad(e,'warm')}
 // is there a reason to leave the first picture to somebody else? His Christmas morning, a scene of Krampus, a night without power
 const other=()=>{try{if(ylWakeOk(Date.now()))return 1}catch(e){}return KR.on||wdO.on||wdOutAt(Date.now())?1:0};
 M.open=dt=>{if(M.arr>1)return;
  if(!M.arr){if(BOOT.on)return;if(other()||setting()){M.arr=3;M.s0=performance.now();if(setting()&&camS.mode!=='walk'){document.body.classList.add('lmpold');addEventListener('pointerdown',()=>document.body.classList.remove('lmpold'),{once:true,capture:true})}return}
   M.s1=M.s1||performance.now();if(M.busy()||SHEETS.m.size>0){if(performance.now()-M.s1>4e3)M.arr=3;return}
   go(isSoon()?'soon':M.un?'lamp':'gate');return}
  if(IN.on)try{inStart(null,'you',null,'out',{fade:false,keep:1})}catch(e){}
  INX.fade.style.visibility='hidden';/* (between the window and the town one saw plain orange light for a quarter of a second: a new game begins behind his own door) */if(!BOOT.shown){M.ot=0;M.look(M.OK[0].slice(1),'lmparr');return}
  if(!M.s0){M.s0=performance.now();try{M.glass()}catch(e){}if(M.kind!=='soon'){const d=new Date(),h=hourAt(Date.now());const md=(d.getMonth()+1)*100+d.getDate();M.words(md===1231?'New Year\'s Eve':md===1224?'Christmas Eve':md===101&&h>=5?'New Year\'s Day':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()]+' '+(h<5?'night':h<11.5?'morning':h<17?'afternoon':h<22?'evening':'night'),'RAIN CITY');try{const n=S.lmp?S.lmp[0]:0;if((!S.lmpf||Math.random()<.34)&&OTR.F.pass()){S.lmpf=1}}catch(e){}}}
  M.ot+=dt;const t=M.ot,K=M.OK,E=K[K.length-1][0];if(t>3.4&&!M.w0){M.w0=1;M.words('')}EYE.rest.idle=0;/* he is on his way to the lamp: while the lens is still high he gets there, so that he does not float into the first picture right behind your head */if(t>2.2&&M.un&&!M.mv_&&G.act&&G.act.fx==='lmpw'&&G.mode==='travel'&&G.act.at&&!G.biking&&!G.ride){M.mv_=1;const p=G.act.at,x=G.x-p[0],z=G.z-p[1],d=hy(x,z);if(d>1.6&&d<60){G.x=p[0]+x/d*.9;G.z=p[1]+z/d*.9;G.vx=G.vz=0;G.navFor=G.route=null}}try{__FAR.k=.95-.17*ss(2.8,4.6,t)}catch(e){}/* the lens comes nearer: the same things stay in the picture, no new ones join */if(camS.mode!=='walk'){done(1);return}
  if(t>=E+.05){done(0);return}M.look(M.along(K,t),'lmparr')};
 // ---- a new game by day: he comes out of his door and over to you, says who he is, and holds out a hand. No card
 /* (he stood exactly behind the newcomer's head at the very first "hi": he comes to the place beside him from which one sees his face) */const hat=()=>{let b=[45.7,58.1],bs=2.2;try{const y=M.arr>1||M.yaw==null?CTL.h:M.yaw;for(let i=0;i<24;i++)for(const r of [1.7,2.1]){const w=i*.2618,x=YOU.x+Math.sin(w)*r,z=YOU.z+Math.cos(w)*r;if(!youFree(x,z)||!walkable(x,z))continue;const v=M.rate(y,0,0,YOU,[x,z])+r*.1;if(v<bs){bs=v;b=[x,z]}}}catch(e){bad(e,'hat')}return b};
 const hcand=()=>({p:'home',at:hat(),doing:'saying hi to you',tags:['people'],need:{social:30},fx:'lmph',hw:9,face:{obj:visitor}});LOFX.lmph=()=>{S.xp+=2};
 {const f=localChoose;localChoose=function(at=Date.now()){try{if(isNew&&S.r16===0&&!(M.un&&!M.pause)&&Math.abs(at-Date.now())<6e4&&!asleepAt(hourAt(at),at)&&hy(G.x-40,G.z-50)<30)return{act:hcand()}}catch(e){bad(e,'hi')}let r=f.apply(this,arguments);/* he has an idea for the two of you: then he does not go exploring behind the trees alone (in a new game one time in four he did, six seconds after the first hello, and nobody was asked) */try{for(let i=0;i<9&&r&&r.explore&&Math.abs(at-Date.now())<6e4&&!isQuiet&&(M.ask||window.__FLW&&__FLW.wish&&!__FLW.wish.done&&hhD()<34);i++)r=f.apply(this,arguments)}catch(e){bad(e,'expl')}return r}}
 {const f=arrive;arrive=function(){const a=G.act,r=f.apply(this,arguments);try{if(a&&a.fx==='lmph'&&G.mode==='activity'){G.timer=5.5;if(S.r16===0){S.r16=1;save();say('hi! i\'m mocha. i just moved in, across from you',5);emote(mocha,'heart',1.6);M.ask=1;M.f0=performance.now()}}}catch(e){bad(e,'hi2')}return r}}
}
// ==== V23 LAMP C END ====
