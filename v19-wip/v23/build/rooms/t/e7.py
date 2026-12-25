p='2-rooms.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("  for(const q of HMWK)if(q.slot==='shelf'||q.slot==='rug'||q.slot==='picture'){q.day=1e9;q.g.visible=false}if(nest&&KS&&KS.m&&KS.m.polM)KS.m.polM.visible=false;\n",r'''  // (looked at once a second: some of it is hung up later, some of it he hangs up himself) the old small shelf goes, the radio stands on the sill, and a painting of his that hung where the window is now hangs above the small door
  const tidy=()=>{for(const q of HMWK)if((q.slot==='shelf'||q.slot==='rug'||q.slot==='picture')&&q.day<1e8){q.day=1e9;q.g.visible=false}if(typeof KS==='object'&&KS&&KS.m&&KS.m.polM)KS.m.polM.visible=false;
   const v=new THREE.Vector3(),I=new THREE.Matrix4().copy(p.obj.matrixWorld).invert(),Mx=new THREE.Matrix4();for(const o of p.inner.children){if(o.name!=='inLowWalls'&&!o.userData.pf)continue;o.traverse(m=>{if(!m.isMesh||!m.geometry||m.geometry.userData.rdS)return;m.geometry.userData.rdS=1;const P=m.geometry.attributes.position;if(!P||P.count>4000)return;m.updateMatrixWorld(true);Mx.multiplyMatrices(I,m.matrixWorld);let n=0;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(Mx);if(v.x>-2.02&&v.x<-1.08&&v.y>1.85&&v.y<2.16&&v.z<-6.1){P.setXYZ(i,0,-4,0);n++}}if(n)P.needsUpdate=true})}
   try{const m=MUS&&MUS.radioM;if(m&&m.position.z<-6.15&&Math.abs(m.position.x-cx-.42)>.05){m.position.set(cx+.42,wy+.17,z0+.32);m.rotation.y=-.12}}catch(e){}
   const L=p.obj.children.filter(c=>c.isGroup&&c!==p.inner&&Math.abs(c.position.z+6.62)<.06&&c.position.y>3.2&&c.position.x>-5.9&&c.position.x<3.9&&c.children.length&&c.children.length<5&&!c.name);let door=0;for(const c of L)if(!c.userData.rdH&&c.position.x>-.6&&c.position.x<1.7)door=1;for(const c of L){if(c.userData.rdH)continue;const b=new THREE.Box3().setFromObject(c),w=Math.max(b.max.x-b.min.x,b.max.z-b.min.z);if(c.position.x+w/2<cx-w/2-1.05-.5||c.position.x-w/2>-.75)continue;c.userData.rdH=[c.position.x,c.position.y,c.scale.x];if(!door){door=1;const k=Math.min(1,1.62/w);c.scale.multiplyScalar(k);c.position.set(.60,4.42,c.position.z)}else{c.scale.multiplyScalar(Math.min(1,.84/w));c.position.set(-5.42,3.7,c.position.z)}}};
  let tt=0;X.an.push(['home',t=>{if(t>tt||t<tt-5){tt=t+1;E(tidy)}}]);E(tidy);
''')
open(p,'w',encoding='utf8').write(s)
