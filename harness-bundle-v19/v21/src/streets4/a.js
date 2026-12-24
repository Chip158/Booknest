{K.job='streets';
// v21 streets A: the ground belongs to something. Forecourts, purple glass, crossings, iron covers, street things, the five street ends, lots, the lane, Cedar Lake, the far city.
// Everything here is baked into the town batch (0 draws) except the ducks (K.part, they swim) and the city strip (1 draw). Nothing here moves the seeded trees.
const ST=V21.st={glass:[],covers:[],raccoon:null,ducks:[],P:{}};const PI=Math.PI,J=K.jit,SK=SEASON_KEY,FALL=SK==='fall',SNOW=!!SEASON.snowy,SPR=SK==='spring'||SK==='summer';
const W0=()=>K.at({x:0,z:0,ry:0});// the world frame (K.at with a place also hands the sign rows to this job)
// a flat piece facing up, cut so that no side is longer than 2.4 (the world bends)
const flat=(c,x0,x1,z0,z1,y,key)=>{const nx=Math.max(1,Math.ceil((x1-x0)/2.4)),nz=Math.max(1,Math.ceil((z1-z0)/2.4));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=x0+(x1-x0)*i/nx,b=x0+(x1-x0)*(i+1)/nx,e=z0+(z1-z0)*j/nz,f=z0+(z1-z0)*(j+1)/nz;K.face(key||'vc',typeof c==='function'?c():c,[[a,y,f],[b,y,f],[b,y,e],[a,y,e]])}};
const up4=(c,A)=>{const n=A.length-1,ux=A[1][0]-A[0][0],uz=A[1][2]-A[0][2];if(uz*(A[n][0]-A[0][0])-ux*(A[n][2]-A[0][2])<0){A.reverse();if(c.map&&(c[0].big||c[0].map))c.reverse()}K.face('vc',c,A)};// c: one colour or a list
const hpoly=(c,cx,cz,r,n,y,sz)=>{const q=[];for(let i=0;i<n;i++){const a=i/n*2*PI;q.push([cx+Math.cos(a)*r,y,cz-Math.sin(a)*r*(sz||1)])}K.face('vc',c,q)};
// ---------- 8.1 forecourts: from the pavement (5.5 from the middle of the road) to every wall on Main and Fog Street ----------
const FC=['cafe','records','bookstore','cinema','library','petstore','phones','evergreen','grocery','thrift','studio','bikes','lantern','fogwell'];
const LEAF=AUT.litter;
W0().seed(8101);
for(const id of FC){const p=byId[id];if(!p||!p.w)continue;const zr=Math.abs(p.z)<30?0:-48,fz=p.z+Math.cos(p.ry)*p.d/2,s=Math.sign(fz-zr),e=zr+s*5.5,dep=Math.abs(fz-e);if(dep<.3||dep>11)continue;
  const x0=p.x-p.w/2-.15,x1=p.x+p.w/2+.15,za=Math.min(e,fz),zb=Math.max(e,fz),y=.201;ST.P[id]={x0,x1,za,zb,s,e,fz};
  V21.floor.push([(x0+x1)/2,(za+zb)/2,1,0,(x1-x0)/2,(zb-za)/2,.20]);V21.treeNo.push([x0,x1,za,zb]);if(p.walk)p.walk.scale.y=.4;
  flat('#6F665C',x0,x1,za,zb,.196);// joints: the dark under the slabs
  const nx=Math.max(2,Math.round((x1-x0)/1.8)),nz=Math.max(1,Math.round((dep-.32)/1.8)),bw=.3,wz=fz-s*bw;// a brick edge along the wall foot
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=x0+(x1-x0)*i/nx+.018,b=x0+(x1-x0)*(i+1)/nx-.018,zz0=e+(wz-e)*j/nz,zz1=e+(wz-e)*(j+1)/nz,u=Math.min(zz0,zz1)+.018,v=Math.max(zz0,zz1)-.018;K.face('vc',J('#C2B8AA',.05),[[a,y,v],[b,y,v],[b,y,u],[a,y,u]])}
  {const n=Math.round((x1-x0)/.6);for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n+.01,b=x0+(x1-x0)*(i+1)/n-.01,u=Math.min(wz,fz)+.01,v=Math.max(wz,fz)-.01;K.face('vc',J('#9A5444',.10),[[a,y+.002,v],[b,y+.002,v],[b,y+.002,u],[a,y+.002,u]])}}
  // the doormat stone at the door (doors stand in the middle of the front), a cellar hatch on some, a drain at the kerb side
  const dx=p.id==='grocery'?p.x+2.5:p.x;{const u=Math.min(wz,wz-s*.9),v=Math.max(wz,wz-s*.9);K.face('vc','#8C8478',[[dx-1.1,y+.003,v],[dx+1.1,y+.003,v],[dx+1.1,y+.003,u],[dx-1.1,y+.003,u]])}
  if(K.R()<.6&&p.w>9){const hx=p.x+p.w*.3*(K.R()<.5?-1:1),hz=wz-s*.75;for(const k of [-1,1]){const a=hx+k*.52-.5,b=hx+k*.52+.5;K.face('vc',J('#5E5A55',.05),[[a,y+.004,hz+.36],[b,y+.004,hz+.36],[b,y+.004,hz-.36],[a,y+.004,hz-.36]]);K.box('#46423E',hx+k*.52,y+.008,hz,.06,.01,.06,{e:0,no:'d'})}}
  for(const q of [x0+.9,x1-.9]){const gz=e+s*.35;K.face('vc','#3B3733',[[q-.2,y+.004,gz+.12],[q+.2,y+.004,gz+.12],[q+.2,y+.004,gz-.12],[q-.2,y+.004,gz-.12]]);for(let k=0;k<4;k++)K.face('vc','#6E6860',[[q-.17+k*.1,y+.006,gz+.1],[q-.13+k*.1,y+.006,gz+.1],[q-.13+k*.1,y+.006,gz-.1],[q-.17+k*.1,y+.006,gz-.1]])}
  if(FALL)for(const cx of [x0+.25,x1-.25])for(let k=0;k<7;k++){const lx=cx+K.rr(-.45,.45)*(cx<p.x?1:-1)*.6,lz=wz-s*K.rr(.05,.7),a=K.rr(0,6.28),r=K.rr(.07,.12);K.face('vc',LEAF[k%LEAF.length],[[lx+Math.cos(a)*r,y+.008,lz-Math.sin(a)*r],[lx+Math.cos(a+2.2)*r*.5,y+.008,lz-Math.sin(a+2.2)*r*.5],[lx+Math.cos(a+PI)*r,y+.008,lz-Math.sin(a+PI)*r],[lx+Math.cos(a+4.1)*r*.5,y+.008,lz-Math.sin(a+4.1)*r*.5]])}}
// purple glass blocks in the pavement before the café and the record shop: 3 x 2 grids of .2 squares; at night they glow from below
for(const [x0,n] of [[-32.4,3],[-17.6,2]])for(let g=0;g<n;g++){const gx=x0+g*1.6,gz=4.95,sq=[];K.face('vc','#3A3440',[[gx-.36,.2015,gz+.25],[gx+.36,.2015,gz+.25],[gx+.36,.2015,gz-.25],[gx-.36,.2015,gz-.25]]);
  K.glow('night',1.25,()=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++){const a=gx-.33+i*.23,b=gz-.22+j*.23;K.face('vc',J('#7E5F9E',.06),[[a,.203,b+.2],[a+.2,.203,b+.2],[a+.2,.203,b],[a,.203,b]])}});ST.glass.push([gx,gz])}
// ---------- crossings at all six corners: cream bars on brick; one rainbow crossing at Needle Way and Main ----------
// a white spot on the sign sheet, for plain colours in the sign batch
const WHITE=(q=>{const u=(q[0]+q[2])/2,v=(q[1]+q[3])/2;return[u,v,u,v,u,v,u,v]})(SGN.cell('streets','white',8,23,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)}));
const RB=['#C8483E','#E0863A','#E6C14A','#5F9A5E','#4A7FB0','#7A5A9E'];
for(const [cx,cz] of [[-5,0],[66,0],[-5,-48],[66,-48],[-5,58],[66,58]])for(const [ax,az] of [[1,0],[-1,0],[0,1],[0,-1]]){const mx=cx+ax*4.25,mz=cz+az*4.25;if(v21Road(mx,mz)>-1)continue;const rain=cx===-5&&cz===0&&(ax===1||az===-1);
  // streets4: paint lies in the sign batch (offset -2, the road has -1). In the vc batch the road's own offset pulled it over the paint by one pixel's height: 1.8 cm is not enough beyond about 10 units. Nothing overlaps inside a crossing
  const L0=3.2,L1=5.3,y=.104,P=(t,u)=>ax?[cx+ax*t,y,cz+u]:[cx+u,y,cz+az*t],q4=(c,t0,t1,u0,u1)=>{const A=[P(t0,u0),P(t1,u0),P(t1,u1),P(t0,u1)];K.face('sgn',K.dim(J(c,.05),.8),ax*1-az*1>0?A.reverse():A,WHITE)};
  if(rain)for(let i=0;i<6;i++)for(const u of [-2.76,-.92,.92])q4(RB[i],L0+i*.35,L0+(i+1)*.35,u,u+1.84);
  else for(let i=0;i<15;i++)q4(i%2?'#EAD9B8':'#8E4C3C',L0,L1,-2.8+i*5.6/15,-2.8+(i+1)*5.6/15)}
// round iron covers with the town cast in; the one by the market says where something is hidden
W0().seed(8102);
for(const [x,z,tr] of [[-38,1.2,1],[22,-1.4],[-5,-22],[-5,30],[66,24],[40,-48.9],[30,58.6],[-24,-47.4],[90,.9]]){ST.covers.push([x,z,tr?1:0]);hpoly('#2F2C2A',x,z,.36,14,.1035);hpoly('#4E4943',x,z,.31,14,.1045);
  for(let k=-2;k<=2;k++)K.face('vc','#36322F',[[x-.24,.106,z+k*.1+.025],[x+.24,.106,z+k*.1+.025],[x+.24,.106,z+k*.1-.025],[x-.24,.106,z+k*.1-.025]]);hpoly(tr?'#B8863A':'#5C5650',x+.07,z-.05,.07,6,.1068)}
// ---------- street things, kerb side (3.25 from the middle), one every ~8 units, never before a door ----------
W0().seed(8103);
const kz=(zr,s)=>zr+s*3.3;
// critic: the kit's hydrant (640 triangles) and bin (650) drawn with the same outline and colours at about 260 and 250, so the street things stay inside the card's +12k
const hyd=(x,z,ry)=>K.sub(x,.2,z,ry,0,0,()=>{const c='#C9503C',d='#E3B04B';K.lathe(c,0,0,0,[[0,0],[.19,0],[.19,.05],[.13,.08],[.125,.40],[.155,.44],[.12,.49],[.12,.52]],8);K.lathe(d,0,.52,0,[[.135,0],[.12,.07],[.07,.13],[.03,.14],[.03,.19],[0,.19]],8);
 for(const [a,b,r,ry2] of [[-1,0,.055,-PI/2],[1,0,.055,PI/2],[0,1,.07,0]]){const nx=a?a*.15:0,nz=b*.15;K.sub(nx,a?.33:.3,nz,ry2,PI/2,0,()=>{K.lathe(c,0,-.05,0,[[r,0],[r,.1]],6);K.lathe(d,0,.05,0,[[0,0],[r+.012,0],[r+.012,.05],[0,.05]],6)})}});
