K.job='homes';SGN.cell('homes','row38',2,38,()=>{});// v21 homes: one row of 38 for all our letters and little pictures
// v21 homes: Mocha's plum cottage (front shell, door, porch, gate), the turret hat, and the neighbours' faces. Plain K calls go into the town batch (0 draws);
// what must fade while he is inside goes through K.part with the house's own shell materials (hmMats), so the cut-away keeps working.
const HMC={plum:'#6A5478',plumD:'#56435F',lace:'#F0E6EC',sh1:'#4F4468',sh2:'#5B4E76',coral:'#C9604F',stone:'#A79EB2',stoneD:'#8E859A',iron:'#2E2A2C',brass:'#C2914A',deck:'#8E6F5C',brick:'#8A5A52'};
const hmT=(f,n)=>function(){const t=performance.now(),j=K.job;try{return f.apply(this,arguments)}finally{K.job=j;const d=performance.now()-t;HMS.ms+=d;HMS.tm[n]=(HMS.tm[n]||0)+d}};// gives K.job back afterwards: others' letters must not land in our rows// boot cost of this job (HMS.ms)
const HMS={tm:{},syn:[],door:null,leafG:null,win:null,sil:null,shell:null,lan:[],pool:[],t:0,err:0,ms:0,smoke:0};
const hmSeason=()=>typeof SEASON_KEY==='string'?SEASON_KEY:'fall';
// the town's materials for our moving parts, with a vertex-colour toon that takes snow in winter like the town batch (no extra program)
function hmVM(){if(!HMS.yardVc){HMS.yardVc=PBM.vc.clone();HMS.yardVc.userData=Object.assign({},PBM.vc.userData,{hmSnow:1});(HMS.snowM=HMS.snowM||[]).push(HMS.yardVc);HMS.syn.push([HMS.yardVc,'vc'])}return Object.assign({},PBM,{vc:HMS.yardVc})}
// the shell's own materials: clones of the town's, listed in p.shell so they fade with the cut-away (glass keeps its see-through)
function hmMats(L,snowL,other){const c=(m,k)=>{const q=m.clone();q.userData=Object.assign({},m.userData);if(k)q.userData.alpha=1;if(k!==2)L.push(q);return q};
  const M={vc:c(PBM.vc),wal:c(WALM),glas:c(GLASM,other?1:2),sgn:c(SGNM,1),gd:c(PBM.gd),gdl:PBM.gdl,win:PBM.win,sign:PBM.sign};HMS.syn.push([M.vc,'vc'],[M.wal,WALM],[M.glas,GLASM],[M.sgn,SGNM],[M.gd,PBM.gd]);if(!other)(HMS.glass=HMS.glass||[]).push(M.glas);M.vc.userData.hmSnow=1;M.wal.userData.hmSnow=1;if(snowL)snowL.push(M.vc,M.wal);return M}
// a pointed arch from (-a,ys) over the tip (0,yt) to (a,ys): two arcs whose centres sit on the springing line
function hmArch(a,ys,yt,n=8){const h=yt-ys,c=(h*h-a*a)/(2*a),r=c+a,L=[];for(let i=0;i<=n;i++){const t=i/n,a0=Math.PI,a1=Math.atan2(h,-c);const an=a0+(a1-a0)*t;L.push([c+Math.cos(an)*r,ys+Math.sin(an)*r])}const R=L.slice(0,-1).reverse().map(([x,y])=>[-x,y]);return L.concat(R)}
// the stone surround of his door: pointed opening a*2 wide, tip at yt; voussoirs, quoined jambs, a square hood with ghost spandrels
function hmDoorFrame(x,y0,z,a,ys,yt,o){o=o||{};const S=o.c||HMC.stone,SD=HMC.stoneD,d=.30,fw=.30;
  // jambs: big and small blocks in turn (quoins), each a touch different
  let y=y0;for(let i=0;y<ys-.02;i++){const hh=Math.min(i%2?.42:.56,ys-y),ww=i%2?fw:fw+.12;for(const s of [-1,1])K.box(K.jit(S,.05),x+s*(a+ww/2),y+hh/2,z+d/2,ww,hh-.025,d,{no:'b',e:.03});y+=hh}
  // voussoirs along the arch
  const P=hmArch(a,ys,yt,10),Q=hmArch(a+fw,ys,yt+fw*1.05,10);for(let i=0;i<P.length-1;i++){const A=P[i],B=P[i+1],C=Q[i+1],D=Q[i];K.plate(K.jit(i===10||i===9?K.mix(S,'#FFFFFF',.12):S,.05),0,0,z+d/2,[A,B,C,D].map(q=>[q[0]+x,q[1]]),d,{e:0})}
  // keystone a little proud
  K.box(K.mix(S,'#FFFFFF',.15),x,yt+.3,z+d+.03,.24,.38,.08,{no:'b',e:.03});
  // hood: a square label mould over it, with spandrels between the arch and the hood
  const H=yt+fw+.22,X0=x-a-fw-.06,X1=x+a+fw+.06;K.box(K.dim(S,.94),x,H+.09,z+d+.04,X1-X0+.3,.18,.16,{no:'b',e:.03});for(const s of [-1,1])K.box(K.dim(S,.94),s<0?X0-.08:X1+.08,H-.2,z+d+.03,.16,.5,.14,{no:'b',e:.03});
  for(const s of [-1,1]){const half=s<0?Q.slice(0,11).reverse():Q.slice(10),poly=[[s*(a+fw+.06),ys],[s*(a+fw+.06),H],[0,H]].concat(half);
    K.plate(K.dim(S,.86),x,0,z+d*.42,poly,d*.84,{e:.01});// the spandrel (set back)
    const gx=x+s*(a*.72+fw*.6),gy=H-.32;K.plate(HMC.plumD,gx,gy,z+d*.85,[[-.11,-.1],[-.11,.02],[-.07,.1],[0,.13],[.07,.1],[.11,.02],[.11,-.1],[.055,-.06],[0,-.1],[-.055,-.06]],.02,{e:0})}// a little ghost cut into each spandrel
  // the threshold stone
  K.box(K.dim(S,.9),x,y0-.04,z+d/2+.05,a*2+fw*2+.3,.10,d+.25,{e:.03})}
