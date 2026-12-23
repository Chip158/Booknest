// Builds a playable copy with the new people:  node integrate.js [--base <game.html>] [--out <folder>] [--test] [--mocha] [--quiet]
//   --base  the untouched game file (default: the shared base)      --out  folder for index.html (default out/all)
//   --test  adds window.__ev, the door the test scripts use (never in anything that ships)      --mocha  also builds k8, the quiet craft on the ghost (off: another track is rebuilding him)
// Every change to game code is one exact, unique text replacement below. A missing or doubled anchor is listed and nothing is written.
const fs=require('fs'),P=require('path'),J=require('./join.js'),arg=(n,d)=>{const i=process.argv.indexOf('--'+n);return i<0?d:process.argv[i+1]},has=n=>process.argv.includes('--'+n);
const BASE=arg('base','/tmp/claude-0/s/506499491324/scratchpad/base/index.html'),OUT=P.resolve(arg('out',P.join(__dirname,'out','all')));
let s=fs.readFileSync(BASE,'utf8'),n=0;const bad=[];
const rep=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0){bad.push((i<0?'NOT FOUND: ':'TWICE: ')+a.slice(0,110));return}s=s.slice(0,i)+b+s.slice(i+a.length);n++};
const opt=(a,b)=>{if(s.includes(a))rep(a,b)};   // an edit for code that only some game files have
const KIT=J.join();
// --- Mocha: folds, stitched hem, patch (only with --mocha) ---
if(has('mocha')){const GH='const GHOSTB=(()=>{const wkSm=(a,b,x)=>{x=(x-a)/(b-a);return x<=0?0:x>=1?1:x*x*(3-2*x)};\n'+J.k8()+'\nreturn{WGP,wkGhostGeo,wkGhostMap,wkGhostCraft,wkGhostCloth}})();\n',LA="const SEG=40,ghostGeo=new THREE.LatheGeometry(prof,SEG),gPos=ghostGeo.attributes.position,P=prof.length;";
 if(s.includes('const moL=')){// the ghost of the life track (vertex colours, own ramp, own outline): only soft folds, the cloth map, the stitched hem and the patch are laid on it
  rep(LA,GH+"prof.splice(3,0,new THREE.Vector2(.613,-.02));prof.splice(5,0,new THREE.Vector2(.583,.29));const SEG=56,ghostGeo=new THREE.LatheGeometry(prof,SEG),gPos=ghostGeo.attributes.position,P=prof.length;GHOSTB.wkGhostCraft(ghostGeo,P,SEG);");
  rep("const ghostMat=new ToonC({color:'#FFFDFD',vertexColors:true,","const ghostMat=new ToonC({color:'#FFFDFD',map:GHOSTB.wkGhostCloth(),vertexColors:true,")}
 else{rep(LA,GH+"const SEG=48,ghostGeo=GHOSTB.wkGhostGeo(SEG),gPos=ghostGeo.attributes.position,P=GHOSTB.WGP.length;");
  rep("side:THREE.DoubleSide,transparent:true,opacity:.96});ghostMat.userData.rim=1;","side:THREE.DoubleSide,transparent:true,opacity:.96,map:GHOSTB.wkGhostMap()});ghostMat.userData.rim=1;");
  rep("ghostMat.emissiveIntensity=.3+nightAmt*.35;","ghostMat.emissiveIntensity=.16+nightAmt*.42;")}
 rep("const a=new THREE.Mesh(new THREE.SphereGeometry(.15,12,10),ghostMat);","const ag=new THREE.SphereGeometry(.15,12,10),a=new THREE.Mesh(ag,ghostMat);{const u=ag.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.3,.93)}")}