const bin2=(x,z,ry)=>K.sub(x,.2,z,ry,0,0,()=>{const c='#2F5A4C';K.lathe('#1F2422',0,0,0,[[0,.04],[.235,.04],[.235,.84]],9);for(let i=0;i<8;i++){const a=i/8*2*PI;K.box(J(c,.05),Math.sin(a)*.262,.44,Math.cos(a)*.262,.1,.8,.026,{ry:a,e:.008,j:.01,no:'bud'})}
 for(const y of [.09,.78])K.lathe(c,0,y,0,[[.262,-.03],[.292,0],[.262,.03]],10);K.lathe(c,0,.86,0,[[.30,0],[.31,.03],[.24,.09],[.12,.09],[.12,.07],[0,.07]],10);K.lathe('#151817',0,.93,0,[[.122,0],[0,0]],8)});
for(const [x,z] of [[-26.5,kz(0,1)],[16.5,kz(0,1)],[44,kz(0,-1)],[-12,kz(-48,1)]]){hyd(x,z,K.rr(0,6));V21.circ.push([x,z,.25,'hydrant'])}
for(const [x,z,ry] of [[-11.5,kz(0,1),0],[22.5,kz(0,-1),PI],[34,kz(-48,1),0]]){K.post(x,z,{y:.2,ry});V21.circ.push([x,z,.33,'post'])}
for(const [x,z,ry] of [[-34.5,kz(0,1),0],[52,kz(0,-1),0],[-19.5,kz(-48,1),0]]){bin2(x,z,ry);V21.circ.push([x,z,.32,'bin'])}
ST.raccoon=[-19.5,kz(-48,1)];
// critic: the raccoon in the Fog Street bin: at night a masked head and two shining eyes come up over the rim now and then (B: shown only at night and within 40 units)
ST.rac=K.part(()=>K.sub(-19.5,1.15,kz(-48,1),PI,0,0,()=>{K.sph('#7E7772',0,.04,0,.11,{sy:.82,n:8,m:5});K.box('#2A2624',0,.065,.085,.2,.055,.05,{e:.012});K.sph('#E8E2DA',0,.02,.1,.045,{n:6,m:4});K.sph('#1E1A18',0,.03,.143,.014,{n:4,m:3});
 for(const s of [-1,1]){K.sph('#5E5854',s*.075,.13,-.01,.035,{n:5,m:3});K.sph('#4A4440',s*.09,-.06,.1,.035,{n:5,m:3})}K.glow('night',2.4,()=>{for(const s of [-1,1])K.sph('#FFF2B0',s*.044,.074,.118,.022,{n:5,m:3})})}),false);ST.rac.visible=false;scene.add(ST.rac);
// a delivery trike before the grocery, bronze dance steps before the record shop
{const x=80,z=kz(0,-1)-.3;K.sub(x,.2,z,PI/2,0,0,()=>{const R2='#B3443A';for(const [wx,wz] of [[-.55,.45],[-.55,-.45],[.75,0]]){K.cyl('#262626',wx,.3,wz,.3,.07,{rx:PI/2,n:9});K.cyl('#9A9A9A',wx,.3,wz,.07,.09,{rx:PI/2,n:5})}K.box(R2,-.55,.78,0,.85,.5,1.05,{e:.04});K.box('#F2E3C4',-.55,.82,.53,.6,.26,.02,{no:'b',e:.01});K.tube(R2,[[-.1,.5,0],[.4,.62,0],[.75,.3,0]],.04,6);K.tube('#2E2E2E',[[.42,.62,0],[.5,1.05,0],[.65,1.1,0]],.03,5);K.box('#3A2A22',.3,.98,0,.32,.07,.2,{e:.02})});}
{const x=-15.5;for(let k=0;k<6;k++){const fx=x-1.6+k*.62,fz=4.0+(k%2?.22:-.22),r=k%2?.6:-.6;K.sub(fx,.2035,fz,r,0,0,()=>{K.face('vc','#B0803A',[[-.08,0,.13],[.08,0,.13],[.07,0,-.12],[-.07,0,-.12]]);K.face('vc','#C89548',[[-.06,.001,-.15],[.06,.001,-.15],[.05,.001,-.2],[-.05,.001,-.2]])})}}
// ---------- 8.2 lamps: no street lamp in front of the crossings' kerbs (the old ones keep their places otherwise) ----------
// ---------- 8.3 the five street ends ----------
// Main Street, west: two masts with a lit blue wave and the word WATERFRONT, 7 high, the mountains framed under it
W0().seed(8301);
{const x=-52.4,H=7;for(const s of [-1,1]){const z=s*5.05;K.lathe('#2B4A40',x,0,z,[[.24,0],[.24,.14],[.16,.24],[.12,.5],[.1,H-.3],[.13,H-.22],[.13,H],[0,H+.02]],10);K.sph('#C9A24A',x,H+.12,z,.13,{});V21.circ.push([x,z,.3,'mast'])}
 K.sub(x,0,0,PI/2,0,0,()=>{for(const y of [H-.25,H-1.55])K.beam('#2B4A40',-5.05,5.05,y,0,.1,.1,{});// the wave between the bars, then the word
  const wv=[];for(let i=0;i<=24;i++){const t=i/24,u=-4.6+t*9.2;wv.push([u,H-1.45+.32+.22*Math.sin(t*PI*3.2)])}const pts=wv.concat([[4.6,H-1.45],[-4.6,H-1.45]]);
  K.glow('night',1.1,()=>{K.plate('#3E7FB8',0,0,0,pts,.08,{e:.01});K.plate('#9CC8E8',0,.05,.045,wv.map(([u,v])=>[u,v-.02]).concat(wv.slice().reverse().map(([u,v])=>[u,v-.1])),.02,{e:0})});
  K.sign('tube','WATERFRONT',0,H-1.0,.06,.62,{w:7.6,px:42,c:'#FFF4D6',lv:2,font:'deco',slot:'night'});K.sub(0,0,0,PI,0,0,()=>K.sign('tube','WATERFRONT',0,H-1.0,.06,.62,{w:7.6,px:42,c:'#FFF4D6',lv:2,font:'deco',slot:'night'}))});
 ST.mast=[x,H-.9];glowPt(x,H-1.0,0,'#A8D4F0',7,.5,1,'streets')}
// L = rings [inner, outer, stones, colour]
const sett=(X,Z,R1,L,y=.2)=>{const D=PI/180,at=(r,a,yy)=>[X+Math.cos(a)*r,yy,Z-Math.sin(a)*r];hpoly('#6A6058',X,Z,R1,20,y-.003);for(let i=0;i<20;i++)K.face('vc','#8E867C',[at(R1,i*18*D,-.02),at(R1,(i+1)*18*D,-.02),at(R1,(i+1)*18*D,y-.003),at(R1,i*18*D,y-.003)]);
 for(const [r0,r1,n,c] of L)for(let i=0;i<n;i++){const s=2*PI/n,g=.022/r1,a=i*s+g,b=(i+1)*s-g;K.face('vc',J(c,.09),[at(r1,a,y+.002),at(r1,b,y+.002),at(r0,b,y+.002),at(r0,a,y+.002)])}};