// lace drops under the two front rakes of a gable (half width hw, eave ye, top yt, plane z): cheap, flat, front only
function hmRakeLace(hw,ye,yt,z){const n=Math.max(4,Math.round(Math.hypot(hw,yt-ye)/.42));for(const s of [-1,1])for(let i=0;i<n;i++){const k=(i+.5)/n,x=s*hw*(1-k),y=ye+(yt-ye)*k-.2;K.face('vc',K.jit(HMC.lace,.03),[[-.15,.1],[.15,.1],[.13,-.02],[.07,-.1],[0,-.13],[-.07,-.1],[-.13,-.02]].map(([a,b])=>[x+a,y+b,z]).reverse())}}
// a turned post (veranda), foot at y
function hmPost(c,x,y,z,h){K.box(K.dim(c,.9),x,y+.18,z,.3,.36,.3,{e:.03});K.lathe(c,x,y+.36,z,[[.11,0],[.08,.08],[.06,.3],[.095,.62],[.06,.95],[.06,h-1.25],[.09,h-.95],[.11,h-.78],[.08,h-.62],[.12,h-.55],[.12,h-.36]],6);K.box(c,x,y+h-.18,z,.3,.36,.3,{e:.03})}
// lace boards: a row of drops under a beam
function hmLace(c,x0,x1,y,z,o){o=o||{};const n=Math.max(2,Math.round((x1-x0)/(o.p||.36)));for(let i=0;i<n;i++){const X=x0+(i+.5)*(x1-x0)/n;K.face('vc',K.jit(c,.03),[[-.17,0],[.17,0],[.15,-.08],[.08,-.17],[0,-.22],[-.08,-.17],[-.15,-.08]].map(([a,b])=>[X+a,y+b,z]).reverse())}}
// the front of Mocha's house (fades as a shell): three volumes, veranda, vestibule with his door, roofs, chimneys
function hmShell(p,fw,L){K.job='homes';const C=HMC,M=hmMats(L,HMS.snowM=HMS.snowM||[]);const B='board',P=C.plum,D=p.d;HMS.chim=[];
 // three parts (left gable, middle, right gable), so the camera at the gate only draws the one it sees
 const fl=hmSeason()==='winter'?0:hmSeason()==='fall'?['#D9822B','#B8463A','#E3B04B']:['#E07A9A','#F2C14E','#F4E4D4','#C76BA0'];const mk=(name,fn)=>{const q=K.part(()=>{K.seed(4242);
fn()},false,M);for(const m of q.children)if(m.userData.batch==='wal')m.castShadow=true;q.name=name;fw.add(q);return q},dyn=q=>{q.traverse(o=>{if(o.isMesh)o.userData.dyn=1});return q};
 // v21 critic: the two gable fronts (wall, big window, shutters, flower box) are parts of their own that pf leaves whole, so they are culled
 //  when the camera stands at the gate looking at his door (they are 6 to 14 to the side), instead of riding in the house's one merged mesh
 HMS.shellW=[dyn(mk('hmShellLw',()=>{K.wall(-14,-6,0,6.4,7.8,0,B,P,[K.hole('tall',-10,1.35,1.5,2.5)],{foot:.15});
  K.win('tall',-10,1.35,1.5,2.5,{z:7.8,c:C.lace,wall:P,slot:'home:kitchen',cur:'#E9D9BC',room:'#2F2B45',shut:'#3E3352',cut:'moon',lin:'board',linc:C.lace,box:'#4A3A52',fl})})),
  dyn(mk('hmShellRw',()=>{K.wall(6,14,0,6.4,7,0,B,P,[K.hole('arch',10,1.3,1.5,2.6)],{foot:.15});
  K.win('arch',10,1.3,1.5,2.6,{z:7,c:C.lace,wall:P,slot:'home:bedroom',cur:'#B8605A',room:'#2F2B45',shut:'#3E3352',cut:'ghost',linc:C.stone})}))];
 const gL=mk('hmShellL',()=>{
  // -- left gable (kitchen): 8 wide, .8 forward of the rest, ridge 11 (its front wall and window: hmShellLw above)
  K.wall(-7.8,-7,0,6.4,-6,Math.PI/2,B,P);K.wall(7,7.8,0,6.4,14,-Math.PI/2,B,P);
  K.sub(-10,0,.3,0,0,0,()=>{K.roof('gable',8,15,4.6,{y:6.4,dir:'z',c:C.sh2,wall:[B,P],fin:1,over:.45,holes:[[-.7,.7,7.5,8.9,2]]});hmRakeLace(4.45,6.4-.45*4.6/4,11.1,7.84);K.win('round',0,7.5,1.4,1.4,{z:7.5,c:C.lace,wall:P,slot:'home:turret',room:'#2F2B45',cur:'#D9A95B'})});
  K.chimney(-12.2,7.2,-2.4,4.3,{w:.8,lean:.06,c:C.brick});
 });
 const gR=mk('hmShellR',()=>{
  // -- right gable (bedroom, bath): ridge 10
  K.sub(10,0,-.1,0,0,0,()=>{K.roof('gable',8,14.2,3.6,{y:6.4,dir:'z',c:C.sh2,wall:[B,P],fin:1,over:.45,holes:[[-.5,.5,7.15,8.15,2]]});hmRakeLace(4.45,6.4-.45*3.6/4,10.1,7.44);K.win('round',0,7.15,1.0,1.0,{z:7.1,c:C.lace,wall:P,slot:'home:bath',room:'#2F2B45',cur:'#7E9A84',lite:1})});
  K.chimney(11.9,7.4,-3.2,3.2,{w:.7,lean:-.08,c:C.brick});
 });
 const g=mk('hmShell',()=>{
  // -- the middle (living room): eave 5.2, two arched windows, a veranda; his door in a little pointed vestibule
  K.wall(-6,6,0,5.2,7,0,B,K.dim(P,.97),[K.hole('arch',-4.1,1.55,1.3,2.3),K.hole('arch',4.1,1.55,1.3,2.3),[-1.75,1.75,0,5.2,0]],{foot:.12});
  for(const s of [-1,1])K.win('arch',s*4.1,1.55,1.3,2.3,{z:7,c:C.lace,wall:P,slot:s<0?'home:living':'home:hall',cur:s<0?'#D9A95B':'#E9D9BC',room:'#2F2B45',linc:C.stone});
  K.wall(-7,7.2,4.4,6.4,-6,Math.PI/2,B,P);K.wall(-7.2,7,4.4,6.4,-6,-Math.PI/2,B,P);
  // middle roof: long front slope from the eave, the ridge behind the middle, a short back slope; both ends run into the gables
  K.slope(4,C.sh1,[-8.4,5.0,7.5],[8.9,5.0,7.5],[8.9,9.0,-1.4],[-8.4,9.0,-1.4]);K.slope(4,C.sh1,[8.9,6.55,-7.55],[-8.4,6.55,-7.55],[-8.4,9.0,-1.4],[8.9,9.0,-1.4]);K.ridge(C.sh1,[-8.4,9.0,-1.4],[8.9,9.0,-1.4]);
  K.beam(C.lace,-6,6,4.93,7.55,.22,.07,{no:'b'});K.gutter(-6,6,4.86,7.62,'#5E5468');
  // vestibule: 3.5 wide, from the wall out to his door at D/2+2.2; plum boards, a steep little gable with a rose window
  const zf=D/2+2.2,VW=1.75;K.wall(-VW,VW,0,4.75,zf,0,B,P,[[-1.32,1.32,0,4.3,0]],{foot:.12});K.wall(-zf,-7,0,4.75,VW,Math.PI/2,B,K.dim(P,.92));K.wall(7,zf,0,4.75,VW,-Math.PI/2,B,K.dim(P,.92));
  K.sub(0,0,(zf+7)/2-.25,0,0,0,()=>{K.roof('gable',3.5,zf-7+.5,2.25,{y:4.75,dir:'z',c:C.sh1,wall:[B,P],fin:1,over:.35,holes:[[-.42,.42,4.9,5.74,2]]});hmRakeLace(2.1,4.75-.35*2.25/1.75,7.1,(zf-7+.5)/2+.27);K.win('round',0,4.9,.84,.84,{z:(zf-7+.5)/2,c:C.lace,wall:P,slot:'home:living',room:'#3A2F4A',cur:'#D9A95B',lite:1})});
  hmDoorFrame(0,.62,zf,.95,2.295,3.94);HMS.wallLan=K.lantern(1.56,2.42,zf,{arm:1,s:1.15,slot:'night',g:'#E2F0FF',out:.36});
  // veranda either side of the vestibule: deck at .66, turned posts, a rail, a lace frieze, a shed roof
  for(const s of [-1,1]){const a=s<0?-6.05:VW,b=s<0?-VW:6.05,z1=zf+.05;K.planks(a,b,7.0,z1,.66,{along:'x',c:C.deck,w:.26});K.face('vc','#2A211C',[[a,.6,z1],[b,.6,z1],[b,.6,7],[a,.6,7]]);
   K.box(K.dim(C.plumD,.9),(a+b)/2,.31,z1-.02,b-a,.62,.08,{no:'b',e:.012});for(let x=a+.2;x<b-.1;x+=.4)K.box(K.dim(C.lace,.78),x,.32,z1+.025,.05,.5,.02,{no:'bdu',e:0});
   const px=s*5.75,pi=s*(VW+.22);for(const X of [px,pi])hmPost(C.lace,X,.66,z1-.16,2.95);
   K.beam(C.lace,Math.min(px,pi)-.18,Math.max(px,pi)+.18,3.5,z1-.16,.22,.24,{no:'d'});hmLace(C.lace,Math.min(px,pi)+.2,Math.max(px,pi)-.2,3.39,z1-.08,{p:.42});
   // rail and balusters between the posts
   const r0=Math.min(px,pi)+.15,r1=Math.max(px,pi)-.15;K.beam(C.lace,r0,r1,.66+.9,z1-.16,.08,.16);K.beam(C.lace,r0,r1,.66+.16,z1-.16,.07,.12,{no:'d'});for(let x=r0+.15;x<r1-.05;x+=.3)K.box(K.jit(C.lace,.02),x,.66+.53,z1-.16,.055,.68,.055,{no:'du',e:0});
   // side rail at the open end
   K.sub(s*6.0,0,0,Math.PI/2,0,0,()=>K.beam(C.lace,-(z1-.16),-7.15,.66+.9,0,.08,.14));
   K.slope(4,C.sh1,[a-.1,3.7,z1+.35],[b+.1,3.7,z1+.35],[b+.1,4.85,7.0],[a-.1,4.85,7.0]);K.face('vc','#D9CBC6',[[b,3.66,z1+.2],[a,3.66,z1+.2],[a,4.78,7.05],[b,4.78,7.05]]);K.beam(C.lace,a-.05,b+.05,3.66,z1+.37,.16,.06,{no:'b'})}
 }); HMS.shell=g;HMS.shellLR=[gL,gR];
 {const q=toWorld(p,-12.2-.26,-2.4);p.chimney={x:q.x,y:7.2+4.3+.75,z:q.z}}p.hearthLit=h=>{try{const sn=hmSeason();return sn!=='summer'&&occOf('home').ids.includes('mocha')&&(h<9.5||h>16.5||sn==='winter')}catch(e){return false}};return g}
// his door's leaf in the door atlas (64 x 128 for 1.9 x 3.32): coral boards with a pointed top; hinges, knocker, slot and window are real (hmLeaf)
const HMLEAF={w:1.9,h:3.32,ys:1.675};// v21 critic: an equilateral lancet (springs at 1.675; at 2.36 the two arcs met as a round arch)
function hmLeafDraw(g,w,h){const L=HMLEAF,X=x=>(x/L.w+.5)*w,Y=y=>h*(1-y/L.h),A=hmArch(L.w/2,L.ys,L.h,12);g.clearRect(0,0,w,h);const path=()=>{g.beginPath();g.moveTo(X(-L.w/2),Y(0));for(const [x,y] of A)g.lineTo(X(x),Y(y));g.lineTo(X(L.w/2),Y(0));g.closePath()};
  path();g.fillStyle=HMC.coral;g.fill();g.save();path();g.clip();for(let i=1;i<5;i++){const x=i*w/5;g.fillStyle='rgba(90,24,18,.34)';g.fillRect(x-1,0,2,h);g.fillStyle='rgba(255,220,200,.12)';g.fillRect(x+1,0,1,h)}
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,236,220,.16)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(60,10,6,.22)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(70,20,14,.28)';g.fillRect(0,Y(.42),w,2);g.fillStyle='rgba(255,225,205,.15)';g.fillRect(0,Y(.42)+2,w,1);g.restore();g.strokeStyle='rgba(60,14,10,.5)';g.lineWidth=2;path();g.stroke()}
// the yard: steps and landing, the mat, boots, umbrella stand, the gate pillars with two low lanterns, the rose arch with his iron name plate, beds
function hmYard(p){K.job='homes';let lan;HMS.yardG=K.part(()=>{lan=hmYardIn(p)},false,hmVM());HMS.yardG.name='hmYard';{const C=HMC,sn=hmSeason(),W=sn==='winter';K.seed(5252);
  // beds along the front: lavender and rosemary, dry heads in winter
  for(const s of [-1,1])for(let i=0;i<9;i++){const x=s*(3.0+i*1.2),z=9.65+K.rr(-.15,.25);if(Math.abs(x)>13.7)continue;K.tuft(x,0,z,K.rr(.36,.5),W?'#7E8A70':K.pk(['#5E7F54','#6B8A5C','#557A57']),8);if(!W&&i%2===0)K.bloom(x+.12,.32,z+.08,.08,sn==='fall'?'#C08A3A':K.pk(['#9C86C8','#C9A3D9','#F4E4D4']))}
  }
  return lan.map(q=>{const w=toWorld(p,q[0],q[2]);return[w.x,q[1],w.z]})}