// --- the kit, after chibiAnim; chibiAnim ends with the person's own pose ---
rep("setFaceB18(g,{eye,mouth})}\n","if(u.wk)WKIT.wkPose(u,dt,t);setFaceB18(g,{eye,mouth})}\nconst WKIT=(()=>{\n"+KIT.t+"\nreturn{wkMake,wkPose,wkPost,wkPlan,wkFit,wkRelook,wkTick,wkFrame,wkCast,wkWho,wkLight,wkFadeMat,wkWarm,wkEye,wkHold,WKX,WKM,WKY,wkUmb,FOLKB,WKSTAT,WKT,WFT,WKQ,you:wkYou}})();\n");
// --- the cast: whoever has a new look gets it, everybody else keeps the old body ---
rep("function castBuild(c){const L=c.look;let g;if(c.kind==='ghost')","function castBuild(c){const L=c.look;let g=WKIT.wkCast(c.id,c);if(g){if(g.userData.wk){g.userData.look=L;g.scale.setScalar(g.userData.wk.L.sc||1)}g.userData.castId=c.id;return g}if(c.kind==='ghost')");
rep("if(u.pv){r.full=[u.pv];","if(u.wk){if(String(c.id).startsWith('crowd'))r.near=14;r.full=[u.wk.near];r.lo=[u.lod1];r.cast=[u.wk.near];r.rig=1;r.d0=1}\n  else if(u.wk1){r.full=r.lo=r.cast=[u.M.BODY];r.two=false;r.d0=1}\n  else if(u.pv){r.full=[u.pv];");
rep("if(dc<=this.d0&&r.two)C.push(r);","if(dc<=(r.near||this.d0)&&r.two)C.push(r);");
rep("function tamBuild(c){","function tamBuild(c){{const g=WKIT.wkCast('tamarack',c);if(g){const u=g.userData;u.look=c.look;u.castId=c.id;return g}}");
rep("set(r,l){if(r.lvl===l)return;r.lvl=l;","set(r,l){if(r.lvl===l)return;r.lvl=l;if(r.obj.userData.wk)r.obj.userData.pv.visible=l>=0;");
// far people keep moving (same joints), at half the frame rate; a verb's arm is solved after the verb
rep("if(r.rig){if(r.lvl===0){chibiAnim(r.obj,dt,t);if(r.post)r.post(r,dt,t)}else r.obj.userData.lod1.position.y=","if(r.rig){const w=r.obj.userData.wk;if(w){const d=dt+(r.od||0);r.od=0;if(r.lvl===1&&(r.oe=!r.oe))r.od=d;else{w.late=1;const k=r.obj.userData.k;chibiAnim(r.obj,d,t);if(k.acc===0){if(r.post)r.post(r,d,t);WKIT.wkPost(r.obj.userData,d,t)}}}else if(r.lvl===0){chibiAnim(r.obj,dt,t);if(r.post)r.post(r,dt,t)}else r.obj.userData.lod1.position.y=");
rep("function b19Frame(dt,t){if((CHARLOD.acc-=dt)<=0){","function b19Frame(dt,t){WKIT.wkFrame(dt);if((CHARLOD.acc-=dt)<=0){WKIT.wkLight(typeof Y18==='object'&&Y18.wx==='night'?1:nightAmt,IN.on||RSV.on);");
rep("st.pose=W.sit&&!W.path.length?(W.spot==='bed'?'nap':'seat'):null;","st.pose=W.sit&&!W.path.length?(W.spot==='bed'?'nap':'seat'):null;st.lie=W.spot==='bed'?.18:0;st.fl=st.pose==='seat'?-.3:0;if(st.pose==='seat'&&u.wk)st.seat=seatTop(wObj,W.inside?'neighbor':null,wObj.position.y-.3);");
rep("r.mv=n.walk?1:0;st.mv=r.mv;const sv=","r.mv=n.walk?1:0;st.mv=r.mv;st.pace=TSPD[T.c.id];const sv=");
// the town sat everybody 34 cm above the floor (the old short legs), deep inside the chairs. Now the real chair is measured once per place, by a ray from above, and remembered
rep("st.look=sv?Math.sin(t*.8)*.15:n.chat?0:","if(st.pose==='seat'&&u.wk)st.seat=seatTop(r.obj,n.inP,r.obj.position.y);if(u.wk)u.wk.step=stepAt(T.c,n,u.wk.L);st.look=sv?Math.sin(t*.8)*.15:n.chat?0:");
// small keepers (L.step in their look) stand on a box while they are at their counter
rep("r.sv=sv&&G.act.fx==='ask';st.mv=0;","r.sv=sv&&G.act.fx==='ask';{const w=k.obj.userData.wk;if(w)w.step=w.L.step||0}st.mv=0;");
rep("function tDrive(r,dt,t){",`const SEATC={},SEATR=new THREE.Raycaster(),SEATD=new THREE.Vector3(0,-1,0);
function stepAt(c,n,L){if(!L.step||!c.k||n.walk)return 0;const p=byId[c.k.shop];if(!p)return 0;const w=toWorld(p,c.k.pos[0],c.k.pos[1]);return Math.hypot(n.x-w.x,n.z-w.z)<.45?L.step:0}
function seatTop(g,pid,fl){g.getWorldPosition(TWV);const x=TWV.x,z=TWV.z,k=Math.round(x*5)+','+Math.round(z*5);if(!(k in SEATC)){let y=null;if(!pid){for(const s of SEATS)if(Math.hypot(s.x-x,s.z-z)<1.3)y=s.y0+s.h}
    else{const I=byId[pid]&&byId[pid].inner;if(I&&I.isObject3D)try{I.updateWorldMatrix(true,true);const a=g.rotation.y;for(const d of [0,-.14,.14]){SEATR.set(TWV.set(x+Math.sin(a)*d,fl+.98,z+Math.cos(a)*d),SEATD);SEATR.near=0;SEATR.far=.8;const h=SEATR.intersectObject(I,true).find(q=>!q.object.isSkinnedMesh&&q.face);if(h){y=h.point.y;break}}}catch(e){}}
    SEATC[k]=y==null?fl+.46:y}return SEATC[k]-TWV.set(x,g.getWorldPosition(TWV).y,z).y}
function tDrive(r,dt,t){`);
// the fisherman holds his rod with his own stance; the old bobbing arm would make him put it away
rep("else if(p==='fish'){u.arms[1].rotation.x=","else if(p==='fish'&&!u.wk){u.arms[1].rotation.x=");
// the first game's own arm swings run every frame: they must not touch a new body (it moves at 5 Hz when far away and would flicker)
rep("for(const k of KEEPERS){if(!k.obj.visible)continue;const u=k.obj.userData,serving=","for(const k of KEEPERS){if(!k.obj.visible||k.obj.userData.wk)continue;const u=k.obj.userData,serving=");
rep("const ph=t*8;\n  u.legs.forEach((l,i)=>l.rotation.x=mv?","const ph=t*8;\n  if(!u.wk)u.legs.forEach((l,i)=>l.rotation.x=mv?");
rep("*.6:W.sit&&W.spot!=='bed'?-1.2:0);u.arms.forEach((a,i)=>","*.6:W.sit&&W.spot!=='bed'?-1.2:0);if(!u.wk)u.arms.forEach((a,i)=>");
rep("u.tail.rotation.y=Math.sin(t*1.8)*.35;u.head.rotation.y=W.cw?","if(!u.wk)u.tail.rotation.y=Math.sin(t*1.8)*.35;if(!u.wk)u.head.rotation.y=W.cw?");
// a faint in the talk: the whole person tips over
rep("pv=u&&u.pv;if(pv)pv.rotation.z=f.t<3.2","pv=u&&(u.wk?u.wk.flp||(u.wk.flp={rotation:{set z(v){u.wk.fz=v},get z(){return u.wk.fz||0}}}):u.pv);if(pv)pv.rotation.z=f.t<3.2");
// --- things the town hands out: broom, book, mug, umbrella, birthday hat ---
rep("if(best){const a=best.c.obj.userData.arms[1];if(pm.parent!==a)a.add(pm);pm.position.set(0,0,0);","if(best){const bu=best.c.obj.userData,a=bu.wk?bu.wk.R.grip[1]:bu.arms[1];if(pm.parent!==a)a.add(pm);{const z=bu.wk&&k==='sweep'?bu.wk.c.y(1.15)/.6:1;pm.scale.y=z;pm.position.set(0,bu.wk?.42*z:0,bu.wk?-.1:0)}");
rep("U.forEach((m,i)=>{const T=L[i];if(T){const g=T.c.obj;if(m.parent!==g)g.add(m);m.position.set(.3,(T.c.obj.userData.top||2)+.55,0);m.scale.setScalar(.8);","for(const T of TOWN.set){const w=T.c.obj&&T.c.obj.userData.wk;if(w)T.c.obj.userData.st.umb=L.includes(T)?1:0}U.forEach((m,i)=>{const T=L[i];if(T){const g=T.c.obj,uu=g.userData,gp=uu.wk?uu.wk.R.grip[1]:g;if(m.parent!==gp)gp.add(m);if(uu.wk){const h=(uu.top||2)+.2-uu.wk.c.y(1.72);m.position.set(-h*.18,h*.93,-.04);m.rotation.z=.2;m.scale.set(.8,h/1.2,.8)}else{m.rotation.z=0;m.position.set(.3,(T.c.obj.userData.top||2)+.55,0);m.scale.setScalar(.8)}");
rep("if(hm.parent!==hd)hd.add(hm);hm.position.set(.05,.98,0);","if(hm.parent!==hd)hd.add(hm);{const w=c.obj.userData.wk;hm.position.set(.05,w?w.hatY-w.B.neck[0]-.06:.98,w?w.c.hd[2]-(w.B.neck[1]||0)-.02:0)};");
rep("const sc=v.scale.y||1;m.position.set(.22/sc,2.25/sc,0);","const sc=v.scale.y||1;u.st.umb=on?1:0;if(u.wk){const gp=u.wk.R.grip[1],h=u.top+.04-u.wk.c.y(1.72);if(m.parent!==gp)gp.add(m);m.position.set(-h*.07,h,-.03);m.rotation.z=.07;m.scale.y=Math.max(.8,h/.98)}else m.position.set(.22/sc,2.25/sc,0);");
// the umbrellas themselves: cloth panels between ribs, a thin wooden stick with a crook
rep("TPROP.umb=[0,1,2,3].map(()=>tMesh([{g:'k',c:'#3a6fb0',p:[0,.15,0],s:[.85,.32,.85]},{g:'c',c:'#2a2a33',p:[0,-.45,0],s:[.02,1.15,.02]}]))","TPROP.umb=['#4a78b0','#b5483c','#5f7f52','#c99a3a'].map(c=>{const m=new THREE.Mesh(WKIT.wkUmb(c),CHIBI_MAT);m.castShadow=false;m.visible=false;scene.add(m);return m})");
rep("transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}),dome=new THREE.Mesh(new THREE.SphereGeometry(.78,16,6,0,Math.PI*2,0,Math.PI*.42),mat),","transparent:true,opacity:.6,vertexColors:true,depthWrite:false}),dome=new THREE.Mesh(WKIT.wkUmb('#ffffff',{part:1,up:.2}),mat),");
rep("stick=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1.05,6),new THREE.MeshLambertMaterial({color:'#5a4a3a'}));","stick=new THREE.Mesh(WKIT.wkUmb('#ffffff',{part:2,up:.5}),new THREE.MeshLambertMaterial({vertexColors:true}));");
rep("m.userData.mat.opacity=/clear/i.test(vr.nm||'')?.45:.85}","m.userData.mat.opacity=/clear/i.test(vr.nm||'')?.55:.97}");
rep("let m=u.umb;if(!on){if(m)m.visible=false;return}","let m=u.umb;if(!on){if(m)m.visible=false;u.st.umb=0;return}");
rep("function pAnim(r,dt,t){","function pAnim(r,dt,t){if(r.obj.userData.anim){r.obj.userData.anim(dt,t);return}");
// a parcel or a flower pot is carried with both arms
rep("C.env.visible=k==='env';","C.env.visible=k==='env';{const u=visitor.userData;if(u.wk){u.st.box=k?1:0;const p=WKIT.wkHold(u);C.g.position.set(0,p[0],p[1])}}");
rep("wObj.add(WP.pot)}WP.pot.visible=!!on}","wObj.add(WP.pot)}WP.pot.visible=!!on;{const u=wObj.userData;if(u.wk){u.st.box=on?1:0;const p=WKIT.wkHold(u);WP.pot.position.set(0,p[0],p[1]+.06)}}}");
// --- fades at the market stalls ---
rep("if(on&&!F.m){F.m=CHIBI_MAT.clone();","if(u.wk){if(on&&!F.m){F.m=WKIT.wkFadeMat();F.f={opacity:1,color:new THREE.Color(),visible:true}}for(const m of L)m.material=on?F.m:WKIT.WKM;const r=T.c.lod;if(r&&r.cast)for(const m of r.cast)m.castShadow=on?false:!!r.sh;return}\n  if(on&&!F.m){F.m=CHIBI_MAT.clone();");
rep("F.m.opacity=k;F.m.color.copy(CHIBI_MAT.color);F.m.emissive.copy(CHIBI_MAT.emissive);","F.m.opacity=k;if(!F.m.userData.wk){F.m.color.copy(CHIBI_MAT.color);F.m.emissive.copy(CHIBI_MAT.emissive)}");
// --- the little ghosts at night: a new sheet keeps following the light of the others ---
rep("const m=M.material.clone();m.transparent=true;m.opacity=.78;","const m=M.material.clone();if(m.userData.wk)WKIT.WKX.push(m);m.transparent=true;m.opacity=.78;");
// --- the walker ---
rep("function makeVisitor(){return makeYou()}","function makeVisitor(){return WKIT.FOLKB.guy?WKIT.you.make():makeYou()}\n{const a0=applyLook;applyLook=function(arr,o){const v=visitor,u=v&&v.userData;if(!u||!u.wk)return a0(arr,o);const L=youFix({look:arr}).look;if(S&&S.you)S.you.look=L.slice();u.pal=youPal(L);const n=WKIT.you.dress();if(!(o&&o.quiet)){try{save()}catch(e){}}return{look:L,rebuilt:n}}}");
rep("function youDress(){const u=visitor&&visitor.userData;","function youDress(){const u=visitor&&visitor.userData;if(u&&u.wk){Y18.hd=Y18.hood;return WKIT.you.dress()}");
rep("lanternUV(lit);u.lglow.visible=lit}","lanternUV(lit);u.lglow.visible=lit;if(u.wk)WKIT.you.dress()}");
rep("if((Y18.t4-=dt)<=0){Y18.t4=.25;","if((Y18.t4-=dt)<=0){Y18.t4=.25;WKIT.wkLight(Y18.wx==='night'?1:nightAmt,IN.on||RSV.on);");
rep("visitor.rotation.y=Y.yaw;\n    v.legs.forEach(l=>l.rotation.x=-1.4);v.arms.forEach(","visitor.rotation.y=Y.yaw;v.st.fl=Math.max(navFloor(Y.x+Math.sin(Y.yaw)*.5,Y.z+Math.cos(Y.yaw)*.5),Y.s.y0)-visitor.position.y;\n    if(!v.wk)v.legs.forEach(l=>l.rotation.x=-1.4);if(!v.wk)v.arms.forEach(");
opt("navFloor(YOU.x,YOU.z)+(YOU.moving?Math.abs(","navFloor(YOU.x,YOU.z)+(YOU.moving&&!visitor.userData.wk?Math.abs(");opt("navFloor(YOU.x,YOU.z)+flBob(dt,t)","navFloor(YOU.x,YOU.z)+flBob(dt,t)*(visitor.userData.wk?0:1)");   // two spellings: before and after the feel track; the new body has its own walk
rep("vcol:(()=>{const c=u.M.BODY.geometry.attributes.color.array;","vcol:(()=>{const A=u.M.BODY.geometry.attributes,c=(A.color||A.aC||{array:[1,1,1]}).array;");
rep("tp:['rain jacket','knit-cuff jacket','zip hoodie']","tp:['rain jacket','denim jacket','zip hoodie']");   // the default jacket is denim now, so it is called that
// --- Your Look: the camera stands further back for the taller man; the rows of tops, trousers, haircuts, hats and outfits show him wearing each choice (built one at a time, only what is on screen, only while nobody taps) ---
rep("d=por?5.6:3.2;","d=por?6.7:3.9;");
rep("CAM.push('look',{prio:3,target:visitor,tx:0,ty:.05,","CAM.push('look',{prio:3,target:visitor,tx:0,ty:por?.4:.24,");
rep("function ylRowsFor(k){",`const YLPIC={hs:[2,1],hat:[11,1],tp:[12,0],bt:[5,0]};let ylTap=0,ylPT=0;
function ylPics(only){if(!YL.el||!visitor.userData.wk)return;const L=youLook(),D=Math.min(2,Math.max(1,devicePixelRatio||1))>1?2:1,add=(b,A,hd,slot)=>{if(b.querySelector('canvas'))return;const cv=document.createElement('canvas'),w=hd?60:56,h=hd?60:88;cv.width=w*2;cv.height=h*2;cv.className='ylPic'+(hd?' hd':'');cv.setAttribute('aria-hidden','true');b.classList.add('pic');b.insertBefore(cv,b.firstChild);WKIT.you.want(cv,A,hd,slot)};
  WKIT.you.pq.length=0;for(const r of YL.el.querySelectorAll('.ylRow')){const n=r.dataset.row,P=YLPIC[n];if(!P&&n!=='rainy'&&n!=='fits')continue;r.querySelector('.ylOpts').classList.add('pics');r.querySelectorAll('button').forEach(b=>{const d=b.dataset;if(b.firstElementChild&&b.firstElementChild.tagName==='CANVAS'){const A=ylPicA(d,P,L);if(A)WKIT.you.want(b.firstElementChild,A,P?P[1]:0,n+(d.i||d.rt||d.wear));return}const A=ylPicA(d,P,L);if(A)add(b,A,P?P[1]:0,n+(d.i||d.rt||d.wear))})}
  ylTap=performance.now();if(!ylPT)ylPT=setInterval(()=>{if(!YL.on){clearInterval(ylPT);ylPT=0;WKIT.you.tick(0);return}if(performance.now()-ylTap>450&&!document.hidden)WKIT.you.tick(1)},110)}
function ylPicA(d,P,L){if(P&&d.k!=null){const A=L.slice();A[P[0]]=+d.i;if(P[0]===2)A[11]=0;return A}if(d.rt!=null)return rainyLook(+d.rt,L);if(d.wear!=null)return youFix({look:S.you.outfits[+d.wear]}).look;return null}
function ylRowsFor(k){ylRowsFor0(k);try{ylPics()}catch(e){}}
function ylRowsFor0(k){`);
rep("if(nb)nb.scrollTop=sc;try{thFill(YL.el)}catch(e){}","if(nb)nb.scrollTop=sc;if(nb)nb.addEventListener('scroll',()=>{ylTap=performance.now()-250},{passive:true});try{ylPics()}catch(e){}try{thFill(YL.el)}catch(e){}");
rep(".ylTx.on{background:#2b2433;color:#fff;border-color:#2b2433}",".ylTx.on{background:#2b2433;color:#fff;border-color:#2b2433}\n.ylOpts.pics{flex-wrap:nowrap;overflow-x:auto;margin:0 -12px;padding:0 12px 4px;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scrollbar-width:none}.ylOpts.pics::-webkit-scrollbar{display:none}.ylTx.pic{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;padding:4px 6px 7px;border-radius:16px;font-size:12px;line-height:1.15;width:84px;min-height:0}.ylTx.pic canvas{width:56px;height:88px;border-radius:11px;background:#f1e3c8}.ylTx.pic canvas.hd{width:68px;height:68px}.ylOpts.pics .ylTx:not(.pic){flex:0 0 auto}");
// --- the talk camera looks at the new eye heights; the person's program is compiled while the title is up ---
rep("TKH[0].set(YOU.x,navFloor(YOU.x,YOU.z)+1.5,YOU.z);","TKH[0].set(YOU.x,navFloor(YOU.x,YOU.z)+WKIT.wkEye(visitor,1.5),YOU.z);");
rep("Math.max(navFloor(TKW.x,TKW.z),TKW.y)+1.4,TKW.z);","Math.max(navFloor(TKW.x,TKW.z),TKW.y)+WKIT.wkEye(TK.c&&TK.c.obj,1.4),TKW.z);");
rep("TKV.y=navFloor(TKV.x,TKV.z)+(TK.id==='mocha'?.75:.35);return TKV}","TKV.y=navFloor(TKV.x,TKV.z)+(TK.id==='mocha'?.75:tkEye());return TKV}\nfunction tkEye(){return(WKIT.wkEye(visitor,1.5)+WKIT.wkEye(TK.c&&TK.c.obj,1.4))/2-1.1}");
rep("mm.y=navFloor(mm.x,mm.z)+(TK.id==='mocha'?.75:.35)}","mm.y=navFloor(mm.x,mm.z)+(TK.id==='mocha'?.75:tkEye())}");
rep("PREWARM.add('i5:b40',()=>{","PREWARM.add('wk:people',()=>WKIT.wkWarm());PREWARM.add('i5:b40',()=>{");
// --- THE HEIGHT OF THE GROUND. floorAt answered .12 everywhere outdoors, but nothing outdoors is .12 high except the promenade: the road is a slab whose top lies at .30 (people stood 18 cm deep in it),
//     pavements and door paths .14, the square .06, the sea wall .50, and the lawn 0 (people hovered 12 cm over it). groundTop knows the slabs; a kerb is climbed over 25 cm, so nobody jumps ---
rep("if(q.interior&&q.kind!=='home'&&inBuilding(q,x,z))return .3;return .12}",`if(q.interior&&q.kind!=='home'&&inBuilding(q,x,z))return .3;return groundTop(x,z)}
var GTOP=null,ROADTOP=.158;function groundTop(x,z){if(!GTOP){const L=[];for(const [a,b,c,d] of ROADS){const mx=(a+c)/2,mz=(b+d)/2,l=Math.hypot(c-a,d-b)/2,r=Math.atan2(c-a,d-b);L.push([mx,mz,Math.cos(r),Math.sin(r),5.5,l+5.5,.14],[mx,mz,Math.cos(r),Math.sin(r),3.5,l+3.5,ROADTOP])}
    for(const p of PLACES){const m=p.walk,g=m&&m.geometry&&m.geometry.parameters;if(g&&g.depth)L.push([m.position.x,m.position.z,Math.cos(m.rotation.y),Math.sin(m.rotation.y),g.width/2,g.depth/2,.14])}
    L.push([-57,-20,1,0,4,87.5,.12],[-61.5,0,1,0,1.5,250,.5],[133.2,0,1,0,1.6,7.8,.155]);const q=byId.square;if(q)L.push([q.x,q.z,1,0,q.w/2,q.d/2,.058]);GTOP=L;if(!PLACES.some(p=>p.walk)){const f=groundTop(x,z);GTOP=null;return f}}
  let y=0;for(const q of GTOP){if(q[6]<=y)continue;const dx=x-q[0],dz=z-q[1],a=Math.abs(dx*q[2]-dz*q[3])-q[4],b=Math.abs(dx*q[3]+dz*q[2])-q[5],o=a>b?a:b;if(o<.25){const h=o<=0?q[6]:q[6]*(1-o*4);if(h>y)y=h}}return y}`);
