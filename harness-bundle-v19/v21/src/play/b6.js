// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.7 RIDE WITH HIM. Wheel (one turn, a stop of the camera at the top for a photo), Needle (eight seconds up, then round the deck; his house pointed out),
// Ferry (stand at the rail for one crossing, there and back). Only you ride: the camera and your walker; the machines turn as they always do.
// He comes along if he wants: "wanna come?" sets the existing wish (hangAsk) and the userBias term 'v21ride' leans his own wheel/needle/ferry acts; a no has a counter-offer.
const P21R={on:null,v:new THREE.Vector3(),w:new THREE.Vector3(),l:new THREE.Vector3(),n:new THREE.Vector3(1,0,0),el:null,sk:'',wait:0,nr:12,dk:6};
function p21Low(){const w=byId.wheel;let bi=0,by=1e9;w.gond.forEach((g,i)=>{g.getWorldPosition(P21R.v);if(P21R.v.y<by){by=P21R.v.y;bi=i}});w.gond[bi].getWorldPosition(P21R.w);return{i:bi,x:P21R.w.x,y:P21R.w.y,z:P21R.w.z}}
function p21RideAsk(k){const d=Math.hypot(G.x-YOU.x,G.z-YOU.z);if(!(mocha.visible&&G.mode!=='trip'&&!G.sleep&&d<22))return;const pl={wheel:'the wheel',needle:'the Needle',ferry:'the ferry'}[k];
  p21Card(`“wanna come?”`,`you ask Mocha about ${pl}`);S.mem.hangAsk={t:Date.now()};V21P.rideAsk={k,t:Date.now()};
  const tired=S.needs&&S.needs.energy<30,busy=G.mode==='activity'&&G.act&&/sleep|shift|job|mail|writeback|trip/.test(G.act.fx||''),scared=k==='wheel'&&(S.interests&&S.interests.heights<-2);
  setTimeout(()=>{p21Body(tired||busy||scared?'sigh':'hop',{turn:2.5,dur:2.5});if(tired||busy||scared)say(p21Pick(tired?[`i'm a bit sleepy for ${pl}. wave to me from up there? then cocoa after`,`not today, i'm so tired. but i'll watch you from here! bench after?`]:busy?[`i'm in the middle of something! go, go, tell me everything after`,`ooh, next time? i'll wave. save me a story`]:[`my sheet gets wobbly up high. i'll wave from down here! ferry next time?`]),4);
   else say(p21Pick([`ooh! save me a spot, i'll float over if i can 👻`,`yes!! well, maybe! go ahead, i'll catch up`,`${pl}? okay! if i can get there in time`]),3.8)},900)}
ubAdd('v21ride',(a,c)=>{const q=V21P.rideAsk,at=(c&&c.at)||Date.now();if(!q||!a||at-q.t<0||at-q.t>3e5)return 0;return(q.k==='wheel'&&a.fx==='ride')||(q.k==='ferry'&&a.fx==='ferry')||(q.k==='needle'&&a.p==='needle')?.7:0});
function p21RideStart(k){if(P21R.on||IN.on)return;if(V21P.arv)p21ArvEnd(true);const R=P21R.on={k,t:0,top:0,shot:0,pt:0,a:0,pn:performance.now()};P21R.wait=0;try{if(YOU.seat)youStand()}catch(e){}
  if(k==='wheel'){const q=p21Low(),w=byId.wheel;R.gi=q.i;R.a0=w.wheel.rotation.x;w.wheel.updateWorldMatrix(true,false);P21R.n.set(1,0,0).transformDirection(w.wheel.matrixWorld);P21R.n.y=0;P21R.n.normalize();R.side=Math.abs(P21R.n.x)<.4?1.8:0;if(R.side?P21R.n.z<0:P21R.n.x<0)P21R.n.negate();R.lk=0}
  p21RideAsk(k);p21RideBtn(k);try{sfx(k==='wheel'?'creakG':k==='needle'?'elevator':'ferry',{x:YOU.x,z:YOU.z,g:.6})}catch(e){}try{tapStop()}catch(e){}JOY.x=JOY.y=0;return R}