// v21 streets2: the lawn across from the market sign (x -52 to -37, z 5.5 to 12.6) is a small photo spot: a round of setts with a brass camera and two brass feet, three low beds round it, a border along the pavement, stepping stones to the promenade. All below .5 high, 0 draws (town batch)
W0().seed(8351);
{const X=-43.4,Z=8.95,R1=2.45,y=.2,D=PI/180;const at=(r,a,yy)=>[X+Math.cos(a)*r,yy,Z-Math.sin(a)*r],sec=(c,r0,r1,a0,a1,yy)=>K.face('vc',c,[at(r1,a0,yy),at(r1,a1,yy),at(r0,a1,yy),at(r0,a0,yy)]);
 V21.floor.push([X,Z,1,0,2.3,1.0,y],[X,Z,1,0,1.0,2.3,y],[X,Z,1,0,1.7,1.7,y],[X,6.1,1,0,1.4,.65,y]);
 // paving: dark joints, rings of setts, a pale rim; three rows of setts lead in from the pavement
 sett(X,Z,R1,[[.62,1.12,9,'#A4917C'],[1.15,1.64,13,'#93806F'],[1.67,2.1,17,'#A4917C'],[2.13,2.42,16,'#AEA597']]);
 flat('#6A6058',X-1.4,X+1.4,5.52,6.75,y-.004);for(let j=0;j<3;j++)for(let i=0;i<5;i++){const a=X-1.38+i*.555,b=5.54+j*.4;if(b+.37>Z-Math.sqrt(Math.max(0,R1*R1-Math.pow(a+.27-X,2)))+.05)continue;K.face('vc',J('#A4917C',.09),[[a,y,b+.37],[a+.53,y,b+.37],[a+.53,y,b],[a,y,b]])}
 // the brass camera in the middle (upright when you look at the market) and where to put your feet
 hpoly('#4A4038',X,Z,.6,14,y+.002);{const q=(c,x0,x1,z0,z1,yy)=>K.face('vc',c,[[X+x0,yy,Z+z1],[X+x1,yy,Z+z1],[X+x1,yy,Z+z0],[X+x0,yy,Z+z0]]);q('#C89548',-.4,.4,-.2,.3,y+.005);q('#C89548',-.16,.16,-.32,-.2,y+.005);hpoly('#4A4038',X,Z+.05,.19,10,y+.008);hpoly('#E3BC72',X,Z+.05,.12,8,y+.011);q('#4A4038',.24,.33,-.13,-.06,y+.008)}
 for(const s of [-1,1])K.sub(X+s*.15,y+.006,Z-1.42,.28,0,0,()=>{K.face('vc','#C89548',[[-.08,0,.1],[.08,0,.1],[.09,0,-.16],[-.07,0,-.16]]);K.face('vc','#C89548',[[-.07,0,.22],[.07,0,.22],[.07,0,.13],[-.07,0,.13]])});
 // one plant: a low cushion with flowers that look up and outward. fall: mums, winter: evergreen cushions under a little snow with hellebores and berries, spring: tulips over their leaves
 const bloom=(c,x,yy,z,a,t,r)=>{const nx=Math.cos(a)*Math.sin(t),nz=Math.sin(a)*Math.sin(t),ny=Math.cos(t),l=Math.hypot(nx,ny),u=[ny/l,-nx/l,0],v=[ny*u[2]-nz*u[1],nz*u[0]-nx*u[2],nx*u[1]-ny*u[0]],q=[];for(let i=0;i<5;i++){const b=i*2*PI/5,C=Math.cos(b)*r,S=Math.sin(b)*r;q.push([x+u[0]*C+v[0]*S,yy+u[1]*C+v[1]*S,z+u[2]*C+v[2]*S])}K.face('vc',c,q)};
 const PAL=FALL?['#C4452C','#E39A2B','#93304A','#F0CB52','#DB7530']:SNOW?['#F4ECEA','#C93A3E','#E3A0B4']:['#D8402F','#F2C230','#E87AA0','#F6F0E2'];
 const plant=(x,z,b,k)=>{const c=PAL[k%PAL.length],r=K.rr(.25,.31),h=FALL?K.rr(.17,.22):SNOW?K.rr(.15,.21):.12;
  K.lathe(FALL?J('#5E6E38',.08):SNOW?J('#3E5F4B',.08):J('#5C9448',.08),x,b,z,[[r,0],[r*.82,h*.65],[0,h]],7);
  if(SNOW)K.lathe('#E4E9F4',x+.02,b+h*.62,z-.02,[[r*.62,0],[0,h*.5]],6);
  const n=SPR?2:SNOW?5:9,a0=K.rr(0,6.28);for(let i=0;i<n;i++){const a=a0+i*2*PI/n,rr=r*(SPR?.42:i%2?.92:.42);if(SPR){const hx=x+Math.cos(a)*rr,hz=z+Math.sin(a)*rr,H=K.rr(.15,.205);K.face('vc','#4E8440',[[hx-.02,b,hz],[hx+.02,b,hz],[hx+.02,b+H,hz],[hx-.02,b+H,hz]]);K.lathe(J(c,.07),hx,b+H-.02,hz,[[0,0],[.075,.055],[.05,.15],[0,.12]],5)}
   else bloom(J(c,.10),x+Math.cos(a)*rr,b+h*(i%2?.52:.95)+.028,z+Math.sin(a)*rr,a,i%2?.7:.25,SNOW?.06:.082)}};
 // three beds round the spot: a low stone edge, soil, two rows; the gaps between them are 1.2 to 1.3 wide. Nothing stands east of x -41 north of z 9.6: Café Trivia sets its table (-39, 7.4) and board (-41.6, 8.2) there on Tuesday evenings
 const soil=SNOW?'#5A4A42':'#4E382B',edge=SNOW?'#948E88':'#8C8276';let k=0;
 for(const [a0,a1] of [[160,210],[-136,-84],[-62,-12]]){const n=6,s=(a1-a0)/n*D,A=a0*D,r0=2.72,r1=3.66,H=.17;
  for(let i=0;i<n;i++){const a=A+i*s,b=a+s,g=.008,c=J(edge,.08);sec(c,r0,r0+.16,a+g,b-g,H);sec(c,r1-.16,r1,a+g,b-g,H);sec(soil,r0+.15,r1-.15,a,b,H-.03);K.face('vc',K.dim(c,.82),[at(r1,a,-.02),at(r1,b,-.02),at(r1,b,H),at(r1,a,H)]);K.face('vc',K.dim(c,.82),[at(r0,b,-.02),at(r0,a,-.02),at(r0,a,H),at(r0,b,H)])}
  for(const [a,f] of [[A,1],[A+n*s,0]]){const p=at(r0,a,-.02),q=at(r1,a,-.02),P=[p[0],H,p[2]],Q=[q[0],H,q[2]];K.face('vc',K.dim(edge,.86),f?[p,q,Q,P]:[q,p,P,Q])}
  for(const [r,m] of [[3.02,5],[3.36,5]])for(let i=0;i<m;i++){const a=A+n*s*(i+(r>3.2?.62:.38))/m,p=at(r+K.rr(-.03,.03),a,0);plant(p[0],p[2],H-.03,Math.floor(k++/2)+(r>3.2?1:0))}
  for(let i=0;i<4;i++){const p=at(3.19,A+n*s*(i+.5)/4,0);V21.circ.push([p[0],p[2],.42,'bed'])}}
 // the border along the pavement, and stepping stones from the round to the promenade
 {const x0=-49.7,x1=-46.3,z0=5.62,z1=6.42;flat(soil,x0,x1,z0,z1,.15);for(let i=0;i<5;i++){const a=x0+i*.68,b=a+.66,c=J(edge,.08);K.face('vc',c,[[a,.19,z1+.14],[b,.19,z1+.14],[b,.19,z1],[a,.19,z1]]);K.face('vc',K.dim(c,.82),[[a,-.02,z1+.14],[b,-.02,z1+.14],[b,.19,z1+.14],[a,.19,z1+.14]]);plant(a+.34,(z0+z1)/2+(i%2?.12:-.1),.15,i)}
  for(const [x,s] of [[x0,-1],[x1,1]])K.face('vc',K.dim(edge,.86),s<0?[[x,-.02,z0],[x,-.02,z1+.14],[x,.19,z1+.14],[x,.19,z0]]:[[x,-.02,z1+.14],[x,-.02,z0],[x,.19,z0],[x,.19,z1+.14]]);
  for(let i=0;i<4;i++)V21.circ.push([x0+.45+i*.84,6.05,.42,'bed'])}
 // flat flagstones in the grass where the trivia table stands, thinning out toward the back
 for(let j=0;j<7;j++)for(let i=0;i<5;i++){const x=-41.2+i*.93+(j%2)*.42+K.rr(-.07,.07),z=6.15+j*.84+K.rr(-.06,.06),e=Math.hypot(x-X,z-Z),q=[],t=K.rr(0,1),n=K.R();if(x>-37.35||e<2.95||z>9.1&&e<4.15||n<(j-2)*.13)continue;for(let k2=0;k2<6;k2++){const a=t+k2*PI/3,r=K.rr(.35,.44);q.push([x+Math.cos(a)*r*1.05,.045,z-Math.sin(a)*r])}K.face('vc',J('#A79C8E',.1),q)}
 for(let i=0;i<7;i++){const x=-46.05-i*.93,z=7.1+.06*Math.sin(i*2.3),q=[],t=K.rr(0,1);for(let j=0;j<6;j++){const a=t+j*PI/3,r=K.rr(.31,.38);q.push([x+Math.cos(a)*r*1.1,.045,z-Math.sin(a)*r])}K.face('vc',J('#A79C8E',.09),q)}}
// v21 streets2: Main Street's west end under fresh snow. The snow cover's noise leaves almost nothing bare from x -45 to the promenade, so road and lawn ran into one white field. One soft picture lies over the road there and only darkens what is under it (multiply: it follows day, dusk and night by itself): two wandering wheel tracks of slush, closed over here and there, fading out at both ends, and the shade under the lip where the road stops. B shows it only while the snow lies; it is painted the first time
if(SNOW){const x0=-52.98,x1=-29,hz=2.75,W=1024,H=256,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);
 const tx=new THREE.CanvasTexture(cv);tx.generateMipmaps=true;tx.minFilter=THREE.LinearMipmapLinearFilter;tx.anisotropy=4;
 const m=new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.MultiplyBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-10}),G=new THREE.PlaneGeometry(x1-x0,hz*2,12,3);G.rotateX(-PI/2);G.translate((x0+x1)/2,.124,0);
 const o=ST.tracks=new THREE.Mesh(G,m);o.name='slush';o.visible=false;o.userData.keep=1;scene.add(o);
 ST.paintTracks=()=>{ST.paintTracks=null;const R=seeded(8352),N=Array.from({length:96},()=>R()),nz=(t,k)=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f),a=N[(i+k*17+960)%96],b=N[(i+1+k*17+960)%96];return a+(b-a)*u},ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
  const dab=c=>{const d=document.createElement('canvas');d.width=d.height=32;const q=d.getContext('2d'),r=q.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.45,`rgba(${c},.55)`);r.addColorStop(1,`rgba(${c},0)`);q.fillStyle=r;q.fillRect(0,0,32,32);return d},SL=dab('166,158,158'),WT=dab('122,107,102');
  const put=(d,x,z,rx,rz,a)=>{if(a<.01)return;g.globalAlpha=a;const u=W/(x1-x0),v=H/(hz*2);g.drawImage(d,(x-rx-x0)*u,(z-rz+hz)*v,rx*2*u,rz*2*v)};
  for(const t of [0,1])for(let x=x0+.5;x<x1-.3;x+=.07){const c=(t?.98:-.96)+(nz(x*.16+30,2)-.5)*.5+(nz(x*.3+50,3+t)-.5)*.14,w=.13+.15*nz(x*.5+60,5+t),d=ss(.16,.5,nz(x*.4+80,7+t*3))*ss(x0+.4,x0+3.2,x)*(1-ss(-37,x1-1,x));
   for(let i=0;i<2;i++)put(SL,x,c+(R()+R()-1)*w,.5+.7*R(),.06+.09*R(),.2*d);if(R()<.6)put(WT,x,c+(R()+R()-1)*w*.75,.25+.6*R(),.03+.035*R(),.2*d)}
  for(let z=-2.72;z<2.72;z+=.06)put(WT,x0+.02+.05*R(),z,.07+.09*nz(z*2+20,4),.12+.14*R(),.14+.3*nz(z*.9+40,6));
  g.globalAlpha=1;tx.needsUpdate=true}}
// Needle Way, north: a small square of setts with a lamp, a bench and a signpost to the public stair (landmarks builds the stair from x -13)
W0().seed(8302);
{const X0=-13,X1=3,Z0=-101.5,Z1=-95.5,y=.2;V21.floor.push([(X0+X1)/2,(Z0+Z1)/2,1,0,(X1-X0)/2,(Z1-Z0)/2,y]);flat('#857A70',X0,X1,Z0,Z1,y-.004);
 for(let i=0;i<Math.round((X1-X0)/.8);i++)for(let j=0;j<Math.round((Z1-Z0)/.4);j++){const a=X0+i*.8+((j%2)*.4),b=Z0+j*.4;if(a+.78>X1)continue;K.face('vc',J('#8E8378',.09),[[a+.025,y,b+.375],[a+.775,y,b+.375],[a+.775,y,b+.025],[a+.025,y,b+.025]])}
 for(const [a,b,c,d] of [[X0,X1,Z0,Z0+.22],[X0,X0+.22,Z0,Z1],[X1-.22,X1,Z0,Z1]])flat('#B4AEA6',a,b,c,d,y+.03);
 K.lamp3(-1,-99.6,{y});ST.nlamp=[-1,-99.6];glowPt(-1,4.5,-99.6,'#ffcf7a',4.5,.62,1,'streets');poolAdd(-1,-99.6,3.6,'#ffb35a',1);K.bench(-6.5,-100.6,{y,t:'Count the steps.'});
 K.sub(-11.6,y,-97,0,0,0,()=>{K.cyl('#2B4A40',0,1.01,0,.07,2.02,{n:8});K.sph('#C9A24A',0,2.68,0,.09,{});const a=K.text('LOOKOUT HILL',{font:'slab',px:44,fill:'#FFF6E0'}),b=K.text('public stair',{font:'serif',px:36,fill:'#FFF6E0'});
  K.plate('#2F5A4C',0,2.3,0,[[1.25,-.3],[-1.05,-.3],[-1.32,0],[-1.05,.3],[1.25,.3]],.07,{e:.012});K.card(a.uv,.1,2.4,.04,1.9,Math.min(.24,1.9/a.a));K.card(b.uv,.42,2.15,.04,1.3,Math.min(.19,1.3/b.a));K.plate('#F6D27A',-.62,2.15,.045,[[.36,-.045],[-.12,-.045],[-.12,-.13],[-.36,0],[-.12,.13],[-.12,.045],[.36,.045]],.02,{e:0});K.sub(0,0,0,PI,0,0,()=>K.card(a.uv,-.1,2.32,.04,1.9,Math.min(.24,1.9/a.a)))})}
