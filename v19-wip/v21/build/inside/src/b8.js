// ---- people who would hide you from the camera take a step to the side and come back when you are gone
const ASD={t:0,say:0};
function inAside(dt){if((ASD.t-=dt)>0)return;ASD.t=.3;if(!IN.on||IN.ph!=='idle'||camS.mode!=='walk'||YOU.seat||TK.open||THR.ph===2)return;const cp=camera.position,cx=cp.x-YOU.x,cz=cp.z-YOU.z,cl=Math.hypot(cx,cz)||1,ux=cx/cl,uz=cz/cl;
 for(const T of TOWN.set){const n=T.n,o=T.c.obj,b=n.b;if(!o||!o.visible||n.inP!==IN.pid||n.walk||n.sld||n.verb==='sit'||n.st==='work'||!b||/^(partner|staff|seat|t\d)|k$/.test(b[4]||''))continue;
  const a=n.asd;if(a&&a.b!==b){n.asd=null;continue}const ox=a?a.x:n.x,oz=a?a.z:n.z,rx=ox-YOU.x,rz=oz-YOU.z,al=rx*ux+rz*uz,la=rx*uz-rz*ux,hid=al>.2&&al<2.7&&Math.abs(la)<(a?.95:.62);
  if(hid&&!a){for(const s of la>=0?[1,-1]:[-1,1]){const x=YOU.x+ux*al+uz*s*1.2,z=YOU.z+uz*al-ux*s*1.2;if(!youFree(x,z)||TOWN.set.some(q=>q!==T&&q.n.inP===n.inP&&q.c.obj&&q.c.obj.visible&&Math.hypot(q.n.x-x,q.n.z-z)<.9))continue;n.asd={b,x:n.x,z:n.z};n.w.x=x;n.w.z=z;n.w.ry=n.ry;n.sld=1;if(performance.now()>ASD.say&&!(kBub&&kBub.t>0)&&!THR.ph){ASD.say=performance.now()+45e3;npcSay(T.c.id,pick(['oh! after you.','go on, get close. he throws better with a crowd.','sorry, sorry. coming through sideways.']),2.6)}break}}
  else if(!hid&&a&&Math.hypot(ox-YOU.x,oz-YOU.z)>1.5){n.w.x=a.x;n.w.z=a.z;n.w.ry=a.ry!=null?a.ry:n.ry;n.sld=1;n.asd=null}}}
// two lamps light the ice from the customers' side: straight over it, and at full strength, they burned the boards behind him white in the evening
for(const s of LSP)if(s.l.pid==='market'){s.b=.66;s.c.set('#FFE0C2');if(s.l.kind==='bar'){const q=toWorld(HALLP,s.l.lx,-2.3);s.x=q.x;s.z=q.z;s.y=4.2}}
// the price tag of what lies on the ice hangs in front of the ice, not in front of a face
// in the hall a price shows for what you stand at, not for everything within three steps (it lay over Gus, Reed and Mocha)
{const f=inNoTag;inNoTag=function(pid,it){if(f.apply(this,arguments))return true;if(pid!=='market')return false;const E=CATD.D[pid],w=E&&itemW(E,it,1);return!!w&&Math.hypot(w.x-YOU.x,w.z-YOU.z)>2.05}}
{const f=tagPos;tagPos=function(){const t=SHOP.tag;if(t&&t.pid==='market'&&IN.on&&!t.lo){t.lo=1;inLocal(HALLP,t.x,t.z,INL);if(INL.z<-3.3&&INL.x<-2){const q=toWorld(HALLP,INL.x,-3.12);t.x=q.x;t.z=q.z;t.y=.62}}return f.apply(this,arguments)}}
// big rooms that were too dim by day: more light from the sky
{const D={market:[1.16,1.04],library:[1.5,1.02],cinema:[1.35,1.0],thrift:[1.12,1],records:[1.1,1]},f=k=>{for(const i in D)POLR.liftK[i]=D[i][0]+(D[i][1]-D[i][0])*k};f(nightAmt||0);V21.night.push(k=>f(clamp(k,0,1)))}for(const s of LSP)if(s.l.pid==='library'){s.b*=.72;s.c.set('#FFE2C6')}
// the station's own departures, from the picture on the platform
{const P=byId.station;if(P&&P.bdSlot&&P.board&&P.inner){const [x,y,z,w,h]=P.bdSlot,m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:P.board}));m.position.set(x,y,z);m.userData.keep=1;m.userData.bk=1;m.userData.b12=1;m.name='inBoard';P.inner.add(m)}}
// fish with a tail
{const P=byId.petstore;if(P&&P.fish){const V=[[0,.17,0],[0,-.02,.055],[.10,.02,0],[0,-.02,-.055],[-.10,.02,0],[0,-.13,0],[.09,-.25,0],[0,-.20,0],[-.09,-.25,0]],F=[[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4],[5,6,7],[5,7,8],[5,7,6],[5,8,7]],p=[];for(const f of F)for(const i of f)p.push(...V[i]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();for(const f of P.fish){f.geometry=g;f.scale.setScalar(1.15)}}}
V21.tick.push(inAside);
// both arms round the fish: the parcel code of the errands put one hand back on the strap every frame
{const f=b36CarrySync;b36CarrySync=function(){const r=f.apply(this,arguments);if(THR.hold===visitor||THR.ph===2&&THR.st===2){const u=visitor.userData;if(u.st)u.st.box=1}return r}}
// the hall is never silent while it is open: low voices of whoever is there, one at a time, as quiet as the room allows (the same voices as in talk, a quarter as loud)
const MURM=['mm, lovely ones today.','how much for two?','is that the big one?','ooh.','did you see it fly?','a bit of both, please.','no, after you.','smell this one.','every tuesday, yes.','he winked at me. the crab.'];let murT=2;
function inMurmur(dt){if(!IN.on||IN.pid!=='market'||(murT-=dt)>0)return;murT=2.2+Math.random()*3.2;if(THR.ph||TK.open||kBub&&kBub.t>0)return;const L=TOWN.set.filter(T=>T.n.inP==='market'&&!T.n.walk&&T.c.obj&&T.c.obj.visible&&T.c.id!=='gus');if(L.length>1)try{babble(L[Math.floor(Math.random()*L.length)].c.id,pick(MURM),{g:.26,force:1})}catch(e){}}
V21.tick.push(inMurmur);
