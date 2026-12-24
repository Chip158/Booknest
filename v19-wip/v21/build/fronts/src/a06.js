// solid while they stand there: pumpkins and hay of the season
FRO.col=(x,z,a,b)=>{if(x==null){for(let i=COLX.length;i--;)if(COLX[i].k==='fr')COLX.splice(i,1);return}const q=[x,z,a,b];q.k='fr';COLX.push(q)};
FRO.rack={};FRO.rc={records:'#C98F2A',bookstore:'#7A3044',petstore:'#A04058',phones:'#34406A',thrift:'#C98A2E',studio:'#6E4566',bikes:'#C9504A',arcade:'#FF5FA2',bakery:'#A8485A',threads:'#5E4A78',cinema:'#B98A34',lantern:'#3A3648',library:'#A9B43A'};
// a wreath that belongs to the leaf: its place in the shared wreath mesh follows the door (doorPose calls wrSync)
FRO.wreath=(f,K0,B,col)=>{const d=DOORS.find(q=>q.pid===f.id&&!q.back),L=d&&d.leaves[d.leaves.length-1];if(!L)return 0;const y=(d.kind==='dutch'?L.lh-.34:L.lh*.89),mk=(yy,z,sx,sy,sz)=>{const o=new THREE.Object3D();o.position.set(L.sg*L.lw/2,yy,z);o.scale.set(sx,sy,sz);L.piv.add(o);return o};if(d.wrO)for(const o of d.wrO)if(o.o.parent)o.o.parent.remove(o.o);/* (three.js r128 has no removeFromParent) */
 d.wrO=[{o:mk(y,.12,.54,.54,.54),im:K0.im,i:K0.n()}];K0.add(0,-50,0,0,1,1,1,col);if(B){d.wrO.push({o:mk(y-.23,.19,.20,.13,.07),im:B.im,i:B.n()});B.add(0,-50,0)}FRO.wrSync(d);return 1};
FRO.wrSync=d=>{for(const q of d.wrO){q.o.updateWorldMatrix(true,false);q.im.setMatrixAt(q.i,q.o.matrixWorld);q.im.instanceMatrix.needsUpdate=true}};