function p21RideEnd(why){const R=P21R.on;if(!R)return;P21R.on=null;p21RideBtn('');try{visitor.visible=camS.mode==='walk';YOU.moving=0;CTL.h=camS.yaw}catch(e){}
  const pl={wheel:'the Waterfront Wheel',needle:'the Sky Needle',ferry:'the ferry'}[R.k];if(why!=='cancel'&&R.t>8){const near=Math.hypot(G.x-YOU.x,G.z-YOU.z)<40&&G.mode!=='trip'&&!G.sleep;
   if(near||(G.ride&&String(G.ride).startsWith(R.k)))try{addEntry('Friends',R.k==='wheel'?`${p21Name()} rode the wheel today. I could see them up there, a little dot at the top. I waved until my arm was tired.`:R.k==='needle'?`${p21Name()} went up the Needle. I hope they found my house from up there. It's the one with the lamp.`:`${p21Name()} stood at the rail of the ferry, there and back. I waved from the shore. The ferry tooted. I think it was for me.`,'',Date.now())}catch(e){}}
  if(R.shot)toast(`📸 ${pl}: in your album`)}
function p21RideBtn(k){let b=P21R.el;if(!b){b=P21R.el=document.createElement('button');b.id='p21ride';b.onclick=e=>{e.stopPropagation();p21RideEnd('cancel')};document.body.appendChild(b)}b.textContent=k==='needle'?'Go back down':k==='ferry'?'Back to the dock':'Step off';b.classList.toggle('on',!!k);document.body.classList.toggle('p21on',!!k);if(k)try{$('#near').style.display='none'}catch(e){}}
// no card, note or job offer walks into a ride
{const b0=popBusy;popBusy=function(){return!!P21R.on||b0.apply(this,arguments)}}
// a ride ends by itself when something else takes the screen: his room, the map's "Take me there", watch mode, a talk
function p21RideOff(){return IN.on||camS.mode!=='walk'||TK.open}
{const f0=fmTele;fmTele=function(){if(P21R.on)p21RideEnd('cancel');P21R.wait=0;return f0.apply(this,arguments)}}
// the camera of the ride; set where the arrival layer is set, before the bend centre is read
{const b0=fsBend;fsBend=function(){const R=P21R.on;if(R)try{const n=performance.now(),dt=Math.min(.25,Math.max(0,(n-R.pn)/1000));R.pn=n;R.t+=dt;const C=camera,v=P21R.v,l=P21R.l;
   if(p21RideOff()||(R.t>1.5&&Math.abs(CTL.jx)+Math.abs(CTL.jy)>.5)){p21RideEnd('cancel');return b0.apply(this,arguments)}
   visitor.visible=false;
   if(R.k==='wheel'){const w=byId.wheel,g=w.gond[R.gi],N=P21R.n;g.getWorldPosition(v);const turned=Math.abs(w.wheel.rotation.x-R.a0),top=Math.max(0,Math.sin(Math.min(Math.PI,turned/2)));// 0 at the bottom, 1 at the top
     const hold=R.top&&R.t-R.top<4,o=5.2+R.side-(3.4-R.side*.5)*wdE(top*1.6);// low down you lean out past the legs of the wheel, high up you sit in the cabin
     C.position.set(v.x+N.x*o,v.y-.2+(1-top)*.5,v.z+N.z*o);l.set(-28+Math.sin(R.t*.05)*14,1+top*2,10+Math.sin(R.t*.03)*18);if(!R.lk){R.lk=1;P21R.w.copy(l)}else if(!hold)P21R.w.lerp(l,Math.min(1,dt*2));C.lookAt(P21R.w);
     p21Clear(R,.6*top);
     if(!R.top&&top>.985){R.top=R.t;R.shot=1;p21Shot('wheel')}if(turned>6.2||R.t>110)p21RideEnd('done')}
   else if(R.k==='needle'){// up the outside of the shaft with the Sound in front of you, then once along the deck: the wheel, the streets, his house, the mountain
     const up=Math.min(1,R.t/8),e=up*up*(3-2*up),s=Math.min(1,Math.max(0,(R.t-10)/26)),a=2.42-2.02*(s*s*(3-2*s)),r=P21R.nr;
     const y=2.4+(NEL.yt+1.6-2.4)*e;C.position.set(NEL.cx+Math.cos(a)*r,y,NEL.cz+Math.sin(a)*r);l.set(C.position.x+Math.cos(a)*40,y-1.5-10.5*e,C.position.z+Math.sin(a)*40);C.lookAt(l);
     p21Clear(R,.9*e);
     if(!R.shot&&R.t>9){R.shot=1;p21Shot('needle')}
     if(!R.pt&&s>.3){const h=byId.home,ha=Math.atan2(h.z-C.position.z,h.x-C.position.x);if(a<ha+.03){R.pt=1;p21Card('There\'s his house!','behind the trees, with the lamp in the window',1)}}
     if(R.t>39)p21RideEnd('done')}
   else if(R.k==='ferry'){// you, at the north rail of the sun deck: the wheel and the town get small, then the open Sound, then home again
     const ph=ferryPh(),F=ferry.position,big=FERRY.dockX<-98,q=ph>.9?0:ph<.5?wdE((ph-.27)/.2):1-wdE((ph-.6)/.17),far=Math.min(1,Math.max(0,(FERRY.dockX-F.x)/110)),a0=-.62+.47*far,a=a0+(-Math.PI+.6-a0)*q,cx=Math.cos(a),cz=Math.sin(a),dk=F.y+4.6;
     visitor.visible=true;visitor.position.set(F.x+(big?3.4:1.9),dk,F.z-(big?2.75:1.4));visitor.rotation.y=Math.atan2(cx,cz)+Math.sin(R.t*.3)*.15;
     C.position.set(visitor.position.x-cx*4.4-cz*.45,dk+2.9+Math.sin(R.t*.9)*.04,visitor.position.z-cz*4.4+cx*.45);l.set(C.position.x+cx*20,dk+1.2,C.position.z+cz*20);C.lookAt(l);
     p21Clear(R,.8);
     if(!R.shot&&ph>.17&&ph<.3){R.shot=1;p21Shot('ferry')}
     if(!R.pt&&ph>.47&&ph<.6){R.pt=1;p21Card('Out on the Sound','all water and quiet',1)}
     if(R.t>45&&(ph<.09||ph>.985)||R.t>110)p21RideEnd('done')}
   skyDome.position.copy(C.position)}catch(e){p21E(e,'ride');P21R.on=null;p21RideBtn('')}return b0.apply(this,arguments)}}
