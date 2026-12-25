// ---- watching Mocha ----
EYE.cam={t:-9,t0:0,o:null,y:null,vx:0,vz:0,ms:0};
// 1. HIS FACE. The follow view used to trail him, so the star of the game was a white blob with no face whenever he went anywhere. Now the camera goes in front of him, a little to one side, and he comes towards us.
//    Where there is no clear line in front, it trails him as before. And whatever he looks at: the view never stands inside a wall (in Bubblegum Alley it stood in the gum)
{const g0=flGoal,C=EYE.cam,oy=()=>G.y+.45,reach=(y,p,D,k)=>{const x=G.x+C.vx*(k||0),z=G.z+C.vz*(k||0);return flReach(x,oy(),z,x,G.y,z,y,p,D)};
 flGoal=function(){g0();if(!EYE.fl)return;try{const g=FLG,D=(flPor()?12.5:11)*(STYLE.fovK||1),K=STYLE.fovK||1;if(G.ride||G.lift||G.mode==='trip'||G.sleep)return;
  const sp=Math.hypot(G.vx,G.vz);if(sp>.8){const k=C.vx||C.vz?.06:1;C.vx+=(G.vx/sp-C.vx)*k;C.vz+=(G.vz/sp-C.vz)*k;const l=Math.hypot(C.vx,C.vz)||1;C.vx/=l;C.vz/=l}
  if(g.w==='travel'){if(sp<1){C.t0=T;return}if(!(T-C.t0>.8))return;const f=Math.atan2(C.vx,C.vz);
   if(T>C.t||C.m!=='go'){const e=ctlN(FL.hy-f),s=e<0?-1:1;let b=null,bs=-1e9;FLN.t0=-9;flNear(G.x+C.vx*2.5,G.z+C.vz*2.5,G.y);
    for(const o of [.5*s,-.5*s,.85*s,.2*s,-.85*s,1.15*s]){const r=Math.min(reach(f+o,.36,D),reach(f+o,.36,D,3.5));let q=Math.min(r/K,11)-Math.abs(Math.abs(o)-.5)*1.5;if(C.m==='go'&&C.o!=null&&Math.abs(o-C.o)<.01)q+=3.2;if(r/K>7.5&&q>bs){bs=q;b=o}}
    FLN.t0=-9;C.t=T+(b==null?1.2:2.2);C.m='go';C.o=b}
   if(C.o!=null){g.y=f+C.o;g.p=.37;g.d=12.6;g.w='travel'}return}
  // standing or sitting somewhere: is there room behind the lens?
  if(G.mode!=='activity'||FL.st<=1.2||IN.on){if(C.m!=='go')C.m=null;return}
  if(C.a!==G.act||T>C.t){const w=g.y!=null?g.y:FL.hy;FLN.t0=-9;flNear(G.x,G.z,G.y);C.y=null;if(reach(w,g.p,D)/K<6.4){let bs=-1e9;for(let i=0;i<16;i++){const y=w+i*Math.PI/8,r=reach(y,.38,D)/K,q=Math.min(r,11)-Math.abs(ctlN(y-w))*.9+Math.cos(ctlN(y-G.yaw))*1.1;if(q>bs){bs=q;C.y=y;C.r=r}}if(C.r<5.5)C.y=null}FLN.t0=-9;C.a=G.act;C.t=T+6;C.m='at'}
  if(C.y!=null){g.y=C.y;g.p=.38;g.d=Math.max(6.6,Math.min(g.d,C.r))}}catch(e){EYE.err='cam '+e.message}}}
// in a room: the lens looks at the middle between him and what he is busy with (the thing he faces, else the neighbour his line names, else whoever is near), from a little higher up, so the picture is not half a bare wall
const EYEB={a:null,t:-9,who:null,v:new THREE.Vector3()};
function eyBusy(){const B=EYEB,a=G.act;if(G.mode!=='activity'||!a||!IN.P)return null;if(a.face){const q=a.face;if(q.obj)return q.obj.getWorldPosition(B.v);if(isFinite(q.x)&&isFinite(q.z))return B.v.set(q.x,0,q.z)}
  if(B.a!==a||T-B.t>2||T<B.t){B.a=a;B.t=T;B.who=null;let bd=5;const d=' '+String(a.doing||'').toLowerCase()+' ';for(const id in CASTB){if(id==='mocha')continue;const c=CASTB[id];if(!c||!c.obj||!c.obj.visible||!c.name||!IN.see(id))continue;c.obj.getWorldPosition(B.v);if(inPlaceAt(B.v.x,B.v.z)!==IN.pid)continue;const nm=c.name.toLowerCase().split(' ')[0],l=Math.hypot(B.v.x-G.x,B.v.z-G.z)-(d.indexOf(' '+nm)>=0?20:0);if(l<bd){bd=l;B.who=c.obj}}}
  return B.who?B.who.getWorldPosition(B.v):null}
{const f=inTarget;inTarget=function(){const v=f.apply(this,arguments);if(!EYE.fl||IN.who!=='mocha'||!IN.P)return v;try{const q=eyBusy();if(!q)return v;const d=Math.hypot(q.x-G.x,q.z-G.z);if(d<.5||d>9)return v;const k=Math.min(.5,(d>4.6?.7:1.2)/d),e=EYEB,s=Math.min(1,.05);e.dx=(e.dx||0)+((q.x-G.x)*k-(e.dx||0))*s;e.dz=(e.dz||0)+((q.z-G.z)*k-(e.dz||0))*s;v.x+=e.dx;v.z+=e.dz;
  // he himself never slides to the edge of a narrow phone
  if(innerWidth<innerHeight){const w=CAM.cur&&CAM.cur.owner==='room'&&CAM.cur.yaw!=null?CAM.cur.yaw:camS.yaw,c=Math.cos(w),n=Math.sin(w),l=(v.x-G.x)*c-(v.z-G.z)*n,m=clamp(l,-1.3,1.3)-l;v.x+=c*m;v.z-=n*m}}catch(e){EYE.err='busy '+e.message}return v}}
{const f=inCam;inCam=function(P,who){const e=f.apply(this,arguments);EYEB.dx=EYEB.dz=0;if(EYE.fl&&who==='mocha'&&e&&e.owner==='room')e.pitch=Math.max(e.pitch,innerWidth<innerHeight?.62:.52);return e}}
{const f=voTarget;voTarget=function(){f.apply(this,arguments);if(EYE.fl&&IN.on&&IN.who==='mocha'&&!VO.tx&&VO.ty<=0&&CAM.cur&&CAM.cur.owner==='room')VO.ty=Math.round(innerHeight*.05)}}
