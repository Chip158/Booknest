// ---- LIFE 7: THE TWELVE SMOKY NIGHTS (Dec 25 to Jan 5, 17:30 to 19:45). A pan of smoking fir, a door, and your arm ----
{const st=document.createElement('style');st.textContent=`#krhint{position:fixed;left:50%;bottom:calc(46px + env(safe-area-inset-bottom));transform:translate(-50%,14px);z-index:31;display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 20px 13px;border-radius:24px;background:rgba(40,22,30,.72);color:#FFF3DE;font:700 16px/1.25 ui-rounded,system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;white-space:nowrap}#krhint.on{opacity:1;transform:translate(-50%,0)}
#krhint i{display:flex;gap:10px}#krhint i b{width:12px;height:12px;border-radius:50%;border:2px solid #FFD79A;box-sizing:border-box}#krhint i b.y{background:#FFD79A;box-shadow:0 0 9px #FFB65C}`;document.head.appendChild(st)}
function krlHint(t,n,k){let e=document.getElementById('krhint');if(!t){if(e)e.classList.remove('on');return}if(!e){e=document.createElement('div');e.id='krhint';e.setAttribute('role','status');document.body.appendChild(e);void e.offsetWidth}e.innerHTML=esc(t)+(n?'<i>'+Array.from({length:n},(_,i)=>`<b class="${i<k?'y':''}"></b>`).join('')+'</i>':'');e.classList.add('on')}
const KRLS={g:null,t:0,i:-1};
// where the smoke goes: the real door of the house when it is close to him (he stands beside it), else straight ahead. He stands half turned to it, so that the street sees his face and the pan
function krlSmokeTo(i){const q=KRN12T[i];if(q.to)return q.to;const s=Math.sin(q[3]),c=Math.cos(q[3]);let to=[q[1]+s*2.1,q[2]+c*2.1],d=null;try{d=inDoorOf(q[0])||byId[q[0]]&&(e=>e&&{wx:e.wx,wz:e.wz})(fmDoor(byId[q[0]]))}catch(e){}
 q.n=q[3]+Math.PI;q.sd=1;if(d&&d.wx!=null&&Math.hypot(d.wx-q[1],d.wz-q[2])<4.6){to=[d.wx,d.wz];const x=d.wx-q[1],z=d.wz-q[2],r=x*c-z*s;q.sd=r>0?-1:1;const L=Math.hypot(x,z)||1,nx=x/L-s*.75,nz=z/L-c*.75;q[3]=Math.atan2(nx,nz)}else{q[3]=q[3]+Math.PI-.95}q.to=to;return to}
{const w0=tWhere;tWhere=function(T,b){if(T.c.id==='krampus'&&b&&/^krn/.test(b[3]))try{krlSmokeTo(+b[3].slice(3))}catch(e){krE(e,'door')}return w0.apply(this,arguments)}}
const krlSmokeNow=()=>{const n=krlN(Date.now());return n>=0&&krAt('krn'+n)&&KR.pos().verb==='krsmoke'?n:-1};
function krlPan(){const B=KR.o&&KR.o.userData.kr;if(B&&B.at)try{const v=B.at('pan');if(v)return v}catch(e){}const p=KR.pos();return KL.p.set(p.x+Math.sin(p.ry)*.8,p.y+1.5,p.z+Math.cos(p.ry)*.8)}
function krlSmokeFrame(dt){const L=KRLS;if(L.g){const m=L.g.material,k=Math.min(1,(performance.now()-L.t0)/1400),e=Math.max(0,1-(performance.now()-L.t0-55e3)/5e3);m.opacity=.34*k*e*(IN.on?0:1);if(e<=0){scene.remove(L.g);m.dispose();L.g=null}}
 L.t-=dt;if(L.t>0)return;L.t=.75;if(SET.saver||IN.on||krlSmokeNow()<0||KR.o.position.distanceTo(camera.position)>25)return;L.n=(L.n|0)+1;if(L.n%4){const v=krlPan();for(let i=0;i<3;i++)moWisp(v.x+(Math.random()-.5)*.3,v.y+.1+i*.12,v.z+(Math.random()-.5)*.3,1.1)}}