// Cedar Avenue, north: two bollards, a chain, a trail sign, a gravel path with ferns towards the troll (landmarks starts at x 104)
W0().seed(8303);
{const z=-65.2;for(const x of [64.6,67.4])K.bollard(x,z,{y:0});const ch=K.hang([64.6,.62,z],[67.4,.62,z],10,.22);for(let i=0;i<ch.length-1;i++)K.tube('#3A3632',[ch[i],ch[i+1]],.018,4);
 const P=[[66,-65.5],[67,-70],[71,-74],[78,-76.5],[86,-76],[94,-72],[100,-68],[104,-65]],gw=.95;for(let i=0;i<P.length-1;i++){const [ax,az]=P[i],[bx,bz]=P[i+1],L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/2.2);for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,nx=-(bz-az)/L*gw,nz=(bx-ax)/L*gw,p0=[ax+(bx-ax)*t0,az+(bz-az)*t0],p1=[ax+(bx-ax)*t1,az+(bz-az)*t1];
   up4(J(SNOW?'#E4E6EA':'#A89A84',.05),[[p0[0]-nx,.03,p0[1]-nz],[p0[0]+nx,.03,p0[1]+nz],[p1[0]+nx,.03,p1[1]+nz],[p1[0]-nx,.03,p1[1]-nz]]);
   if(!SNOW)for(const s of [-1,1])if(K.R()<.55){const fx=p0[0]+s*nx*1.6,fz=p0[1]+s*nz*1.6;K.tuft(fx,0,fz,K.rr(.35,.55),FALL?J('#7A8A3A',.1):J('#4F7F3A',.1))}}}
 K.sub(68.4,0,-66.4,-.5,0,0,()=>{K.cyl('#6A4A32',0,.67,0,.06,1.34,{n:6});const t=K.text('TROLL TRAIL',{font:'slab',px:40,fill:'#F4E6C8'});K.box('#6A4A32',0,1.55,0,1.3,.42,.06,{e:.02});K.card(t.uv,0,1.56,.035,1.16,1.16/t.a,{two:1})})}
// Cedar Avenue, south: a garden gate and raised beds the neighbours share
W0().seed(8304);
{const z=75.9,fx0=60.5,fx1=71.5;for(let x=fx0;x<=fx1+.01;x+=.3){if(Math.abs(x-66)<.9)continue;K.box(J('#EFE7D6',.04),x,.5,z,.09,1.0,.04,{e:.012,no:'d'})}
 K.beam('#E6DDCB',fx0,65.1,.35,z-.04,.07,.04,{});K.beam('#E6DDCB',66.9,fx1,.35,z-.04,.07,.04,{});K.beam('#E6DDCB',fx0,65.1,.8,z-.04,.07,.04,{});K.beam('#E6DDCB',66.9,fx1,.8,z-.04,.07,.04,{});
 for(const x of [65.1,66.9])K.box('#D8CFBC',x,.7,z,.14,1.4,.14,{e:.02});K.sub(65.15,0,z,-.9,0,0,()=>{for(let k=0;k<6;k++)K.box('#EFE7D6',.15+k*.28,.5,0,.08,.95,.04,{e:.01});K.box('#E6DDCB',.85,.4,-.03,1.6,.07,.04,{});K.box('#E6DDCB',.85,.75,-.03,1.6,.07,.04,{})});
 {const a=K.text('shared gardens',{font:'hand',px:36,fill:'#3F5A34'});K.box('#F4ECD8',66,1.72,z,1.6,.34,.04,{e:.015});K.card(a.uv,66,1.72,z-.025,1.4,1.4/a.a,{ry:PI});K.card(a.uv,66,1.72,z+.025,1.4,1.4/a.a)}
 V21.seg.push([fx0,z,65.1,z],[66.9,z,fx1,z]);
 const crop=SNOW?['#F2F4F8']:SK==='spring'?['#6FA84E','#E58AA8','#F2D35A']:SK==='summer'?['#5E9A44','#D9483A','#F2C14E']:['#6E8A3A','#D9822E','#8A3A2E'];
 for(const [bx,bz] of [[62.5,79.5],[69.5,79.5],[62.5,84],[69.5,84]]){K.box(J('#8A6440',.08),bx,.25,bz,2.6,.5,1.5,{e:.03});flat(SNOW?'#EEF1F5':'#4A3626',bx-1.2,bx+1.2,bz-.65,bz+.65,.51);if(!SNOW)for(let k=0;k<6;k++)K.tuft(bx-1+k*.4,.5,bz+K.rr(-.35,.35),K.rr(.2,.3),J(K.pk(crop),.1));V21.circ.push([bx-.7,bz,.8,'bed'],[bx+.7,bz,.8,'bed'])}
 K.barrel(71,82,{});K.crate(60.6,0,82,.6,.45,.5,{t:'SEEDS'})}
// Maple Row, west: nets on a rack, an upturned boat, crab pots and a hand-painted arrow "ferry"
W0().seed(8305);
{const x=-54.2,py=.13;K.sub(x,py,64.5,PI/2,0,0,()=>{for(const s of [-1,1])K.cyl('#6A4A32',s*1.4,.9,0,.06,1.8,{n:6});K.beam('#6A4A32',-1.5,1.5,1.72,0,.07,.07,{});const nc=SNOW?'#C8CCD2':'#5E7E7A';for(let i=0;i<13;i++){const u=-1.35+i*.225;K.tube(nc,[[u,1.7,0],[u+.04,1.1,.05],[u,.55,.02]],.012,3)}for(let j=0;j<5;j++){const y=1.6-j*.24;K.tube(nc,K.hang([-1.38,y,.02],[1.38,y,.02],8,.04),.01,3)}K.sph('#E58A3A',.4,1.0,.08,.08,{});K.sph('#E9D7A0',-.6,1.3,.08,.08,{})});
 K.sub(x+.4,py,68.6,.25,0,0,()=>{for(const s of [-1,1])K.box('#7A5A3E',s*.9,.2,0,.12,.4,.8,{e:.02});K.sub(0,.62,0,0,0,PI/2,()=>K.lathe('#3F6E8A',0,-1.3,0,[[0,0],[.22,.25],[.36,.7],[.4,1.3],[.36,1.9],[.22,2.35],[0,2.6]],10));K.beam('#F2E3C4',-1.25,1.25,.64,0,.05,.82,{})});
 for(let k=0;k<3;k++)K.sub(x-.4+k*.55,py,61.6+(k%2)*.2,k*.4,0,0,()=>{K.box('#7A5A3E',0,.03,0,.5,.06,.5,{e:.01});for(const [a,b] of [[-.22,-.22],[.22,-.22],[.22,.22],[-.22,.22]])K.cyl('#7A5A3E',a,.2,b,.02,.34,{n:4});K.box('#3E5E5A',0,.2,0,.42,.32,.42,{e:.03})});
 K.sub(x+.1,py,60.6,PI/2+.15,0,0,()=>{K.cyl('#6A4A32',0,.58,0,.05,1.16,{n:6});const t=K.text('ferry ↗',{font:'hand',px:36,fill:'#FFF6E6'});K.plate('#C84A3A',0,1.35,0,[[-.62,-.2],[.45,-.2],[.68,0],[.45,.2],[-.62,.2]],.05,{e:.01});K.card(t.uv,0,1.35,.03,.9,.9/t.a,{two:1})})}
// ---------- streets4: fallen leaves, corn, lots ----------
const LAWN=SNOW?'#D5DAE6':FALL?'#C6A65E':SEASON.grass,mx=K.mix,sn=Math.sin,cs=Math.cos,geo=(P,I,N)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));else g.computeVertexNormals();return g};
// one leaf, foot at x,y, length l: 0 maple, 1 oak, 2 round, 3 petal
const leafD=(g,x,y,l,a,k,c)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(l,-l);g.fillStyle=c;g.beginPath();g.moveTo(0,.08);
 if(k<2){const Q=k?[.05,.1,.2,.2,.13,.31,.3,.42,.16,.52,.28,.68,.13,.75,.12,.95,0,1]:[.07,.16,.34,.08,.27,.24,.52,.42,.34,.45,.38,.62,.15,.55,.2,.76,0,1];for(let i=0;i<18;i+=2)g.lineTo(Q[i],Q[i+1]);for(let i=14;i>=0;i-=2)g.lineTo(-Q[i],Q[i+1])}
 else{const h=k<3?.7:1.1;g.bezierCurveTo(.5,.2,.4,h,0,1);g.bezierCurveTo(-.4,h,-.5,.2,0,.08)}
 g.fill();if(k<3){g.strokeStyle='rgba(84,34,14,.5)';g.lineWidth=.045;g.beginPath();g.moveTo(0,-.04);g.lineTo(0,.86);for(const v of [.3,.52])for(const s of [-.2,.2]){g.moveTo(0,v);g.lineTo(s,v+.13)}g.stroke()}g.restore()};
// litter: one instance = a flat patch of small leaves and one folded along its midrib: 4 triangles
ST.litG=()=>{const s=FALL?.19:.1,q=.95,X=.55,Y=-.5,A=[X-s,Y-s,.01],B=[X+s,Y+s,.035],g=geo([[-q,-q,0],[q,-q,0],[q,q,0],[-q,q,0],A,[X+s*.85,Y-s*.85,.07],B,A,B,[X-s*.85,Y+s*.85,.09]].flat(),[0,1,2,0,2,3,4,5,6,7,8,9]);
 g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,.5,0,.5,1,0,1,.5,0,1,0,1,1,.5,0,1,1,.5,1],2));return g};
ST.litM=()=>new ToonM({side:THREE.DoubleSide,alphaTest:.3,map:canvasTex(1024,512,g=>{g.scale(2,2);const r=seeded(8860),C=FALL?['#D9572B','#EFA534','#C23A22','#F2C04A','#B5642C','#E07A2A']:['#FFF4F6','#F9CEDC','#F4AFC6','#FFE3EA'];
 for(let i=0,n=FALL?19:36;i<n;i++){const a=i*2.4+r()*.5,d=Math.sqrt((i+.6)/n)*108;leafD(g,128+cs(a)*d,128+sn(a)*d,FALL?26+r()*9:14+r()*6,r()*6.28,FALL?i%3:3,C[i%C.length])}leafD(g,290,222,FALL?240:270,PI/4,FALL?0:3,C[1])})});