function hmYardIn(p){const C=HMC,D=p.d,zf=D/2+2.2,sn=hmSeason(),W=sn==='winter';K.seed(5151);
  // landing and steps on the heights the walk already knows (.66 to 9.9, .45, .2)
  K.box(K.jit(C.stone,.03),0,.33,(zf+9.9)/2+.1,3.5,.66,9.9-zf+.2,{e:.03,no:'b'});{const sc=K.mix(C.stone,'#B9AFA0',.5);K.box(K.jit(sc,.04),0,.225,10.22,3.4,.45,.66,{e:.03,no:'b'});K.box(K.jit(sc,.04),0,.11,10.78,3.4,.22,.5,{e:.03,no:'b'})}
  // "boo, come in"
  K.box('#A4824F',0,.675,9.6,1.3,.03,.62,{e:.01});{const q=K.text('boo, come in',{font:'hand',px:34,fill:'#4A2E2A'});K.card(q.uv,0,.695,9.6,1.12,1.12/q.a,{rx:-Math.PI/2})}
  // boots by the door, an umbrella stand
  K.goods(h=>{h.add('boots',-1.15,.66,9.55,{t:'#C9604F',ry:.3});h.add('boots',-.85,.66,9.6,{t:'#C9604F',ry:-.2})});
  K.cyl('#3F4A5A',1.2,.91,9.5,.15,.5,{r2:.17,n:10});K.cyl('#2E3542',1.2,1.16,9.5,.18,.04,{n:10});for(const [dx,c] of [[-.05,'#5E8FB8'],[.06,'#E3B04B']]){K.cyl(c,1.2+dx,1.2,9.5+dx*.6,.02,.8,{r2:.065,n:6});K.tube('#2A2626',[[1.2+dx,1.6,9.5+dx*.6],[1.2+dx,1.72,9.5+dx*.6],[1.27+dx,1.76,9.5+dx*.6],[1.3+dx,1.68,9.5+dx*.6]],.015,4)}
  // gate pillars (brick, stone caps) with low iron lanterns
  const lan=[];for(const s of [-1,1]){const x=s*2.2;K.box(K.jit(C.brick,.05),x,.75,11,.7,1.5,.7,{e:.03});for(let y=.2;y<1.45;y+=.36)K.box(K.dim(C.brick,.82),x,y,11,.72,.03,.72,{e:0});K.box(C.stone,x,1.55,11,.86,.12,.86,{e:.03});K.box(K.dim(C.stone,.9),x,1.65,11,.6,.08,.6,{e:.02});
    lan.push(K.lantern(x,1.92,11,{s:1.25,slot:'night',g:'#FFE0A8'}))}
  // the arch over the gate: two iron hoops joined by little bars, roses on it by season
  const hoop=z=>{const P=[];for(let i=0;i<=16;i++){const t=i/16,a=Math.PI*(1-t);P.push([Math.cos(a)*1.92,i===0||i===16?1.62:2.45+Math.sin(a)*.95,z])}return[[-1.92,1.62,z],[-1.92,2.45,z]].concat(P.slice(1,-1),[[1.92,2.45,z],[1.92,1.62,z]])};
  for(const z of [10.84,11.16])K.tube(C.iron,hoop(z),.03,5);for(let i=1;i<10;i++){const a=Math.PI*i/10;K.box(C.iron,Math.cos(a)*1.92,2.45+Math.sin(a)*.95,11,.03,.03,.34,{e:0})}
  // name plate on the right pillar: iron, a ghost cut out of it, his name painted (never over his door)
  {const pw=.62,ph=.52,y=1.0,zp=11.37;K.plate(C.iron,2.2,y,zp,[[-pw/2,-ph/2],[pw/2,-ph/2],[pw/2,ph/2-.08],[pw/2-.08,ph/2],[-pw/2+.08,ph/2],[-pw/2,ph/2-.08]],.03,{e:.01,holes:[[[-.07,.02],[-.07,.1],[-.045,.16],[0,.18],[.045,.16],[.07,.1],[.07,.02],[.035,.05],[0,.02],[-.035,.05]].map(([u,v])=>[u*1.15,v*1.15])]});
   const q=K.text("Mocha's",{font:'hand',px:34,fill:'#F0E6EC'});K.card(q.uv,2.2,y-.1,zp+.02,.54,Math.min(.2,.54/q.a));for(const s of [-1,1])K.sph(C.brass,2.2+s*.25,y+.2,zp+.02,.018,{n:5,m:3})}
  // roses: bare canes with three hips and a little snow in winter, leaves and flowers climbing the arch in spring and summer
  const cane=[];for(const s of [-1,1])for(const k of [0,1]){const z=k?11.2:10.8,P=[];for(let i=0;i<=8;i++){const t=i/8,a=Math.PI*(s<0?1-t*.55:t*.55);P.push([s*(1.98-.05*Math.sin(t*9))+(i>3?Math.cos(a)*0:0),.1+t*2.4,z+.05*Math.sin(t*7+s)])}
    const Q=P.map(([x,y,zz],i)=>{if(y<2.45)return[x+.05*Math.sin(i*1.7),y,zz];const a=Math.acos(Math.max(-1,Math.min(1,x/1.92)));return[Math.cos(a)*1.92,2.45+Math.sin(a)*.95,zz]});cane.push(Q);K.tube(W?'#6A4A3E':'#4E5A34',Q,.022,4)}
  const pal=sn==='winter'?null:sn==='spring'?['#F2A7BC','#F7C9D4']:sn==='summer'?['#C9364A','#E2495B','#F07A8A']:['#B8463A'];
  for(const Q of cane)for(let i=2;i<Q.length;i++){const [x,y,z]=Q[i];if(W){if(i%3===0)K.sph('#F5F8FB',x,y+.04,z,.05,{sy:.5,n:6,m:3})}else{K.tuft(x,y-.05,z,.22,sn==='fall'?'#8A7A3A':'#5C7A44',5);if(pal&&(i+Math.round(x*3))%2===0)K.bloom(x+.05,y,z+(z>11?.08:-.08),sn==='summer'?.12:.09,K.pk(pal))}}
  for(const [x,y,z] of [[-1.98,1.35,11.22],[1.98,1.9,10.78],[1.6,3.2,11.2]])if(W||sn==='fall')K.sph('#B8282E',x,y,z,.055,{n:7,m:5});
  return lan}
// the turret's witch hat, its tip bent over by .9 (a part: the turret hides as one when the camera is behind it)
function hmHat(tx,tz){K.job='homes';const g=K.part(()=>{K.seed(99);K.roof('hat',6.0,6.0,9.2,{y:14.45,c:HMC.sh2,fas:HMC.lace,tip:[.62,.66],n:14,over:.38});K.lathe(HMC.lace,0,14.3,0,[[3.12,0],[3.2,.12],[3.12,.24]],20)},true,hmVM());g.position.set(tx,0,tz);g.name='hmHat';return g}

// holiday strings for his house: along the gable rakes, the veranda fascias and the little gable over his door (world points by f = HOMEF())
function hmHolPins(f){const D=byId.home.d,rake=(cx,y0,top,hw,z)=>[LW(f,cx-hw,y0,z),LW(f,cx-hw/2,(y0+top)/2,z),LW(f,cx,top,z),LW(f,cx+hw/2,(y0+top)/2,z),LW(f,cx+hw,y0,z)],zf=D/2+2.2;
  const A=rake(-10,6.0,10.9,4.4,7.95).concat([LW(f,-6.1,3.62,zf+.42),LW(f,-1.95,3.62,zf+.42)]),Bq=[LW(f,1.95,3.62,zf+.42),LW(f,6.1,3.62,zf+.42)].concat(rake(10,6.0,9.9,4.4,7.15)),Cq=rake(0,4.55,6.95,2.05,zf+.12);return[A,Bq,Cq]}
// ---- his empty house is a story (PLAN 7.3): one room lived in, the doorways to kitchen and bedroom hung with dust sheets he takes down
//  when that room gets its first piece; a blanket lean-to with a string of lights, moving boxes in his writing, a candle in a jar, one mug, chalk outlines
const HMN={wall:null,sheetK:null,sheetB:null,fair:null,radio:[1.05,.65,-5.75],box:[-4.6,-1.6],pile:[-5.25,-3.1]};
function hmCloth(x,z0,z1,y0,y1,c,seed,o){o=o||{};const n=o.n||14,m=4,pt=(i,j)=>{const t=i/n,u=j/m,z=z0+(z1-z0)*t,y=y1+(y0-y1)*u,f=Math.sin(t*n*1.05+seed)*.07+Math.sin(t*5.1+seed*2)*.05,fl=1+u*u*.9;return[x+f*fl*(o.s||1),y-(u>.99?0:Math.sin(t*3.14)*.05),z+(u>.98?Math.sin(t*9+seed)*.04:0)]},sh=i=>.82+.18*Math.cos((i/n)*n*1.05+seed);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const A=pt(i,j),B=pt(i+1,j),C=pt(i+1,j+1),D=pt(i,j+1),k=K.dim(c,sh(i)*(1-.06*j)),k2=K.dim(c,sh(i+1)*(1-.06*j));for(const q of [1,-1])K.face('vc',q>0?[k,k2,k2,k]:[k2,k,k,k2],q>0?[A,B,C,D]:[B,A,D,C].map(v=>[v[0]-q*.012,v[1],v[2]]))}}
function hmNest(p,ng){K.job='homes';const C=HMC,y=.65,top=p.h+.4;
  // the two inner walls of the living room (in the empty house the furnished partitions are hidden): paper on the living side, a lighter dado
  HMN.wall=K.room(()=>{K.seed(31);for(const [x,cp,cm] of [[-6,'#5A8783','#94606F'],[4,'#79649B','#5A8783']]){K.box(cp,x+.08,y+(top-y)/2,-2.95,.14,top-y,7.7,{e:0,no:'d'});K.box(cm,x-.08,y+(top-y)/2,-2.95,.14,top-y,7.7,{e:0,no:'d'});
    for(const s of [-1,1]){K.box('#6A4A38',x+s*.17,y+.8,-2.95,.06,1.6,7.7,{e:.01,no:'d'});K.box('#4E3628',x+s*.18,y+1.62,-2.95,.08,.07,7.72,{e:.01})}K.box('#4A3528',x,y+(top-y)/2,1.0,.42,top-y,.2,{e:.02})}},{late:1});
  // dust sheets on the cords: kitchen at x -6, bedroom at x 4; the front third gathered and tied so the walk along the front stays open
  const sheet=(x,s)=>K.room(()=>{K.seed(s);K.tube('#8A7A66',[[x,5.05,1.1],[x,5.0,4],[x,5.05,6.8]],.012,3);hmCloth(x,1.15,5.2,y+.02,5.0,'#E8E0D2',s);
    K.tube('#DCD3C2',[[x,5.0,5.2],[x+.05,4.4,5.5],[x+.08,3.4,5.85],[x+.06,2.5,6.05],[x+.04,1.4,6.0],[x+.02,y+.1,5.9]],[.16,.2,.24,.18,.14,.12],7);K.box('#B8463A',x,2.5,6.06,.1,.1,.34,{e:.02});
    for(let z=1.4;z<5.2;z+=.62)K.box('#C8A070',x,5.0,z,.05,.16,.045,{e:.008})},{late:1,solid:0});
  HMN.sheetK=sheet(-6,11);HMN.sheetB=sheet(4,23);
  // the lean-to over his blanket: two broom handles, a cord, a patched blanket from the cord back to the wall, fairy lights along the front
  const T=K.room(()=>{K.seed(77);{const x0=1.35,x1=3.95,zf=-3.4,zb=-6.75,yf=2.15,yb=2.75,P=['#C9604F','#E3B04B','#6F8FB0','#8A7298','#7E9A84','#D99A8C','#E9DCC0'];
    for(const X of [x0,x1]){K.cyl('#8A6A48',X,y+(yf-y)/2,zf,.03,yf-y+.06,{n:6});K.cyl('#C9A57A',X,yf+.02,zf,.04,.06,{n:6})}K.tube('#6A5A4A',[[x0,yf,zf],[(x0+x1)/2,yf-.1,zf],[x1,yf,zf]],.01,3);
    const nx=6,nz=5;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const q=(a,b)=>{const u=a/nx,v=b/nz,X=x0-.12+(x1-x0+.24)*u,sag=Math.sin(u*Math.PI)*(.14*(1-v)+.06),Z=zf+(zb-zf)*v;return[X,yf+(yb-yf)*v-sag+.02*Math.sin(a*2.1+b),Z]},c=P[(i*3+j*2+i*j)%P.length],A=q(i,j),B=q(i+1,j),Cc=q(i+1,j+1),D=q(i,j+1);K.face('vc',[c,c,K.dim(c,.9),K.dim(c,.9)],[A,B,Cc,D].reverse());K.face('vc',K.dim(c,.6),[A,B,Cc,D].map(v=>[v[0],v[1]-.01,v[2]]))}
    for(const X of [x0-.12,x1+.12])for(let j=0;j<nz;j++){const v=j/nz,v2=(j+1)/nz,Z=zf+(zb-zf)*v,Z2=zf+(zb-zf)*v2,ya=yf+(yb-yf)*v,yb2=yf+(yb-yf)*v2,c=P[(j*5+(X>2?3:0))%P.length];K.face('vc',[c,c,K.dim(c,.8),K.dim(c,.8)],X<2?[[X,ya,Z],[X,yb2,Z2],[X,ya-.75,Z2],[X,ya-.8,Z]]:[[X,yb2,Z2],[X,ya,Z],[X,ya-.8,Z],[X,ya-.75,Z2]])}
    // his blanket bed, a pillow with a dent, a patched quilt
    K.box('#7A8AA0',2.6,y+.05,-5.0,2.2,.1,1.25,{e:.04});K.box('#9FB0C4',2.6,y+.12,-5.0,2.0,.08,1.05,{e:.04});K.box('#F4EAD8',3.45,y+.2,-5.0,.55,.16,.72,{e:.07});K.box('#E3B04B',2.25,y+.18,-5.0,1.1,.06,1.1,{e:.03,rz:.04});
    // chalk outlines where furniture will go (couch, desk, a rug), in his writing
    const ch='#E6E1D6',ln=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);const ux=(b[0]-a[0])/L*.013,uz=(b[1]-a[1])/L*.013;K.face('vc',K.jit(ch,.04),[[a[0]+uz,y+.007,a[1]-ux],[b[0]+uz,y+.007,b[1]-ux],[b[0]-uz,y+.007,b[1]+ux],[a[0]-uz,y+.007,a[1]+ux]].reverse())},rect=(cx,cz,w,d)=>{const P2=[[cx-w/2,cz-d/2],[cx+w/2,cz-d/2],[cx+w/2,cz+d/2],[cx-w/2,cz+d/2]];for(let i=0;i<4;i++)ln(P2[i],P2[(i+1)%4])};
    rect(0,-.6,4.4,1.6);rect(-3,-5.95,3.4,1.3);{const n=16;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;ln([Math.cos(a)*2.2,2.4+Math.sin(a)*1.4],[Math.cos(b)*2.2,2.4+Math.sin(b)*1.4])}}
    for(const [t,x,z,w] of [['couch!',.9,-.1,.62],['desk',-3,-5.95,.5],['rug here?',1.75,4.55,.75]]){const q=K.text(t,{font:'hand',px:32,fill:'#E6E1D6'});K.card(q.uv,x,y+.012,z,w,w/q.a,{rx:-Math.PI/2})}}
  // moving boxes in his writing, a candle in a jar and one mug on the box he uses as a table
  {K.seed(5);const cb='#C49A6A',tp='#E2CFA0',lab=(t,x,yy,z,w,ry)=>{const q=K.text(t,{font:'hand',px:30,fill:'#2E2620'});K.card(q.uv,x,yy,z,w,Math.min(.26,w/q.a),{ry})};
    const [bx,bz]=HMN.box,[px,pz]=HMN.pile;K.box(cb,bx,y+.4,bz,1.1,.8,.8,{e:.03,ry:.12});K.box(tp,bx,y+.81,bz,1.12,.02,.18,{e:0,ry:.12});
    K.cyl('#E9DDC4',bx+.25,y+.88,bz+.08,.075,.16,{n:9});K.cyl('#F4EAD8',bx+.25,y+.86,bz+.08,.055,.1,{n:7});K.cyl('#C9604F',bx-.22,y+.87,bz-.05,.07,.14,{n:9});K.tube('#C9604F',[[bx-.15,y+.92,bz-.05],[bx-.1,y+.88,bz-.05],[bx-.15,y+.83,bz-.05]],.012,4);
    lab('SOCKS',bx,y+.45,bz+.41,.5,.12);
    K.box(cb,px,y+.35,pz,.9,.7,.75,{e:.03,ry:-.08});K.box(K.dim(cb,.95),px+.05,y+1.02,pz+.02,.78,.64,.66,{e:.03,ry:.1});K.box(K.mix(cb,'#FFFFFF',.08),px-.02,y+1.6,pz,.62,.5,.55,{e:.03,ry:-.15});
    lab('KITCHEN?',px,y+.38,pz+.38,.62,-.08);lab('DO NOT OPEN (crying)',px+.05,y+1.05,pz+.36,.66,.1);lab('mugs (1)',px-.02,y+1.6,pz+.28,.4,-.15)}},{late:1,solid:0});
  HMN.fair=K.part(()=>{const P=K.hang([1.3,2.13,-3.38],[4.0,2.13,-3.38],9,.16);K.tube('#2A2626',P.map(q=>[q[0],q[1]+.05,q[2]]),.01,3);for(const q of P)K.sph('#FFE3A0',q[0],q[1],q[2],.05,{n:6,m:3});const [bx,bz]=HMN.box;K.sph('#FFE2A0',bx+.25,.65+1.0,bz+.08,.03,{sy:1.6,n:6,m:4})},false,{gd:HMS.fairM=lam('#FFE6B0',{emissive:'#ffc878',emissiveIntensity:.85}),vc:HMS.fairM});
  const hold=HMS.nestH=new THREE.Group();hold.name='hmNest';ng.add(hold);for(const g of [HMN.sheetK,HMN.sheetB,T,HMN.fair])hold.add(g);try{hmWeek(hold,p)}catch(e){console.error('hmWeek',e)}const wh=HMS.wallH=new THREE.Group();wh.name='hmNestWall';wh.add(HMN.wall);HMN.wall.visible=true;return wh}
