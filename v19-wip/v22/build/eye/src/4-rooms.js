// ---- rooms from eye height: the lens is lower and wider, so a room shows faces, shelves and windows instead of boards; he stands in the lower third ----
const EYER={p:.45,l:.42,d:1,id:{}};// id: rooms that need a steeper look (a counter would hide him)
{const f=inPit;inPit=function(P,por){if(!EYE.fl)return f.apply(this,arguments);const q=EYER.id[P&&P.id];return por?q||EYER.p:EYER.l}}
{const f=inCam;inCam=function(P,who){const e=f.apply(this,arguments);if(e&&e.owner==='room'&&EYE.fl){e.pitch=inPit(P,innerWidth<innerHeight)}return e}}
// (the old view never let the finger look flatter than .55)
{const f=inRoom;inRoom=function(dt){if(!EYE.fl)return f.apply(this,arguments);const p=camS.pitch,r=f.apply(this,arguments),e=CAM.cur;if(e&&e.owner==='room'&&e.k>=1){let q=clamp(p,.26,1.05);if(T-Math.max(CTL.lkT||-9,lastLook)>2.5)q+=(e.pitch-q)*Math.min(1,dt*2);camS.pitch=q}return r}}
{const f=voTarget;voTarget=function(){f.apply(this,arguments);if(!EYE.fl||!IN.on||IN.who==='mocha'||VO.tx||VO.ty||!CAM.cur||CAM.cur.owner!=='room')return;VO.ty=Math.round(-innerHeight*.05)}}
// ---- above the walls: no black hole any more. A timber edge runs along the top, over it the dark boards and rafters of a roof; rooms with big windows have a roof of night-blue glass after dark.
//      One small mesh per room, made when he first comes in (the outside knows nothing of it) ----
const EYAT={top:{home:6.35,cabin:4.2,library:6.75,fogwell:4.55,neighbor:5.5},cool:{market:1,nursery:1,library:1,station:1,studio:1,grocery:1},m:null,def:null};
function eyAttic(P,blue){const h=EYAT.top[P.id]||P.h||7,W=P.w/2+.06,D=P.d/2+.06,V=[],N=[],C=[],c=new THREE.Color(),q=(p,n,a,b)=>{for(const i of [0,1,2,0,2,3]){V.push(...p[i]);N.push(...n);c.set(i<2?a:b);C.push(c.r,c.g,c.b)}},
  [b0,b1,r0,r1,pl]=blue?['#2B3866','#18203F','#46507A','#262F55','#6E5A48']:['#4A3324','#2B1E17','#6B4B33','#38271D','#8A6242'],H=9;
  // one wall: from (ax,az) to (bx,bz), n = into the room
  const wall=(ax,az,bx,bz,nx,nz)=>{const L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,p=(t,y,o)=>[ax+ux*t+nx*o,y,az+uz*t+nz*o],n=[nx,0,nz],box=(t0,t1,y0,y1,o,a,b)=>{q([p(t0,y0,o),p(t1,y0,o),p(t1,y1,o),p(t0,y1,o)],n,a,b);q([p(t0,y1,o),p(t1,y1,o),p(t1,y1,0),p(t0,y1,0)],[0,1,0],b,b);q([p(t1,y0,o),p(t1,y0,0),p(t1,y1,0),p(t1,y1,o)],[ux,0,uz],a,b);q([p(t0,y0,0),p(t0,y0,o),p(t0,y1,o),p(t0,y1,0)],[-ux,0,-uz],a,b)};
    q([p(0,h-.1,0),p(L,h-.1,0),p(L,h+H,0),p(0,h+H,0)],n,b0,b1);box(0,L,h-.12,h+.2,.24,pl,pl);const m=Math.max(3,Math.round(L/(blue?1.7:2.3)));for(let i=1;i<m;i++)box(L*i/m-.1,L*i/m+.1,h+.2,h+H,.12,r0,r1);if(blue)for(const y of [2.1,4.4])box(0,L,h+y,h+y+.12,.1,r0,r1)};
  wall(-W,-D,W,-D,0,1);wall(-W,D,-W,-D,1,0);wall(W,-D,W,D,-1,0);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));const o=new THREE.Mesh(g,BAKEMI);o.name='eyAttic';o.userData.inKeep=1;o.castShadow=o.receiveShadow=false;o.position.set(P.x,0,P.z);o.rotation.y=P.ry||0;return o}
function eyRoof(P){const A=EYAT;if(A.m){scene.remove(A.m);A.m=null}if(!P||!EYE.fl)return;const b=!!A.cool[P.id]&&nightAmt>.35,k=b?'eyRb':'eyRw';A.m=P[k]||(P[k]=eyAttic(P,b));scene.add(A.m);if(P.id==='fogwell'){eyFloor();const l=DBY.fogwell&&DBY.fogwell.fg&&DBY.fogwell.fg.getObjectByName('eyeLobby');if(l&&!EYAT.lob){EYAT.lob=l;l.scale.setScalar(1e-4)}}}
// the Fogwell has floors: its edge goes up with you, and the roof terrace has none
function eyFloor(){const m=EYAT.m;if(!m||IN.pid!=='fogwell')return;m.position.y=IN.fy-FWY[1];m.visible=IN.fy<Math.max(...FWY.filter(isFinite))-.01}
{const f=fwCam;fwCam=function(){const e=f.apply(this,arguments);if(EYE.fl){if(e){e.pitch=innerWidth<innerHeight?.52:.45;if(arguments[0])try{inSnap(e)}catch(x){}}eyFloor()}return e}}
{const f=inEnter;inEnter=function(pid){const P=byId[pid];if(EYE.fl)LENS.fs=eyFov();if(EYAT.def==null)EYAT.def=INT.voidC;INT.voidC=EYE.fl&&P&&EYAT.cool[pid]&&nightAmt>.35?'#161C36':EYAT.def;const r=f.apply(this,arguments);try{if(IN.on)eyRoof(IN.P)}catch(e){EYE.err='roof '+e.message}return r}}
{const f=inLeave;inLeave=function(){if(EYAT.def!=null)INT.voidC=EYAT.def;const r=f.apply(this,arguments);eyRoof(null);if(EYAT.lob){EYAT.lob.scale.setScalar(1);EYAT.lob=null}return r}}
