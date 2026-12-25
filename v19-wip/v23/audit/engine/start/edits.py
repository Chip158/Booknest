#!/usr/bin/env python3
# V23 start sample: python3 -I edits.py IN OUT (fog.html and block.js lie beside it)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rd=lambda n:open(os.path.join(H,n),encoding='utf8').read().strip()
one('<div class="bb"><i id="bootB"></i></div></div></div>','<div class="bb"><i id="bootB"></i></div></div></div>'+rd('fog.html'))
# the one place in the start where everything still waited: the two small shaders of the last picture step were asked for at once, and the browser answered only when all the others before them were ready
one("renderer.compile(postScene,postCam)}catch(e){PROGS.err=","await BOOT.run(compG(null,postCam,postScene,null,1))}catch(e){PROGS.err=")
one("BOOT.done();// V20 speed","// ==== V23 START ====\n"+rd('block.js')+"\n// ==== V23 START END ====\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 start ok')
