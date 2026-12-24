p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep("""for(const [x,z] of [[-26.5,kz(0,1)],[16.5,kz(0,1)],[44,kz(0,-1)],[-12,kz(-48,1)]]){K.hydrant(x,z,{y:.2,ry:K.rr(0,6)});""","""// critic: the kit's hydrant (640 triangles) and bin (650) drawn with the same outline and colours at about 260 and 250, so the street things stay inside the card's +12k
const hyd=(x,z,ry)=>K.sub(x,.2,z,ry,0,0,()=>{const c='#C9503C',d='#E3B04B';K.lathe(c,0,0,0,[[0,0],[.19,0],[.19,.05],[.13,.08],[.125,.40],[.155,.44],[.12,.49],[.12,.52]],8);K.lathe(d,0,.52,0,[[.135,0],[.12,.07],[.07,.13],[.03,.14],[.03,.19],[0,.19]],8);
 for(const [a,b,r,ry2] of [[-1,0,.055,PI/2],[1,0,.055,PI/2],[0,1,.07,0]]){const nx=a?a*.15:0,nz=b*.15;K.sub(nx,a?.33:.3,nz,ry2,PI/2,0,()=>{K.lathe(c,0,-.05,0,[[r,0],[r,.1]],6);K.lathe(d,0,.05,0,[[0,0],[r+.012,0],[r+.012,.05],[0,.05]],6)})}});
const bin2=(x,z,ry)=>K.sub(x,.2,z,ry,0,0,()=>{const c='#2F5A4C';K.lathe('#1F2422',0,0,0,[[0,.04],[.235,.04],[.235,.84]],9);for(let i=0;i<8;i++){const a=i/8*2*PI;K.box(J(c,.05),Math.sin(a)*.262,.44,Math.cos(a)*.262,.1,.8,.026,{ry:a,e:.008,j:.01,no:'bud'})}
 for(const y of [.09,.78])K.lathe(c,0,y,0,[[.262,-.03],[.292,0],[.262,.03]],10);K.lathe(c,0,.86,0,[[.30,0],[.31,.03],[.24,.09],[.12,.09],[.12,.07],[0,.07]],10);K.lathe('#151817',0,.93,0,[[.122,0],[0,0]],8)});
for(const [x,z] of [[-26.5,kz(0,1)],[16.5,kz(0,1)],[44,kz(0,-1)],[-12,kz(-48,1)]]){hyd(x,z,K.rr(0,6));""")
rep("""{K.bin(x,z,{y:.2,ry});V21.circ.push([x,z,.32,'bin'])}""","""{bin2(x,z,ry);V21.circ.push([x,z,.32,'bin'])}""")
open(p,'w',encoding='utf8').write(s);print('ok')
