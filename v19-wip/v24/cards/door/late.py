# python3 -I late.py IN OUT : V24 card "door", second half, after all cards (with25.sh does it)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));s=open(sys.argv[1],encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
assert s.count(END)==1 and '// ==== V24 DOOR 1 ====' in s
F=[f for f in ['2-when.js','3-order.js','4-first.js','5-list.js','6-room.js'] if os.path.exists(os.path.join(H,f))]
a="{G.x=p[0]+x/d*.9;G.z=p[1]+z/d*.9;G.vx=G.vz=0;G.navFor=G.route=null;if(!M.un)M.mv_=[G.x,G.z]}"
assert s.count(a)==1
s=s.replace(a,"{/* (V24 lead) one step before his goal, but on the side where nobody stands: the way could lead right through the guy */let bx=x/d,bz=z/d,bs=-9;for(let i=0;i<12;i++){const w=Math.atan2(x,z)+i*Math.PI/6,sx=Math.sin(w),sz=Math.cos(w),X=p[0]+sx*.9,Z=p[1]+sz*.9;if(COL.hit(X,Z,.4)||!walkable(X,Z))continue;const c=Math.min(2.2,hy(X-YOU.x,Z-YOU.z))*2-Math.min(i,12-i)*.12;if(c>bs){bs=c;bx=sx;bz=sz}}G.x=p[0]+bx*.9;G.z=p[1]+bz*.9;G.vx=G.vz=0;G.navFor=G.route=null;if(!M.un)M.mv_=[G.x,G.z]}")
s=s.replace(END,''.join(open(os.path.join(H,f),encoding='utf8').read().strip()+'\n' for f in F)+END)
if os.path.exists(H+'/far/list.js'):
    sys.path.insert(0,'/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across');from far import far;s=far(s,'door',[H+'/far/list.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 door late ok: '+' '.join(F))
