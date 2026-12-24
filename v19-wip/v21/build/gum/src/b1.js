// ---- the gum stays on the wall when the market behind him steps aside; new pictures are compiled before the first look
// (his box ends behind my wall, else the windows in it become holes and the town shines through)
{const P=byId.market.flPl,s=P&&P.skip,N=-21.6;if(P){P.skip=o=>o.userData.gum||s&&s(o);const e=P.z+P.hd;P.z=(e+N)/2;P.hd=(e-N)/2}}
PREWARM.add('gum',()=>{const g=new THREE.Group(),b=new THREE.BoxGeometry(.1,.1,.1),c=b.clone();b.setAttribute('color',new THREE.BufferAttribute(new Float32Array(b.attributes.position.count*3).fill(1),3));for(const m of [GUM.m,GUM.posM])g.add(new THREE.Mesh(b,m));for(const m of [GUM.cobM,GUM.cobD])g.add(new THREE.Mesh(c,m));return g});
// after dark the gum keeps a little more of its own colour (the lamps' warm circles are painted into it)
V21.night.push(k=>{GUM.m.userData.selfU.value=.25+.11*k});
// the open cobbles get wet (and carry the ground-snow flag in winter) exactly like all paving, at the same late moment, so they share its programs
GUM.cobM.userData.wetR=.35;if(SEASON_KEY==='winter')GUM.cobM.userData.gsnow=0;GUM.cobM.needsUpdate=true;
// the hide rule reaches out to the promenade as long as both edges of the picture still fall between the two walls of the mouth (the camera flies ten units behind him)
V21.tick.push(()=>{const c=camera.position,I=GUM.hide.in;let ok=0;if(c.x<-51.5&&c.x>-64&&c.z>-27&&c.z<-22&&!IN.on){const h=Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect),a=Math.atan2(camS.tz-c.z,camS.tx-c.x),d=-51-c.x,e=c.z+d*Math.tan(a-h),f=c.z+d*Math.tan(a+h);ok=Math.abs(a)<.6&&e>-26.9&&f<-22.1}I[0]=ok?-64:-54});
// from the street the gum is not drawn where the market stands before it: h = how far south of the arch, xl..xr = the piece of the passage's far end that shows through it. Asked for the camera that takes the picture, so photos are right too
GUM.see=(k,c)=>{const P=byId.market.flPl,h=c.z+10;if(c.y>6.2||P&&P.on)return true;if(c.x>-30&&Math.hypot(c.x+40,c.z+24)>62)return false;if(h<1)return true;const m=-51-c.x,a=(h+12)/h,xl=c.x+(-50.6-c.x)*a,xr=c.x+(-46.8-c.x)*a;
 return k==='gum-p'?Math.hypot(c.x+48.7,h)<62:k==='gum-w'?m>0||xl<-46.3&&xr>-51.1:m>0&&5.4*m/(h+12)>4.4||c.x<-46.2&&xl<-46.3&&xr>-46.6};
// and between the walls nobody sees into the market hall (57 k triangles while its door stands open): my windows have their own painted room
GUM.shut=c=>!IN.on&&c.y<5.2&&c.z>-27.2&&(c.z<-22.5?c.x>-68&&c.x<-31:c.z<-10.4&&c.x>-50.9&&c.x<-46.6);
{const io=THREE.Frustum.prototype.intersectsObject,MK=byId.market;THREE.Frustum.prototype.intersectsObject=function(o){if(bendCull){const u=o.userData;if(u.gum){if(o.name.length===5&&!GUM.see(o.name,BENDC))return false}else if(u.inP===MK&&GUM.shut(BENDC))return false}return io.call(this,o)}}
// Between the walls nothing stands between the lens and him, so the picture needs no cut there: the usual one (up to 7 units) took the ceiling, the arch and the brick over it away, and he walked through a doll's house.
// Only when the whole line from the lens to him runs through the open air of the alley, the covered way or the street before the arch. While somebody stands between the two, people and painted things near the lens open in dots as everywhere (V2N)
{const f=flCam,inn=(x,z)=>z<-10&&z>-27&&x>-51&&x<-31,free=(x,z)=>z>-10?z<9&&x>-58&&x<-41:z>-27&&(x>-50.55&&x<-46.7||z<-22.45&&x>-66&&x<-30.9);let n=0,m=0;
 const busy=(X,Z,far)=>{const dx=YOU.x-X,dz=YOU.z-Z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;for(const r of CHARLOD.L){const o=r.obj;if(!o||o===visitor||!o.visible)continue;const e=o.matrixWorld.elements,a=e[12]-X,b=e[14]-Z,t=a*ux+b*uz;if(t>-1&&t<far&&Math.abs(a*uz-b*ux)<1.7)return true}return false};
 flCam=function(dt){const D=f(dt),q=camera.near;if(IN.on||camS.mode!=='walk'||CAM.cur||q<2.3){n=0;m=q;return D}const cp=Math.cos(camS.pitch),X=camS.tx+Math.sin(camS.yaw)*cp*D,Z=camS.tz+Math.cos(camS.yaw)*cp*D;let ok=inn(YOU.x,YOU.z)||inn(X,Z);for(let i=0;ok&&i<6;i++)ok=free(X+(YOU.x-X)*i/5,Z+(YOU.z-Z)*i/5);
  if(!ok){n=0;m=q;return D}n=Math.max(2.2,Math.min(q,n?n-dt*9:q));m=busy(X,Z,q+1.3)?Math.min(q,Math.max(n,m+dt*14)):Math.max(n,Math.min(q,m)-dt*9);camera.near=n;V2N.value=m;camera.updateProjectionMatrix();return D}}
// in the covered way the camera flies a little lower, so it fits under the arch and the beams the whole way in and out, straight behind him
{const f=ctlOcc;ctlOcc=function(){const C=CTL,x=YOU.x,z=YOU.z;if(!FL.off&&!IN.on&&x>-50.6&&x<-46.6&&z>-27&&z<-7.5&&Math.abs(Math.sin(C.h))<.34&&(z<-9.5||Math.cos(C.h)>0)){FL.D=STYLE.effDist();flNear(x,z,navFloor(x,z)+1);FL.sel=0;C.oy=0;C.op=-.13;return}return f()}}
