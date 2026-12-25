p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("const BGc=[],bg_=","// the material of snow: the town's own (the bright rim of the people made a glass ball of it in the shade). The same program as the walls and fences\nconst SNM=new ToonC({vertexColors:true});\nconst BGc=[],bg_=")
one("m.g=new THREE.Mesh(undefined,CHIBI_MAT);m.g.name='snowman';","m.g=new THREE.Mesh(undefined,SNM);m.g.name='snowman';")
one("new THREE.Mesh(bg_(SNW.L.length%3),CHIBI_MAT);m.name='snowball';","new THREE.Mesh(bg_(SNW.L.length%3),SNM);m.name='snowball';")
one("const TR=new THREE.Mesh(tg,CHIBI_MAT);","const TR=new THREE.Mesh(tg,SNM);")
one("const mine=()=>","// no window opens round him in our own pictures: he stands beside the snow person, not behind him\n{const f=pxPort;pxPort=function(){f.apply(this,arguments);if(mine())PX3.U.pP.value.w=0}}\nconst mine=()=>")
open(p,'w',encoding='utf8').write(s)