rep("shadowBlob.position.set(G.x,.12,G.z);","shadowBlob.position.set(G.x,navFloor(G.x,G.z)+.022,G.z);");
// --- the outfit wall of Drizzle Threads: the four looks hang there in the new clothes (built in five short steps after the start, one draw) ---
rep("OW.dbg={};OW.pts.forEach((s,j)=>{const L=rainyLook(OWL[j],LOOK_D),pal=owPal(L),parts=owParts(L);","OW.dbg={};OW.nf=WKIT.FOLKB.guy?1:0;if(OW.nf)for(let q=0;q<=OW.pts.length;q++)PREWARM.add('wk:wall'+q,()=>{try{const m=WKIT.you.wall(OW.pts,OWL.map(i=>rainyLook(i,LOOK_D)),OW.hats.map(h=>[h[0],h[1],h[2],rainyLook(h[3],LOOK_D)]),q);if(m){p.inner.add(m);OW.forms=m}}catch(e){console.error('wall',e)}return WKIT.wkWarm()});\n  (OW.nf?[]:OW.pts).forEach((s,j)=>{const L=rainyLook(OWL[j],LOOK_D),pal=owPal(L),parts=owParts(L);");
rep("OW.hats.forEach((h,j)=>{const L=rainyLook(h[3],LOOK_D),pal=Object.assign(owPal(L),RAW),parts=owHat(L);","(OW.nf?[]:OW.hats).forEach((h,j)=>{const L=rainyLook(h[3],LOOK_D),pal=Object.assign(owPal(L),RAW),parts=owHat(L);");
rep("{const s=OW.pts[1],parts=owSatchel();","if(!OW.nf){const s=OW.pts[1],parts=owSatchel();");
// --- only in files that have it: the life track draws a book and a phone in his old hands; the new body brings its own (p-guy.js) ---
opt("if(!u||!u.you||!u.pv)return;const ps=v.visible?u.st.pose:null,","if(!u||!u.you||!u.pv||u.wk)return;const ps=v.visible?u.st.pose:null,");
if(has('test')){const i=s.lastIndexOf('\n})();\n</script>');if(i<0)bad.push('NOT FOUND: end of the game script (only needed for --test)');else{s=s.slice(0,i)+'\nwindow.__ev=x=>eval(x);'+s.slice(i);n++}}   // before the last line of the game's closure, whatever stands there
if(bad.length){console.log('NOTHING WRITTEN. Anchors to repair in integrate.js:\n'+bad.join('\n'));process.exit(1)}
fs.mkdirSync(OUT,{recursive:true});const tmp=P.join(OUT,'.index'+process.pid);fs.writeFileSync(tmp,s);fs.renameSync(tmp,P.join(OUT,'index.html'));
if(!fs.existsSync(P.join(OUT,'three.min.js'))){const q=P.join(P.dirname(BASE),'three.min.js');fs.copyFileSync(fs.existsSync(q)?q:P.join(__dirname,'view','three.min.js'),P.join(OUT,'three.min.js'))}
if(!has('quiet'))console.log('ok',n,'edits, kit',(KIT.t.length/1024).toFixed(1)+' KB ->',P.join(OUT,'index.html'),Object.entries(KIT.used).filter(e=>e[1]!=='ok').map(e=>e.join(' ')).join(', '));
