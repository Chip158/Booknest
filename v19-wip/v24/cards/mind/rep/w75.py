from pl import P
import re
p=P();r=p.r
r("""y=tr(()=>window.HAP.side(mx,mz,camS.yaw,D,.12,[{x:G.x,z:G.z},{x:at[0],z:at[2]}]),camS.yaw);M.z={t:0,sec,at:new THREE.Vector3(at[0],at[1],at[2]),two:1,y};""","""y=lkYaw(at,mx,mz,D,h);M.z={t:0,sec,at:new THREE.Vector3(at[0],at[1],at[2]),two:1,y};""")
r("""const two_=(sec,at,h)=>{""","""/* from where one looks at it: from the side on which his friend stands (at the things on the fence: from the street), and so that neither covers the other */const lkB=(at,h)=>h<.4?Math.PI:Math.atan2(YOU.x-at[0],YOU.z-at[2]),lkYaw=(at,mx,mz,D,h)=>{const y0=lkB(at,h),L=window.LNS;let b=y0,bs=99;for(const o of [0,.28,-.28,.55,-.55,.85,-.85]){const y=y0+o,s=Math.sin(y),c=Math.cos(y);let v=Math.abs(o)*.7;const sp=Math.abs((G.x-at[0])*c-(G.z-at[2])*s);v+=Math.max(0,1.1-sp)*3;for(const q of [[G.x,G.z],[at[0],at[2]]])for(const f of [.3,.5,.7,.9])if(COL.hit(q[0]+(mx+s*D-q[0])*f,q[1]+(mz+c*D-q[1])*f,.25)>.5)v+=.3;if(L&&L.map&&L.map.ok)v+=1.5*tr(()=>L.cost([mx+s*D,at[1]+.8,mz+c*D],['mocha',at],{who:0}),0);if(v<bs){bs=v;b=y}}return b},
 /* and where he stands while he says it: beside it, not before it */lkSpot=(at,h)=>{const b=lkB(at,h),R_=h>1.9?2.7:1.5;let s=null,bd=1e9;for(const o of [1.12,-1.12,.85,-.85,1.4,-1.4]){const x=at[0]+Math.sin(b+o)*R_,z=at[2]+Math.cos(b+o)*R_;if(!walkable(x,z)||COL.hit(x,z,.42)>.05)continue;const d=hy(x-G.x,z-G.z)+(hy(x-YOU.x,z-YOU.z)<1.3?4:0);if(d<bd){bd=d;s=[x,z]}}return s};
const two_=(sec,at,h)=>{""")
r("if(hy(q.p[0]-G.x,q.p[2]-G.z)>1.75&&!M.lkg){M.lkg={q,t:0};act('calm','still',3);return}M.lkg=null;","if(!M.lkg){const s=lkSpot(q.p,q.h);if(s&&hy(s[0]-G.x,s[1]-G.z)>.45){M.lkg={q,s,t:0};act('calm','still',3);return}}M.lkg=null;")
a=p.t.index("const dx=q.p[0]-G.x,dz=q.p[2]-G.z,d=hy(dx,dz)||1;if(d<1.7||g.t>4.5){");b=p.t.index("const a0=Math.atan2(dx,dz),s=Math.min(d-1.5,2.4*dt*Math.min(1,g.t*2.5));")
p.t=p.t[:a]+"const dx=g.s[0]-G.x,dz=g.s[1]-G.z,d=hy(dx,dz)||1;if(d<.2||g.t>5.5){if(d<1.2)M.lkSay(q);else M.lkg=null;return}"+p.t[b:]
r("s=Math.min(d-1.5,2.4*dt*Math.min(1,g.t*2.5));","s=Math.min(d,2.6*dt*Math.min(1,g.t*2.5));")
p.w()
