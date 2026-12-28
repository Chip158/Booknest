# judge's copy of card grow: the five old lines stay in the page, the nine files go into the second file ("grow")
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));C=os.path.dirname(os.path.dirname(H));sys.path.insert(0,C+'/across');from far import far
G=os.environ.get('GROW_SRC') or C+'/grow';OLD=open(G+'/edits.py',encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('jgrow: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
END="BOOT.done();// V20 speed: all is built, the clock may run"
# the five old lines, taken from the owner's own edits.py
for l in OLD.split('\n'):
    if l.startswith('one(') and 'END' not in l:exec(l)
F=[f for f in ['1-ship.js','2-ghost.js','3-stage.js','4-steps.js','5-open.js','6-fly.js','7-more.js','8-town.js','9-round.js'] if os.path.exists(os.path.join(G,f))]
b="\n".join(open(os.path.join(H if os.path.exists(os.path.join(H,f)) else G,f),encoding='utf8').read().strip() for f in F).replace("const GRW=window.__GRW=","const GRW=window.GRW=window.__GRW=",1).replace("(()=>{const PI=Math.PI,V3=THREE.Vector3","(()=>{try{const PI=Math.PI,V3=THREE.Vector3",1)+"\n}catch(e){GRW.err='boot '+e.message;console.error('grow boot',e)}})();\nreturn {ok:1};\n"
import re
b=re.sub(r"(?<![\w.$'])(HAP|MND|__FAR)(?=\.)",r'window.\1',b);b=re.sub(r'(?<![\w.$])devicePixelRatio','window.devicePixelRatio',b)
open(H+'/all.js','w',encoding='utf8').write(b)
s=far(s,'grow',[H+'/all.js'],sys.argv[2])
one(END,"// ==== V24 GROW PAGE ====\nsetTimeout(()=>ACR.load('grow').catch(e=>console.warn('grow later',e.message)),2200);\n// ==== V24 GROW PAGE END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 jgrow ok')
