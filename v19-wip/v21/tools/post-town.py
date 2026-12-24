# python3 -I post-town.py IN OUT : last small items on the joined town, before swapkit. Each names itself; "must" ones stop when the text is missing.
import sys
s=open(sys.argv[1],encoding='utf8').read();skip=[]
def ed(name,a,b,must=0):
    global s
    n=s.count(a)
    if n!=1:
        assert not must,(name,n);skip.append(f'{name} ({n})');return
    s=s.replace(a,b)
# 1 the arcade's walls: our own pixel pictures (umbrella, salmon) instead of the exact aliens of a famous game
if "arcade(p){const I=[['..#.....#..'" in s:
    i0=s.index(" arcade(p){const I=[['..#.....#..'");i1=s.index("];for(const w of ['r','l','b'])U.on(p,w,z=>K.glow('arcade:main'",i0)
    s=s[:i0]+" arcade(p){const I=[['.....#.....','...#####...','.#########.','###########','#..#.#.#..#','.....#.....','.....#.....','.....#..#..','......##...'],['...####....#','.########.##','##.#########','############','.########.##','...####....#']"+s[i1:]
assert "'..#.....#..'" not in s,'alien still there'
# 2 the snack cart no longer stands in front of Town Hall's door
ed('cart',"kCart(-38.1,34.3,Math.PI/2);kCrate(-37,31,Math.PI/2);kPile(-36.8,40.4,.7)","kCart(-37,38.5,Math.PI/2);kCrate(-37,41.2,Math.PI/2);kPile(-36.4,43,.7)",1)
# 3 the white lamp by the park path looks at the path
ed('crook',"kCrook(73.8,20.4,Math.PI/2)","kCrook(73.8,20.4,-Math.PI/2)",1)
# 4 "Take me there": the gum wall shows gum, the little theatre its box office
ed('arrive gum',"V21.arrive.gumwall={from:[-48.7,2.3,-13.5],to:[-48.7,1.6,-26]};","V21.arrive.gumwall={you:[-43.2,-24.7],cam:[-50.4,2.5,-24.2],look:[-34,2.1,-25.4],snd:'plip'};V21.arrive.ghostlight={you:[-48.75,-19.8],cam:[-48.7,2.2,-13.2],look:[-48.7,1.5,-26],snd:'bell'};",1)
# 5 the park's walk: the version tested with the new lake path
ed('park walk',"{x:p.id==='park'?p.x-20.9:p.dx-(p.id==='park'?6:0),z:p.dz}","{x:p.dx-(p.id==='park'?6:0),z:p.dz}")
# 6 a seat that was taken away (a room's furniture goes when you leave) must not stop his legs
ed('seat guard','if(YS.no>=0&&Math.hypot(YOU.x-SEATS[YS.no].x,YOU.z-SEATS[YS.no].z)>2.2)YS.no=-1;','if(YS.no>=0&&(!SEATS[YS.no]||Math.hypot(YOU.x-SEATS[YS.no].x,YOU.z-SEATS[YS.no].z)>2.2))YS.no=-1;',1)
# 7 market hours: nobody strolls the market while the own shop is open
for n,a,b in [('wren am',"['wren',8.6,10.1","['wren',8.6,9.8"),('otis',"['otis',18.6","['otis',19.1"),('kip',"['kip',18.5","['kip',19.1"),('wren pm',"['wren',18.6","['wren',19.1"),('bea',"['bea',18.6","['bea',19.1")]:ed('market hours '+n,a,b)
# 8 the painted depth of the hall belongs to the view from outside only
ed('hall picture',"o.name='mkdeep';o.userData.keep=1;o.userData.dyn=1;","o.name='mkdeep';o.userData.keep=1;o.userData.dyn=1;o.userData.inX=1;")
# 9 the Fogwell's roof benches offer Sit (they were registered in a form the button does not know)
ed('roof benches',"seatAdd(P,w.x,w.z,yaw+P.ry,'the Sound and the Needle'","seatAdd('fogwell',w.x,w.z,yaw+P.ry,'the Sound and the Needle'",1)
# 10 fog only softens him a little (he went down to 30 %: the owner wants his white sheet), and never while he is being introduced
ed('fog who',"const g=WEATHER.kind==='fog'&&V.out&&!V.near?1:0,","const g=WEATHER.kind==='fog'&&V.out&&!V.near&&!R16.on?1:0,",1)
ed('fog how',"ghostMat.opacity=1-(.72-.2*u)*e;b29Hull.material.opacity=.55-(.36-.16*u)*e;shell.castShadow=e<.4;V.fe=e}","ghostMat.opacity=1-(.16-.06*u)*e;b29Hull.material.opacity=.55-(.06-.03*u)*e;V.fe=e*.3}",1)
open(sys.argv[2],'w',encoding='utf8').write(s);print('post-town ok, skipped:',skip or 'none')
