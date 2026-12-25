p='2-rooms.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("(g,W)=>{const c=['#A8504A','#D3A24E'","(g,W)=>{g.fillStyle='#A8504A';g.fillRect(0,0,256,256);const c=['#A8504A','#D3A24E'")
one("for(const q of P){K.sph('#FFE3A0',q[0],q[1]-.05,q[2],.055,{n:6,m:4});HL.push([q[0],q[1]-.05,q[2],.20,'#FFB95E',.42,1])}for(const t of [.25,.75])MX.push([a[0]+(b[0]-a[0])*t,4.6,a[2]+(b[2]-a[2])*t,4.6,.20,'#FFD79A',{o:1}])}});","P.forEach((q,i)=>{if(!i||i===P.length-1)return;K.sph('#FFE3A0',q[0],q[1]-.05,q[2],.055,{n:6,m:4});HL.push([q[0],q[1]-.05,q[2],.20,'#FFB95E',.42,1])});for(const t of [.25,.75])MX.push([a[0]+(b[0]-a[0])*t,4.6,a[2]+(b[2]-a[2])*t,4.6,.20,'#FFD79A',{o:1}])}});")
one("X.hero={home:-.045,","X.hero={home:.0,")
one("[2.6,2.1,-4.0,'#FFB45E']],ml:MX","[2.5,2.0,-3.9,'#FFB45E',.42,.7]],ml:MX")
one(" // his own furniture never goes where the window seat is\n",r''' // what he had put where the window seat is now stands a step further (nothing is written down: the list he keeps stays as it is)
 {const f=nestItems;let a0=null,b0=null;nestItems=function(){const L=f.apply(this,arguments);if(X.off||!S||!S.v2fresh||!Array.isArray(L))return L;if(L===a0)return b0;a0=L;b0=L;try{const B=[-4.75,-6.9,-.75,-5.45],hit=(a,b,m)=>a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m,box=e=>{const it=catItem(e.code);if(!it||it.cat==='rug'||it.cat==='wall'||it.cat==='wpap'||it.cat==='flor')return null;const [w,d]=dFp(it,e.rot);return[e.lx-w,e.lz-d,e.lx+w,e.lz+d]},own=L.filter(e=>!e.pre&&e.placed&&e.r===0&&typeof e.lx==='number'),q=own.filter(e=>{const b=box(e);return b&&hit(b,B,-.05)});if(!q.length)return L;
   const R=[B,[1.2,-6.9,4.1,-3.1],[-.8,-6.9,1.5,-4.9],[-1.5,-3.5,1.5,-2.7],[HMN.box[0]-.7,HMN.box[1]-.6,HMN.box[0]+.7,HMN.box[1]+.6],[HMN.pile[0]-.6,HMN.pile[1]-.55,HMN.pile[0]+.6,HMN.pile[1]+.55]].concat(own.filter(e=>!q.includes(e)).map(box).filter(Boolean)),mv=new Map();
   for(const e of q){const b=box(e),w=(b[2]-b[0])/2,d=(b[3]-b[1])/2;let best=null,bd=1e9;for(let x=-5.7+w;x<=3.7-w;x+=.25)for(let z=-5.3+d;z<=.7-d;z+=.25){const c=[x-w,z-d,x+w,z+d],k=Math.hypot(x-e.lx,z-e.lz)+(x>-1.2&&x<1.2?.8:0);if(k<bd&&!R.some(r=>hit(c,r,.12))){bd=k;best=[x,z,c]}}if(best){mv.set(e,Object.assign({},e,{lx:best[0],lz:best[1]}));R.push(best[2])}}
   if(mv.size)b0=L.map(e=>mv.get(e)||e)}catch(e){if(!X.err)X.err='items:'+e.message}return b0}}
 // his own furniture never goes where the window seat is
''')
open(p,'w',encoding='utf8').write(s)
p='1-light.js';s=open(p,encoding='utf8').read()
one("lightsAwake(p.id,h,o)?1:.35}","lightsAwake(p.id,h,o)?1:.55}")
one("put(l.x,IN.fy+(l.y>1.5?1.62:l.y),l.z,1.05,'#FFB766',.42)","put(l.x,IN.fy+(l.y>1.5?1.80:l.y),l.z,1.35,'#FFB766',.55)")
open(p,'w',encoding='utf8').write(s)
