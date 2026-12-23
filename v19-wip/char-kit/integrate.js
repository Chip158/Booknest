// builds the study copy b/char-b/index.html from the untouched orig-index.html + src/k*.js
const fs=require('fs'),D=__dirname;let s=fs.readFileSync(D+'/orig-index.html','utf8');const k=i=>fs.readFileSync(D+'/src/k'+i+'.js','utf8');let n=0;
const rep=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0&&!rep.multi)throw new Error((i<0?'not found: ':'twice: ')+a.slice(0,90));s=s.slice(0,i)+b+s.slice(i+a.length);n++};
// --- Mocha: folds, stitched hem, patch ---
const GH='const GHOSTB=(()=>{const wkSm=(a,b,x)=>{x=(x-a)/(b-a);return x<=0?0:x>=1?1:x*x*(3-2*x)};\n'+k(8)+'\nreturn{WGP,wkGhostGeo,wkGhostMap}})();\n';
rep("const SEG=40,ghostGeo=new THREE.LatheGeometry(prof,SEG),gPos=ghostGeo.attributes.position,P=prof.length;",GH+"const SEG=48,ghostGeo=GHOSTB.wkGhostGeo(SEG),gPos=ghostGeo.attributes.position,P=GHOSTB.WGP.length;");
rep("side:THREE.DoubleSide,transparent:true,opacity:.96});ghostMat.userData.rim=1;","side:THREE.DoubleSide,transparent:true,opacity:.96,map:GHOSTB.wkGhostMap()});ghostMat.userData.rim=1;");
rep("const a=new THREE.Mesh(new THREE.SphereGeometry(.15,12,10),ghostMat);","const ag=new THREE.SphereGeometry(.15,12,10),a=new THREE.Mesh(ag,ghostMat);{const u=ag.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.3,.93)}");
rep("ghostMat.emissiveIntensity=.3+nightAmt*.35;","ghostMat.emissiveIntensity=.16+nightAmt*.42;");
// --- the kit, after chibiAnim ---
rep("setFaceB18(g,{eye,mouth})}\n","if(u.wk)WKIT.wkPose(u,dt,t);setFaceB18(g,{eye,mouth})}\nconst WKIT=(()=>{\n"+[1,2,3,4,5,6,7].map(k).join('\n')+`
// taps: a simple box per person instead of testing thousands of skinned triangles
const RI=new THREE.Matrix4(),RR=new THREE.Ray(),RB=new THREE.Box3(),RP=new THREE.Vector3();const rayBox=function(rc,hits){const g=this.parent;if(!g)return;RI.copy(g.matrixWorld).invert();RR.copy(rc.ray).applyMatrix4(RI);const w=g.userData.wk?g.userData.wk.B.sh[0]+.12:.35;RB.min.set(-w,0,-.3);RB.max.set(w,g.userData.top||2.1,.34);if(!RR.intersectBox(RB,RP))return;RP.applyMatrix4(g.matrixWorld);const d=rc.ray.origin.distanceTo(RP);if(d>=rc.near&&d<=rc.far)hits.push({distance:d,point:RP.clone(),object:this})};
const wkRay=g=>{for(const q of g.children)if(q.isSkinnedMesh)q.raycast=rayBox;return g};
return{wkMake:(l,o)=>wkRay(wkMake(l,o)),wkPose,WKM,WKY,FOLKB,WKSTAT,WKT,WFT,wkHex}})();
`);
// --- the cast: whoever has a new look gets it ---
rep("function castBuild(c){const L=c.look;let g;if(c.kind==='ghost')","function castBuild(c){const L=c.look;let g;const nb=WKIT.FOLKB[String(c.id).startsWith('crowd')?'':c.id];if(nb){g=WKIT.wkMake(c.id);const u=g.userData;u.look=L;u.bob=1;g.scale.setScalar(nb.sc||1);g.userData.castId=c.id;return g}if(c.kind==='ghost')");
rep("if(u.pv){r.full=[u.pv];","if(u.wk){r.full=[u.wk.near].concat(u.hold?[u.hold]:[]);r.lo=[u.lod1];r.cast=[u.wk.near];r.rig=1;r.d0=r.full.length}\n  else if(u.pv){r.full=[u.pv];");
rep("else r.obj.userData.lod1.position.y=r.mv?Math.abs(Math.sin(t*9))*.06:0}","else if(r.obj.userData.wk)chibiAnim(r.obj,dt,t);else r.obj.userData.lod1.position.y=r.mv?Math.abs(Math.sin(t*9))*.06:0}");
rep("FACE_MAT.color.setRGB(f,f,f)}\n","FACE_MAT.color.setRGB(f,f,f);{const ins=IN.on||RSV.on,q=ins?.94:1+.42*na;WKIT.WKM.color.setRGB(q,q,q);WKIT.WKM.emissive.copy(CHIBI_MAT.emissive).multiplyScalar(ins?.4:1)}}\n");
rep("const a=best.c.obj.userData.arms[1];if(pm.parent!==a)a.add(pm);pm.position.set(0,0,0);","const bu=best.c.obj.userData,a=bu.wk?bu.wk.R.hand[1]:bu.arms[1];if(pm.parent!==a)a.add(pm);pm.position.set(0,bu.wk?.35:0,bu.wk?-.06:0);");
// --- the walker ---
rep("function makeVisitor(){return makeYou()}",`// the walker on the new kit: his saved look (skin, hair, eyes, jacket, trousers, shoes, bag) recolours the look table
function wkYouLook(A){const F=WKIT.FOLKB.guy,L=Object.assign({},F),d=LOOK_D,W=JSON.parse(JSON.stringify(F.wear)),set=(k,c)=>{const w=W.find(q=>q[0]===k);if(w)w[1].c=c};L.wear=W;L.shoes=JSON.parse(JSON.stringify(F.shoes));
  if(A[0]!==d[0])L.fur=L.skin=L.paw=LOOKP.sk[A[0]];if(A[1]!==d[1]){L.hairC=LOOKP.hc[A[1]];L.hair2='#'+new THREE.Color(L.hairC).lerp(new THREE.Color('#e0b080'),.3).getHexString();L.browC='#'+new THREE.Color(L.hairC).multiplyScalar(.75).getHexString()}
  if(A[3]!==d[3])L.iris=LOOKP.ec[A[3]][1];if(A[4]!==d[4])set('jacket',LOOKP.jk[A[4]][1]);if(A[5]!==d[5])set('trousers',LOOKP.bt[A[5]][1]);if(A[6]!==d[6])L.shoes.m[0]=LOOKP.sh[A[6]][1];if((A[7]|0)!==1)L.pack=0;return L}
function makeVisitor(){const L=youLook(),g=WKIT.wkMake(wkYouLook(L),{mat:WKIT.WKY,shadow:true}),u=g.userData,o=()=>{const q=new THREE.Object3D();q.visible=false;return q};u.M.HOODU=null;u.M.HOODD=null;const hu=o(),hd=o();Object.defineProperty(u.M,'HOODU',{value:hu,enumerable:false});Object.defineProperty(u.M,'HOODD',{value:hd,enumerable:false});
  const ln=new THREE.Mesh(LANT_G,YFACE_MAT);ln.visible=false;const lg=glow('#ffc070',1.25,.7,false);lg.position.set(.17,.95,-.36);lg.visible=false;u.pv.add(ln,lg);Object.assign(u,{lantern:ln,lglow:lg,pal:youPal(L),you:1,bob:0,emY:2.5});Y18.keys=null;lanternUV(false);
  faceAtlasGuy(YFACE_C,LOOKP.ec[L[3]][1],!!L[8],u.pal.hcd,L[13]|0,u.pal.sk);YFACE.needsUpdate=true;return g}
{const a0=applyLook;applyLook=function(arr,o){const v=visitor,u=v&&v.userData;if(!u||!u.wk)return a0(arr,o);const L=youFix({look:arr}).look;if(S&&S.you)S.you.look=L.slice();const g=WKIT.wkMake(wkYouLook(L),{mat:WKIT.WKY,shadow:true}),N=g.userData;u.wk.near.geometry.dispose();u.lod1.geometry.dispose();u.wk.near.geometry=N.wk.near.geometry;u.lod1.geometry=N.lod1.geometry;u.wk.F=N.wk.F;u.wk.Ff=N.wk.Ff;u.wk.kn=u.wk.kf='';u.pal=youPal(L);if(!(o&&o.quiet)){try{save()}catch(e){}}return{look:L,rebuilt:1}}}`);
rep("YMAT.emissive.setRGB(.035+NW.er*na,.03+NW.eg*na,.03+NW.eb*na)}}","YMAT.emissive.setRGB(.035+NW.er*na,.03+NW.eg*na,.03+NW.eb*na);WKIT.WKY.color.copy(YMAT.color).multiplyScalar(IN.on||RSV.on?.84/1.16:1/1.16);WKIT.WKY.emissive.copy(YMAT.emissive).multiplyScalar(IN.on||RSV.on?.4:1)}}");
// --- a door for the study's scripts (not for the live game) ---
rep('// W3-END\n})();','// W3-END\nwindow.__ev=x=>eval(x);\n})();');
fs.writeFileSync(D+'/site/index.html',s);console.log('ok',n,'edits, kit',([1,2,3,4,5,6,7,8].map(k).join('').length/1024).toFixed(1),'KB');
