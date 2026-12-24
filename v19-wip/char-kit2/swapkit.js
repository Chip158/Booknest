// Puts the new people into a game that already has the people kit inside:
//   node swapkit.js --base <game.html> --out <folder> [--test] [--quiet] [--loose]
//     --test   also adds window.__ev, the door of the test scripts (never in anything that ships)
//     --loose  goes on although a file of src was replaced by its last good copy (else it stops: never half a file)
//     EXTRA=<folder> before it joins the s6-*.js and p-*.js of that folder too, as everywhere
// integrate.js puts the kit into a game WITHOUT people (the hooks: who is drawn, how he sits, umbrellas, talk camera ...). This one leaves those hooks alone and does three things:
//   1. the closure WKIT is replaced by src/. What OTHER people changed inside the kit since it was put in (the start in slices, the night light, the wardrobe's memory ...) is found by comparing
//      with the kit as it was first put in (swap/) and laid on the new kit line by line, whatever it is. Two people on one line = it stops and shows the line.
//   2. KIT: small changes the new kit needs to work with those edits.      3. GAME: numbers around the kit that belonged to the tall bodies.
// Nothing is written unless every anchor stands exactly once, the page parses and every name the game asks of the kit is handed out. A part of the game that a file does not have (the camera round, the snow tracks ...) is skipped and said so. It may run again on its own result.
const fs=require('fs'),os=require('os'),P=require('path'),vm=require('vm'),crypto=require('crypto'),{spawnSync}=require('child_process'),J=require('./join.js');
const A=process.argv,arg=(n,d)=>{const i=A.indexOf('--'+n);return i<0?d:A[i+1]},has=n=>A.includes('--'+n),SW=P.join(__dirname,'swap');
const die=(...m)=>{console.log('NOTHING WRITTEN. '+m.join('\n'));process.exit(1)};
const BASE=arg('base'),OUT=arg('out');if(!BASE||!OUT)die('usage: node swapkit.js --base <game.html> --out <folder> [--test]');if(!fs.existsSync(BASE))die('no such file: '+BASE);
let s=fs.readFileSync(BASE,'utf8');if(/\r\n/.test(s))die('the game file has Windows line ends');if(s.includes('window.__ev=x=>eval(x);'))die('this is a TEST copy (window.__ev is inside). Give the clean file.');
const count=(t,q)=>{let n=0,i=-1;while((i=t.indexOf(q,i+1))>=0)n++;return n},short=t=>JSON.stringify(t.length>150?t.slice(0,150)+'...':t),bad=[],done=[],skip=[];
// one exact replacement in text t. Already there = fine (second run)
const put=(t,name,a,b,where)=>{if(Array.isArray(a))a=count(t,b)===1?a[0]:a.find(x=>count(t,x)===1)||a[0];/* the text of the game first, then what older versions of this script had put there */const nb=count(t,b),na=count(t,a);if(nb===1&&na===(b.includes(a)?count(b,a):0)){done.push(name+' (was there)');return t}
  if(na!==1){bad.push(`${na?'TWICE OR MORE':'NOT FOUND'} in ${where}, "${name}": ${short(a)}`);return t}done.push(name);const i=t.indexOf(a);return t.slice(0,i)+b+t.slice(i+a.length)};