V21.tick.push(krlSmokeFrame);
const KRLSA={id:'krsmoke',near:(x,z)=>{if(KR.on||KR.busy())return 0;const i=krlSmokeNow();if(i<0||(KR.S().sm|0)&(1<<i))return 0;const p=KR.pos(),d=Math.hypot(x-p.x,z-p.z);return d<4.8?d*.3+.1:0},label:'🌿 Wave the smoke in',run:()=>KR.smoke()};
{const p0=p21Pre;p21Pre=function(now){const a=p0.apply(this,arguments);if(a||IN.on||YOU.seat)return a;try{if(KRLSA.near(YOU.x,YOU.z)){POP.sc=null;return KRLSA}}catch(e){}return a}}
KR.smoke=()=>{const i=krlSmokeNow();if(i<0||KR.on||IN.on)return false;const p=KR.pos(),D=krlSmokeTo(i),q=KRN12T[i],sd=q.sd||1;
 // from the street: he on one side, the door on the other, you with your back to the lens
 const m=krlPick(q.n,[[[6.6,5.8],[.25*sd,.5*sd,0,-.3*sd,.8*sd]],[[5,4.4],[.3*sd,0,.7*sd,-.5*sd,1.1*sd]]],{a:.3*sd,D:5.4},1.5,1);
 const wave=R=>{if(R.s!==1||R.t<R.w)return;R.w=R.t+.7;R.c++;try{youGesture('wave',.8)}catch(e){}try{sfx('swish',{g:.5,k:.8+R.c*.1})}catch(e){}const v=krlPan().clone();for(let q=0;q<16;q++)setTimeout(()=>{try{const k=(q+1)/16;moWisp(v.x+(D[0]-v.x)*k+(Math.random()-.5)*.35,v.y+.1+k*.35+Math.random()*.2,v.z+(D[1]-v.z)*k+(Math.random()-.5)*.35,1.15)}catch(e){}},q*32);
   krlHint(R.c<3?'again':'there',3,R.c);if(R.c>=3){R.s=2;R.w=R.t+1}};
 return KR.start('smoke',{sec:45,cine:1,s:0,c:0,w:0,shot:()=>({ang:q.n+m.a,D:m.D,h:1.5,rt:.21,s:2.4,lat:0,aim:sd*.55}),you:()=>{YOU.moving=0;YOU.yaw=Math.atan2(D[0]-YOU.x,D[1]-YOU.z);return false},
  next:R=>{if(R.s===0&&R.t>.6)R.t=Math.max(R.t,R.te||0);else wave(R)},
  frame(dt,R){if(!R.a){R.a=1;KR.pose('pan');const t=krPlain(krFill(KRDAY.smoke.ask,{place:krlDoor(i)}));const P=krlCut(t,58);KL.q=P.map(x=>[x,KL.time(x)]);KL.qs=true;krlNext();R.te=P.reduce((a,b)=>a+KL.time(b),0)*.8}
   if(R.s===0&&R.t>=R.te){R.s=1;R.w=R.t;krlHint('swipe, or tap, to wave the smoke in',3,0)}
   else if(R.s===1&&R.t>R.te+22)KR.stop('done');
   else if(R.s===2&&R.t>R.w){R.s=3;krlHint(null);const first=!((KR.S().sm|0)&(1<<i));KR.mark('sm',1<<i);KR.heat(KRN12T[i][0],45);try{if(KRLS.g)scene.remove(KRLS.g);const g=glow('#FF9C48',4,0,false);g.position.set(D[0]+Math.sin(q.n)*.9,navFloor(p.x,p.z)+1.9,D[1]+Math.cos(q.n)*.9);scene.add(g);KRLS.g=g;KRLS.t0=performance.now()}catch(e){}KR.bell(.5);if(first)try{youRelAdd('krampus',3)}catch(e){}
     const t=i===11?KRDAY.smoke.last:p21Pick(KRDAY.smoke.done);const P=krlCut(krPlain(t),62);KL.q=P.map(x=>[x,KL.time(x)]);KL.qs=true;krlNext();R.w=R.t+P.reduce((a,b)=>a+KL.time(b),0)+.6}
   else if(R.s===3&&R.t>R.w)KR.stop('done')},end(){krlHush();krlHint(null)}})};
// ---- once a second, once in ten seconds ----
let krlTn=0;function krlTick(){if(!S||!S.you||!KR.o)return;const now=Date.now();krlXmas(now);krlChat(now);if(typeof krlTrain==='function')krlTrain(now);if(krlTn++%10===3)krlSlow()}
LIFE.every(()=>{try{krlTick()}catch(e){krE(e,'life')}},1000);
await BOOT.r();
