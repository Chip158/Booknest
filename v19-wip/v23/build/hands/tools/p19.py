p='src/2-fish.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
a=s.index("T=.756,rod_=[");b=s.index("const A_=mergeParts(rod_,null)")
blk=s[a:b]
blk=blk.replace("Q('c',","Q('cy:1,1,1,6',").replace("Q('s8',","Q('sp:7,5',").replace("'cy:1,.80,1,11'","'cy:1,.80,1,9'").replace("'t:.17,.012,5,14'","'t:.17,.012,3,10'").replace("'t:.15,.009,4,9,3.1416'","'t:.15,.009,3,6,3.1416'").replace("'sp:8,6'","'sp:6,4'").replace("Q('k','#2F4A44'","Q('cy:.01,1,1,6','#2F4A44'").replace("'t:.06,.008,4,10'","'t:.06,.008,3,6'").replace("[.010,.24,.010]","[.010,.24,.010]")
blk=blk.replace("i=>Q('cy:1,1,1,6',","i=>Q('cy:1,1,1,3',")
s=s[:a]+blk+s[b:]
one("Q('t:.06,.008,3,6'","Q('t:.06,.008,3,6'")
open(p,'w',encoding='utf8').write(s)
p='src/1-snow.js';s=open(p,encoding='utf8').read()
one("let lkL=[],lkt=0;","""// what moves or is built anew (snow people, balls, rods) is never folded away with a tree or a roof
{const no=o=>/^(snow(man|ball|trail|gone)|snwIt|fsh)/.test(o.name||''),w=P=>{const k=P.skip;P.skip=k?o=>no(o)||k(o):no;return P};for(const P of FLX.L)w(P);const f=flPeel;flPeel=function(o){return f.call(this,o&&w(o))}}
let lkL=[],lkt=0;""")
open(p,'w',encoding='utf8').write(s)
