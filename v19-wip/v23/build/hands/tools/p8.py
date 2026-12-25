p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("function callMo(m){let ok=0;try{ok=hgCan()","""// a hug can wait until your hands are free
let hby=0,hbz=-9;{const f=hgCan;hgCan=function(){if(SNW.cur||SNW.hop||SNW.ed||SNW.sc)hbz=T;return !hby&&!HG.ph&&T-hbz<6&&T>=hbz?false:f.apply(this,arguments)}}
const moCan=()=>{hby=1;try{return hgCan()&&!HG.ph&&mocha.visible&&!G.sleep}catch(e){return false}finally{hby=0}};
function callMo(m){let ok=0;try{ok=moCan()""")
one("ok=moCan()&&!HG.ph&&mocha.visible&&hy(G.x-m.x,G.z-m.z)<24&&!G.sleep}","ok=moCan()&&hy(G.x-m.x,G.z-m.z)<24}")
one("try{ok=hgCan()&&!HG.ph&&mocha.visible&&!G.sleep&&hy(G.x-m.x,G.z-m.z)<7}","try{ok=moCan()&&hy(G.x-m.x,G.z-m.z)<7}")
open(p,'w',encoding='utf8').write(s)
