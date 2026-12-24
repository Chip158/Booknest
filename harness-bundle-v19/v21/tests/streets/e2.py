p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep("""ST.cloudG=()=>{if(ST.cG)return ST.cG;const P=[],A=[],I=[],n=7,rows=[[-.5,.62,.74],[-.12,.92,.8],[.32,.98,1.02],[.7,.66,.95]],V=(x,y,z,k)=>{P.push(x,y,z);A.push(k);return P.length/3-1};
 const bot=V(0,-.62,0,.7),R=rows.map(([y,r,k],j)=>Array.from({length:n},(_,i)=>{const a=(i+(j%2)*.5)/n*2*PI,t=(i+j)%2?1.2:.8;""","""// critic: 8 round instead of 7, the lobes .12 instead of .2 deep, so it reads as a soft clump close up and not as cut paper (64 triangles instead of 56)
ST.cloudG=()=>{if(ST.cG)return ST.cG;const P=[],A=[],I=[],n=8,rows=[[-.52,.6,.74],[-.14,.93,.8],[.3,.97,1.02],[.68,.68,.95]],V=(x,y,z,k)=>{P.push(x,y,z);A.push(k);return P.length/3-1};
 const bot=V(0,-.6,0,.7),R=rows.map(([y,r,k],j)=>Array.from({length:n},(_,i)=>{const a=(i+(j%2)*.5)/n*2*PI,t=(i+j)%2?1.11:.9;""")
open(p,'w',encoding='utf8').write(s);print('ok')
