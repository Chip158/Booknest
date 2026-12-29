# python3 -I late.py IN OUT : V24 card "door", second half, after all cards (with25.sh does it)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));s=open(sys.argv[1],encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
assert s.count(END)==1 and '// ==== V24 DOOR 1 ====' in s
F=[f for f in ['2-when.js','3-order.js','4-first.js','5-list.js','6-room.js'] if os.path.exists(os.path.join(H,f))]
a="{G.x=p[0]+x/d*.9;G.z=p[1]+z/d*.9;G.vx=G.vz=0;G.navFor=G.route=null;if(!M.un)M.mv_=[G.x,G.z]}"
assert s.count(a)==1
s=s.replace(a,"{/* (V24 lead) one step before his goal, but on the side where nobody stands: the way could lead right through the guy */let bx=x/d,bz=z/d,bs=-9;for(let i=0;i<12;i++){const w=Math.atan2(x,z)+i*Math.PI/6,sx=Math.sin(w),sz=Math.cos(w),X=p[0]+sx*.9,Z=p[1]+sz*.9;if(COL.hit(X,Z,.4)||!walkable(X,Z))continue;const c=Math.min(2.2,hy(X-YOU.x,Z-YOU.z))*2-Math.min(i,12-i)*.12+(!M.un&&M.yaw!=null&&!(new Date().getDate()===31&&new Date().getHours()>=20)?/* (judge3) and to the side of him as the lens sees it */Math.min(1.35,Math.abs((Z-YOU.z)*Math.sin(M.yaw)-(X-YOU.x)*Math.cos(M.yaw)))*2:0);if(c>bs){bs=c;bx=sx;bz=sz}}G.x=p[0]+bx*.9;G.z=p[1]+bz*.9;G.vx=G.vz=0;G.navFor=G.route=null;if(!M.un)M.mv_=[G.x,G.z]}")
# (judge3) "he comes over to him": his place beside the guy was a fixed corner of the world (a step and a half east), and there stands the lens when a visit opens: the first picture of the morning was a big white back. Now it is a step ahead of the guy and to one side, seen through the lens. The last evening of the year stays as it is
a="const spot=()=>{for(const [a,b] of [[1.5,.9],[-1.5,.9],[1.4,-1.2],[-1.4,-1.2],[0,2]])if("
assert s.count(a)==1
s=s.replace(a,"const spot=()=>{const C_=[],D_=new Date(),h_=D_.getHours()+D_.getMinutes()/60;if(!(D_.getMonth()===11&&D_.getDate()===31&&h_>=20.4||D_.getMonth()===0&&D_.getDate()===1&&h_<2.2)){const L_=window.__LMP||{},y_=L_.arr<2&&L_.yaw!=null?L_.yaw:CTL.h,u=-Math.sin(y_),v=-Math.cos(y_),k=(G.x-YOU.x)*v-(G.z-YOU.z)*u<0?-1:1;for(const [p,w] of [[1.2,1.35],[.8,1.55],[1.7,1.2],[.3,1.75],[2.3,.9]])for(const e of [k,-k])C_.push([u*p+v*e*w,v*p-u*e*w])}for(const [a,b] of [...C_,[1.5,.9],[-1.5,.9],[1.4,-1.2],[-1.4,-1.2],[0,2]])if(")
s=s.replace(END,''.join(open(os.path.join(H,f),encoding='utf8').read().strip()+'\n' for f in F)+END)
if os.path.exists(H+'/far/list.js'):
    sys.path.insert(0,'/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across');from far import far;s=far(s,'door',[H+'/far/list.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 door late ok: '+' '.join(F))
