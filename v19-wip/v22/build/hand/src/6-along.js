// ==== V22 HAND 6 ==== HE COMES ALONG WITH YOU. You walk off, he has nothing on: one more offer among all the others, "tagging along with you" (weight .8, his choice as always). While he does it he floats at your side, a little behind, and looks where you look
const HA2={on:0,t:0,x:0,z:0,mv:0,lt:-1e9,said:0,tr:[],dt:0,err:''};
const HHA={go:['wait for me! i\'m coming too','i\'ll come along. i have no plans. it\'s great','you go, i\'ll be the bit behind you'],on:['where are we going? don\'t tell me','i like how you pick streets','i\'m not following you. we happen to agree','what are we looking at? i\'ll look too','this is a good direction. well done','if you stop, i stop. if you go, i go. easy'],end:['that was nice. i\'ve got a thing now. bye!','okay, i\'m full of walking. see you!'],
 no:['one more page, then maybe','you go on. i\'m in the middle of something','bye! i\'ll finish this first'],
 lines:['Tagged along with {me} for a while. I didn\'t ask where we were going. It was better like that.','Went wherever {me} went. Somebody else picking the streets is very restful.','{me} walked, I floated, nobody had a plan. Good afternoon for it.','Followed {me} around town. I wasn\'t following. We happened to agree a lot.']};
function h2Spot(){let b=null,bd=1e9;for(const p of PLACES){if(!known(p)||p.interior||p.kind==='home'||p.solid||p.secret||p.id==='cabin'||!isOpen(p))continue;const d=Math.hypot(p.x-YOU.x,p.z-YOU.z);if(d<bd){bd=d;b=p}}return b}
function h2Cands(at){const now=Date.now();if(Math.abs(at-now)>5e3||isQuiet||camS.mode!=='walk'||HH.on||HH.inv||!hhCan()||!hhFree()||IN.on||T-HA2.mv>25||T-HA2.lt<900||hhD()>22||placeOf(YOU.x,YOU.z)||placeOf(G.x,G.z)||S.needs.energy<20)return[];const p=h2Spot();if(!p)return[];
  return[{p:p.id,at:[YOU.x,YOU.z],doing:'tagging along with '+hhName(),tags:['people','cozy'],need:{social:22,fun:12},fx:'along',hw:.8,lines:HHA.lines.map(s=>s.replace(/\{me\}/g,hhName()))}]}
{const f=holCands;holCands=function(at=Date.now()){const L=f.apply(this,arguments);try{if(Array.isArray(L))for(const a of h2Cands(at==null?Date.now():+at))L.push(a)}catch(e){hhErr(e,'along')}return L}}
{const f=planRide;planRide=function(a,w){if(a&&a.fx==='along'){G.route=null;if(G.biking)parkBike();return}return f.apply(this,arguments)}}
function h2Tick(dt,x0,z0){if(YOU.moving>.1)HA2.mv=T;const a=G.act;if(!a||a.fx!=='along'){if(HA2.on){HA2.on=0;HA2.tr.length=0;G.navFor=null}
    // you walk away while he is busy: he says so, once in a while
    const d=hhD();if(HA2.nr&&d>8.5){HA2.nr=0;if(G.mode==='activity'&&YOU.moving>.1&&hhCan()&&hhFree()&&T-(HA2.nT||-1e9)>600&&Math.random()<.6){HA2.nT=T;hhSay(HHA.no,3);hhWave()}}else if(d<4&&hhIn(G.x,G.z)===hhMe()&&mocha.visible)HA2.nr=1;else if(hhIn(G.x,G.z)!==hhMe())HA2.nr=0;return}
  if(!HA2.on){HA2.on=1;HA2.lt=T;HA2.t=0;HA2.tr.length=0;HA2.tk=9;hhSay(HHA.go,3.4)}HA2.t+=dt;if(HG.ph||HH.on||HH.inv)return;
  // first to the spot where you stood when he made up his mind, then after you
  if(G.mode!=='activity')return;const d=hhD(),g=hhIn(G.x,G.z),y=hhMe();
  // you went through a door: he is inside a moment later
  if(g!==y){HA2.dt+=dt;if(HA2.dt>.7&&IN.ph==='idle'){const dr=hhDoorOf2(y||g);if(dr){const s=y?-1.3:1.3;G.x=dr.wx+dr.nx*s;G.z=dr.wz+dr.nz*s;mocha.position.x=G.x;mocha.position.z=G.z}HA2.tr.length=0;HA2.dt=0}return}HA2.dt=0;
  const R=HA2.tr,n=R.length;if(!n||Math.hypot(R[n-1][0]-YOU.x,R[n-1][1]-YOU.z)>.5){R.push([YOU.x,YOU.z]);if(n>40)R.shift()}
  if(!HA2.sd)HA2.sd=1;const c=Math.cos(YOU.yaw),s=Math.sin(YOU.yaw),q=k=>[YOU.x+c*k*1.45+s*.5,YOU.z-s*k*1.45+c*.5]/* at his side, half a step ahead: behind him he would stand in the lens */;let p=q(HA2.sd);if(!hgFree(p[0],p[1])){const o=q(-HA2.sd);if(hgFree(o[0],o[1])){HA2.sd*=-1;p=o}else{while(R.length>2&&Math.hypot(R[0][0]-G.x,R[0][1]-G.z)<.6)R.shift();p=R[0]}}
  let clear=1;for(let i=1;i<4;i++)if(!hgFree(x0+(p[0]-x0)*i/4,z0+(p[1]-z0)*i/4))clear=0;if(!clear&&d>1.6){while(R.length>2&&Math.hypot(R[0][0]-G.x,R[0][1]-G.z)<.8)R.shift();p=R[0]}else if(clear&&R.length>4)R.splice(0,R.length-4);
  if(d>26)return;const ex=p[0]-x0,ez=p[1]-z0,l=Math.hypot(ex,ez),sp=l<.12?0:Math.min(9.6,l*3.2);HA2.sp=(HA2.sp||0)+(sp-(HA2.sp||0))*Math.min(1,dt*5);const m=Math.min(l,HA2.sp*dt),nx=l?x0+ex/l*m:x0,nz=l?z0+ez/l*m:z0;const ax=nx-G.x,az=nz-G.z;G.x=nx;G.z=nz;G.vx=l>.3?ex/l*HA2.sp*.9:0;G.vz=l>.3?ez/l*HA2.sp*.9:0;mocha.position.x+=ax;mocha.position.z+=az;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z;
  if((HA2.tk-=dt)<=0&&bubbleT<=0&&!HQ.on){HA2.tk=rand(14,22);if(!(Math.random()<.35&&hqAsk(1)))hhSay(HHA.on,3.4)}}
function hhDoorOf2(q){let b=null,bd=9;for(const d of DOORS){if(d.pid!==q||d.kind==='gate')continue;const e=Math.hypot(YOU.x-d.wx,YOU.z-d.wz);if(e<bd){bd=e;b=d}}return b||inDoorOf(q)}
{const f=updateMocha;updateMocha=function(dt,t){const x=G.x,z=G.z,r=f.apply(this,arguments);try{h2Tick(dt,x,z)}catch(e){if(!HA2.err){HA2.err=e.message;console.warn('V22 along',e)}}return r}}
{const f=finishAct;finishAct=function(){const a=G.act,al=a&&a.fx==='along'&&hhD()<14;const r=f.apply(this,arguments);if(al)hhSay(HHA.end,3.2);return r}}