// ---------- 1. the kit ----------
const HEAD='const WKIT=(()=>{\n',RET='\nreturn{wkMake,wkPose',i0=s.indexOf(HEAD);
if(i0<0)die('There is no people kit in '+BASE+' (looked for "const WKIT=(()=>{"). A game without people is a case for integrate.js.');if(count(s,HEAD)>1)die('the kit stands twice in this file');
const i1=s.indexOf(RET,i0);if(i1<0)die('NOT FOUND: the end of the kit ("return{wkMake,wkPose...")');const i2=s.indexOf('\n',i1+1),oldRet=s.slice(i1+1,i2);let oldKit=s.slice(i0+HEAD.length,i1+1);
if(!/^return\{[^{}]*you:wkYou\}\}\)\(\);$/.test(oldRet))die('the last line of the kit looks different: '+short(oldRet));
const jn=J.join({}),old=Object.entries(jn.used).filter(e=>e[1]!=='ok');if(old.length&&!has('loose'))die('a file of the kit does not parse: '+old.map(e=>e[0]).join(', ')+'. (--loose uses its last good copy.)');
const hash=t=>crypto.createHash('md5').update(t).digest('hex').slice(0,10);
// ---------- 1a. what the new kit needs to live with the edits of others. It is done before the comparison and kept in the copy in swap/, so that a second run does not take it for somebody's edit ----------
let kit=jn.t;const K=(name,a,b)=>{kit=put(kit,name,a,b,'the new kit')};
if(oldKit.includes('const WKA=[]')){// the game paints the cloth sheet later, in slices. The storybook kit paints three of its cells anew: that has to wait in the same queue, or the old fur is painted over the new
  const L=kit.match(/^ cell\(WT\.\w+,t=>\{.*\}\);$/gm)||[];if(L.length!==3)bad.push('NOT FOUND in the new kit: the three painted cloths of s1.js ("cell(WT.fur,t=>{...});"), found '+L.length);else for(const l of L)K('cloth in the queue: '+l.slice(6,14),l+'\n',' WKA.push(()=>'+l.slice(1,-1)+');\n');
  K('cloth sheet sent once more at the end',' WKT.needsUpdate=true}\n// ---------- 2. face sheet: the storybook eye',' WKA.push(()=>{WKT.needsUpdate=true})}\n// ---------- 2. face sheet: the storybook eye');
  if(!/WKIT\.WKA\.splice\(0\)/.test(s))bad.push('the kit queues its cloth sheet (WKA), but nothing in the game empties the queue ("WKIT.WKA.splice(0)")')}
{const n=count(kit,'WKT.image');if(n!==1)bad.push('the cloth sheet (WKT.image) is drawn on in '+n+' places of the kit, 1 is known (s1.js): put the new one into the queue WKA as well')}
K('taps: heads are wider than shoulders now',"w=Math.min(.62,u.wk?u.wk.B.sh[0]+.12:.35)","w=Math.min(.62,u.wk?Math.max(u.wk.B.sh[0]+.12,.24*(u.wk.L.hs||1)):.35)");
const fresh=kit;
// ---------- 1b. what others changed since ----------
// which kit was put into this game? The first one (b/char, unmarked) or one of ours (marked with its number)
const MK=/^\/\*KIT2 (\w+)\*\/\n/,mk=MK.exec(oldKit),orig=P.join(SW,mk?'kit-'+mk[1]+'.txt':'first-kit.txt'),onum=mk?mk[1]:'874064a049';
if(!fs.existsSync(orig))die(orig+' is not there. It is the kit as it was first put into this game, and without it nobody can tell what others changed since.'+(mk?'':' (first-kit.txt = the kit closure of v20/base.html, or b/char/src joined.)'));
if(mk)oldKit=oldKit.slice(mk[0].length);const first=fs.readFileSync(orig,'utf8');if(hash(first)!==onum)die(orig+' was changed (it should carry the number '+onum+').');
const tmp=fs.mkdtempSync(P.join(os.tmpdir(),'swapkit-')),F=n=>P.join(tmp,n);let carried=[];
try{fs.writeFileSync(F('new'),fresh);fs.writeFileSync(F('first'),first);fs.writeFileSync(F('game'),oldKit);
  const m=spawnSync('git',['merge-file','-p','--diff3',F('new'),F('first'),F('game')],{encoding:'utf8',maxBuffer:1<<28});if(m.error||m.status<0||m.status>127)die('git merge-file does not run: '+(m.error||m.stderr));
  const ln=t=>t.split('\n'),cut=(t,n)=>t.replace(new RegExp('^(.{'+n+'}).*'),'$1 ...');
  if(m.status){const c=m.stdout.split(/^<<<<<<< .*$/m).slice(1).map(x=>x.split(/^>>>>>>> .*$/m)[0].split('\n').map(l=>'    '+cut(l,220)).join('\n'));die(`${c.length} place(s) in the kit were changed by somebody in the game AND by the new kit. Bring the change into src/ by hand (top: new kit, middle: as it was, bottom: in the game):`,...c)}
  kit=m.stdout;
  // proof: every line that others added is in the result, every line they took away is gone
  const D=spawnSync('git',['diff','--no-index','--no-color','-U0',F('first'),F('game')],{encoding:'utf8',maxBuffer:1<<28}).stdout.split('\n').filter(l=>/^[+-](?![+-]{2} )/.test(l)),S=new Set(ln(kit)),O=new Set(ln(fresh)),G=new Set(ln(oldKit));
  for(const l of D){const t=l.slice(1);if(t.trim().length<4)continue;if(l[0]==='+'&&!S.has(t))bad.push('LOST: a line somebody added to the kit did not arrive: '+short(t));if(l[0]==='-'&&S.has(t)&&!G.has(t))bad.push('STILL THERE: a line somebody replaced in the kit: '+short(t));if(l[0]==='+')carried.push((O.has(t)?'(already in src) ':'')+cut(t.trim(),110))}
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
const add=['wkKeeper:WPR.keeperLook','wkLift','wkRad'].filter(x=>!oldRet.includes(x)),newRet=oldRet.replace('you:wkYou}})();',add.map(x=>x+',').join('')+'you:wkYou}})();');
const num=hash(fresh);s=s.slice(0,i0)+HEAD+'/*KIT2 '+num+'*/\n'+kit+newRet+s.slice(i2);
// everything the game asks of the kit must be handed out
{const used=new Set([...(s.slice(0,i0)+s.slice(s.indexOf(newRet)+newRet.length)).matchAll(/WKIT\.(\w+)/g)].map(m=>m[1])),out=new Set([...newRet.matchAll(/[{,](\w+)/g)].map(m=>m[1]));for(const u of used)if(!out.has(u))bad.push('the game uses WKIT.'+u+', but the kit does not hand it out')}

// ---------- 3. numbers around the kit ----------
// G(name, mark, a, b): mark = a text that shows that this part of the game is in the file; '' = every file must have it
const G=(name,mark,a,b)=>{if(mark&&!s.includes(mark)){skip.push(name);return}s=put(s,name,a,b,'the game')};
// who stands behind a counter: the real counter is measured once (a ray from above, as for the chairs) and small people get a wooden box, so that head and shoulders show. The box is one shared shape, drawn only while somebody stands on it
{const step=(cap,up)=>`const KSH={};let KSB=null;
function ksTop(k){if(k.id in KSH)return KSH[k.id];const p=byId[k.shop],I=p&&p.inner;if(!I||!I.isObject3D)return 0;let h=0;try{I.updateWorldMatrix(true,true);const o=toWorld(p,k.pos[0],k.pos[1]),fl=floorAt(o.x,o.z),dx=k.ask[0]-k.pos[0],dz=k.ask[1]-k.pos[1],l=Math.hypot(dx,dz)||1,T=seatTris(I,o.x,o.z,fl);
    for(const d of [.45,.65,.85,1.05]){if(d>l-.3)break;const w=toWorld(p,k.pos[0]+dx/l*d,k.pos[1]+dz/l*d);for(const y of seatAt(T,w.x-o.x,w.z-o.z))if(y<1.6)h=Math.max(h,y)}}catch(e){}return KSH[k.id]=h}
function ksStep(k,u){const w=u&&u.wk;if(!w)return 0;if(w.L.step)return w.L.step;const h=ksTop(k),n=h>.7?Math.min(${cap},h+${up}-w.B.neck[0]):0;return n>.05?n:0}
function ksBox(u){const w=u.wk,b=u.ksb,on=w.stp>.03&&!w.L.step;if(!on){if(b)b.visible=false;return}if(!KSB)KSB=mergeParts([{g:'b',c:'#a8794a',p:[0,-.5,0],s:[.62,1,.46]},{g:'b',c:'#c0915c',p:[0,-.03,0],s:[.66,.06,.5]},{g:'b',c:'#7d5630',p:[0,-.52,.002],s:[.624,.06,.462]}],null);let m=b;if(!m){m=u.ksb=new THREE.Mesh(KSB,CHIBI_MAT);u.pv.add(m)}m.visible=true;m.scale.y=w.stp}
function stepAt(c,n,L,u){if(!c.k||n.walk)return 0;const p=byId[c.k.shop];if(!p)return 0;`;// the box: neck .36 above the counter, so that what they hold is seen as well (first version: .42 and .24)
G('counters: the keepers step up','',['function stepAt(c,n,L){if(!L.step||!c.k||n.walk)return 0;const p=byId[c.k.shop];if(!p)return 0;',step('.42','.24')],step('.5','.36'))}
G('counters: height of the step','','return Math.hypot(n.x-w.x,n.z-w.z)<.45?L.step:0}','return Math.hypot(n.x-w.x,n.z-w.z)<.45?ksStep(c.k,u):0}');
G('counters: people of the town','','if(u.wk)u.wk.step=stepAt(T.c,n,u.wk.L);','if(u.wk){u.wk.step=stepAt(T.c,n,u.wk.L,u);ksBox(u)}');
G('counters: keepers','','{const w=k.obj.userData.wk;if(w)w.step=w.L.step||0}','{const v=k.obj.userData;if(v.wk){v.wk.step=ksStep(k,v);ksBox(v)}}');
// talking: the crowns of the heads (hats left out), the cheeks and the width of the picture
G('talk camera: crowns','','TKHT[0].copy(TKH[0]).y+=.4;TKHT[1].copy(TKH[1]).y+=.38;',"{const cr=(o,d)=>{const w=o&&o.userData&&o.userData.wk;return w?clamp(w.hatY-w.c.hd[1],.32,.62):d};TKHT[0].copy(TKH[0]).y+=cr(visitor,.4);TKHT[1].copy(TKH[1]).y+=cr(TK.id!=='mocha'&&TK.c&&TK.c.obj,.38)}");
G('talk camera: room for wide heads','function v2Cheek(',['dist=clamp((sep/2+.68)/(tH*.9),5.5,11.5)','dist=clamp((sep/2+.8)/(tH*.9),5.5,11.5)',"dist=clamp((sep/2+.8)/(tH*.9),TK.c&&TK.c.kind==='pet'?3.9:5.5,11.5)"],"dist=clamp((sep*.42+(TK.id==='mocha'?1.02:.8))/(tH*.9),TK.c&&TK.c.kind==='pet'?3.9:5,11.5)");
G('talk camera: a head at the edge','function v2Cheek(',['Math.abs(TKW2.x)+.4/(h.distanceTo(TKCP)','Math.abs(TKW2.x)+.48/(h.distanceTo(TKCP)'],"Math.abs(TKW2.x)+(h===TKH[1]&&TK.id==='mocha'?.68:.48)/(h.distanceTo(TKCP)");
G('talk camera: cheeks','function v2Cheek(','function v2Cheek(ry,yw){const cx=Math.cos(yw)*.27,cz=-Math.sin(yw)*.27;','function v2Cheek(ry,yw){const cx=Math.cos(yw)*.36,cz=-Math.sin(yw)*.36;');
// two wide heads must stand side by side in the picture, not one behind the other (small heads could afford it)
{const f0="fc=TK.id==='board'?0:Math.max(0,-nd-.1)*4+Math.max(0,-yd-.45)*3",sb="+Math.max(0,1-Math.abs(ex*Math.cos(yw)-ez*Math.sin(yw)))*14;";
G('talk camera: heads side by side, the face of the neighbour','function tkShot(',[f0+';',f0+sb],"fc=TK.id==='board'?0:Math.max(0,.42-(TK.id==='mocha'?Math.cos(Math.atan2(cx,cz)-G.yaw-clamp(Math.atan2(Math.sin(Math.atan2(ex,ez)-G.yaw),Math.cos(Math.atan2(ex,ez)-G.yaw)),-1.1,1.1)):nd))*6+Math.max(0,-yd-.86)*8"+sb);}   // nd = how far round the camera stands towards the neighbour's face (0 = pure side view), yd = the same for the walker (-1 = straight behind him). Mocha turns only so far round when somebody comes from behind: there the camera looks for his face, wherever it points
// he sees the person he talks to: over the walker's shoulder, about 35 degrees round towards the other face. [turn, price]: only when that place is blocked the camera goes nearer to the side, and last of all behind the other one. e = which way round is over the walker's shoulder
G('talk camera: over his shoulder','function tkShot(',[`  for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,p?.42:.28,dist,Math.abs(o));
  if(best.off)for(const k of [.62,.72,.38,.28])for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,p?.42:.28,dist,Math.abs(o)+.25,k);
  if(best.hit)for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,.62,Math.max(3.6,dist*.8),1.5+Math.abs(o));`,
`  for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,p?.42:.28,dist,Math.abs(o));
  if(best.off)for(const k of [.62,.72,.38,.28])for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,p?.42:.28,dist,Math.abs(o)+.25,k);
  if(best.hit)for(const b of [a,a+Math.PI])for(const o of [0,.45,-.45])tryC(b+o,.62,Math.max(3.6,dist*.7),1.5+Math.abs(o));`],`  const AB=[[a,-1],[a+Math.PI,1]],FO=[[.61,0],[.45,.3],[.78,.35],[.25,1],[0,1.8],[-.45,4]];for(const [b,e] of AB)for(const [o,q] of FO)tryC(b+e*o,p?.4:.25,dist,q);
  if(best.off)for(const k of [.62,.72,.38,.28])for(const [b,e] of AB)for(const [o,q] of FO)tryC(b+e*o,p?.4:.25,dist,q+.25,k);
  if(best.hit)for(const [b,e] of AB)for(const [o,q] of FO)tryC(b+e*o,.62,Math.max(3.6,dist*.8),1.5+q);`);
// while they talk both heads come round to the camera by about 20 degrees (the kit eases it, k9 st.tk)
// somebody who walked right up to a wide head takes a step back first (1.4 apart, if there is room), or one head hides the other. The camera is chosen for the place where he will stand
G('talk: a step back','function b23Frame(','  {try{tkSettle()}catch(e){}let sh=null;try{sh=tkShot()}catch(e){}',`  {TK.bk=null;if(c&&c.obj.userData.wk)try{tkPos(id,TKW);const dx=YOU.x-TKW.x,dz=YOU.z-TKW.z,d=Math.hypot(dx,dz);if(d>.05&&d<1.4){const x=TKW.x+dx/d*1.4,z=TKW.z+dz/d*1.4;if(youFree(x,z))TK.bk={x,z}}}catch(e){}try{tkSettle()}catch(e){}let sh=null;const b0=TK.bk,x0=YOU.x,z0=YOU.z;if(b0){YOU.x=b0.x;YOU.z=b0.z}try{sh=tkShot()}catch(e){}YOU.x=x0;YOU.z=z0;`);
G('talk: heads turn to the camera','function b23Frame(','function b23Frame(dt,t){',`function tkTurn(o,m){const u=o&&o.userData;if(!u||!u.wk)return;o.getWorldDirection(TKW2);const a=Math.atan2(TKW2.x,TKW2.z);o.getWorldPosition(TKW2);const d=Math.atan2(camera.position.x-TKW2.x,camera.position.z-TKW2.z)-a;u.st.tk=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-m,m);u.st.tkn=performance.now()}
function b23Frame(dt,t){if(TK.open&&TK.id!=='board'){if(TK.bk){const b=TK.bk,k=Math.min(1,dt*6);YOU.x+=(b.x-YOU.x)*k;YOU.z+=(b.z-YOU.z)*k;if(YOU.moving>.1||Math.hypot(b.x-YOU.x,b.z-YOU.z)<.02)TK.bk=null}tkTurn(visitor,.42);if(TK.c)tkTurn(TK.c.obj,.36)}`);
// the broom reaches from the floor to below the chin, and its bristles are wide at the bottom (it was drawn like an arrow)
G('broom in the hand','',"{const z=bu.wk&&k==='sweep'?bu.wk.c.y(1.15)/.6:1;pm.scale.y=z;pm.position.set(0,bu.wk?.42*z:0,bu.wk?-.1:0)}","{const w=bu.wk;let z=1,y=w?.42:0;if(w&&k==='sweep'){const g=.82*w.c.y(1.15),h=.6*(w.B.neck[0]-g);z=(g+h)/1.06;y=h-.15*z}pm.scale.y=z;pm.position.set(0,y,w?-.1:0)}");
G('broom the right way up','',"{g:'k',c:'#e0b04a',p:[0,-.8,.12],s:[.14,.22,.06],r:[Math.PI,0,0]}","{g:'k',c:'#e0b04a',p:[0,-.8,.12],s:[.15,.24,.08]}");
// the two with the shortest legs take their time (2.6 was twice what their feet can do)
G('pace of Morel and Pippin','','const TSPD={chip:3.6,','const TSPD={morel:1.8,pippin:2.1,chip:3.6,');
// umbrellas: the hand is out beside the wide head (q.uy its height, q.ul the lean, set by the kit), the roof a little wider
G('umbrellas of the town','','if(uu.wk){const h=(uu.top||2)+.2-uu.wk.c.y(1.72);m.position.set(-h*.18,h*.93,-.04);m.rotation.z=.2;m.scale.set(.8,h/1.2,.8)}','if(uu.wk){const w=uu.wk,h=(uu.top||2)+.2-(w.uy||w.c.y(1.72)),l=w.uy?w.ul:.2,z=w.uy?.96:.8;m.position.set(-h*l*.9,h*.93,-.04);m.rotation.z=l;m.scale.set(z,h/1.2,z)}');
G('umbrella of the walker','','h=u.top+.04-u.wk.c.y(1.72);if(m.parent!==gp)','h=u.top+.04-(u.wk.uy||u.wk.c.y(1.72));if(m.parent!==gp)');
// the postcard: all of his hair is in the picture
G('postcard camera','function flPost(','up=me?(YOU.seat?1.85:2.2):1.05*s','up=me?(visitor.userData.top||2.15)+(YOU.seat?-.1:.05):1.05*s');
G('postcard camera: after sitting a while','function flPost(',"if(R17.busy||CAM.cur!==C.e)return;const k=R17.fr","if(R17.busy)return;if(CAM.cur!==C.e){C.e=CAM.cur;C.d=camDist();C.fr='';return}const k=R17.fr");
// the round faces in the book and beside the talk: from under the chin to the top of ears and hat, whatever the size of the head
G('faces in the menus','function mnShot(',['const hd=u.wk.c.hd,hs=L.hs||1,sp=clamp((u.top-hd[1])*.8+.52*hs,.78,1.12),lo=hd[1]-.31*hs-.04,y=lo+sp*.5,','const hd=u.wk.c.hd,lo=Math.min(u.wk.B.neck[0],hd[1]-.2*(u.wk.L.hs||1))-.1,sp=clamp(u.top+.06-lo,Math.min(1.14,.7*(u.wk.L.hs||1)),1.36),y=lo+(sp>u.top+.06-lo?Math.max(u.top+.06-lo,sp*.9):sp)*.5,'],'const w=u.wk,hd=w?w.c.hd:[0,0,0],lo=!w?u.loY||u.top*.42:Math.min(u.wk.B.neck[0],hd[1]-.2*(u.wk.L.hs||1))-.1,sp=clamp(u.top+.06-lo,w?Math.min(1.14,.7*(w.L.hs||1)):.5,1.36),y=lo+(sp>u.top+.06-lo?Math.max(u.top+.06-lo,sp*.9):sp)*.5,');
G('faces in the menus: ghosts and the cat','function mnShot(','L=Object.assign({},L0,{id,qn:.5}),g=WKIT.wkMake(L,{nofar:1}),u=g.userData;','L=Object.assign({},L0,{id,qn:.5}),g=L0.make?L0.make(CASTB[id]||{id,look:{}}):WKIT.wkMake(L,{nofar:1}),u=g.userData;');
G('faces in the menus: ghosts and the cat, still','function mnShot(','u.wk.ph=0;u.wk.bt=9;WKIT.wkPose(u,0,1.2);','if(u.wk){u.wk.ph=0;u.wk.bt=9;WKIT.wkPose(u,0,1.2)}else if(u.anim)u.anim(0,1.2);');
// feet in the snow: a print is as long as his shoe, a step as long as his leg allows (hats and long ears used to count as height)
G('snow tracks','function wxFig(',"const sc=Math.max(.35,Math.min(1.5,(h||2.15)/2.15));return[","const w=g&&g.userData&&g.userData.wk,sc=w&&w.Ls&&w.L.shoeD?Math.max(.45,Math.min(1.4,(w.L.shoeD.L||.3)/.6+Math.min(1,(w.Ls[0]+w.Ls[1])/.72)*.5)):Math.max(.35,Math.min(1.5,(h||2.15)/2.15));return[");
// seats: each one is measured once with rays from above (F.y top, F.b back edge, F.f front edge from the place where one sits, F.r a backrest, F.t a table in front, F.g the floor in front). Short people sit forward until their knees reach the edge;
// where the game's number h and the furniture differ, the furniture is right; where there is nothing to sit on, people stand
G('seats: measured','','function seatTop(g,pid,fl){',
`const SEATF={},SFD=[0,-.1,.1,-.2,.2,-.3,.3];
// the upward faces of visible things around a place, once through the triangles (rays through the whole town took a tenth of a second)
function seatTris(I,x,z,fl){const T=[],R=1.4,S=new THREE.Sphere(),M=new THREE.Matrix4(),N=new THREE.Matrix4();
  const add=(g,m)=>{const p=g.attributes.position;if(!p)return;if(!g.boundingSphere)g.computeBoundingSphere();S.copy(g.boundingSphere).applyMatrix4(m);if(Math.hypot(S.center.x-x,S.center.z-z)>S.radius+R||S.center.y-S.radius>fl+1.75||S.center.y+S.radius<fl-.35)return;const e=m.elements,ix=g.index&&g.index.array,n=ix?g.index.count:p.count,sg=m.determinant()<0?-1:1,A=p.isInterleavedBufferAttribute?null:p.array,q=p.itemSize,V=[0,0,0,0,0,0,0,0,0];
    for(let i=0;i+2<n;i+=3){let lx=1e9,hx=-1e9,lz=1e9,hz=-1e9;for(let k=0;k<3;k++){const v=ix?ix[i+k]:i+k,X=A?A[v*q]:p.getX(v),Y=A?A[v*q+1]:p.getY(v),Z=A?A[v*q+2]:p.getZ(v),wx=e[0]*X+e[4]*Y+e[8]*Z+e[12],wz=e[2]*X+e[6]*Y+e[10]*Z+e[14];V[k*3]=wx;V[k*3+1]=e[1]*X+e[5]*Y+e[9]*Z+e[13];V[k*3+2]=wz;if(wx<lx)lx=wx;if(wx>hx)hx=wx;if(wz<lz)lz=wz;if(wz>hz)hz=wz}
      if(lx>x+R||hx<x-R||lz>z+R||hz<z-R)continue;const ax=V[3]-V[0],ay=V[4]-V[1],az=V[5]-V[2],bx=V[6]-V[0],by=V[7]-V[1],bz=V[8]-V[2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;if(ny*sg<=.5*Math.hypot(nx,ny,nz))continue;T.push([V[0]-x,V[1]-fl,V[2]-z,ax,ay,az,bx,by,bz,ny])}};
  const go=o=>{for(const c of o.children){if(!c.visible||c.userData.wk||c.userData.chibi||c===mocha)continue;const g=c.geometry,m=c.material;if(c.isMesh&&g&&!c.isSkinnedMesh&&!(m&&m.transparent&&m.opacity<.6)){if(c.isInstancedMesh){for(let i=0;i<c.count;i++){c.getMatrixAt(i,N);add(g,M.multiplyMatrices(c.matrixWorld,N))}}else add(g,c.matrixWorld)}if(c.children.length)go(c)}};go(I);return T}
// heights of those faces over the point X,Z beside the place, highest first
function seatAt(T,X,Z){const L=[];for(const t of T){const px=X-t[0],pz=Z-t[2],u=(pz*t[6]-px*t[8])/t[9],v=(px*t[5]-pz*t[3])/t[9];if(u<0||v<0||u+v>1)continue;const y=t[1]+u*t[4]+v*t[7];if(y<1.7&&y>-.35)L.push(y)}return L.sort((p,q)=>q-p)}
function seatMeas(x,z,a,I,fl,h0){const k=[Math.round(x*8),Math.round(z*8),Math.round(a*3)].join();const c=SEATF[k];if(c&&(c.y!=null||performance.now()-c.no<5e3))return c.y!=null?c:null;let F=null;if(I&&I.isObject3D)try{I.updateWorldMatrix(true,true);const sx=Math.sin(a),cz=Math.cos(a),T=seatTris(I,x,z,fl),at=d=>seatAt(T,sx*d,cz*d);
    let H=null,d0=0;for(const d of SFD){let b=null;for(const y of at(d))if(h0==null?y>.28&&y<1:Math.abs(y-h0)<.31){if(h0==null){b=y;break}if(b==null||Math.abs(y-h0)<Math.abs(b-h0)-.02)b=y}if(b!=null){H=b;d0=d;break}}
    if(H!=null){const on=d=>at(d).some(y=>Math.abs(y-H)<.08),edge=s=>{let a=d0,b=d0;while(Math.abs(b-d0)<1.15){b=a+s*.12;if(!on(b))break;a=b}for(let i=0;i<3;i++){const m=(a+b)/2;if(on(m))a=m;else b=m}return a},f=edge(1),b=edge(-1);let t=null;for(const d of [.12,.3,.5])if(t==null&&at(f+d).some(y=>y>H+.2&&y<H+.8))t=f+d-.06;const g=at(f+.16).filter(y=>y<H-.12);
      F={y:H,b,f,t,r:at(b-.06).some(y=>y>H+.15)||at(b-.16).some(y=>y>H+.15),g:g.length?Math.max(...g):0}}}catch(e){}SEATF[k]=F||{no:performance.now()};return F}
function seatPut(w,F,st){const La=w.Ls[0]+(w.kz||0)-(w.L.sitF||0),S=w.c.S.at(w.B.hip[1]+.06),bk=(S[2]-S[3])*.82,fr=S[1]+S[3];let z=F.f-La+.02;z=z>0?Math.min(z,.5):Math.max(z,Math.min(0,F.b+bk));if(F.r)z=Math.max(z,Math.min(F.b+bk,F.f-.06));if(F.t!=null)z=Math.min(z,Math.max(-.12,F.t-fr-.03));st.sz=z;st.sd=F.f-z}
function seatFit(g,pid,fl,st){const u=g.userData;g.getWorldPosition(TWV);const x=TWV.x,z=TWV.z,y=TWV.y,I=pid?byId[pid]&&byId[pid].inner:WORLD;let h0=null;for(const s of SEATS)if((pid?s.p===pid:1)&&Math.hypot(s.x-x,s.z-z)<(pid?.6:1.3)){h0=s.y0+s.h-fl;break}if(!pid&&h0==null)h0=.6;const F=seatMeas(x,z,g.rotation.y,I,fl,h0);
  if(!F){if(I&&I.isObject3D){st.pose=null;return}st.seat=fl+(h0||.46)-y;st.sd=st.sz=null;return}st.seat=fl+F.y-y;st.fl=fl+F.g-y;seatPut(u.wk,F,st)}
function seatTop(g,pid,fl){`);
G('seats: people of the town','',"if(st.pose==='seat'&&u.wk)st.seat=seatTop(r.obj,n.inP,r.obj.position.y);","if(st.pose==='seat'&&u.wk)seatFit(r.obj,n.inP,r.obj.position.y,st);else st.fl=0;");
G('seats: Wendell','',"if(st.pose==='seat'&&u.wk)st.seat=seatTop(wObj,W.inside?'neighbor':null,wObj.position.y-.3);","if(st.pose==='seat'&&u.wk)seatFit(wObj,W.inside?'neighbor':null,wObj.position.y-.3,st);");
G('seats: the walker sits down','','YOU.x=q.x;YOU.z=q.z;YOU.yaw=q.yaw;YOU.moving=0;',"YOU.x=q.x;YOU.z=q.z;YOU.yaw=q.yaw;YOU.moving=0;{const w=visitor.userData.wk,pi=byId[s.p]&&byId[s.p].inner,F=w?seatMeas(q.x,q.z,q.yaw,(s.tag==='chair'||s.tag==='dropin')&&pi&&pi.isObject3D?pi:IN.on&&IN.pid===s.p?scene:WORLD,s.y0||0,s.h):null;YOU.seat.F=F;const st=visitor.userData.st;st.sz=st.sd=null;if(F)seatPut(w,F,st)}");
G('seats: height of the walker','','visitor.position.set(Y.x,Y.s.y0+Y.s.h-(visitor.userData.hipY||.66),Y.z);visitor.rotation.y=Y.yaw;v.st.fl=Math.max(navFloor(Y.x+Math.sin(Y.yaw)*.5,Y.z+Math.cos(Y.yaw)*.5),Y.s.y0)-visitor.position.y;','visitor.position.set(Y.x,Y.s.y0+(Y.F?Y.F.y:Y.s.h)-(visitor.userData.hipY||.66),Y.z);visitor.rotation.y=Y.yaw;v.st.fl=Math.max(navFloor(Y.x+Math.sin(Y.yaw)*.5,Y.z+Math.cos(Y.yaw)*.5),Y.s.y0+(Y.F?Y.F.g:0))-visitor.position.y;');
// bubbles, tags and the little signs over a head follow the head when somebody sits, stands on a box or lies in bed
G('tags follow the head','','function chTop(o){const u=o&&o.userData;return u&&u.top?u.top*(o.scale.y||1)+.32:2.7}','function chTop(o){const u=o&&o.userData;return u&&u.top?u.top*(o.scale.y||1)+.32+(u.wk?WKIT.wkLift(o):0):2.7}');
G('little signs follow the head','',['b.max.y-CH_W.y+.45:2.4}m.userData.y=y}','b.max.y-CH_W.y+.45:2.4}m.userData.y=y+(obj.userData&&obj.userData.wk?WKIT.wkLift(obj):0)}'],'b.max.y-CH_W.y+.45:2.4}m.userData.y=y+(obj.userData&&obj.userData.wk?WKIT.wkLift(obj)+(obj.userData.st.umb?.55:0):0)}');   // .55: above an open umbrella
// people keep the distance their heads and bodies need, and the soft shadow under them is as wide as they are
G('room between people','function flShove(','if(Math.abs(py-y)<1.4&&flShove(px,pz,ux,uz,dt)){','if(Math.abs(py-y)<1.4&&flShove(px,pz,ux,uz,dt,o.userData.wk?.4+WKIT.wkRad(o):.75)){');
G('room between people: the push','function flShove(','function flShove(px,pz,ux,uz,dt){const dx=YOU.x-px,dz=YOU.z-pz,d=Math.hypot(dx,dz);if(d>=.75)return 0;const k=Math.max(Math.min(.6,dt*18)*(.75-d),.52-d);','function flShove(px,pz,ux,uz,dt,R){R=R||.75;const dx=YOU.x-px,dz=YOU.z-pz,d=Math.hypot(dx,dz);if(d>=R)return 0;const k=Math.max(Math.min(.6,dt*18)*(R-d),R-.23-d);');
G('soft shadows as wide as people','','d.position.set(v.x,v.y+.035,v.z);d.rotation.set(0,0,0);d.scale.set(.62,1,.62);','const rb=o.userData.wk?clamp(.2+WKIT.wkRad(o),.5,.76):.62;d.position.set(v.x,v.y+.035,v.z);d.rotation.set(0,0,0);d.scale.set(rb,1,rb);');
// Wendell sleeps under his quilt (he used to lie on top of it in his shoes)
G('the quilt is pulled up','','function wDrive(r,dt,t){',`let BQ=null;
function bedQuilt(g,on,t){const u=g.userData,w=u.wk;if(!on){if(BQ)BQ.visible=false;if(w)w.lt0=null;return}if(!BQ){if(w.bn!==1||w.mode!=='nap')return;if(w.lt0==null)w.lt0=t;if(t-w.lt0<.9)return;/* he has settled */
    // laid over the real body: the highest point under every knot of the cloth, then smoothed, so belly, arms, toes and tail make their own hills
    const ly=u.st.lie+.016,NX=20,NZ=24,X0=-.62,DX=1.24/NX,zt=.14-(w.B.waist+.14),zb=.5,DZ=(zb-zt)/NZ,H=new Float32Array((NX+1)*(NZ+1)).fill(ly),m=w.near,k1=m.geometry.attributes.skinWeight.array instanceof Uint8Array?1/255:1,v=new THREE.Vector3(),I=new THREE.Matrix4(),P=[],N=[],C=[],c=new THREE.Color(),col=['#efdcc0','#c39a50','#3d5f49','#6d2536','#a5523a'],at=(i,j)=>Math.min(NX,Math.max(0,i))+Math.min(NZ,Math.max(0,j))*(NX+1);
    g.updateMatrixWorld(true);m.skeleton.update();I.copy(g.matrixWorld).invert();const p=m.geometry.attributes.position,q0=p.array,SI=m.geometry.attributes.skinIndex.array,SW=m.geometry.attributes.skinWeight.array,M=m.skeleton.boneMatrices;
    for(let i=0;i<p.count;i++){const X=q0[i*3],Y=q0[i*3+1],Z=q0[i*3+2];v.set(0,0,0);for(let k=0;k<4;k++){const e=SW[i*4+k]*k1;if(!e)continue;const o=SI[i*4+k]*16;v.x+=e*(M[o]*X+M[o+4]*Y+M[o+8]*Z+M[o+12]);v.y+=e*(M[o+1]*X+M[o+5]*Y+M[o+9]*Z+M[o+13]);v.z+=e*(M[o+2]*X+M[o+6]*Y+M[o+10]*Z+M[o+14])}v.applyMatrix4(I);if(v.z<zt-.03||Math.abs(v.x)>.62)continue;const fx=(v.x-X0)/DX,fz=(v.z-zt)/DZ;for(let a=Math.floor(fx);a<=fx+1;a++)for(let b=Math.floor(fz);b<=fz+1;b++){if(a<0||b<0||a>NX||b>NZ)continue;const k=at(a,b);if(v.y+.03>H[k])H[k]=v.y+.03}}
    for(let q=0;q<4;q++){const L=H.slice();for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const e=(L[at(i-1,j)]+L[at(i+1,j)]+L[at(i,j-1)]+L[at(i,j+1)])/4;H[at(i,j)]=q<3?Math.max(L[at(i,j)],e):(L[at(i,j)]+e)/2+.008}}for(let i=0;i<=NX;i++)H[at(i,NZ)]=ly-.02;
    const pt=(i,j)=>[X0+DX*i,H[at(i,j)]+(j<3?.022:0),zt+DZ*j],nr=(i,j)=>{const x=H[at(i-1,j)]-H[at(i+1,j)],z=H[at(i,j-1)]-H[at(i,j+1)],y=DX+DZ,l=Math.hypot(x,y,z);return[x/l,y/l,z/l]};
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const e=i<1||i>NX-2||j>NZ-3;c.set(j<2?col[0]:e?col[4]:j<8?col[1]:j<15?col[2]:col[3]);for(const [a,b] of [[i,j],[i,j+1],[i+1,j],[i+1,j],[i,j+1],[i+1,j+1]]){P.push(...pt(a,b));N.push(...nr(a,b));C.push(c.r,c.g,c.b)}}
    const G0=new THREE.BufferGeometry();for(const [n,a] of [['position',P],['normal',N],['color',C]])G0.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),3));BQ=new THREE.Mesh(G0,CHIBI_MAT);BQ.name='quilt';BQ.receiveShadow=true}
  if(BQ.parent!==g)g.add(BQ);BQ.visible=true;BQ.position.y=.006*Math.sin(t*1.1)}
function wDrive(r,dt,t){bedQuilt(wObj,!!(wObj.userData.wk&&W.sit&&!W.path.length&&W.spot==='bed'&&wObj.userData.st.lie),t);`);
// his steps fit his real speed (half a stick is a stroll, not a slow-motion march)
G('steps of the walker','var F2W=','st.run=st.mv>.85;st.pose=YOU.seat?','st.run=st.mv>.85;st.pace=F2W.sp>.4?F2W.sp:0;st.pose=YOU.seat?');
// her place: beside the counter, on her cushion (she sat inside the pedestal of the shop's display)
G('Pepper has a place of her own','',"at:['nursery',3.3,3.6,0]","at:['nursery',.72,-1.7,.12]");
// Pepper shuts her eyes and leans in while she is petted
G('Pepper is petted','',"if(c.kind==='pet')return[{l:'Pet her',f:()=>tkAsk(id,'pet')}]","if(c.kind==='pet')return[{l:'Pet her',f:()=>{const o=c.obj;if(o){o.userData.pur=6;o.getWorldPosition(TKW2);const d=Math.hypot(YOU.x-TKW2.x,YOU.z-TKW2.z);if(d>.95){YOU.x=TKW2.x+(YOU.x-TKW2.x)/d*.95;YOU.z=TKW2.z+(YOU.z-TKW2.z)/d*.95}}tkAsk(id,'pet')}}]");
// the keepers of the shops the council votes in: the new heads and clothes; as long as a head is not there, the old table
G('keepers of new shops','function spKeeperLook(','function spKeeperLook(sp,k,col){','function spKeeperLook(sp,k,col){const N=WKIT.wkKeeper&&WKIT.wkKeeper(sp,k,col,B38SP[sp]);if(N)return N;');

if(has('test')){const i=s.lastIndexOf('\n})();\n</script>');if(i<0)bad.push('NOT FOUND: the last line of the game script (only needed for --test)');else s=s.slice(0,i)+'\nwindow.__ev=x=>eval(x);'+s.slice(i)}
if(bad.length)die('Repair these in swapkit.js (or in the game file):',...bad);
// the page must parse
{const L=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];if(!L.length)die('no script in the page');for(const m of L)try{new vm.Script(m[1])}catch(e){die('the page does not parse any more: '+e.message+' '+String(e.stack).split('\n').slice(0,2).join(' ').slice(0,300))}}
fs.mkdirSync(SW,{recursive:true});const snap=P.join(SW,'kit-'+num+'.txt');if(!fs.existsSync(snap)){fs.writeFileSync(snap+'.'+process.pid,fresh);fs.renameSync(snap+'.'+process.pid,snap)}
fs.mkdirSync(OUT,{recursive:true});const o=P.join(OUT,'index.html');fs.writeFileSync(o+'.'+process.pid,s);fs.renameSync(o+'.'+process.pid,o);
if(!fs.existsSync(P.join(OUT,'three.min.js'))){const q=P.join(P.dirname(BASE),'three.min.js');fs.copyFileSync(fs.existsSync(q)?q:P.join(__dirname,'view','three.min.js'),P.join(OUT,'three.min.js'))}
console.log('ok -> '+P.resolve(o)+(has('test')?'  TEST COPY, never ship it':''),'\nkit '+num+', '+(kit.length/1024).toFixed(0)+' KB'+(mk?' (was '+mk[1]+')':' (was the first kit)'));
if(!has('quiet')){console.log('carried over from the kit in the game ('+carried.length+' lines):\n  '+(carried.join('\n  ')||'nothing'));console.log('replaced: '+done.join(' · '));if(skip.length)console.log('NOT in this file, left out: '+skip.join(' · '))}