// the colours are in the picture: only tint it; the piles' patches are smaller
ST.litW=m=>{const c=m.setColorAt.bind(m),t=m.setMatrixAt.bind(m),w=new THREE.Color(1,1,1),v=new THREE.Vector3(.55,.55,.55);m.setColorAt=(i,k)=>c(i,k.lerp(w,.62));m.setMatrixAt=(i,k)=>t(i,LIT.im===m&&i>=LIT.base?k.scale(v):k);return m};
ST.leafG=()=>ST.lfG||(ST.lfG=geo([0,.6,0,0,0,.5,.13,.2,.16,.5,1.6,.12,.24,.2,-.12,.3,0,-.42,0,.2,-.24,-.3,1.6,-.42,-.24,.2,-.12,-.5,0,.12,-.13,.2,.16],Array.from({length:30},(_,i)=>i%3?((i/3|0)+i%3-1)%10+1:0),Array.from({length:33},(_,i)=>i%3===1?1:0)));
// corn, three drawings. W = colour of a corner: 0 stalk, 1 leaf, 2 its tip, 3 tassel, 4 husk, 5 cob
ST.cornG=v=>{const C=ST.coC||(ST.coC=[]);if(C[v])return C[v];const R=seeded(8870+v*13),P=[],W=[],I=[],V=(x,y,z,w)=>{P.push(x,y,z);W.push(w);return W.length-1},two=(a,b,c)=>I.push(a,b,c,a,c,b),b=[0,1,2].map(j=>[V(cs(j*2.094)*.045,0,sn(j*2.094)*.045,0),V(cs(j*2.094)*.02,2.1,sn(j*2.094)*.02,0)]);
 for(let j=0;j<3;j++){const p=b[j],q=b[(j+1)%3];I.push(p[0],p[1],q[0],q[0],p[1],q[1])}
 for(let k=0;k<4;k++){const a=k*2.6+v+R()*.5,c=cs(a),s=sn(a),y=.62+k*.33,l=.66+R()*.2,q=(d,h,w)=>[V(c*d-s*w,y+h,s*d+c*w,1),V(c*d+s*w,y+h,s*d-c*w,1)],A=q(.02,0,.05),B=q(l*.55,.26,.105),T=V(c*l*1.1,y-.5-R()*.2,s*l*1.1,2);two(A[0],A[1],B[1]);two(A[0],B[1],B[0]);two(B[0],B[1],T)}
 for(let k=0;k<2;k++){const a=v+k*2.1,c=cs(a),s=sn(a),e=k?.2:.05;two(V(-s*.028,2.05,c*.028,3),V(s*.028,2.05,-c*.028,3),V(c*e,k?2.34:2.5,s*e,3))}
 if(v){const c=cs(v*2.2),s=sn(v*2.2),f=V(c*.04,.88,s*.04,4),e=V(c*.3,1.45,s*.3,5),m=[1,0,-1,0].map((u,j)=>{const d=.17+u*.09,w=[0,.09,0,-.09][j];return V(c*d-s*w,1.14-u*.03,s*d+c*w,j%2?4:5)});for(let j=0;j<4;j++){const q=m[(j+1)%4];I.push(f,m[j],q,e,q,m[j])}}
 return C[v]=[geo(P,I,P.map((p,i)=>i%3===1?.75:p*.8)),W]};
ST.corn=(x,z)=>{const R=DR;if(R()<.16)return;const [g,W]=ST.cornG(R()*3|0),h=.88+R()*.24,k=R();dF(x+(R()-.5)*.3,z+(R()-.5)*.3,R()*6.28);const c=DB.raw('vc',DFR.x,DFR.z).c,n=c.length;dP(g,'#ffffff',0,0,0,1,h,1,0,k<.13?.7:(k-.5)*.2);
 const u=R(),C=['#8C9444',u<.5?'#87993F':u<.8?'#B09F48':'#CDB266','#D2B871','#A9713C','#B9B860','#FFB31C'].map(q=>new THREE.Color(dJit(q,R)));W.forEach((w,j)=>{C[w].toArray(c,n+j*3)})};
ST.bush=(T,x,z)=>(SNOW?pxBushG():[leafTierG(9,4)]).forEach((g,i)=>{const b=new THREE.Mesh(g,lam(i?'#E3EAF8':SNOW?'#5C7660':FALL?AUT.shrub:'#5aa65a'));b.scale.set(.85,SNOW?.62:.85,.85);b.position.set(x,SNOW?.45:-.04,z);T.add(b)});
// ---------- 8.4 lots: worn ground that runs out into the lawn (winter: the lawn's own snow), and a small scene on four of them ----------
if(!SNOW)for(const [id,k] of [['L1',.85],['L5',.5],['L7',.5],['L8',.5],['L9',.35]]){const p=byId[id],n=14,C=[1,.8,0].map(q=>mx(LAWN,'#947A4C',q*k));K.at(p).seed(8400+p.w+p.x);
 const Q=Array.from({length:n},(_,i)=>{const c=cs(i*PI/7),s=sn(i*PI/7),r=.47*K.rr(.84,1)/Math.cbrt(Math.abs(c)**3+Math.abs(s)**3);return[c*r*p.w,s*r*p.d]}),at=(i,q)=>[Q[i%n][0]*q,.03,Q[i%n][1]*q];
 for(let i=0;i<n;i++){up4([C[0],C[1],C[1]],[at(0,0),at(i,.5),at(i+1,.5)]);up4([C[1],C[1],C[2],C[2]],[at(i,.5),at(i+1,.5),at(i+1,1),at(i,1)]);if(i%2&&id!=='L5'){const q=at(i,K.rr(.86,1.02));K.tuft(q[0],0,q[2],K.rr(.22,.4),J(FALL?'#A8904A':'#6E9E4A',.14),7)}}}
K.at(null);
W0().seed(8401);
// Cinema Corner (L1): two food carts with stools and a string of lights
{const p=byId.L1;K.at(p);K.job='streets';for(const [cx,cc,lab] of [[-2.2,'#C8483E','HOT DUMPLINGS'],[2.4,'#3F7A74','TACOS']]){K.sub(cx,0,.6,0,0,0,()=>{K.box(cc,0,.95,0,2.2,1.1,1.2,{e:.05});K.box('#F2E6CC',0,1.52,0,2.3,.06,1.3,{e:.02});for(const s of [-1,1])K.cyl('#555',s*.8,.22,.5,.22,.08,{rx:PI/2,n:10});K.box('#E9DFC8',0,2.55,0,2.5,.08,1.5,{e:.02});for(const s of [-1,1])K.cyl('#8A8A8A',s*1.1,2.05,.62,.03,1.0,{n:5});const t=K.text(lab,{font:'round',px:40,fill:'#FFF6E6'});K.card(t.uv,0,1.2,.61,1.8,Math.min(.4,1.8/t.a))});for(const sx of [-.6,.6]){K.cyl('#3A3632',cx+sx,.31,2.2,.04,.62,{n:5});K.cyl('#B8372B',cx+sx,.64,2.2,.2,.07,{n:10})}}
 K.bulbs(K.hang([-3.8,2.8,1.4],[3.8,2.8,1.4],12,.35),{wire:1,slot:'night'});K.at(null)}
// Cedar Ave North (L2): a meadow with a rope swing on an old frame
{const p=byId.L2;K.at(p);K.job='streets';K.sub(1,0,0,0,0,0,()=>{for(const s of [-1,1]){K.tube('#7A5A3E',[[s*1.6,0,-.8],[s*1.3,3.2,0]],.1,6);K.tube('#7A5A3E',[[s*1.6,0,.8],[s*1.3,3.2,0]],.1,6)}K.tube('#6A4A32',[[-1.5,3.25,0],[1.5,3.25,0]],.11,6);for(const s of [-1,1])K.tube('#C9B28A',[[s*.3,3.2,0],[s*.3,.62,0]],.02,4);K.box('#9A6A42',0,.6,0,.85,.06,.3,{e:.015})});
 if(!SNOW)for(let k=0;k<26;k++)K.tuft(K.rr(-6.5,6.5),0,K.rr(-4.5,4.5),K.rr(.25,.42),J(SPR?(k%3?'#6E9E4A':'#E8D46A'):'#9A8A4A',.1));K.at(null)}
// Corner Green (L9): a chess table with two stools
{const p=byId.L9;K.at(p);K.job='streets';K.sub(-1,0,.5,.3,0,0,()=>{K.cyl('#8E877D',0,.36,0,.12,.72,{n:8});K.box('#D8D0C2',0,.74,0,.78,.05,.78,{e:.02});for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)K.face('vc','#3A3430',[[-.32+i*.08,.766,-.32+j*.08+.08],[-.32+i*.08+.08,.766,-.32+j*.08+.08],[-.32+i*.08+.08,.766,-.32+j*.08],[-.32+i*.08,.766,-.32+j*.08]]);for(const s of [-1,1])K.cyl('#8E877D',0,.25,s*.85,.2,.5,{n:10});
  for(let k=0;k<7;k++)K.cyl(k<4?'#F2EAD8':'#2A2422',-.28+k*.09,.79,k<4?.26:-.26,.025,.05,{n:6})});ST.chess=toWorld(p,-1,.5);K.at(null)}
// Pier 3 (L6): nets, crab pots and a small crane
{const p=byId.L6;K.at(p);K.job='streets';K.sub(2.5,.6,-1.5,0,0,0,()=>{K.cyl('#C9A24A',0,1.6,0,.14,3.2,{n:8});K.tube('#C9A24A',[[0,3.1,0],[2.6,3.4,0]],.08,5);K.tube('#3A3632',[[2.5,3.38,0],[2.5,1.4,0]],.012,3);K.box('#5E7E7A',2.5,1.25,0,.4,.3,.4,{e:.03})});
 for(let k=0;k<5;k++)K.sub(-2+k*.55,.6,2+(k%2)*.3,k*.5,0,0,()=>{K.box('#3E5E5A',0,.18,0,.45,.32,.45,{e:.03})});K.at(null)}
// ---------- 8.4 the lane behind the shops: brick, a centre drain, back doors with a step and a lamp, bins, a washing line ----------
// two pieces because the studio's back wall stands at z -31: x -12 to 39 at z -32.25 to -29.15 (behind phones, petstore, library), x 39 to 56 at z -30.85 to -27.6 (behind evergreen)
W0().seed(8402);
{const y=.06,LN=[[-12,39,-32.25,-29.15],[39,56,-30.85,-27.6]];for(const [X0,X1,Z0,Z1] of LN){V21.floor.push([(X0+X1)/2,(Z0+Z1)/2,1,0,(X1-X0)/2,(Z1-Z0)/2,y]);V21.treeNo.push([X0-.5,X1+.5,Z0-.6,Z1+.6]);
  flat('#8A5444',X0,X1,Z0,Z1,y-.004);const zc=(Z0+Z1)/2,nr=Math.round((Z1-Z0)/.46),n=Math.round((X1-X0)/1),bw=(X1-X0)/n;for(let i=0;i<n;i++)for(let j=0;j<nr;j++){const a=X0+i*bw+(j%2)*bw/2,b=Z0+j*(Z1-Z0)/nr,e=Math.min(X1,a+bw)-.02;if(e-a<.2)continue;K.face('vc',J(Math.abs(b+.2-zc)<.45?'#7E6A5E':'#9A5A48',.09),[[a+.02,y,b+(Z1-Z0)/nr-.02],[e,y,b+(Z1-Z0)/nr-.02],[e,y,b+.02],[a+.02,y,b+.02]])}
  flat('#3E3834',X0,X1,zc-.07,zc+.07,y+.002)}
 for(const [id,dx,bn] of [['phones',0,0],['petstore',2,0],['library',-5,0],['library',6,0],['evergreen',3,0]]){const p=byId[id];if(!p)continue;const bz=p.z-p.d/2,x=p.x+dx;K.box('#3F5A4A',x,1.12,bz-.035,1.1,2.1,.07,{no:'b',e:.02});K.box('#E2D6C0',x,2.24,bz-.04,1.32,.12,.09,{no:'b',e:.01});K.sub(x,0,bz,PI,0,0,()=>{K.steps(0,0,1.5,1,{rise:.16,run:.42,y:y,c:'#A49A8E'});K.lantern(-1.0,2.55,0,{arm:1,slot:'night'})});if(id==='phones'||dx===6){glowPt(x+1,2.55,bz-.42,'#ffd08a',2.4,.6,1,'streets');poolAdd(x+1,bz-1.3,2.2,'#ffb35a',1)}if(bn){K.bin(x-1.45,bz-.5,{y});V21.circ.push([x-1.45,bz-.5,.32,'bin'])}}
 if(!SNOW){const z=-31.95,a=[18,3.5,z],b=[30,3.5,z];K.cyl('#5A5650',a[0],1.75,z,.05,3.5,{n:6});K.cyl('#5A5650',b[0],1.75,z,.05,3.5,{n:6});const L=K.hang(a,b,14,.3);for(let i=0;i<L.length-1;i++)K.tube('#D8D0C2',[L[i],L[i+1]],.008,3);
  const CL=['#E58AA8','#F2F0E8','#6E9AC8','#F2C14E','#9AC86E'];for(let i=2;i<L.length-2;i+=2){const q=L[i];K.box(CL[i%CL.length],q[0],q[1]-.3,q[2],.46,.52,.02,{e:.005,rz:K.rr(-.05,.05)})}ST.wash=[24,z];V21.circ.push([18,z,.12,'post'],[30,z,.12,'post'])}}
