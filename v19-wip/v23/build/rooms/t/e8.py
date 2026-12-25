p='2-rooms.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one(" X.oldHome=(p,G)=>{const HL=[],MX=[];",r''' // from the third good night on a framed photograph of the two of them stands on the window sill (the newest one he pinned, kept or posted)
 X.keep=(G,x,y,z,ry)=>{let id=null;try{if(!S.gn||!(S.gn.n>=3))return;const K=photoKeep();id=[...K.pins.slice().reverse(),...K.album.slice().reverse(),...K.posts].filter(k=>PHOTOS[k])[0]}catch(e){}if(!id||X.kid===id&&X.kg&&X.kg.parent===G)return;if(X.kg&&X.kg.parent)X.kg.parent.remove(X.kg);X.kid=id;const g=X.kg=new THREE.Group();G.add(g);g.position.set(x,y,z);g.rotation.set(-.10,ry,0,'YXZ');
  const S1=X.kS||(X.kS=sheet(128,128,(g,W,H)=>{g.fillStyle='#F6EEDC';g.fillRect(0,0,W,H)})),im=new Image();im.onload=()=>{const c=S1.g,k=Math.max(112/im.width,112/im.height);c.fillStyle='#F6EEDC';c.fillRect(0,0,128,128);c.save();c.beginPath();c.rect(8,8,112,112);c.clip();c.drawImage(im,64-im.width*k/2,60-im.height*k*.45,im.width*k,im.height*k);c.restore();S1.t.needsUpdate=true};im.src=PHOTOS[id];
  add(g,()=>{K.box('#C9A24A',0,.25,-.02,.54,.54,.05,{e:.02});K.box('#8A5F40',0,.12,-.12,.10,.24,.03,{e:.01,rx:.5})},{seed:7});g.add(quads(S1.m,[[0,.25,.012,.45,.45,0,0,[0,0,1,1]]]))};
 X.oldHome=(p,G)=>{const HL=[],MX=[];''')
one("  let tt=0;X.an.push(['home',t=>{","  X.re.home=()=>X.keep(G,cx-.42,wy+.01,z0+.36,.16);X.re.home();\n  let tt=0;X.an.push(['home',t=>{")
one("X.re={};X.go=","X.go=");one("(()=>{const X={G:{},an:[],err:null,b:{}}","(()=>{const X={G:{},an:[],err:null,b:{},re:{}}")
open(p,'w',encoding='utf8').write(s)