// which doorway still hangs its sheet, where the radio stands (on the floor by the blanket until there is a desk), the boxes are solid
function hmNestVis(on,has,L){if(HMS.wallH)HMS.wallH.userData.on=on;try{hmWeekVis(on,has)}catch(e){}const lx=e=>e&&!e.pre&&e.placed&&typeof e.lx==='number'?e.lx:0,kit=has.has('stove')||has.has('fridge')||L.some(e=>lx(e)<-6.2),bed=has.has('bed')||L.some(e=>lx(e)>4.2);
  if(HMN.sheetK)HMN.sheetK.visible=on&&!kit;if(HMN.sheetB)HMN.sheetB.visible=on&&!bed;
  try{const m=MUS&&MUS.radioM;if(m){const fl=on&&!has.has('desk');if(fl){m.position.set(HMN.radio[0],HMN.radio[1]+.17,HMN.radio[2]);m.rotation.y=-.35}else{m.position.set(-1.55,2.25,-6.3);m.rotation.y=.12}}}catch(e){}}
const hmNestSol=()=>[[HMN.box[0],HMN.box[1],.56,.45],[HMN.pile[0],HMN.pile[1],.5,.45]];
// ---- the pink and the blue house: Seattle bungalows (PLAN 7.4). Front-gabled, wide eaves on knee brackets, a porch the whole front width on
//  tapered posts with brick feet, 4-over-1 windows, a real door. Plain K calls: they melt into the town batch.
const HMB={pink:{wall:'#D98F86',sh:'#C97F78',roof:'#5A4646',door:'#4E6E5A',trim:'#F2E8D5',cur:'#F2C9B8'},blue:{wall:'#8FA9BF',sh:'#7F99B0',roof:'#3E4A58',door:'#9E3B32',trim:'#F2E8D5',cur:'#E9DCC0'}};
function hmFloor(f,x0,x1,z0,z1,fn){const c=Math.cos(f.ry),s=Math.sin(f.ry),W=(lx,lz)=>[f.x+lx*c+lz*s,f.z-lx*s+lz*c],P=[W(x0,z0),W(x1,z0),W(x1,z1),W(x0,z1)],xs=P.map(q=>q[0]),zs=P.map(q=>q[1]);
  V21.floorFn.push({x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),f:(x,z)=>{const dx=x-f.x,dz=z-f.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return lx>=x0&&lx<=x1&&lz>=z0&&lz<=z1?fn(lx,lz):NaN}})}