// clear air up high (the game sets the fog anew every frame; this only pushes it back while you ride)
function p21Clear(R,k){const F=scene.fog;if(F&&F.far!==R.ff&&WEATHER.kind!=='fog'){F.near*=1+k;F.far*=1+k;R.ff=F.far}}
// "wait for her": you asked to go aboard while she was out; she comes in, you are still on the dock, you go aboard
// the end of the dock, wherever it is: the first free planks east of where she lies
function p21DockX(){if(P21R.dx==null){P21R.dx=FERRY.dockX+8;for(let x=FERRY.dockX+1;x<FERRY.dockX+36;x+=.5)if(walkable(x,FERRY.dockZ)&&youFree(x,FERRY.dockZ)){P21R.dx=x+5;break}}return P21R.dx}
function p21AtDock(){return Math.hypot(YOU.x-p21DockX(),YOU.z-FERRY.dockZ)<P21R.dk}
function p21FerryIn(){const ph=ferryPh();return ph<.08||ph>.985}
{const u0=updateYou;updateYou=function(){if(P21R.wait){if(P21R.on||IN.on||camS.mode!=='walk'||!p21AtDock())P21R.wait=0;else if(p21FerryIn()&&!p21Busy())p21RideStart('ferry')}return u0.apply(this,arguments)}}
// the big button, before "Sit": the bite on the bench, or the ride you stand at. A bench far above your head (the Needle's deck) is not a place to sit from down here
const p21High=s=>(s.y0||0)>navFloor(YOU.x,YOU.z)+2.5;
function p21Pre(now){if(YOU.seat)return p21EatAct();if(IN.on||P21R.on)return null;for(let i=0;i<SEATS.length;i++){const s=SEATS[i];if((s.y0||0)>2.5&&Math.abs(s.x-YOU.x)<4.5&&Math.abs(s.z-YOU.z)<4.5&&p21High(s)){POP.sc=null;POP.sT=now+300;break}}
  P21R.sk='';const A=v21Act(YOU.x,YOU.z);if(!A||!/^p21(wheel|needle|ferry)$/.test(A.id))return null;P21R.sk=A.id;return A}
