# python3 -I edits.py IN OUT : V23 card "air". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('air: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# 1 the rail of the promenade opens at z 61.2 to 64.8, the plank ramp goes up to the stone lip there
one("[44.2,47.8]]){zs.push([a,b0]);a=b1}","[44.2,47.8],[61.2,64.8]]){zs.push([a,b0]);a=b1}")
one("const RAMPZ=[-80,-25,14,46];","const RAMPZ=[-80,-25,14,46,63];")
# 2 the dock is ground to walk on, and a walking line for everybody leads out on it
one("V21.drop(V21.pier,'ferry');V21.pier.push([-89,-61,41,51,0,'ferry']);","V21.drop(V21.pier,'ferry');V21.pier.push([-89,-61,41,51,0,'ferry']);V21.pier.push([-100.9,-61,61.4,64.6,1,'otter'],[-104,-101.5,55,71,0,'otterT'],[-101.5,-100.9,61.4,64.6,2,'otterJ']);V21.treeNo.push([-60,-49,57,71]);V21.path.push({id:'otter',f:4,pts:[[-57,56],[-57,63],[-66,63],[-84,63],[-99.5,63]]});")
# 2b a pier with a 2 at the end has no rail: the joint between the dock and its T (the rail began right at the inner corner and caught everybody who came round it)
one("for(const [a,b,c,d,o] of PIERS){seg(a,c,b,c);","for(const [a,b,c,d,o] of PIERS){if(o>1)continue;seg(a,c,b,c);")
# 3 the ride list knows the plane
one("{wheel:'the wheel',needle:'the Needle',ferry:'the ferry'}[k];","{wheel:'the wheel',needle:'the Needle',ferry:'the ferry',plane:'the yellow plane'}[k];")
one(END,"// ==== V23 CARD AIR ====\n"+"\n".join(rd(*f.split('/')) for f in ['far.js','row.js','otters.js','p1-build.js','p2-fly.js','p4-gulls.js','p5-air.js','p6-line.js','p3-life.js','roofs.js','garden.js','airmail.js'])+"\n// ==== V23 CARD AIR END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 air ok')
