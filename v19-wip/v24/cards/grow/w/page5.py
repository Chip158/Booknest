# python3 -I edits.py IN OUT : V24 card "grow". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('grow: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda p:open(os.path.join(H,p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# Corner Green makes room: the chess table goes to the lane, the two bushes and the sign to the edge
one("K.at(p);K.job='streets';K.sub(-1,0,.5,.3,0,0,()=>{K.cyl('#8E877D',0,.36,0,.12,.72,{n:8})","K.at(p);K.job='streets';K.sub(-5.1,0,5.2,.3,0,0,()=>{K.cyl('#8E877D',0,.36,0,.12,.72,{n:8})")
one("ST.chess=toWorld(p,-1,.5)","ST.chess=toWorld(p,-5.1,5.2)")
one("for(const [x,z] of [[-2,-1.5],[2.4,1.6]])V21.st.bush(T,x,z)","for(const [x,z] of [[6.6,-6.4],[-5.4,-7.4]])V21.st.bush(T,x,z)")
one("lines:[['AVAILABLE',20,'#fffaf2'],[p.name,17],['inquire at',13,'#5a6a7a'],['Town Hall',16,'#2f6f62']]","lines:p.cls==='O'?[['TAKEN',20,'#fffaf2'],[p.name,17],['ask the ghost',14,'#5a6a7a'],['Town Hall',16,'#2f6f62']]:[['AVAILABLE',20,'#fffaf2'],[p.name,17],['inquire at',13,'#5a6a7a'],['Town Hall',16,'#2f6f62']]")
one("const g=pbG(w/2-1.6,d/2-.6,0);T.add(g);for(const sx of [-.85,.85])","const g=p.cls==='O'?pbG(-8.7,5.1,0):pbG(w/2-1.6,d/2-.6,0);T.add(g);for(const sx of [-.85,.85])")
F=['1-ship.js','2-ghost.js','3-stage.js','4-steps.js','5-open.js','6-fly.js']+(['7-more.js'] if os.path.exists(os.path.join(H,'7-more.js')) else [])+['8-town.js','9-round.js']
one(END,"// ==== V24 CARD GROW ====\n"+"\n".join(rd(f) for f in F).replace("(()=>{const PI=Math.PI,V3=THREE.Vector3","(()=>{try{const PI=Math.PI,V3=THREE.Vector3",1)+"\n}catch(e){GRW.err='boot '+e.message;console.error('grow boot',e)}})();\n// ==== V24 CARD GROW END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 grow ok')