function hmSegL(f,a,b){const c=Math.cos(f.ry),s=Math.sin(f.ry),W=(lx,lz)=>[f.x+lx*c+lz*s,f.z-lx*s+lz*c],A=W(a[0],a[1]),B=W(b[0],b[1]);V21.seg.push([A[0],A[1],B[0],B[1]])}
function hmBungalow(f,key){K.job='homes';const S=HMB[key],T=S.trim,y0=.45,ye=3.9,D=4.5,Wd=5.5,pz=6.9,sn=hmSeason();K.at(f);K.seed(key==='pink'?181:202);
  // v21 critic: the whole bungalow is one part of its own (culled by its own sphere, not drawn from Mocha's gate with the town chunk it shares); dyn = pf leaves it whole so the porch roof still peels
  const fm=K.M.clone(),prt=K.part(()=>{
  // body: foundation, lap siding, corner boards, a frieze under the eaves
  K.box('#9C968C',0,y0/2,0,Wd*2+.16,y0,D*2+.16,{e:.02,no:'d'});
  const holesF=[[-.62,.62,y0,y0+2.62,0]];for(const s of [-1,1])for(const x of [2.62,3.92])holesF.push([s*x-.6,s*x+.6,1.3,3.1,0]);
  K.wall(-Wd,Wd,y0,ye,D,0,'board',S.wall,holesF,{foot:.1});K.wall(-D,D,y0,ye,Wd,Math.PI/2,'board',K.dim(S.wall,.97),[[-2.6,-1.4,1.3,3.1,0],[1.2,2.4,1.3,3.1,0]]);K.wall(-D,D,y0,ye,Wd,-Math.PI/2,'board',K.dim(S.wall,.97),[[-2.4,-1.2,1.3,3.1,0],[1.4,2.6,1.3,3.1,0]]);K.wall(-Wd,Wd,y0,ye,D,Math.PI,'board',K.dim(S.wall,.95),[[-1,1,1.5,3.0,0]]);
  for(const s of [-1,1])for(const t of [-1,1])K.box(T,s*(Wd+.02),(y0+ye)/2,t*(D+.02),.2,ye-y0,.2,{e:.02,no:'d'});
  for(const s of [-1,1])for(const x of [2.62,3.92])K.win('sash',s*x,1.3,1.2,1.8,{z:D,c:T,wall:S.wall,slot:key+':main',cur:S.cur,room:'#5A4A40',lin:'board',linc:T,n:4});
  for(const [s,a] of [[1,Math.PI/2],[-1,-Math.PI/2]])K.sub(0,0,0,a,0,0,()=>{for(const x of s>0?[-2,1.8]:[-1.8,2])K.win('sash',x,1.3,1.2,1.8,{z:Wd,c:T,wall:S.wall,slot:key+':main',cur:S.cur,room:'#5A4A40',lite:1})});
  K.sub(0,0,0,Math.PI,0,0,()=>K.win('sash',0,1.5,2,1.5,{z:D,c:T,wall:S.wall,slot:key+':main',cur:S.cur,lite:1,n:3}));
  // the real door, 2.6 + its frame: wood, three little lights, a shelf, brass
  {const dw=1.16,dh=2.6;K.box(S.door,0,y0+dh/2,D-.06,dw,dh,.08,{e:.02});for(let i=0;i<3;i++){K.box('#2E2A2C',-.32+i*.32,y0+dh-.42,D-.01,.26,.42,.02,{e:0});K.lit(key+':main',-.32+i*.32,y0+dh-.42,D-.2,1,1.2,()=>K.box('#E9D2A0',-.32+i*.32,y0+dh-.42,D-.015,.22,.36,.01,{e:0}))}
   K.box(K.dim(S.door,.85),0,y0+dh-.75,D-.0,dw-.1,.06,.06,{e:.01});for(const yy of [.5,1.25])K.box(K.dim(S.door,.88),0,y0+yy,D-.01,dw-.3,.6,.02,{e:.006});K.sph('#C2914A',.42,y0+1.05,D+.02,.05,{n:7,m:5});K.box('#C2914A',0,y0+.95,D-.005,.32,.07,.02,{e:.005});
   for(const s of [-1,1])K.box(T,s*(dw/2+.09),y0+dh/2+.05,D+.03,.18,dh+.1,.08,{e:.015});K.box(T,0,y0+dh+.14,D+.04,dw+.5,.2,.12,{e:.02});K.box(K.dim(T,.95),0,y0+dh+.27,D+.06,dw+.62,.06,.18,{e:.01})}
  // main roof: gable to the street, wide eaves; shingles in the gable, a little attic window; knee brackets under the rakes
  K.roof('gable',Wd*2,D*2,2.75,{y:ye,dir:'z',c:S.roof,wall:['shingle',S.sh],over:.8,fas:T,holes:[[-.75,.75,4.45,5.35,0]],pipe:1});
  K.win('sash',0,4.45,1.5,.9,{z:D,c:T,wall:S.sh,slot:key+':up',cur:S.cur,room:'#4A3E38',lite:1,n:3});
  const kb=(x,y,z,s)=>K.plate(T,x,y,z,[[0,0],[s*.08,0],[s*.62,-.5],[s*.62,-.62],[s*.54,-.62],[0,-.1]],.12,{e:.01,ry:Math.PI/2});for(const s of [-1,1])for(const t of [1,-1]){kb(s*(Wd*.98),ye-.04,t*(D-.6),s);kb(s*(Wd*.98),ye-.04,0,s)}
  for(const t of [-1,1])for(const k of [.35,.7])K.plate(T,t*Wd*(1-k)*1.02,ye+2.75*k-.15,D+.62,[[0,0],[-t*.08,0],[-t*.55,-.45],[-t*.55,-.56],[-t*.47,-.56],[0,-.1]],.12,{e:.01});
  // the porch, the whole front: deck, piers in brick, sided knee walls, tapered posts, a low gable of its own
  K.planks(-Wd-.25,Wd+.25,D,pz,y0,{c:'#8A6E58',w:.22});K.face('vc','#2A211C',[[-Wd-.25,y0-.06,pz],[Wd+.25,y0-.06,pz],[Wd+.25,y0-.06,D],[-Wd-.25,y0-.06,D]]);K.box(T,0,y0/2,pz-.03,Wd*2+.5,y0,.08,{e:.01,no:'b'});for(const s of [-1,1])K.box(T,s*(Wd+.22),y0/2,(D+pz)/2,.08,y0,pz-D,{e:.01});
  const PX=[-Wd,-1.3,1.3,Wd];for(const x of PX){K.box(K.jit('#8A5A48',.05),x,.62,pz-.32,.62,1.24,.62,{e:.03});for(let yy=.15;yy<1.2;yy+=.2)K.box('#6E463A',x,yy,pz-.32,.64,.02,.64,{e:0});K.box('#B9AFA0',x,1.28,pz-.32,.72,.08,.72,{e:.02});
    K.lathe(T,x,1.32,pz-.32,[[.29,0],[.29,.08],[.24,.12],[.19,1.78],[.24,1.86],[.24,1.96]],4,{ry:Math.PI/4})}
  for(const [a,b] of [[-Wd+.31,-1.61],[1.61,Wd-.31]]){K.wall(a,b,y0,1.12,pz-.22,0,'board',S.wall);K.box(T,(a+b)/2,1.16,pz-.32,b-a,.08,.34,{e:.015})}
  K.wall(-(pz-.62),-(D+.12),y0,1.12,Wd+.08,Math.PI/2,'board',S.wall);K.wall(D+.12,pz-.62,y0,1.12,Wd+.08,-Math.PI/2,'board',S.wall);
  K.beam(T,-Wd-.3,Wd+.3,3.38,pz-.32,.3,.32);K.sub(0,0,(D+pz)/2+.05,0,0,0,()=>K.roof('gable',Wd*2+.6,pz-D+.6,1.35,{y:3.53,dir:'z',c:S.roof,wall:['shingle',S.sh],over:.45,fas:T}));
  K.face('vc',K.mix(T,'#C9B8A0',.3),[[Wd+.3,3.24,pz-.2],[-Wd-.3,3.24,pz-.2],[-Wd-.3,3.24,D],[Wd+.3,3.24,D]]);
  // steps and a walk
  K.box('#B9AFA0',0,.15,pz+.22,2.4,.3,.46,{e:.02,no:'b'});K.box('#B9AFA0',0,.075,pz+.66,2.6,.15,.44,{e:.02,no:'b'});
  for(let i=0;i<4;i++)K.box(K.jit('#A8A094',.06),K.rr(-.1,.1),.03,pz+1.25+i*.7,1.1,.06,.55,{e:.02,ry:K.rr(-.1,.1)});
  // a chimney on the right, shrubs, flowers by season
  K.chimney(Wd+.45,0,-1.6,7.3,{w:.85,c:'#8A5A48'});
  const W=sn==='winter';for(const s of [-1,1])for(let i=0;i<4;i++){const x=s*(2.1+i*.95),z=pz+.55+K.rr(-.2,.2);K.tuft(x,0,z,K.rr(.45,.6),W?'#5E7060':K.pk(['#4E7A4E','#5C8A55','#3F6E48']),12);if(!W&&i%2)K.bloom(x+.15,.42,z+.15,.1,sn==='fall'?'#D9822B':K.pk(['#F2C14E','#E07A9A','#F4E4D4']))}
  // who lives here
  if(key==='pink'){// Juniper's coffee sacks, Sol's easel, wind chimes, one odd shutter
    for(const [x,z,r] of [[2.2,5.5,.2],[2.75,5.35,-.3],[2.45,5.95,.6]]){K.box('#B89A6A',x,y0+.33,z,.55,.62,.4,{e:.12,ry:r});K.box('#8A6A44',x,y0+.66,z,.4,.08,.3,{e:.03,ry:r})}{const q=K.text('BEANS',{font:'slab',px:32,fill:'#5A3A22'});K.card(q.uv,2.2,y0+.36,5.71,.4,.4/q.a,{ry:.2})}
    {const ex=-3.6,ez=5.7;for(const [dx,dz] of [[-.32,.15],[.32,.15],[0,-.35]])K.tube('#8A6A48',[[ex+dx,y0,ez+dz],[ex,y0+1.75,ez-.05]],.03,4);K.box('#F4EFE4',ex,y0+1.25,ez+.05,.82,.64,.04,{e:.01,rx:-.12});for(const [c,dx,dy] of [['#E07A9A',-.2,.1],['#5E9A86',.15,-.05],['#F2C14E',.05,.15],['#6F8FB0',-.1,-.12]])K.box(c,ex+dx,y0+1.25+dy,ez+.08,.18,.12,.01,{e:0,rx:-.12});K.box('#8A6A48',ex,y0+.9,ez+.1,.9,.05,.08,{e:.01})}
    for(let i=0;i<5;i++){const x=-2.2+i*.09,l=.35+.1*Math.sin(i*1.7);K.tube('#9A9A9A',[[x,3.22,pz-.32],[x,3.22-.1,pz-.32]],.004,3);K.cyl('#C9C2B0',x,3.12-l/2,pz-.32,.022,l,{n:6})}K.cyl('#8A6A48',-2.02,3.2,pz-.32,.12,.03,{n:8});
    K.shutter(2.62-.6-.32,1.32,D+.06,.56,1.76,'#7FBFA8',-1,'heart')}
  else{// Rosalind's books on the sill, two chairs, Tabitha's umbrella
    K.chair(-3.3,5.6,{y:y0,ry:.5,c:'#5E7F86'});K.chair(-2.2,5.75,{y:y0,ry:-.35,c:'#5E7F86'});
    K.goods(h=>{h.add('bookflat:4',-3.9,1.2,pz-.32,{ry:.3});h.add('bookflat:3',3.4,1.2,pz-.32,{ry:-.2})});
    {const ux=3.2,uz=5.7;K.lathe('#E3B04B',ux,y0+.62,uz,[[.62,0],[.5,.16],[.3,.3],[.0,.36]],8,{rz:.5});K.tube('#2A2626',[[ux-.18,y0+.42,uz],[ux+.25,y0+.98,uz]],.015,4)}}
  // v21 critic: in winter a snowman on Juniper and Sol's lawn (coal eyes, a carrot, stick arms, a plum scarf like the house down the row)
  if(key==='pink'&&W){const sx=5.45,sz=pz+.75;K.sph('#F4F7FA',sx,.42,sz,.46,{sy:.9,n:10,m:6});K.sph('#F4F7FA',sx,1.08,sz,.33,{n:9,m:6});K.sph('#F7F9FC',sx,1.56,sz,.22,{n:9,m:6});
   for(const s of [-1,1])K.sph('#1E1C22',sx+s*.075,1.61,sz+.19,.025,{n:5,m:3});for(const y of [.98,1.14,.62])K.sph('#1E1C22',sx,y,sz+.33-(y<.7?-.12:0),.03,{n:5,m:3});
   K.cyl('#E07A2E',sx,1.55,sz+.3,.035,.2,{r2:0,n:6,rx:Math.PI/2});K.cyl('#6A5478',sx,1.36,sz,.24,.1,{n:10});K.box('#6A5478',sx+.14,1.18,sz+.2,.1,.32,.04,{e:.01,rz:.15});
   for(const s of [-1,1])K.tube('#5A4232',[[sx+s*.3,1.12,sz],[sx+s*.62,1.38,sz+.05],[sx+s*.72,1.52,sz+.02]],.018,4)}
  },true,hmVM());prt.applyMatrix4(fm);prt.name='hmBung:'+key;prt.traverse(o=>{if(o.isMesh)o.userData.dyn=1});worldAdd(prt);
  // walk onto the porch: deck and steps (porch heights for the walk), knee walls and piers stop you
  hmFloor(f,-Wd-.3,Wd+.3,D,pz,()=>y0);hmFloor(f,-1.3,1.3,pz,pz+.9,(x,z)=>z<pz+.44?.3:.15);
  for(const [a,b] of [[-Wd,-1.3],[1.3,Wd]])hmSegL(f,[a,pz-.32],[b,pz-.32]);// v21 critic: the porch things are solid (sacks and easel; chairs and umbrella): nobody walks through them
  const bx=(x0,z0,x1,z1)=>{hmSegL(f,[x0,z0],[x1,z0]);hmSegL(f,[x1,z0],[x1,z1]);hmSegL(f,[x1,z1],[x0,z1]);hmSegL(f,[x0,z1],[x0,z0])};if(key==='pink'){bx(1.85,5.1,3.1,6.25);bx(-4.05,5.4,-3.15,6.05)}else{bx(-3.7,5.2,-1.85,6.15);bx(2.85,5.35,3.6,6.05)}
  if(key==='pink'&&sn==='winter'){const sx=5.45,sz=pz+.75;hmSegL(f,[sx-.5,sz-.5],[sx+.5,sz-.5]);hmSegL(f,[sx+.5,sz-.5],[sx+.5,sz+.5]);hmSegL(f,[sx+.5,sz+.5],[sx-.5,sz+.5]);hmSegL(f,[sx-.5,sz+.5],[sx-.5,sz-.5])}for(const s of [-1,1])hmSegL(f,[s*Wd,pz-.32],[s*Wd,D]);
  {const c=Math.cos(f.ry),s=Math.sin(f.ry),px=f.x+((D+pz)/2)*s,pzz=f.z+((D+pz)/2)*c;V21.peel.push({id:'porch:'+key,x:px,z:pzz,ry:f.ry,hw:Wd+.8,hd:1.9,y0:3.0,y1:5.2,op:.15,want:(x,y,z)=>{const dx=x-px,dz=z-pzz;return Math.abs(dx*c-dz*s)<Wd&&Math.abs(dx*s+dz*c)<1.3}})}
  K.at(null)}
