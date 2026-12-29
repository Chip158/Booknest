# python3 -I edits.py IN OUT : V25 card "eve" (Dec 31, 20:30 to 23:36). A small block in the page (1-page.js), everything else in a second file (far/*.js, tool of card across) that is only fetched on this day and on the first morning
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));N='/tmp/claude-0/s/506499491324/scratchpad/v24';sys.path.insert(0,N+'/cards/across');from far import far
s=open(sys.argv[1],encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('eve: NOT ONCE (%d)'%s.count(END))
# card lens asks whether it is the last evening: from 20:30 to 23:36 it works as on other days (asked for in FOUND/w4-rooms.md; if it stands there already it is left alone)
def soft(a,b,who):
    global s
    n=s.count(a)
    if n==1:s=s.replace(a,b)
    print('eve: %s %s'%(who,'ok' if n==1 else 'NOT FOUND (%d), left as it is'%n))
if "window.EVE&&EVE.on())" not in s:
    soft("if(!L.on||eve()||V2D.on","if(!L.on||eve()&&!(window.EVE&&EVE.on())||V2D.on",'lens');soft("&&!BOOT.el&&!eve()?hand():''","&&!BOOT.el&&(!eve()||window.EVE&&EVE.on())?hand():''",'lens swing')
s=s.replace(END,open(H+'/1-page.js',encoding='utf8').read().strip()+"\n"+END)
F=sorted(f for f in os.listdir(H+'/far') if f.endswith('.js') and f[0].isdigit())
s=far(s,'eve',[H+'/far/'+f for f in F],sys.argv[2]);open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 eve ok')
