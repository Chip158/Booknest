import sys
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1: raise SystemExit('frost NOT ONCE %d %s'%(n,a[:100]))
    s=s.replace(a,b)
one("if(!S)for(const t of LKV.M){const q=cl(t.x,t.z);q.M.push(t);q.n+=LKN*5}",
"""if(S){LKV.M.length=0;const Kc=x=>new THREE.Color(x);for(const t of trees)if(t.maple){const h=Math.abs(Math.round(t.x*7+t.z*13));LKV.M.push({x:t.x,z:t.z,s:t.s||1,v:h%5,a:h%7,k:.98,h:.98,ci:Kc('#F4F8FF'),co:Kc('#FFFFFF'),cs:Kc('#C3D2EC')})}}
 for(const t of LKV.M){const q=cl(t.x,t.z);q.M.push(t);q.n+=(S?LKFN:LKN)*5}""")
one("const G=lkCrown(t.v),R2=","const G=S?lkFrost(t.v):lkCrown(t.v),R2=")
one("function lkBushL(v){","""const LKFN=620;function lkFrost(v){const C=lkFrost.c||(lkFrost.c=[]);if(C[v])return C[v];const [g,,W,A]=V21.st.crownG(v);return C[v]=lkLeaves(g,A,{n:LKFN,L:.46,W:.12,lo:-.55,hi:.22,wild:1.5,up:-.9,seed:9150+v*17,wv:W})}
function lkBushL(v){""")
open(sys.argv[2],'w',encoding='utf8').write(s)
