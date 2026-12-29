# python3 -I edits.py IN OUT : V25 card "some": "Somebody", at the station. In the page one appointment and what is kept (0-page.js); the scene in the second file (far/some.js, tool of card across; src/mk.sh puts it together)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
X=os.path.join(H,'..','across')
if not os.path.exists(X+'/far.py'):X='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across'
sys.path.insert(0,X);from far import far
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('some: NOT ONCE (%d)'%s.count(END))
s=far(s,'some',[H+'/far/some.js'],sys.argv[2])
s=s.replace(END,open(H+'/0-page.js',encoding='utf8').read().strip()+"\n// ==== V25 CARD SOME END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 some ok')