// ---------- 8.4 street walls: a brick garden wall with an arch and a lantern in the gap between the bookshop and the cinema ----------
W0().seed(8403);
{const zf=10.5,zb=10.92,x0=18.9,x1=30.6,ax0=23.9,ax1=25.6;K.wall(-x1,-x0,0,2.2,-zf,PI,'brick','#A25A44',[[-ax1,-ax0,0,1.95,1]],{top:1});K.wall(x0,x1,0,2.2,zb,0,'brick','#9A5442',[[ax0,ax1,0,1.95,1]],{top:1});
 K.beam('#B9AFA0',x0-.2,x1+.2,2.27,(zf+zb)/2,.12,.58,{});for(const xx of [x0,x1])K.box('#B9AFA0',xx,1.15,(zf+zb)/2,.46,2.3,.6,{e:.03});
 for(const [a,b] of [[x0+.23,ax0],[ax1,x1-.23]])K.beam('#8E4E3C',a,b,1.1,(zf+zb)/2,2.2,zb-zf-.02,{no:'ud'});
 K.lantern(24.75,2.75,zf-.02,{s:.9,slot:'night'});glowPt(24.75,2.8,zf-.45,'#ffd08a',2.6,.6,1,'streets');poolAdd(24.75,zf-1.4,2.4,'#ffb35a',1);
 if(!SNOW)for(let k=0;k<16;k++){const xx=K.rr(x0+.4,x1-.4);if(Math.abs(xx-24.75)<1.1)continue;K.tuft(xx,K.rr(.3,2.0),zf-.06,K.rr(.2,.34),J(FALL?(k%3?'#8A5A2E':'#B8462E'):'#3F6E34',.12))}
 V21.seg.push([x0,zf,ax0,zf],[ax1,zf,x1,zf]);V21.treeNo.push([x0,x1,zf-.6,zb+.6])}

// ---------- 8.2 the lamp shapes for LAMPS (Main and Fog Street): post and arm in one geometry, the three globes in the other ----------
ST.lampG=()=>{const mg=L=>{const P=[],N=[],I=[];let o=0;for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));I.push(o+i)}o+=p.count}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);g.computeBoundingSphere();return g};
 // critic: 688 -> about 330 triangles a lamp (11 lamps, all drawn in every view, posts also in the shadow pass); the globes are unlit, so 7 x 4 still reads round
 const pr=[[.27,0],[.27,.12],[.17,.3],[.12,.58],[.1,.9],[.085,3.55],[.12,3.62],[.08,3.76],[.07,4.3],[.11,4.38],[.04,4.44],[0,4.45]].map(([r,y])=>new THREE.Vector2(r,y));
 const post=new THREE.LatheGeometry(pr,6),arm=new THREE.CylinderGeometry(.045,.045,1.12,5,1,true);arm.rotateZ(Math.PI/2);arm.translate(0,3.86,0);const parts=[post,arm];
 for(const s of [-1,1]){const c=new THREE.CylinderGeometry(.1,.06,.09,6,1,true);c.translate(s*.56,3.95,0);parts.push(c);const k=new THREE.CylinderGeometry(.03,.045,.32,4,1,true);k.rotateZ(s*.9);k.translate(s*.28,3.72,0);parts.push(k)}
 const gl=[];for(const [x,y] of [[0,4.66],[-.56,4.2],[.56,4.2]]){const g=new THREE.SphereGeometry(.21,10,7);g.translate(x,y,0);gl.push(g);const t=new THREE.CylinderGeometry(.035,.035,.06,4,1,true);t.translate(x,y+.22,0);gl.push(t)}
 return[mg(parts),mg(gl)]};