// ---- Willa's crooked cottage (PLAN 7.4): leaning walls, a sagging shingle roof with moss, a round window, a bay of bottles and herbs, a lit dormer,
//  a crooked chimney, her moon door; on the porch the pot that bubbles and throws green light at night, a broom, Honey's bee boxes, a crow on the ridge
const HMW={bub:null,crow:null,pool:-1,t:0};
function hmWilla(p,grp){K.job='homes';const W=p.w/2,D=p.d/2,H=p.h,wc='#8496AE',st='#7A7286',sh='#5A5266',moss='#6E7A4A',T='#E3D9C6',sn=hmSeason(),Wn=sn==='winter';K.seed(1313);
  K.box(K.dim(st,.9),0,.22,0,p.w+.3,.44,p.d+.3,{e:.04,no:'d'});
  K.sub(0,0,0,0,.055,.02,()=>{// everything above the ground leans a little forward and to the side
    K.wall(-W,W,.44,1.3,D,0,'stone',st,[[-1.45,1.45,0,3.0,0]]);K.wall(-W,W,1.3,H,D,0,'stucco',wc,[[-1.45,1.45,0,3.0,0],K.hole('round',-3.0,2.0,1.15,1.15)],{foot:0});
    for(const [a,z] of [[Math.PI/2,W],[-Math.PI/2,W],[Math.PI,D]]){const L=a===Math.PI?W:D;K.wall(-L,L,.44,1.3,z,a,'stone',K.dim(st,.95));K.wall(-L,L,1.3,H,z,a,'stucco',K.dim(wc,.96),a===Math.PI?[K.hole('sash',1.5,1.6,1.1,1.4)]:[K.hole('sash',a>0?-1.2:1.2,1.7,1.1,1.4)])}
    {const tb='#4A3A2E',bm=(x0,x1,y,z)=>K.beam(K.jit(tb,.06),x0,x1,y,z,.16,.12,{no:'b',jc:.08});for(const y of [1.36,H-.12])bm(-W,-1.6,y,D+.04),bm(1.6,W,y,D+.04);bm(-1.6,1.6,H-.12,D+.04);
     for(const x of [-W+.1,-1.62,1.62,W-.1])K.box(K.jit(tb,.06),x,(1.3+H)/2,D+.05,.16,H-1.3,.12,{no:'b',e:.02});for(const [a,b] of [[-W+.1,-4.4],[W-.1,4.4]])K.box(K.jit(tb,.06),(a+b)/2,(1.4+H)/2,D+.05,.12,Math.hypot(b-a,H-1.4)*.98,.1,{no:'b',e:.02,rz:Math.atan2(b-a,H-1.4)*(a<0?-1:-1)})}
    K.win('round',-3.0,2.0,1.15,1.15,{z:D,c:T,wall:wc,slot:'willa:main',room:'#3A3046',cur:'#8A7298',linc:K.dim(st,1.1)});
    for(const [a,x] of [[Math.PI/2,-1.2],[-Math.PI/2,1.2]])K.sub(0,0,0,a,0,0,()=>K.win('sash',x,1.7,1.1,1.4,{z:W,c:T,wall:wc,slot:'willa:main',cur:'#B8605A',room:'#3A3046',lite:1,n:2}));K.sub(0,0,0,Math.PI,0,0,()=>K.win('sash',1.5,1.6,1.1,1.4,{z:D,c:T,wall:wc,slot:'willa:main',lite:1,n:2}));
    // the bay of bottles and herbs
    const b=K.win('bay',2.75,1.05,2.3,1.75,{z:D,c:T,bc:'#5B4E76',rc:sh,slot:'willa:main',n:3});
    K.stage(b.x,b.y,b.w,b.h,'willa:main',(w,h,d)=>{K.goods(g=>{g.shelfFill(['honey','pickle','jam','syrup','candle'],-w/2+.08,w/2-.08,0,-.05,.28,{H:.55,ticket:0});g.shelfFill(['jam','honey','pickle'],-w/2+.15,w/2-.15,.72,-.12,.22,{H:.45,ticket:0})});K.box('#6E4A30',0,.7,-.12,w-.1,.04,.26,{e:.01});for(let i=0;i<5;i++){const x=-w/2+.25+i*(w-.5)/4;K.tube('#6A5A3A',[[x,h-.02,0],[x,h-.32,.02]],.006,3);K.tuft(x,h-.5,.02,.16,K.pk(['#6B8A5C','#8A9A5A','#7A6A9A']),8)}},b);
    // the roof: sagging, moss on it; a dormer with a lit window; a crooked chimney
    K.roof('gable',p.w,p.d,4.3,{y:H,c:sh,sag:.32,over:.62,fas:K.dim(T,.9),wall:['stucco',wc],holesL:[K.hole('round',0,6.2,.9,.9)]});
    K.sub(-W-.02,0,0,-Math.PI/2,0,0,()=>K.win('round',0,6.2,.9,.9,{z:0,c:T,wall:wc,slot:'willa:up',cur:'#D9A95B',lite:1}));
    const slope=z=>H+4.3*(1-z/D);
    K.sub(1.9,0,2.45,0,0,0,()=>{K.wall(-.85,.85,slope(2.45)-.6,H+3.0,.45,0,'stucco',wc,[K.hole('arch',0,H+1.85,.75,.95)]);K.win('arch',0,H+1.85,.75,.95,{z:.45,c:T,wall:wc,slot:'willa:up',cur:'#D9A95B',room:'#4A3A46',lite:1});
      K.wall(-.45,.6,slope(2.45)-.6,H+3.0,.85,Math.PI/2,'stucco',K.dim(wc,.92));K.wall(-.6,.45,slope(2.45)-.6,H+3.0,.85,-Math.PI/2,'stucco',K.dim(wc,.92));K.sub(0,0,-.225,0,0,0,()=>K.roof('gable',1.7,1.35,.95,{y:H+3.0,dir:'z',c:sh,sag:.08,over:.22,fas:T,wall:['stucco',wc]}))});
    K.chimney(-3.2,H+1.4,-1.4,4.1,{w:.85,lean:.15,c:'#6A5A6A'});
    for(const [x,z,r] of [[-3.6,1.6,1.5],[-1.0,3.6,1.1],[3.9,1.2,1.3],[.8,-2.2,1.4],[-2.6,-3.2,1.0],[3.2,-3.6,1.2],[-4.3,3.9,.9],[4.4,3.8,.8]]){const yy=(z>0?slope(z):H+4.3*(1+z/D))+.03;for(let i=0;i<4;i++){const dx=K.rr(-.45,.45)*r,dz=K.rr(-.25,.25)*r,y2=(z+dz>0?slope(z+dz):H+4.3*(1+(z+dz)/D))+.03;K.sph(Wn?'#E8EEF4':K.jit(moss,.1),x+dx,y2,z+dz,r*K.rr(.28,.42),{sy:.2,n:8,m:4})}if(!Wn)for(let i=0;i<4;i++)K.tuft(x+K.rr(-.4,.4),yy,z+K.rr(-.3,.3),.2,K.jit(moss,.12),6)}
    // a hood over the door on two crooked posts, the rain chain at the corner
    K.slope(4,sh,[-1.7,3.0,D+1.45],[1.7,3.0,D+1.45],[1.7,3.6,D+.05],[-1.7,3.6,D+.05],{sag:.18});for(const s of [-1,1])K.tube('#4A3A2E',[[s*1.45,.3,D+1.3],[s*1.5,1.2,D+1.33],[s*1.42,2.2,D+1.3],[s*1.47,3.02,D+1.35]],.07,6);
    for(let i=0;i<22;i++)K.cyl('#8A6A3A',W-.25,H-.55-i*.2,D+.4,.06,.09,{r2:.04,n:6});K.tube('#6A5030',[[W-.25,H-.4,D+.4],[W-.25,.4,D+.4]],.008,3)});
  // the frame of the door stays upright inside the leaning wall
  K.door(0,1.8,2.9,{z:D,c:'#4A3A5A',tr:0,out:.3,jw:.42});
  // the doorstep the walk knows (.3), round stepping stones out to the path
  K.box(K.jit(st,.04),0,.15,D+.95,3.2,.3,1.9,{e:.04,no:'b'});for(let i=0;i<5;i++){const t=i/4;K.cyl(K.jit('#9C958A',.06),Math.sin(t*1.6)*1.3,.04,D+2.4+i*.85,K.rr(.32,.42),.08,{n:10})}
  // the pot that bubbles: black iron on three feet, green and glowing after dark
  {const cx=2.05,cz=D+2.5;K.lathe('#1E1E24',cx,.18,cz,[[0,0],[.32,.02],[.5,.2],[.56,.42],[.5,.62],[.46,.66],[.5,.7]],12);for(const a of [0,2.1,4.2])K.cyl('#1E1E24',cx+Math.cos(a)*.34,.1,cz+Math.sin(a)*.34,.04,.22,{n:5});K.glow('night',1.4,()=>K.cyl('#7DFF9A',cx,.84,cz,.44,.04,{n:12}));K.cyl('#3E8F52',cx,.83,cz,.45,.03,{n:12});
   const w=toWorld(p,cx,cz);p.cauldron=glowPt(w.x,1.15,w.z,'#7dff9a',2.4,.55,1,'cauldron');HMW.pool=poolAdd(w.x,w.z,2.2,'#7DFF9A',0,.24,'willa');
   HMW.bub=K.part(()=>{for(let i=0;i<4;i++)K.sph('#A8FFC0',0,0,0,.07,{n:6,m:4})},false,hmVM());HMW.bub.position.set(cx,.88,cz);grp.add(HMW.bub);HMW.bp=HMW.bub.children}
  // her broom by the door, Honey's bee boxes, the crow on the ridge
  K.tube('#8A6A48',[[-1.75,.3,D+.12],[-1.95,1.85,D+.3]],.03,5);K.lathe('#C9A24A',-1.73,.34,D+.1,[[.0,.5],[.12,.42],[.2,.1],[.22,0]],8,{rz:-.13});K.tube('#8A3A2E',[[-1.76,.62,D+.1],[-1.77,.64,D+.11]],.235,8);
  for(const [x,z,n] of [[W+1.6,1.4,3],[W+1.7,-1.0,2]]){for(let i=0;i<n;i++)K.box(K.jit('#F2E8D5',.04),x,.25+i*.42,z,.9,.4,.75,{e:.02,ry:K.rr(-.05,.05)});K.box('#6A5A4A',x,.04,z,1.0,.08,.85,{e:.01});K.box('#8A7A6A',x,.25+n*.42+.06,z,1.04,.12,.88,{e:.02});K.box('#3A2E22',x-.46,.45,z,.02,.04,.3,{e:0})}
  HMW.crow=K.part(()=>{K.sph('#1E1C22',0,.18,0,.2,{sx:1.5,sy:.95,n:8,m:5});K.sph('#1E1C22',.25,.36,0,.12,{n:8,m:5});K.cyl('#4A4038',.39,.36,0,.03,.12,{r2:0,n:5,rz:-Math.PI/2});K.sph('#E8D06A',.31,.39,.08,.02,{n:4,m:3});K.sph('#E8D06A',.31,.39,-.08,.02,{n:4,m:3});K.box('#1E1C22',-.33,.16,0,.3,.04,.14,{e:.01,rz:.25});for(const s of [-1,1])K.cyl('#3A3430',-.02,0,s*.06,.012,.06,{n:4})},true,hmVM());
  HMW.crow.position.set(-2.2,H+4.3+.22+.07,0);HMW.crow.rotation.y=.4;HMW.cy=HMW.crow.position.y;grp.add(HMW.crow);
  // the herb ring and the mushrooms that glow at night (p.mush, as before)
  {const hx=-W-3.2,hz=D+1.2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;K.cyl(K.jit('#8A8276',.08),hx+Math.cos(a)*2.4,.08,hz+Math.sin(a)*2.4,.2,.16,{n:7})}for(let i=0;i<11;i++){const a=i*2.4,r=K.rr(.3,1.9);K.tuft(hx+Math.cos(a)*r,0,hz+Math.sin(a)*r,K.rr(.3,.5),Wn?'#7E8A70':K.pk(['#5f8f4a','#7aa65a','#8f7ab8','#a3b86a']),10)}}
  const hr=seeded(77);p.mush=[];for(let i=0;i<6;i++){const x=-W+.4+hr()*1.2,z=-D+1+i*1.3,s=.6+hr()*.5;K.cyl('#efe6d6',x-W*0-0,.17*s,z,.07*s,.35*s,{r2:.09*s,n:6});K.glow('night',1.3,()=>K.sph('#9fffd0',x,.34*s,z,.22*s,{sy:.6,n:8,m:4}));const w=toWorld(p,x,z);p.mush.push(glowPt(w.x,.5,w.z,'#8fffc8',1.1,.6,1,'mushroom'))}
  {const q=toWorld(p,-3.2-4.1*.15,-1.4);p.chimney={x:q.x,y:H+1.4+4.1+.7,z:q.z}}p.hearthLit=h=>h>=17||h<8}
