# python3 -I edits.py IN OUT : V25 card "tales": five little stories of neighbours that go on from day to day. In the page only what is kept of them and the fetching (0-page.js); the stories in the second file (far/tales.js, tool of card across; src/mk.sh puts it together)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
X=os.path.join(H,'..','across')
if not os.path.exists(X+'/far.py'):X='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across'
sys.path.insert(0,X);from far import far
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('tales: NOT ONCE (%d)'%s.count(END))
s=far(s,'tales',[H+'/far/tales.js'],sys.argv[2])
s=s.replace(END,open(H+'/0-page.js',encoding='utf8').read().strip()+"\n// ==== V25 CARD TALES END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 tales ok')