// ---------- 8.5 the far city: one bent strip at the distance of the far shore, 16 towers in two depths with their feet in haze, firs and small roofs in front; windows light at dusk (the town's window table, slots sky:0-15) ----------
ST.city=(p_sky,skyWin)=>{const W=1024,H=256,cx=15,cz=-40,R=195,A0=-.5,A1=.5,Y0=-3,Y1=36,dec=new Date().getMonth()===11,r=seeded(2101),L=[];
 const tw=[];// [x0,w,h,kind,depth]  x in px, h in px (H = 53 units)
 const add=(x,w,h,k,d)=>tw.push([x,w,h,k,d]);
 add(70,34,120,'box',1);add(130,26,150,'box',1);add(186,40,105,'set',1);add(262,30,168,'box',1);add(330,44,128,'round',1);add(410,24,96,'box',1);add(470,40,208,'step',1);add(560,36,140,'box',1);add(628,30,176,'set',1);add(700,46,118,'box',1);add(780,28,150,'box',1);add(842,38,102,'box',1);
 add(240,22,150,'smith',0);add(380,30,120,'box',0);add(520,36,150,'round',0);add(600,30,126,'box',0);add(740,26,136,'box',0);add(900,34,96,'box',0);
 const base=H*.80;
 const map=canvasTex(W,H,g=>{g.clearRect(0,0,W,H);
  const draw=(x,w,h,k,d)=>{const top=base-h,c=d?'#B9C3D0':'#9AA7B8',c2=d?'#A9B4C3':'#8796AA';g.fillStyle=c;
   if(k==='step'){g.fillRect(x,top+40,w,h-40);g.fillRect(x+6,top+16,w-12,30);g.fillRect(x+12,top,w-24,20);g.fillStyle=c2;g.fillRect(x+w*.6,top+40,w*.4,h-40);g.fillRect(x+w*.6,top+16,(w-12)*.4,30)}
   else if(k==='round'){g.fillRect(x,top+12,w,h-12);g.beginPath();g.ellipse(x+w/2,top+12,w/2,12,0,PI,0);g.fill();g.fillStyle=c2;g.fillRect(x+w*.62,top+12,w*.38,h-12)}
   else if(k==='smith'){g.fillStyle='#E9E4D6';g.fillRect(x,top+30,w,h-30);g.beginPath();g.moveTo(x-2,top+30);g.lineTo(x+w/2,top-8);g.lineTo(x+w+2,top+30);g.fill();g.fillStyle='#D4CEBE';g.fillRect(x+w*.6,top+30,w*.4,h-30);g.fillRect(x+w/2-1,top-16,2,10)}
   else if(k==='set'){g.fillRect(x,top+22,w,h-22);g.fillRect(x+w*.2,top,w*.6,24);g.fillStyle=c2;g.fillRect(x+w*.65,top+22,w*.35,h-22)}
   else{g.fillRect(x,top,w,h);g.fillStyle=c2;g.fillRect(x+w*.62,top,w*.38,h);g.fillStyle=d?'#C8D0DA':'#A8B4C4';g.fillRect(x-1,top,w+2,3)}};
  for(const t of tw)if(t[4])draw(...t);
  // the far layer sinks into haze before the near one is drawn
  {const gr=g.createLinearGradient(0,base-170,0,base);gr.addColorStop(0,'rgba(205,214,226,0)');gr.addColorStop(1,'rgba(205,214,226,.55)');g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  for(const t of tw)if(!t[4])draw(...t);
  // critic: faint floor lines on every face, so the towers read as buildings and not as grey cards
  g.globalCompositeOperation='source-atop';g.fillStyle='rgba(58,68,92,.08)';for(let y=2;y<base;y+=7)g.fillRect(0,y,W,1.6);g.fillStyle='rgba(255,255,255,.06)';for(let x=0;x<W;x+=6)g.fillRect(x,0,1,base);g.globalCompositeOperation='source-over';
  // two cranes
  g.strokeStyle='#C9A24A';g.lineWidth=2;for(const [x,h,j] of [[445,150,60],[675,128,-52]]){g.beginPath();g.moveTo(x,base);g.lineTo(x,base-h);g.moveTo(x+4,base);g.lineTo(x+4,base-h);for(let y=base;y>base-h;y-=8){g.moveTo(x,y);g.lineTo(x+4,y-8)}g.moveTo(x-14*Math.sign(j),base-h);g.lineTo(x+j,base-h);g.moveTo(x+2,base-h-10);g.lineTo(x+j*.7,base-h);g.stroke();g.lineWidth=1;g.beginPath();g.moveTo(x+j*.8,base-h);g.lineTo(x+j*.8,base-h+26);g.stroke();g.lineWidth=2}
  // feet in haze, then firs and small roofs in front so the town does not simply stop
  {const gr=g.createLinearGradient(0,base-60,0,base);gr.addColorStop(0,'rgba(214,222,232,0)');gr.addColorStop(1,'rgba(214,222,232,.85)');g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  // critic: a far cedar ridge first, so the towers stand in a forest and not on the lawn
  for(let x=-8;x<W+8;x+=4+r()*6){const h=24+r()*30+14*Math.sin(x/97)+8*Math.sin(x/31),w=h*.38,y=base+8+r()*4;g.fillStyle=r()<.5?'#7D958F':'#86A097';g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill()}
  g.fillStyle='#8E9AA4';for(let x=0;x<W;x+=26+r()*30){const w=16+r()*22,h=8+r()*7;g.fillRect(x,base+4-h,w,h+40);g.beginPath();g.moveTo(x-3,base+4-h);g.lineTo(x+w/2,base-4-h-r()*5);g.lineTo(x+w+3,base+4-h);g.fill()}
  for(let x=-6;x<W+6;x+=5+r()*9){const h=14+r()*26,w=h*.42,y=base+12+r()*10,c=r()<.5?'#5E7A70':'#6A8478';g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill()}
  g.fillStyle='#5E7A70';g.fillRect(0,base+18,W,H-base-18)});
 // windows: small lights on the tower faces only (never on the roofs); in December a star of lights on each crane
 const em=canvasTex(W,H,g=>{g.fillStyle='#000';g.fillRect(0,0,W,H);for(const [x,w,h,k,d] of tw){const top=base-h+(k==='step'?44:k==='smith'?34:k==='set'?26:k==='round'?16:6);for(let y=top;y<base-24;y+=7)for(let xx=x+3;xx<x+w-4;xx+=6)if(r()<.3)L.push([xx,y,3,3,wltSlot('sky:'+((xx*7+y*3>>3)%16)),0])}
  if(dec)for(const [x,h] of [[447,150],[677,128]])for(let k=0;k<7;k++)L.push([x-1+Math.round(Math.cos(k*.9)*5),base-h-6+Math.round(Math.sin(k*.9)*5),2,2,wltSlot('sky:3'),0]);wemBake(g,W,H,L)});wemTex(em);
 const n=28,P=[],N=[],U=[],I=[];for(let i=0;i<=n;i++){const t=A0+(A1-A0)*i/n,x=cx+R*Math.sin(t),z=cz-R*Math.cos(t);P.push(x,Y0,z,x,Y1,z);N.push(-Math.sin(t),0,Math.cos(t),-Math.sin(t),0,Math.cos(t));U.push(i/n,0,i/n,1);if(i<n){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setIndex(I);geo.computeBoundingSphere();
 const m=new ToonM({color:'#9eaabb',emissive:'#ffffff',emissiveMap:em,emissiveIntensity:0,fog:false});m.map=map;m.transparent=true;m.depthWrite=false;const o=new THREE.Mesh(geo,m);o.name='skyline';o.renderOrder=-1;scene.add(o);p_sky.push([m,'#9eaabb']);winMats.push(m);ST.cityM=o};

// ---------- 8.5 the round trees (maple, blossom, summer green): one leafy crown of five overlapping lobes on three boughs (same random numbers as the old three tiers, so every tree keeps its place) ----------
// streets3: each lobe is two fringed leaf skirts, a cap and a closed underside. The normals come from the lobe and the whole crown together, not from the faces, so light rolls over the tree as over one soft thing;
// W = how far out a leaf sits (0 inside, 1 at the tips), A = light (tips and top bright, under each skirt dark). Five drawings, turned per tree.
ST.crownG=v=>{const C=ST.crC||(ST.crC=[]);if(C[v])return C[v];const R=seeded(8850+v*37),r=(a,b)=>a+R()*(b-a),P=[],N=[],W=[],A=[],I=[],S=7,cy=4.35,q=new THREE.Vector3(),u=new THREE.Vector3();
 const V=(L,x,y,z,a,w,dn)=>{q.set(x-L[0],(y-L[1])*1.1,z-L[2]).normalize();u.set(x,(y-cy)*1.15,z).normalize();q.multiplyScalar(.5).addScaledVector(u,.8);if(dn)q.y-=dn;q.normalize();P.push(x,y,z);N.push(q.x,q.y,q.z);const h=clamp((y-3.5)/3.2,0,1);A.push(a*(.84+.18*h));W.push(clamp(w*(.55+.45*Math.hypot(x,z)/2.6)+.1-.25*h*h,0,1));return P.length/3-1};
 // a skirt: 7 points on its upper ring, 7 tips and 7 notches on its lower edge (three triangles a leaf)
 const lobe=(x,y,z,rad,hi,top)=>{const L=[x,y,z],o=r(0,6.28),pt=(a,d,e,k,w,dn)=>V(L,x+Math.cos(a)*rad*d,y+hi*e,z+Math.sin(a)*rad*d,k,w,dn),
   skirt=(a0,ud,ue,uk,td,te,nd,ne,nk,w)=>{const U=[],T=[],M=[],Q=[];for(let j=0;j<S;j++){const a=a0+(j+r(-.16,.16))/S*2*PI,b=a0+(j+.5+r(-.1,.1))/S*2*PI,l=r(.92,1.1);U.push(pt(a,ud,ue,uk,.4));Q.push([a,td*l,te-(l-1)*.8],[b,nd,ne]);T.push(pt(a,td*l,te-(l-1)*.8,1.04,1));M.push(pt(b,nd,ne,nk,w))}
    for(let j=0;j<S;j++){const c=(j+1)%S;I.push(U[j],M[j],T[j],U[c],T[c],M[j],U[j],U[c],M[j])}return[U,Q]};
  const lo=skirt(o,.6,.54,.5,1.12,-.5,.93,-.1,.76,.7),up=skirt(o+PI/S,.5,.9,.94,top?.95:.98,.02,.87,.29,.8,.55)[0],ap=V(L,x,y+hi*1.05,z,1.02,.25);for(let j=0;j<S;j++)I.push(ap,up[(j+1)%S],up[j]);
  const q=lo[1].filter((e,j)=>!top||j%2).map(([a,d,e],j)=>pt(a,d,e,top||j%2?.68:.8,.5,.35)),b=V(L,x*.9,y-.02*hi,z*.9,.56,.05,.7);for(let j=0;j<q.length;j++)I.push(b,q[j],q[(j+1)%q.length])};
 const a0=r(0,6.28);lobe(r(-.15,.15),5.25+r(0,.2),r(-.15,.15),1.72+r(-.08,.1),1.55,1);
 const tips=[];for(let k=0;k<4;k++){const a=a0+k*PI/2+r(-.22,.22),d=1.3+r(-.1,.2),y=4.2+(k%2?.32:0)+r(-.12,.12);tips.push([a,d,y]);lobe(Math.cos(a)*d,y,Math.sin(a)*d,1.46+r(-.12,.16),1.24+r(-.08,.1))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);
 // the boughs: from inside the trunk up into the lobes, three sided, no caps; the thick middle one closes the trunk's top
 const BP=[],BA=[],BI=[],bo=(x0,y0,z0,x1,y1,z1,r0,r1,n=3)=>{const s=BP.length/3,dx=x1-x0,dy=y1-y0,dz=z1-z0,l=Math.hypot(dx,dy,dz),h=Math.hypot(dx,dz)||1,sx=-dz/h,sz=dx/h,ux=-dx/h*dy/l,uy=h/l,uz=-dz/h*dy/l;for(const [x,y,z,w,k] of [[x0,y0,z0,r0,1],[x1,y1,z1,r1,.72]])for(let j=0;j<n;j++){const a=j*2*PI/n+.6,c=Math.cos(a)*w,e=Math.sin(a)*w;BP.push(x+sx*c+ux*e,y+uy*e,z+sz*c+uz*e);BA.push(k)}for(let j=0;j<n;j++){const c=(j+1)%n;BI.push(s+j,s+c,s+n+j,s+c,s+n+c,s+n+j)}};
 for(const k of [0,1,2]){const [a,d,y]=tips[k];bo(Math.cos(a)*.08,2.75+k*.2,Math.sin(a)*.08,Math.cos(a)*d*.95,y+.25,Math.sin(a)*d*.95,.2,.1)}bo(0,3.2,.01,r(-.15,.15),5.2,r(-.15,.15),.4,.12,4);
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(BP,3));bg.setAttribute('ao',new THREE.Float32BufferAttribute(BA,1));bg.setIndex(BI);bg.computeVertexNormals();return C[v]=[g,bg,W,A]};
// [inside, outside, shade] of a crown by season, from the tree's own colours; in spring about one tree in five is not in blossom but in fresh leaf
ST.crownC=(J3,leafy)=>{const c=x=>new THREE.Color(x),a=J3[0][1].clone(),m=J3[1][1].clone(),i=J3[2][1].clone();
 if(SEASON_KEY==='spring')return leafy?[c('#C6DA78'),c('#93C35A').lerp(c('#B4D26A'),J3[0][0]*5-4.5),c('#4F8F4A')]:[i.lerp(c('#EFA3BC'),.75),a.lerp(c('#F08FB0'),.5),m.lerp(c('#CC5580'),.75)];
 if(SEASON_KEY==='summer')return[i.lerp(c('#A6C95A'),.45),a.lerp(c('#5FA548'),.3),m.lerp(c('#2C6A3C'),.75)];
 return[i.lerp(c('#F2B63C'),.62),a.lerp(c('#D2452A'),.42),m.lerp(c('#8A2F22'),.7)]};
ST.maple=(t,add,base,a0,c0,J3,trunkC,TB)=>{const r=seeded(Math.round(t.x*131+t.z*71)),[g,bg,W,A]=ST.crownG(Math.floor(r()*5)),[ci,co,cs]=ST.crownC(J3,r()<.22),k=.97+(J3[0][0]-.9)*.5,h=.97+(J3[1][0]-.9)*.5,c=new THREE.Color();
 add('leaf',bg,trunkC,0,0,0,k,1,k,a0);if(t.off)return;const b=TB.raw('leaf',t.x,t.z),n0=b.c.length;add('leaf',g,'#ffffff',0,0,0,k,h,k,a0);
 for(let j=0;j<W.length;j++){const s=A[j];c.copy(ci).lerp(co,W[j]);if(s<1)c.lerp(cs,Math.min(.85,(1-s)*1.7));else c.multiplyScalar(s);b.c[n0+j*3]=Math.min(1,c.r);b.c[n0+j*3+1]=Math.min(1,c.g);b.c[n0+j*3+2]=Math.min(1,c.b)}};
K.at(null);
// ---------- 8.5 Cedar Lake: a natural outline with two bays, an island with a leaning willow, a muddy edge, stones, reeds, a plank jetty with a rowing boat, a bark path, four benches facing the water ----------
V21.build.park=(p,grp)=>{K.job='streets';K.at(p).seed(8501);
 const ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),RX=14.6,RZ=9.6,rf=a=>1+.07*Math.sin(2*a+.7)+.05*Math.cos(3*a-.4)+.20*Math.exp(-(ang(a-2.45)**2)/.09)+.16*Math.exp(-(ang(a+.75)**2)/.07)-.08*Math.exp(-(ang(a-.95)**2)/.12);
 const N=60,O=[];for(let i=0;i<N;i++){const a=i/N*2*PI,r=rf(a);O.push([Math.cos(a)*RX*r,Math.sin(a)*RZ*r])}ST.lake={x:p.x,z:p.z,O};
 const IS=[7.6,-5.8,2.1];// the island: x, z, radius
 // the water: one flat shape with the island cut out, the lake's own material (its uv spans the oval, so the winter ice still freezes from the edge)
 {const sh=new THREE.Shape(O.map(([x,z])=>new THREE.Vector2(x,-z))),h=new THREE.Path();for(let i=0;i<16;i++){const a=-i/16*2*PI;const pt=new THREE.Vector2(IS[0]+Math.cos(a)*IS[2]*.92,-(IS[1]+Math.sin(a)*IS[2]*.8));i?h.lineTo(pt.x,pt.y):h.moveTo(pt.x,pt.y)}sh.holes.push(h);
  const g=new THREE.ShapeGeometry(sh,1);g.rotateX(-PI/2);const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)/(RX*1.25)+1)/2,(P.getZ(i)/(RZ*1.25)+1)/2);U.needsUpdate=true;
  const m=new THREE.Mesh(g,pxLake());m.position.y=.12;m.receiveShadow=true;m.userData.keep=1;grp.add(m);p.lakeM=m}
 // the muddy edge and the grass bank: a ring of small faces round the outline, dark at the water and fading out
 const nrmO=i=>{const a=O[(i+N-1)%N],b=O[(i+1)%N],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return[dz/l,-dx/l]};
 const mud=SNOW?'#C9CED6':'#5A4634',bank=SNOW?'#D0D5E0':FALL?'#8A7446':'#66803F';
 for(let i=0;i<N;i++){const j=(i+1)%N,a=O[i],b=O[j],na=nrmO(i),nb=nrmO(j);const ring=(u,v,y,c0,c1)=>up4([c0,c0,c1,c1],[[a[0]+na[0]*u,y,a[1]+na[1]*u],[b[0]+nb[0]*u,y,b[1]+nb[1]*u],[b[0]+nb[0]*v,y,b[1]+nb[1]*v],[a[0]+na[0]*v,y,a[1]+na[1]*v]]);ring(-.6,.55,.045,mud,mx(mud,bank,.7));ring(.55,1.6,.045,mx(mud,bank,.7),LAWN)}
 // the island: a low mound, stones, a leaning willow (gold in fall, bare in winter)
 {const [ix,iz,ir]=IS;for(let k=0;k<3;k++)K.sph(J(SNOW?'#E8ECF1':k?'#6E8A44':'#5A4634',.05),ix,.0,iz,ir*(1-k*.22),{sy:.12+k*.04,n:12,m:3});
  K.tube('#5A4232',[[ix,.2,iz],[ix-.35,1.6,iz+.15],[ix-.9,2.9,iz+.35],[ix-1.6,3.6,iz+.5]],[.26,.2,.15,.09],6);const cr=[ix-1.4,3.7,iz+.5],lc=SNOW?null:FALL?['#D8A83A','#C98A2E','#E3BE52']:SK==='spring'?['#A8C86A','#94BA5A','#BCD47A']:['#6E9A44','#5E8A3A','#7EA850'];
  for(let k=0;k<5;k++)K.tube('#5A4232',[cr,[cr[0]+Math.cos(k*1.26)*1.2,cr[1]+.2,cr[2]+Math.sin(k*1.26)*1.0]],.05,4);
  if(lc){for(let k=0;k<4;k++)K.sph(J(lc[k%3],.06),cr[0]+Math.cos(k*1.6)*.8,cr[1]+.15,cr[2]+Math.sin(k*1.6)*.7,.9,{sy:.55,n:8,m:4});const P=[],N=[],C=[],I=[];for(let k=0;k<21;k++){const a=k*2.4,r=k%3?K.rr(1.35,1.65):K.rr(.7,1.1),l=K.rr(1.7,2.7),c=cs(a),s=sn(a)*.85,w=K.rr(.2,.3),t=K.jit(lc[k%3],.09),o=P.length/3;for(const [d,y,u] of [[r*.8,.35,w],[r*1.05,-l*.5,w*.8]])for(const e of [-u,u]){P.push(cr[0]+c*d-s*e,cr[1]+y,cr[2]+s*d+c*e);N.push(c*.8,.5,s*.8);C.push(...t)}P.push(cr[0]+c*r,cr[1]-l,cr[2]+s*r);N.push(c*.8,.5,s*.8);C.push(...K.dim(t,.8));for(const [x,y,z] of [[0,1,3],[0,3,2],[2,3,4]])I.push(o+x,o+y,o+z,o+x,o+z,o+y)}K.put('vc',P,N,C,null,I,null)}}
 // the bark path along the walking ring (20 x 16), 1.8 wide
 {const n=40,P=(i,r)=>{const a=i/n*2*PI;return[cs(a)*20*r,.025,sn(a)*16*r]},c=i=>{const k=.5+.5*sn(i*PI/10);return SNOW?mx('#C3C8D6','#CCD1DD',k):mx('#80603F','#8E6D49',k)},w=(i,k)=>k+Math.sign(k-1)*(.033+.01*sn(i*2.6));for(let i=0;i<n;i++){const a=c(i),b=c(i+1);up4([a,b,b,a],[P(i,.965),P(i+1,.965),P(i+1,1.035),P(i,1.035)]);for(const k of [.965,1.035])up4([a,b,LAWN,LAWN],[P(i,k),P(i+1,k),P(i+1,w(i+1,k)),P(i,w(i,k))])}}
 sett(-20,0,2.1,[[0,.6,5,'#93806F'],[.63,1.3,8,'#A4917C'],[1.33,2.08,13,'#AEA597']],.218);for(const [a,b] of [[2,.8],[.8,2],[1.45,1.45]])V21.floor.push([p.x-20,p.z,1,0,a,b,.2]);
 // the small things round the shore go into one part that is drawn only within 75 units of the lake (B: ST.lakeTick)
 const det=K.part(()=>{
 if(!SNOW)for(let i=0;i<120;i++){const a=K.rr(0,2*PI),r=K.rr(.965,1.035);const x=cs(a)*20*r,z=sn(a)*16*r,q=K.rr(.08,.17),t=K.R()*6;K.face('gd',J(i%3?'#A07A50':'#735439',.1),[0,1.2,3.1,4.6].map(u=>[x+cs(t-u)*q,.031,z+sn(t-u)*q*.7]))}
 // stones and reeds along the edge, lily pads in the bays
 for(let k=0;k<12;k++){const i=Math.floor(K.R()*N),a=O[i],n=nrmO(i),u=K.rr(.1,.9);K.sph(J(SNOW?'#D9DEE5':'#8E8A84',.12),a[0]+n[0]*u,.05,a[1]+n[1]*u,K.rr(.14,.34),{sy:.6,n:6,m:3,key:'vc'})}
 if(!SNOW)for(const t of [.15,.45,.62,.8,.95]){const i=Math.floor(t*N),a=O[i],n=nrmO(i);for(let k=0;k<6;k++){const x=a[0]+n[0]*K.rr(-.4,.2)+K.rr(-.5,.5),z=a[1]+n[1]*K.rr(-.4,.2)+K.rr(-.5,.5),h=K.rr(.8,1.4);K.box(J(FALL?'#B49A52':'#7E9A4A',.1),x,h/2,z,.05,h,.05,{rz:K.rr(-.15,.15),rx:K.rr(-.15,.15),e:0,no:'d',key:'vc'});if(k%3===0)K.box(FALL?'#6A4A2E':'#5A3E2A',x,h+.08,z,.07,.2,.07,{e:.02,no:'d',key:'vc'})}}
 if(!SNOW)for(const [x,z] of [[-14,4],[-13,6.2],[-11.5,4.8],[13.5,-6.5],[12,-8.2],[-15.5,2.2]])K.face('vc',J('#4E7A3A',.08),Array.from({length:8},(_,q)=>[x+Math.cos(q/8*2*PI)*.32,.125,z-Math.sin(q/8*2*PI)*.32]));
 // critic: grass and fern tufts along both sides of the bark path, so the lawn by the lake is not a plain floor
 if(!SNOW)for(let i=0;i<30;i++){const a=i/30*2*PI+K.rr(-.06,.06),r=(i%2?1.075:.93)+K.rr(-.01,.01);K.tuft(Math.cos(a)*20*r,0,Math.sin(a)*16*r,K.rr(.22,.4),J(FALL?(i%3?'#8A7E3E':'#A8562E'):SK==='spring'?(i%4?'#5E8E3E':'#E3C14E'):'#4E7E3A',.1))}
 // the plank jetty, 6 long, with a rowing boat beside it
 {const jx=-4.2,za=9.4+1.4,zb=za-6.2,y=.42;K.planks(jx-.7,jx+.7,zb,za,y,{c:'#8A6A4A',w:.28});K.face('vc','#2A211C',[[jx-.72,y-.06,za],[jx+.72,y-.06,za],[jx+.72,y-.06,zb],[jx-.72,y-.06,zb]]);for(const z of [za-.2,za-3,zb+.2])for(const s of [-1,1])K.cyl('#5A4632',jx+s*.66,.15,z,.09,.6,{n:6});
  K.sub(jx+1.55,.13,zb+1.8,.12,0,0,()=>{const c=SK==='winter'?'#7A3A2E':'#C8483E';for(const s of [-1,1])K.sub(s*.42,.2,0,0,0,s*.4,()=>K.box(J(c,.04),0,0,0,.08,.36,2.7,{e:.02}));K.box('#6A4A32',0,.06,0,.66,.08,2.6,{e:.02});K.box('#E8D9B8',0,.28,0,.9,.05,.28,{e:.01});K.box('#E8D9B8',0,.32,-1.1,.6,.06,.24,{e:.01});K.tube('#B08A5A',[[-.6,.36,.3],[.9,.2,-.5]],.025,4);K.tube('#B08A5A',[[.6,.36,.3],[-.2,.36,1.2]],.025,4)})}
 // four kit benches that face the water (the seats were already in the table)
 for(const a of [-.85,-.28,.28,.85]){const x=Math.cos(a)*22.6,z=Math.sin(a)*18.3,ry=Math.atan2(-x,-z);K.bench(x,z,{ry,t:a*a>.1?'Sit. The rain will tell you when.':'He waited. The ferry came.'})}
 // winter: a heron stands on the ice
 if(SNOW)K.sub(-6,.12,3,.6,0,0,()=>{for(const s of [-1,1])K.cyl('#C8A04A',s*.07,.35,0,.015,.7,{n:4});K.sph('#9AA4AE',0,.85,0,.26,{sy:.62});K.tube('#B8C0C8',[[.18,.92,0],[.3,1.25,0],[.22,1.5,0],[.32,1.62,0]],.05,5);K.sph('#E8ECF0',.34,1.64,0,.08,{});K.tube('#D8A83A',[[.4,1.64,0],[.62,1.6,0]],[.02,0],4);K.box('#3A3E46',-.28,.86,0,.3,.06,.18,{rz:-.4,e:.02})});
 });grp.add(det);p.lakeDet=det;
 // the walls you cannot walk through: the shore (the jetty is a little dock nobody walks out on)
 for(let i=0;i<N;i+=2){const a=O[i],b=O[(i+2)%N],k=.92;V21.seg.push([p.x+a[0]*k,p.z+a[1]*k,p.x+b[0]*k,p.z+b[1]*k])}
 // the ducks: a mallard pair and three ducklings, each with a neck, a wing and a tail; they swim in a line (fsDucks)
 p.ducks=[];for(let i=0;i<5;i++){const kid=i>1,s=kid?.55:1,body=i===0?'#8A7A6A':i===1?'#9A7A54':'#B89A62',head=i===0?'#2F7A4A':body;const g=K.part(()=>{K.sub(0,0,0,0,0,0,()=>{K.sph(body,0,.2*s,0,.36*s,{sy:.55});K.box(i===0?'#5E5650':K.dim(body,.8),-.02*s,.28*s,0,.42*s,.1*s,.5*s,{e:.03*s,rz:.1});K.box(K.dim(body,.85),-.34*s,.3*s,0,.16*s,.08*s,.2*s,{rz:.5,e:.02*s});K.tube(i===0?'#2F7A4A':body,[[.22*s,.25*s,0],[.3*s,.5*s,0]],.08*s,5);K.sph(head,.32*s,.56*s,0,.12*s,{});K.box('#E8A03A',.46*s,.54*s,0,.12*s,.035*s,.07*s,{e:.01});if(i===0)K.box('#F2F0E8',.25*s,.42*s,0,.04,.02,.16*s,{e:0})})},false);g.userData.r=i;grp.add(g);p.ducks.push(g)}
 K.at(null)};
}
