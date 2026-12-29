# python3 -I edits.py IN OUT : V24 card "keep". A small block in the page (1-page.js), everything else in the second file (far/*.js, tool of card across)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));X='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across'
sys.path.insert(0,X);from far import far
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('keep: NOT ONCE (%d)'%s.count(END))
s=s.replace(END,open(H+'/1-page.js',encoding='utf8').read().strip()+"\n"+END)
s=far(s,'keep',[H+'/far/'+f for f in ['1-snap.js','2-hand.js','3-album.js','4-next.js','9-end.js']],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 keep ok')
