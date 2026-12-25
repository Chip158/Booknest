# python3 -I edits.py IN OUT : V23 card "lamp". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('lamp: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# the gum wall is never bare
one("GUM.tex=(()=>{const t=new THREE.DataTexture(new Uint8Array([142,96,86,255]),1,1,THREE.RGBAFormat);","GUM.tex=(()=>{const W=256,H=128,D=new Uint8Array(W*H*4),R=seeded(77),C=[[226,122,158],[238,232,222],[128,190,172],[226,196,96],[152,116,186],[98,152,204],[220,98,84],[196,150,140],[236,170,186]];for(let i=0;i<D.length;i+=4){D[i]=142;D[i+1]=96;D[i+2]=86;D[i+3]=255}for(let n=0;n<7600;n++){const c=C[R()*9|0],x=R()*W|0,y=R()*H|0,k=.72+R()*.4,r=R()<.3?2:1;for(let b=0;b<=r;b++)for(let a=0;a<=(b%2?r:1);a++){const i=((y+b)%H*W+(x+a)%W)*4;D[i]=Math.min(255,c[0]*k);D[i+1]=Math.min(255,c[1]*k);D[i+2]=Math.min(255,c[2]*k)}}const t=new THREE.DataTexture(D,W,H,THREE.RGBAFormat);")
# the fogged window
one('<div class="bb"><i id="bootB"></i></div></div></div>','<div class="bb"><i id="bootB"></i></div></div></div>'+rd('fog.html'))
# the one place in the start where everything still waited: the two small shaders of the last picture step were asked for at once, and the browser answered only when all the others before them were ready
one("renderer.compile(postScene,postCam)}catch(e){PROGS.err=","await BOOT.run(compG(null,postCam,postScene,null,1))}catch(e){PROGS.err=")
one(END,"// ==== V23 CARD LAMP ====\n"+"\n".join(rd(*f.split('/')) for f in ['fog.js','field.js','lamp.js','open.js','rest.js','first.js'])+"\n// ==== V23 CARD LAMP END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 lamp ok')
