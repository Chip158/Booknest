import re
p='1-light.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("for(const q of RM3.patches)q[1].visible=false;R.halos(p)}","for(const q of RM3.patches)q[1].visible=false;R.halos(p);if(im.parent!==scene){INX.keep.add(im);scene.add(im)}/* (the street and all that hangs in it is hidden while he is in a room) */}")
open(p,'w',encoding='utf8').write(s)
p='2-rooms.js';s=open(p,encoding='utf8').read()
one("{gd:HMS.fairM,vc:HMS.fairM});g.traverse(","{gd:X.fm,vc:X.fm});g.traverse(")
one(" const add=(G,fn,o)=>{"," // small bulbs, shades and paper moons that shine by themselves (the material of the lit parts of the rooms: no new program)\n X.fm=new THREE.MeshBasicMaterial({vertexColors:true});X.fm.name='rmLit2';\n const add=(G,fn,o)=>{")
one(" STYLE.skyHooks.push(()=>{if(!IN.on||X.off)return;"," STYLE.skyHooks.push(()=>{if(!IN.on||X.off)return;{const po=wdX.po==null?1:wdX.po,k=(.86+.14*nightAmt)*(.35+.65*po);X.fm.color.setRGB(k,k*(.98-.04*nightAmt),k*(.94-.16*nightAmt))}")
open(p,'w',encoding='utf8').write(s)