function hmWillaTick(dt){if(!HMW.bub)return;HMW.t+=dt;const t=HMW.t;HMW.bp.forEach((m,i)=>{const ph=(t*.55+i*.27)%1;m.position.set(Math.sin(i*2.3+t*.7)*.25,ph*.32,Math.cos(i*1.7)*.22);m.scale.setScalar(.6+.8*Math.sin(ph*Math.PI))});
  if(HMW.crow){const c=HMW.crow,k=Math.sin(t*.3)>.6?1:0;c.rotation.y=.4+k*1.4*Math.sin(t*.9);c.position.y=HMW.cy+Math.max(0,Math.sin(t*2.1))*.015}}
V21.line.h0={y:3.18,fz:6.8};V21.line.h1={y:3.18,fz:6.8};// the bungalows' holiday strings hang on the porch beams

// ---- Wendell's house (PLAN 7.4): a cross gable over the bay with the cat-lamp window, a patch on the roof in another colour, woodpile,
//  rain barrel, a bird feeder, the kitchen window at the back that steams in the morning; in snow his walk is shovelled
const HMWD={steam:null,t:0};
function hmWendell(p,grp){K.job='homes';const S=COTTAGE_STY.wendell,w=p.w/2,d=p.d/2,h=p.h,sn=hmSeason(),M=hmMats(p.shell,HMS.snowM,1),T=S.trim||'#FFF6E6';K.seed(4040);
  // v21 critic: his front was a painted texture under a flat prism roof; now lap boards with two real windows, and a shingle roof with gable walls
  {const r=p.fw.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='ExtrudeGeometry');if(r)p.fw.remove(r);}// the painted front stays under the boards: it holds the door's opening
  const dr=p.door||{x:0,w:1.8,h:2.45,y0:.3};
  const g=K.part(()=>{const bx=-1,gw=3.4,zf=d+.02;
    K.wall(-w+.3,w-.3,0,h,d+.012,0,'board',S.wall,[[dr.x-dr.w/2-.06,dr.x+dr.w/2+.06,0,dr.y0+dr.h+.04,0],[-4.9,-3.7,1.25,3.0,0],[4.1,5.3,1.25,3.0,0]],{foot:.1});
    for(const [x,sl] of [[-4.3,'living'],[4.7,'hall']])K.win('sash',x,1.25,1.2,1.75,{z:d+.012,d:.02,c:T,wall:S.wall,slot:'neighbor:'+sl,cur:'#E9C9A0',room:'#5A4A40',n:4,lin:'board',linc:T});
    for(const s of [-1,1])K.box(T,s*(w-.36),h/2,d+.06,.2,h,.1,{no:'b',e:.02});
    K.roof('gable',p.w,p.d,3.6,{y:h,c:S.roof,wall:['board',S.wall],over:.7,fas:T});
// the cross gable, standing on the front wall at the eave, over the bay
    K.wall(bx-gw/2,bx+gw/2,h-.2,h+.05,zf,0,'board',S.wall);K.sub(bx,0,zf-1.5,0,0,0,()=>K.roof('gable',gw,3.2,2.0,{y:h+.05,dir:'z',c:S.roof,wall:['shingle',K.dim(S.wall,.95)],over:.4,fas:T,holes:[K.hole('arch',0,h+.35,.8,1.1)]}));
    K.win('arch',bx,h+.35,.8,1.1,{z:zf+.1,c:T,wall:S.wall,slot:'neighbor:hall',cur:0,room:'#E9B060',lite:1});
    K.plate('#1E1C22',bx,h+.55,zf-.05,[[-.16,0],[.16,0],[.15,.18],[.1,.26],[.13,.38],[.07,.32],[0,.33],[-.07,.32],[-.13,.38],[-.1,.26],[-.15,.18],[-.2,.1],[-.3,.05],[-.32,.12],[-.28,0]],.02,{e:0});// the cat lamp, sitting in the window
    // a patch of newer shingles on the main roof (another colour)
    K.slope(4,'#8A6E5A',[2.2,h+.84,d-.95],[4.4,h+.84,d-.95],[4.4,h+2.05,d-2.62],[2.2,h+2.05,d-2.62],{sag:0});
  },true,M);g.name='hmWendell';p.fw.add(g);
  // v21 critic: the woodpile, barrel and feeder are one small part of their own (culled by its own sphere: not in the town chunk Mocha's gate sees,
  //  and not widening Wendell's merged place either); dyn = pf leaves it whole
  const fm=K.M.clone(),yd=K.part(()=>{
  // woodpile under a little roof on the east wall, the rain barrel at the front corner, the bird feeder on its post
  K.box('#5A4632',w+.75,.05,-1,1.2,.1,3.2,{e:.01});for(let r=0;r<5;r++)for(let i=0;i<7;i++)K.cyl(K.jit('#9A7048',.12),w+.75+K.rr(-.06,.06),.2+r*.29,-2.35+i*.44+(r%2)*.2,.14,1.05,{rx:Math.PI/2,n:6});K.slope(4,'#6B4A3A',[w+1.5,1.9,1.1],[w+1.5,1.9,-3.1],[w+.05,2.35,-3.1],[w+.05,2.35,1.1],{sag:.02});
  K.cyl('#7A5A3A',w-.45,.5,d+.55,.42,1.0,{r2:.45,n:12});for(const y of [.2,.8])K.cyl('#3A3430',w-.45,y,d+.55,.455,.06,{n:12});K.cyl(sn==='winter'?'#DDE6EE':'#4A6A7A',w-.45,1.0,d+.55,.4,.02,{n:12});K.tube('#8A9090',[[w-.15,h-.1,d+.1],[w-.15,1.4,d+.12],[w-.35,1.15,d+.45]],.05,6);
  {const fx=w-1.8,fz=d+4.8;K.box('#6A4A32',fx,.9,fz,.1,1.8,.1,{e:.01});K.box('#8A6A48',fx,1.82,fz,.5,.05,.5,{e:.01});K.box('#E8D9B5',fx,1.95,fz,.3,.22,.3,{e:.01});K.plate('#6B4A3A',fx,2.14,fz,[[-.36,0],[.36,0],[0,.24]],.5,{e:.01});HMWD.feed=[fx,fz]}
  // in snow the walk to his door is cleared (he shovels): dark wet flags on the path
  if(sn==='winter'){for(let i=0;i<5;i++)K.box(K.jit('#6E6A64',.05),2+K.rr(-.06,.06),.215,d+2.7+i*.55,1.3,.01,.48,{e:0});K.box('#EEF2F6',.9,.24,d+3.8,.3,.12,2.6,{e:.05});K.box('#EEF2F6',3.1,.24,d+3.8,.3,.12,2.6,{e:.05})}
  },true,hmVM());yd.applyMatrix4(fm);yd.name='hmWendellYard';yd.traverse(o=>{if(o.isMesh)o.userData.dyn=1});worldAdd(yd);
  K.sub(0,0,0,Math.PI,0,0,()=>{K.win('sash',-3.4,2.2,1.2,1.2,{z:d+.02,c:T,wall:S.wall,slot:'neighbor:kitchen',cur:'#B8605A',lite:1,n:2});K.box('#C96F4F',-3.4,2.12,d+.2,.25,.16,.16,{e:.02})});
  // the kitchen window at the back steams when the kettle is on (a part that puffs)
  HMWD.steam=K.part(()=>{for(let i=0;i<4;i++)K.sph('#F4F4F2',0,0,0,.16,{n:7,m:4})},false,hmVM());HMWD.steam.position.set(3.4,h-1.2,-d-.25);grp.add(HMWD.steam);HMWD.sp=HMWD.steam.children}