function p21Sk(id){if(P21R.sk!==id)return false;P21R.sk='';return true}
{const s0=youSit;youSit=function(s){if(s&&!IN.on&&p21High(s))return false;return s0.apply(this,arguments)}}
V21.act.push({id:'p21wheel',near:(x,z)=>{if(P21R.on||p21Sk('p21wheel'))return 0;const w=byId.wheel,d=Math.hypot(x-w.x,z-w.z);return d<6.5?d+.05:0},label:'🎡 Ride the wheel',run:()=>p21RideStart('wheel')},
 {id:'p21needle',near:(x,z)=>{if(P21R.on||p21Sk('p21needle'))return 0;const d=Math.hypot(x-NEL.dx,z-NEL.dz);return d<3.6?d+.05:0},label:'🗼 Go up the Needle',run:()=>p21RideStart('needle')},
 {id:'p21ferry',near:(x,z)=>{if(P21R.on||p21Sk('p21ferry'))return 0;const d=Math.hypot(x-p21DockX(),z-FERRY.dockZ);return d<P21R.dk?d+.05:0},label:()=>p21FerryIn()?'⛴ Stand at the rail':`⛴ ${P21R.wait?'Boarding':'Wait for the ferry:'} ${P21R.wait?'in ':''}${Math.round((1-ferryPh())*FERRY.period)} s`,run:()=>{if(p21FerryIn())p21RideStart('ferry');else if(P21R.wait){P21R.wait=0;toast('okay, maybe later')}else{P21R.wait=1;toast('⛴ she\'s out on the water. stay on the dock and you\'ll step aboard when she\'s in')}}});
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.8 THE PHOTO: he turns to the lens, 3-2-1, a flash, the print for two seconds. Also the photos at the top of a ride.
function p21Print(pid){const url=pid&&PHOTOS[pid];if(!url)return;let el=document.getElementById('p21print');if(el)el.remove();el=document.createElement('div');el.id='p21print';el.innerHTML=`<img alt="your photo" src="${url}">`;document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('on'));setTimeout(()=>el.classList.remove('on'),2100);setTimeout(()=>el.remove(),2500)}
function p21Flash(){let f=document.getElementById('p21flash');if(!f){f=document.createElement('div');f.id='p21flash';document.body.appendChild(f)}f.classList.remove('on');void f.offsetWidth;f.classList.add('on');try{sfx('shutter',{g:.7})}catch(e){}}
function p21Shot(k){setTimeout(()=>{if(!P21R.on||P21R.on.k!==k)return;p21Flash();const t0=toast,p0=placeOf;let pid=null;toast=function(){};placeOf=()=>byId[k]||null;try{pid=youPhoto()}finally{toast=t0;placeOf=p0}if(pid)p21Print(pid)},k==='wheel'?600:200)}
{const e0=youEmote;youEmote=function(n){if(n!=='photo'||V21P.cd)return e0.apply(this,arguments);try{if(camS.mode==='walk'){const c=camera.position;YOU.yaw=Math.atan2(c.x-YOU.x,c.z-YOU.z);visitor.rotation.y=YOU.yaw}}catch(e){}
  let el=document.getElementById('p21cd');if(!el){el=document.createElement('div');el.id='p21cd';el.setAttribute('aria-live','polite');document.body.appendChild(el)}V21P.cd=1;const st=[3,2,1];
  st.forEach((n,i)=>setTimeout(()=>{el.textContent=n;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');try{sfx('tok',{g:.4,k:1.3})}catch(e){}if(camS.mode==='walk'){const c=camera.position;YOU.yaw=Math.atan2(c.x-YOU.x,c.z-YOU.z)}},i*650));
  setTimeout(()=>{el.classList.remove('on');V21P.cd=0;p21Flash();const t0=toast;let pid=null;toast=function(){};try{pid=e0.call(this,'photo')}finally{toast=t0}if(pid)p21Print(pid)},st.length*650+80);return'counting'}}
