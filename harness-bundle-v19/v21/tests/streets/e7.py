p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
# willow: the hanging strands go into the near-only shore part (from more than 75 units the island is a few pixels)
rep("""if(lc){for(let k=0;k<4;k++)K.sph(J(lc[k%3],.06),cr[0]+Math.cos(k*1.6)*.8,cr[1]+.15,cr[2]+Math.sin(k*1.6)*.7,.9,{sy:.55,n:8,m:4});for(let k=0;k<18;k++){""","""if(lc){for(let k=0;k<4;k++)K.sph(J(lc[k%3],.06),cr[0]+Math.cos(k*1.6)*.8,cr[1]+.15,cr[2]+Math.sin(k*1.6)*.7,.9,{sy:.55,n:8,m:4});ST.wil=[cr,lc]}}
  // the small things round the shore go into one part that is drawn only within 75 units of the lake (B: ST.lakeTick)
  const det=K.part(()=>{
  // critic: the willow's hanging strands are near-only too
  if(ST.wil){const [cr,lc]=ST.wil;for(let k=0;k<18;k++){""")
rep("""K.box(J(lc[k%3],.08),x,cr[1]-L/2+.2,z,.16,L,.05,{ry:-a+PI/2,rx:K.rr(-.08,.08),no:'d',e:.01})}}}
 // the bark path""","""K.box(J(lc[k%3],.08),x,cr[1]-L/2+.2,z,.16,L,.05,{ry:-a+PI/2,rx:K.rr(-.08,.08),no:'d',e:.01})}}""")
open(p,'w',encoding='utf8').write(s);print('ok')
