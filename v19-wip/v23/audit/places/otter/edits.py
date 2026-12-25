# python3 -I edits.py IN OUT : V23 "places": Otter Row (floating homes at the west end of Maple Row) and the yellow seaplane
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('places: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
# 1 the rail of the promenade opens at z 61.2 to 64.8, the plank ramp goes up to the stone lip there
one("[44.2,47.8]]){zs.push([a,b0]);a=b1}","[44.2,47.8],[61.2,64.8]]){zs.push([a,b0]);a=b1}")
one("const RAMPZ=[-80,-25,14,46];","const RAMPZ=[-80,-25,14,46,63];")
# 2 the dock is ground to walk on, and a walking line for everybody leads out on it
one("V21.drop(V21.pier,'ferry');V21.pier.push([-89,-61,41,51,0,'ferry']);","V21.drop(V21.pier,'ferry');V21.pier.push([-89,-61,41,51,0,'ferry']);V21.pier.push([-101.4,-61,61.4,64.6,1,'otter'],[-104,-101,55,71,0,'otterT']);V21.treeNo.push([-60,-49,57,71]);V21.path.push({id:'otter',f:4,pts:[[-57,56],[-57,63],[-66,63],[-84,63],[-99.5,63]]});")
# 3 the gum wall is never a bare brown wall: until the real sheet is painted (1.5 s of processor time in slices of 4 ms: a quarter of a minute on a phone, minutes on a slow machine) a small speckled one hangs there (256 x 128, about 3 ms)
one("GUM.tex=(()=>{const t=new THREE.DataTexture(new Uint8Array([142,96,86,255]),1,1,THREE.RGBAFormat);","GUM.tex=(()=>{const W=256,H=128,D=new Uint8Array(W*H*4),R=seeded(77),C=[[226,122,158],[238,232,222],[128,190,172],[226,196,96],[152,116,186],[98,152,204],[220,98,84],[196,150,140],[236,170,186]];for(let i=0;i<D.length;i+=4){D[i]=142;D[i+1]=96;D[i+2]=86;D[i+3]=255}for(let n=0;n<7600;n++){const c=C[R()*9|0],x=R()*W|0,y=R()*H|0,k=.72+R()*.4,r=R()<.3?2:1;for(let b=0;b<=r;b++)for(let a=0;a<=(b%2?r:1);a++){const i=((y+b)%H*W+(x+a)%W)*4;D[i]=Math.min(255,c[0]*k);D[i+1]=Math.min(255,c[1]*k);D[i+2]=Math.min(255,c[2]*k)}}const t=new THREE.DataTexture(D,W,H,THREE.RGBAFormat);")
b=open(os.path.join(H,'block.js'),encoding='utf8').read().strip()
one("BOOT.done();// V20 speed: all is built, the clock may run",b+"\nBOOT.done();// V20 speed: all is built, the clock may run")
open(sys.argv[2],'w',encoding='utf8').write(s)
