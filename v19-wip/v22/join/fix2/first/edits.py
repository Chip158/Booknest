# python3 -I edits.py IN OUT : V22 FIX2 FIRST. The first hour and the everyday. Small exact edits on J/town2.html + one block (block.js beside this file) before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:print('NOT',n,a[:120]);sys.exit(1)
    s=s.replace(a,b)
# the notes of a shop's music hung as big as a house in the sky when he came out of its door: right before the lens they are gone, and never bigger than from a few steps away
one("void main(){vg=g;va=a;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=a>0.0?sc/max(1.0,-mv.z):0.0;","void main(){vg=g;vec4 mv=modelViewMatrix*vec4(position,1.0);va=a*smoothstep(4.0,8.0,-mv.z);gl_PointSize=va>0.0?sc/max(8.5,-mv.z):0.0;")
# "Lantern Square, the heart of town" came up on Main Street between the books and the records, two streets away
one("if(ar&&ad<34&&ar!==POP.area)","if(ar&&ad<(ar[0]==='Lantern Square'?20:34)&&ar!==POP.area)")
# a thumb that pushes on a price tag, on the paper bag from the shop or on a question card walks, as it does on the other tags
one("e.target.closest('.v22tag');if(b&&e.clientX<innerWidth*.5","e.target.closest('.v22tag,#ptag,#p21bag,.p21ask:not(#p21help)');if(b&&e.clientX<innerWidth*.5")
# he came into a room and Mocha floated beside the door, cut off by the edge of the glass (first meeting on Christmas morning): "somebody at the side" began at 3 steps, a tall screen shows less than two. For Mocha it begins at 1.1, and the picture slides further toward him
one("let bx=0,bz=0,bd=1e9;R.sh=R.a=0;","let bx=0,bz=0,bd=1e9,bm=0;R.sh=R.a=0;")
one("if(d<bd&&Math.abs(dx*Math.cos(yw)-dz*Math.sin(yw))>3){bd=d;bx=dx;bz=dz}}","if(d<bd&&Math.abs(dx*Math.cos(yw)-dz*Math.sin(yw))>(w===.3?1.1:3)){bd=d;bx=dx;bz=dz;bm=w===.3}}")
one("c=Math.max(0,Math.abs(l)-2.2)+Math.abs(a)*.6;","c=Math.max(0,Math.abs(l)-(bm?1.3:2.2))+Math.abs(a)*(bm?.3:.6);")
one("R.sh=l>0?Math.min(.5,l*.2):Math.max(-.5,l*.2)}}R.k=1}","R.sh=bm?clamp(l*.5,-1,1):l>0?Math.min(.5,l*.2):Math.max(-.5,l*.2)}}R.k=1}")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip('\n')+'\n'
one("BOOT.done();// V20 speed: all is built, the clock may run",B+"BOOT.done();// V20 speed: all is built, the clock may run")
open(sys.argv[2],'w',encoding='utf8').write(s);print('fix2 first ok')
