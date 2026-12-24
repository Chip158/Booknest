// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.8 SMALL ANSWERS IN THE WORLD: a touch on a thing answers within 300 ms, with a near, soft sound and a little movement. 20 kinds.
// People keep the touch (talk, Mocha); doors and benches still do what they did after they answer.
const P21T=[];const P21TV={o:new THREE.Vector3(),c:new THREE.Vector3(),m:new THREE.Matrix4(),col:new THREE.Color(),q:new THREE.Vector3()};
function p21Ans(id,r,pass,pts,act,pt){P21T.push({id,r,pass,pts,act,pt})}
function p21Leaves(x,y,z,n,spread){let k=0;for(let i=0;i<leaves.length&&k<n;i++){const l=leaves[(i*7+((performance.now()|0)%leaves.length))%leaves.length];if(Math.hypot(l.x-camS.tx,l.z-camS.tz)<8&&l.rest<=0&&l.y>1)continue;
  l.x=x+(Math.random()-.5)*spread;l.z=z+(Math.random()-.5)*spread;l.y=y+Math.random()*1.2;l.rest=0;l.vy=SEASON.leaf==='snow'?rand(1.6,2.6):rand(.9,1.5);k++}}
function p21Puffs(x,y,z,n,s){for(let i=0;i<n;i++)setTimeout(()=>{try{moWisp(x+(Math.random()-.5)*(s||.5),y+Math.random()*.3,z+(Math.random()-.5)*(s||.5),.7)}catch(e){}},i*40)}
function p21Later(ms,f){setTimeout(()=>{try{f()}catch(e){p21E(e,'tap later')}},ms)}
// 1 trees: snow or leaves (petals in spring) come down
p21Ans('tree',1.5,0,()=>trees,(t)=>{const s=t.s||1;p21Leaves(t.x,3.2*s,t.z,SEASON.leaf==='snow'?26:14,2.4*s);sfx('rustle',{x:t.x,z:t.z,g:.6});if(SEASON.leaf==='snow')p21Puffs(t.x,2.6*s,t.z,6,1.6)},t=>[t.x,3*(t.s||1),t.z]);
// 2 street lamps flicker
p21Ans('lamp',.9,0,()=>LAMPS.pts,(q,i)=>{const H=LAMPS.heads;if(!H)return;const C=P21TV.col;H.getColorAt(i,C);const keep=C.getHex();[0,90,170,260].forEach((ms,j)=>p21Later(ms,()=>{H.setColorAt(i,C.setHex(j%2?keep:0x5a4a38));H.instanceColor.needsUpdate=true}));p21Later(330,()=>{H.setColorAt(i,C.setHex(keep));H.instanceColor.needsUpdate=true});sfx('flicker',{x:q[0],z:q[1],g:.35})},q=>[q[0],4.8,q[1]]);
// 3 shop doors: the bell rings and the door rattles in its frame
p21Ans('bell',1.3,1,()=>DOORS.filter(d=>d.kind!=='gate'&&!d.back),d=>{d.vel=(d.vel||0)+(d.ang>.05?-.9:.9);sfx('bell',{x:d.wx,z:d.wz,g:.5})},d=>[d.wx+d.nx*.2,2.1,d.wz+d.nz*.2]);
// 4 puddles (when wet): a plop and a little splash
p21Ans('puddle',1.0,0,()=>/rain|drizzle/.test(WEATHER.kind)?Object.values(B41.pud||{}).filter(q=>Array.isArray(q)):[],q=>{sfx('plip',{x:q[0],z:q[1],g:.7});p21Puffs(q[0],.15,q[1],5,.4)},q=>[q[0],.1,q[1]]);
// 5 benches creak (then you may sit, as before)
p21Ans('bench',1.0,1,()=>SEATS.filter(s=>s.tag!=='deck'&&s.tag!=='chair'),s=>{sfx('creak',{x:s.x,z:s.z,g:.4})},s=>[s.x,(s.y0||0)+.5,s.z]);
// 6 the fountain in Lantern Square
p21Ans('fountain',2.0,0,()=>[[byId.square.x,byId.square.z]],q=>{sfx('plip',{x:q[0],z:q[1],g:.8});p21Later(120,()=>sfx('plip',{x:q[0],z:q[1],g:.5,k:1.3}));p21Puffs(q[0],1.4,q[1],8,1.2)},q=>[q[0],1.2,q[1]]);
// 7 the ducks on Cedar Lake hop
p21Ans('duck',1.1,0,()=>byId.park.ducks||[],g=>{const y0=g.position.y;g.position.y=y0+.35;p21Later(160,()=>g.position.y=y0+.12);p21Later(300,()=>g.position.y=y0);sfx('pop',{x:g.position.x,z:g.position.z,g:.5,k:1.6})},g=>{g.getWorldPosition(P21TV.q);return[P21TV.q.x,P21TV.q.y+.3,P21TV.q.z]});
// 8 Pepper purrs (and the other pets in their windows)
p21Ans('cat',1.0,0,()=>CAST.filter(c=>c.kind==='pet'&&tkVis(c)),c=>{c.obj.getWorldPosition(P21TV.q);emote(c.obj,'heart',1.4);sfx('ooo',{x:P21TV.q.x,z:P21TV.q.z,g:.5,k:.7})},c=>{c.obj.getWorldPosition(P21TV.q);return[P21TV.q.x,P21TV.q.y+.4,P21TV.q.z]});
// 9 his mailbox: the flag clicks
p21Ans('mailbox',.9,0,()=>[toWorld(byId.home,5,12.6)],q=>{sfx('clack',{x:q.x,z:q.z,g:.5});p21Puffs(q.x,1.4,q.z,2,.2)},q=>[q.x,1.2,q.z]);
// 10 the Town Hall clock: one soft bong
p21Ans('clock',2.2,0,()=>[[byId.townhall.x,byId.townhall.z]],q=>{sfx('clock',{x:q[0],z:q[1],g:.45})},q=>[q[0],(byId.townhall.h||9)+1.5,q[1]]);
// 11 the Needle's lift: the little ding
p21Ans('needle',1.6,0,()=>[[NEL.cx,NEL.cz]],q=>{sfx('elevator',{x:q[0],z:q[1],g:.5})},q=>[q[0],2.4,q[1]]);
// 12 the lighthouse answers with the foghorn, far and soft
p21Ans('lighthouse',3,0,()=>[[byId.lighthouse.x,byId.lighthouse.z]],q=>{sfx('foghorn',{x:q[0],z:q[1],g:.5})},q=>[q[0],7,q[1]]);
// 13 the troll: a stony rumble, the ground shivers a moment
p21Ans('troll',3,0,()=>[[byId.troll.x,byId.troll.z]],q=>{sfx('creakG',{x:q[0],z:q[1],g:.5,k:.6});V21P.shake=wdCalm()?0:performance.now()},q=>[q[0],2.2,q[1]]);
// 14 the station bell
p21Ans('station',4.5,0,()=>[[byId.station.x,byId.station.z]],q=>{sfx('crossing',{x:q[0],z:q[1],g:.4})},q=>[q[0],4,q[1]]);
// 15 the pumpkins in Hollis' patch: a hollow knock
p21Ans('pumpkin',2.4,0,()=>[TSP.patch],q=>{sfx('knock',{x:q[0],z:q[1],g:.4,k:.7})},q=>[q[0],.5,q[1]]);
// 16 Wendell's porch chimes
p21Ans('chimes',1.6,0,()=>[TSP.porchW],q=>{sfx('chime',{x:q[0],z:q[1],g:.55})},q=>[q[0],2.4,q[1]]);
// 17 the bike racks: a bell
p21Ans('bikes',1.8,1,()=>[byId.bikes].filter(Boolean).map(p=>{const d=fmDoor(p);return d?[d.wx+d.nx*2.2-d.nz*2.6,d.wz+d.nz*2.2+d.nx*2.6]:[p.x,p.z]}),q=>{sfx('bikebell',{x:q[0],z:q[1],g:.45})},q=>[q[0],.9,q[1]]);
// 18 the wheel: a long creak
p21Ans('wheel',3,0,()=>[[byId.wheel.x,byId.wheel.z]],q=>{sfx('creakG',{x:q[0],z:q[1],g:.4})},q=>[q[0],13,q[1]]);
// 19 the ferry: one toot, when she is close
p21Ans('ferry',3.5,0,()=>[ferry],f=>{sfx('ferry',{x:f.position.x,z:f.position.z,g:.4})},f=>[f.position.x,3,f.position.z]);
// 20 the water: a splash and rings where the touch meets the sea (in p21TapWorld)
function p21TapWorld(sx,sy){const t0=performance.now();const R=ray.ray,o=R.origin,d=R.direction,c=camera.position;let best=null,bd=1e9;const P=P21TV.q;
  // people first: a tap near Mocha or anyone shown keeps its old meaning
  const near=(x,y,z)=>{P.set(x,y,z).project(camera);return P.z<1&&Math.hypot((P.x*.5+.5)*innerWidth-sx,(-P.y*.5+.5)*innerHeight-sy)<56};if(mocha.visible&&near(G.x,G.y+.6,G.z))return false;for(const cc of CAST)if(cc.kind!=='pet'&&tkVis(cc)){cc.obj.getWorldPosition(P21TV.c);if(P21TV.c.distanceTo(c)<30&&near(P21TV.c.x,P21TV.c.y+1,P21TV.c.z))return false}
  for(const A of P21T){if(!A.r)continue;let L;try{L=A.pts()}catch(e){continue}if(!L)continue;for(let i=0;i<L.length;i++){const q=L[i];let p;try{p=A.pt(q)}catch(e){p=null}if(!p)continue;
    const dx=p[0]-o.x,dy=p[1]-o.y,dz=p[2]-o.z,along=dx*d.x+dy*d.y+dz*d.z;if(along<.5||along>(A.r>=3?70:36))continue;const px=dx-d.x*along,py=dy-d.y*along,pz=dz-d.z*along,off=Math.sqrt(px*px+py*py+pz*pz);
    if(off<A.r&&off/A.r+along*.004<bd){bd=off/A.r+along*.004;best=[A,q,i]}}}
  // the water: where the ray meets the sea west of the promenade
  if(!best&&d.y<-.02){const tg=-o.y/d.y,x=o.x+d.x*tg,z=o.z+d.z*tg;if(x<-63&&tg<40&&!walkable(x,z)){sfx('splash',{x,z,g:.35});p21Puffs(x,.2,z,6,.6);V21P.tapMs.push(['water',performance.now()-t0]);if(V21P.tapMs.length>60)V21P.tapMs.shift();return true}}
  if(!best)return false;const [A,q,i]=best;try{A.act(q,i)}catch(e){p21E(e,'ans '+A.id)}V21P.tapMs.push([A.id,performance.now()-t0]);if(V21P.tapMs.length>60)V21P.tapMs.shift();return A.pass?'pass':true}
{const t0=tap;tap=function(x,y,jog){if(P21R.on||V21P.arv||performance.now()-(V21P.arvT||0)<450)return;try{if(!IN.on&&!jog&&!P21R.on&&!V21P.arv){ndc.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(ndc,camera);const r=p21TapWorld(x,y);if(r===true)return}}catch(e){p21E(e,'tap')}return t0.apply(this,arguments)}}
// the troll's shiver: a few frames of a small shake of the camera
{const b0=fsBend;fsBend=function(){try{const s=V21P.shake;if(s){const k=(performance.now()-s)/300;if(k>1)V21P.shake=0;else{const a=(1-k)*.06;camera.position.x+=Math.sin(performance.now()*.09)*a;camera.position.y+=Math.cos(performance.now()*.13)*a}}}catch(e){}return b0.apply(this,arguments)}}
