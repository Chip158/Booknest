p='src/2-fish.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("[-96.2,-20.5,-1,0],[-88.5,-15.8,0,1],[-98.2,14.5,-1,0],[-84.5,9.8,0,-1],[-88.2,46.5,-1,0],[-74.5,41.8,0,-1]","[-84,-34.2,0,-1],[-88.5,-15.8,0,1],[-98.2,14.5,-1,0],[-71,9.8,0,-1],[-76,50.2,0,1],[-74.5,41.8,0,-1]")
one("let n=Math.abs(o)*4;","let n=Math.abs(Math.abs(o)-.2)*4;")
open(p,'w',encoding='utf8').write(s)