function hmWendellTick(dt){const st=HMWD.steam;if(!st)return;HMWD.t+=dt;const hr=townHour(),on=(hr>=7.5&&hr<9)||(hr>=17.5&&hr<19);st.visible=on;if(!on)return;HMWD.sp.forEach((m,i)=>{const ph=(HMWD.t*.22+i*.25)%1;m.position.set(Math.sin(ph*3+i)*.18,ph*1.4,-ph*.35);m.scale.setScalar(.5+ph*1.6);m.material.opacity=1})}
// one small thing every day of his first week (a rug, a lamp, a shelf, a plant, his drawing where the old picture hung, a kettle, a chair):
//  shown in the empty house by the days since he moved in, each only while nothing bought already does its job
const HMWK=[];
function hmWeek(ng,p){K.job='homes';const y=.65,zw=-p.d/2+.255,add=(day,slot,fn)=>{const g=K.room(fn,{late:1,solid:0});g.visible=false;ng.add(g);HMWK.push({day,slot,g})};
  add(2,'rug',()=>{for(let i=0;i<7;i++){const r=1.55-i*.21;K.cyl(['#A8645A','#C9A26A','#7E8F7A','#B98A80','#8A7A90','#D9C9A8','#A8645A'][i],0,y+.012+i*.003,2.6,r,.02,{n:20,e:0})}});
  add(3,'lamp',()=>{const [bx,bz]=HMN.box;K.cyl('#3A2E28',bx-.3,y+.83,bz+.15,.09,.04,{n:8});K.cyl('#3A2E28',bx-.3,y+1.03,bz+.15,.015,.38,{n:5});K.glow('home:living',1.2,()=>K.cyl('#F2D49A',bx-.3,y+1.28,bz+.15,.13,.2,{r2:.07,n:10}))});
  add(4,'shelf',()=>{for(let i=0;i<2;i++){const yy=y+.3+i*.6;K.box('#B08A5A',-1.6,yy,-6.45,.9,.58,.5,{e:.02,key:'gd'});K.box('#5A4232',-1.6,yy,-6.2,.8,.5,.02,{e:0,key:'gd'})}K.goods(h=>{h.add('bookflat:3',-1.75,y+.9,-6.4);h.add('mug',-1.35,y+.9,-6.35,{t:'#E3B04B'})})});
  add(5,'plant',()=>{K.cyl('#B9654A',-5.35,y+.25,-6.3,.26,.5,{r2:.2,n:10,key:'gd'});K.tuft(-5.35,y+.48,-6.3,.75,'#5C8A4E',16);K.tuft(-5.3,y+.48,-6.25,.5,'#4E7A44',10)});
  add(6,'picture',()=>{const q=SGN.cell('homes','draw1',48,38,(g,w,h)=>{g.scale(w/120,h/96);w=120;h=96;g.fillStyle='#FBF6EA';g.fillRect(0,0,w,h);g.lineWidth=3;g.strokeStyle='#C9604F';g.beginPath();g.moveTo(20,70);g.lineTo(20,42);g.lineTo(44,22);g.lineTo(68,42);g.lineTo(68,70);g.closePath();g.stroke();g.fillStyle='#6A5478';g.fillRect(38,52,12,18);
    g.fillStyle='#FFFFFF';g.strokeStyle='#8A8AA0';g.lineWidth=2;g.beginPath();g.arc(92,46,12,Math.PI,0);g.lineTo(104,70);g.lineTo(98,66);g.lineTo(92,70);g.lineTo(86,66);g.lineTo(80,70);g.closePath();g.fill();g.stroke();g.fillStyle='#26324A';g.fillRect(87,44,3,4);g.fillRect(95,44,3,4);
    g.fillStyle='#E3B04B';g.beginPath();g.arc(100,16,8,0,6.3);g.fill();g.fillStyle='#5E8A56';g.fillRect(0,78,w,18)});K.card(q,-4.5,3.42,zw+.03,1.0,.8,{})});
  add(7,'kettle',()=>{K.box('#4A4A4E',-3.55,y+.12,-1.1,.5,.24,.4,{e:.02});K.lathe('#5E8FB8',-3.55,y+.25,-1.1,[[0,0],[.16,.01],[.19,.12],[.15,.24],[.06,.28],[.05,.32],[0,.33]],10);K.tube('#2E2A2C',[[-3.74,y+.42,-1.1],[-3.55,y+.62,-1.1],[-3.36,y+.42,-1.1]],.012,4);K.tube('#5E8FB8',[[-3.37,y+.36,-1.1],[-3.24,y+.47,-1.1]],.025,5)});
  add(8,'chair',()=>K.chair(-2.7,1.4,{y,ry:2.5,c:'#8A6A48'}))}
function hmWeekVis(on,has){const d=Math.floor((Date.now()-((S&&S.born)||Date.now()))/864e5)+1,stop={lamp:'lamp',chair:'couch'};for(const q of HMWK)q.g.visible=on&&d>=q.day&&!(stop[q.slot]&&has.has(stop[q.slot]))}
// ---- Wendell's room (PLAN 7.4, audit D16): river stones over the fireplace, a blanket over his armchair, two mugs, checkers in play,
//  a quilt with soft edges that hangs over the bed, photos of the two of them on the mantel. Room coordinates, floor at .3
function hmWendellIn(p,g){K.job='homes';const xl=-p.w/2+.3,R=K.R;
  g.add(K.room(()=>{K.seed(808);const ST=['#B8AEA2','#A89C90','#C4B8AA','#9C9286','#B0A08E','#C8BCAE','#A49888'];
    // river stones: round, flattened, a little different each, over the surround and up the chimney breast
    for(let y=.4,r=0;y<1.95;y+=.22,r++)for(let z=-.98+(r%2)*.12;z<=.98;z+=.25){if(y<1.24&&Math.abs(z)<.56)continue;K.sph(K.pk(ST),xl+.72,y+K.rr(-.03,.03),z+K.rr(-.04,.04),K.rr(.14,.18),{sx:.45,sy:K.rr(.72,.88),n:7,m:4})}
    for(let y=2.15,r=0;y<5.4;y+=.25,r++)for(let z=-.74+(r%2)*.13;z<=.76;z+=.27)K.sph(K.pk(ST),xl+.55,y+K.rr(-.04,.04),z+K.rr(-.04,.04),K.rr(.16,.2),{sx:.42,sy:K.rr(.72,.88),n:7,m:4});
    K.box('#6A4A32',xl+.5,1.96,0,.62,.14,2.5,{e:.03});
    // photos of the two of them on the mantel
    const ph=SGN.cell('homes','photo',33,38,(c,w,h)=>{c.scale(w/96,h/112);w=96;h=112;c.fillStyle='#FBF8F0';c.fillRect(0,0,w,h);c.fillStyle='#9FC4D8';c.fillRect(8,8,w-16,h-34);c.fillStyle='#7FA36A';c.fillRect(8,58,w-16,20);c.fillStyle='#FFFFFF';c.beginPath();c.arc(34,46,13,Math.PI,0);c.lineTo(47,68);c.lineTo(40,64);c.lineTo(34,68);c.lineTo(28,64);c.lineTo(21,68);c.closePath();c.fill();c.fillStyle='#26324A';c.fillRect(29,44,3,4);c.fillRect(37,44,3,4);
      c.fillStyle='#8A6A48';c.beginPath();c.arc(64,46,11,0,6.3);c.fill();c.fillRect(54,54,20,18);c.fillStyle='#3F6F5A';c.fillRect(52,32,24,6);c.fillRect(57,26,14,8);c.fillStyle='#4A3A30';c.font='16px serif';c.fillText('us',40,h-8)});
    for(const [z,r,s] of [[-.75,.18,1],[-.3,-.1,.85],[.55,.12,.9]]){K.box('#5A3A22',xl+.42,2.03+.2*s,z,.04,.5*s,.44*s,{e:.01,rz:-.08});K.card(ph,xl+.45,2.03+.2*s,z,.36*s,.42*s,{ry:Math.PI/2+r})}
    // a blanket over the red armchair (the one nearest the fire), a cushion on the other
    K.sub(-4.2,0,-1.4,-.96,0,0,()=>{for(let i=0;i<5;i++){const t=i/4;K.box(['#C96F4F','#E9C46A','#3F6F5A','#E9DCC0','#C96F4F'][i],-.3+t*.6,1.33-t*.05,-.36+.02,.14,.5,.26,{e:.06,rx:.12});}K.box('#E9C46A',0,.82,.12,.8,.06,.62,{e:.03})});
    // two mugs, one his, one for whoever visits
    K.cyl('#3F6F5A',-4.75,.99,-.12,.07,.13,{n:9});K.tube('#3F6F5A',[[-4.82,1.03,-.12],[-4.86,.99,-.12],[-4.82,.95,-.12]],.012,4);
    // checkers in play on the footstool
    {const cb=SGN.cell('homes','checkers',36,36,(c,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#2E2A2C':'#E9DCC0';c.fillRect(i*4.5,j*4.5,4.5,4.5)}});K.box('#6A4A32',-3.1,.71,0,.46,.03,.46,{e:.01});K.card(cb,-3.1,.73,0,.42,.42,{rx:-Math.PI/2});
     for(let k=0;k<9;k++){const i=(k*3+1)%8,j=(k*5+2)%8;K.cyl(k%2?'#B8282E':'#1E1C22',-3.1-.18+i*.052+.026,.745,-.18+j*.052+.026,.021,.016,{n:8})}}
    // a quilt with soft edges, hanging over the side of the bed
    {const P=['#C96F4F','#E9C46A','#3F6F5A','#7A2F45','#E9DCC0','#6F8FB0'];for(let i=0;i<5;i++)for(let j=0;j<4;j++)K.box(P[(i*2+j*3)%6],-5.55+i*.5,1.13,-4.45+j*.42,.5,.07,.42,{e:.03});K.box('#C96F4F',-4.3,.95,-3.8,.06,.36,1.7,{e:.03});K.box('#FFF6E6',-5.6,1.18,-3.8,.6,.16,1.1,{e:.07})}
  },{solid:0}))}
// the back and the two sides of his house get boards and real windows over the old painted ones (one part; it hides with the walls)
function hmBack(p){K.job='homes';const C=HMC,P=C.plum,D=p.d/2+.21,W=p.w/2+.21,y0=.45,y1=p.h+.4;const g=K.part(()=>{K.seed(616);
  // v21 critic: the windows stand .1 proud of the boards (the old painted wall sits just behind them and hid the sashes and glass)
  const o=(slot,cur)=>({c:C.lace,wall:P,slot:'home:'+slot,cur,room:'#2F2B45',lite:1,d:.06});
  K.sub(0,0,0,Math.PI,0,0,()=>{const H=[[10,'kitchen','#E9D9BC'],[1,'living','#D9A95B'],[-7.2,'bedroom','#B8605A']];K.wall(-W,W,y0,y1,D,0,'board',K.dim(P,.95),H.map(([x])=>K.hole('tall',x,1.7,1.3,2.4)).concat([K.hole('round',-12.3,3.2,.9,.9)]),{foot:.12});
    for(const [x,s,c] of H)K.win('tall',x,1.7,1.3,2.4,Object.assign({z:D+.1,n:2},o(s,c)));K.win('round',-12.3,3.2,.9,.9,Object.assign({z:D+.1},o('bath','#7E9A84')))});
  for(const [a,s] of [[-Math.PI/2,-1],[Math.PI/2,1]])K.sub(0,0,0,a,0,0,()=>{const L=[[s<0?-3:3.4,s<0?'kitchen':'bath'],[s<0?4:-4,'hall']];K.wall(-p.d/2-.21,p.d/2+.21,y0,y1,W,0,'board',K.dim(P,.97),L.map(([x])=>K.hole('tall',x,1.8,1.2,2.2)),{foot:.12});for(const [x,r] of L)K.win('tall',x,1.8,1.2,2.2,Object.assign({z:W+.1},o(r,'#E9D9BC')))});
  K.box(K.dim(C.lace,.9),0,y1-.05,-D-.02,p.w+.5,.16,.06,{no:'b',e:.01})},false,hmVM());g.name='hmBack';return g}

// our clones follow the town's materials: flags other systems add later (wet paving, ground snow, ...) are copied, so they share its programs
function hmSync(){for(const [m,src0] of HMS.syn){const src=src0==='vc'?(m.userData.snow&&PBM.vcS?PBM.vcS:PBM.vc):src0,u=m.userData,v=src.userData;let ch=false;for(const k in v){if(k==='snow'||k==='hmSnow'||k==='alpha')continue;if(u[k]!==v[k]){u[k]=v[k];ch=true}}if(ch)m.needsUpdate=true}}

hmShell=hmT(hmShell,'shell');hmYard=hmT(hmYard,'yard');hmHat=hmT(hmHat,'hat');hmNest=hmT(hmNest,'nest');hmBungalow=hmT(hmBungalow,'bung');hmWilla=hmT(hmWilla,'willa');hmWendell=hmT(hmWendell,'wend');hmWendellIn=hmT(hmWendellIn,'wendIn');hmBack=hmT(hmBack,'back');
K.job='streets';// (the job others find when they forget to say theirs, as before this block)
