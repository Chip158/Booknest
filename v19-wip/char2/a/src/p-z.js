// p-z.js  DIRECTION A "PLUSH": everybody again as a soft toy, sewn from plush and felt. Loaded last: a table with the same id wins.
// 1 the face sheet (bead eyes, thread mouths, felt brows)   2 bodies   3 heads   4 hands, feet, small felt parts   5 garments cut for round bodies   6 the ten people
const ZTP=6.28319,ZPI=Math.PI,zM=(c,t,o)=>w1Mt(c,t||'felt',o);
// ---------- 1. the face sheet ----------
WFX.push(g=>{const INK='#2b1a1e',TH='#3a2226',P2=Math.PI*2;g.save();g.setTransform(1,0,0,1,0,0);g.lineCap=g.lineJoin='round';
  const cell=(x,y,w,h,f)=>{g.save();g.clearRect(x,y,w,h);g.beginPath();g.rect(x+1,y+1,w-2,h-2);g.clip();g.translate(x,y);f();g.restore()},el=(x,y,a,b,r)=>{g.beginPath();g.ellipse(x,y,a,b,r||0,0,P2)};
  // thread: a dark line of short overlapping stitches with a little sheen
  const thread=(pts,w,c)=>{// pts: list of [x,y] (dense)
    g.strokeStyle='rgba(60,24,24,.16)';g.lineWidth=w+4;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]+1.5):g.moveTo(p[0],p[1]+1.5));g.stroke();g.strokeStyle=c||TH;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
    g.strokeStyle='rgba(255,226,206,.2)';g.lineWidth=1.3;let L=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);L+=d;if(L>5.2){L=0;const nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,tx=(b[0]-a[0])/d,ty=(b[1]-a[1])/d,k=w*.34;g.beginPath();g.moveTo(b[0]-nx*k-tx*1.4,b[1]-ny*k-ty*1.4);g.lineTo(b[0]+nx*k+tx*1.4,b[1]+ny*k+ty*1.4);g.stroke()}}};
  const bz=(...q)=>{const o=[];for(let k=0;k<q.length;k++){const [a,b,c,d]=q[k];for(let i=k?1:0;i<=22;i++){const t=i/22,m=1-t;o.push([m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*c[0]+t*t*t*d[0],m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*c[1]+t*t*t*d[1]])}}return o};
  const RX=37,RY=43,CX=64,CY=66,NV='#1d2740';   // NV = the navy of Mocha's eyes
  // the bead: black glass on a felt dent, its own colour glows up from below
  const bead=(o)=>{o=o||{};const x=CX+(o.dx||0),y=CY+(o.dy||0),k=o.k||1,rx=RX*k,ry=RY*k;const s=g.createRadialGradient(0,0,.72,0,0,1.24);s.addColorStop(0,'rgba(52,20,26,.5)');s.addColorStop(.6,'rgba(52,20,26,.26)');s.addColorStop(1,'rgba(52,20,26,0)');
    g.save();if(o.clip){g.beginPath();o.clip();g.clip()}
    g.save();g.translate(x,y+1.5);g.scale(rx,ry);g.fillStyle=s;g.beginPath();g.arc(0,0,1.24,0,P2);g.fill();g.restore();
    g.fillStyle=NV;el(x,y,rx,ry);g.fill();g.save();el(x,y,rx-3.5,ry-3.5);g.clip();
    const q=g.createRadialGradient(x,y+ry*1.02,ry*.1,x,y+ry*1.02,ry*.86);q.addColorStop(0,'rgba(0,236,0,1)');q.addColorStop(.42,'rgba(0,190,0,.95)');q.addColorStop(.74,'rgba(0,120,0,.5)');q.addColorStop(1,'rgba(0,90,0,0)');g.fillStyle=q;g.fillRect(x-rx,y-ry,2*rx,2*ry);
    g.restore();g.restore()};
  const halo=(p,w)=>{g.strokeStyle='rgba(255,236,214,.5)';g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
  const lid=(yl,sl,sag,w)=>{// upper lid: the plush comes down over the bead, its edge is a thread
    const x0=CX-RX-3,x1=CX+RX+3,a=[x0,yl-sl],d=[x1,yl+sl],b=[x0+20,yl-sl*.5+sag],c=[x1-20,yl+sl*.5+sag];bead({clip:()=>{g.moveTo(...a);g.bezierCurveTo(...b,...c,...d);g.lineTo(x1+20,140);g.lineTo(x0-20,140);g.closePath()}});thread(bz([a,b,c,d]),w||7)};
  const arc=(up,wd)=>{const r=wd||31,y=up?82:66,p=up?bz([[64-r,y],[64-r*.62,y-31],[64+r*.62,y-31],[64+r,y]]):bz([[64-r,y],[64-r*.6,y+22],[64+r*.6,y+22],[64+r,y]]);halo(p,17);thread(p,8.5)};
  const E={open:()=>bead(),half:()=>lid(CY+2,0,6),closed:()=>arc(0),happy:()=>arc(1),surprised:()=>bead({k:1.08}),sleepy:()=>lid(CY+3,5,8),
    star:()=>{bead();g.fillStyle='#ffd873';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?11:23;g.lineTo(64+Math.cos(a)*q,66+Math.sin(a)*q)}g.closePath();g.fill()},
    heart:()=>{const r=27,x=64,y=66;g.fillStyle='#e4566c';g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.7,y-r*1.5,x,y-r*.5);g.bezierCurveTo(x+r*.7,y-r*1.5,x+r*1.7,y-r*.2,x,y+r);g.fill();g.strokeStyle='#a8324a';g.lineWidth=3;g.setLineDash([6,5]);g.stroke();g.setLineDash([])},
    teary:()=>{bead({dy:-1});g.fillStyle='#bfe4fb';g.strokeStyle='rgba(90,140,180,.9)';g.lineWidth=2.4;g.beginPath();g.moveTo(92,82);g.quadraticCurveTo(106,102,92,110);g.quadraticCurveTo(78,102,92,82);g.fill();g.stroke()},
    in:()=>bead({dx:-7}),out:()=>bead({dx:7}),worried:()=>bead({k:.97,dy:1}),kind:()=>{bead({clip:()=>{g.moveTo(0,0);g.lineTo(128,0);g.lineTo(128,100);g.quadraticCurveTo(64,82,0,100);g.closePath()}});thread(bz([[31,97],[46,87],[82,87],[97,97]]),6)},
    cross:()=>lid(CY-20,-11,4),up:()=>bead({dy:-6}),calm:()=>lid(CY-27,2,-3,7)};
  const lash=k=>{if(/^(star|heart)$/.test(k))return;const dn=/^(half|sleepy)$/.test(k)?26:/^(closed)$/.test(k)?16:/^(happy)$/.test(k)?20:0;for(const [a,l] of [[-.98,14],[-.5,15]]){const x=CX+Math.cos(a)*(RX+1),y=CY+Math.sin(a)*(RY+1)+dn;thread([[x-2,y+1],[x+Math.cos(a-.12)*l*.6,y+Math.sin(a-.12)*l*.6],[x+Math.cos(a-.35)*l,y+Math.sin(a-.35)*l]],6.5,INK)}};
  for(const H of [0,1])WFE.forEach((k,i)=>cell((i%8)*128,(H*2+(i>>3))*128,128,128,()=>{if(H)lash(k);E[k]()}));
  // mouths: set 0 hangs from the nose by one stitch, set 1 (people, frogs) floats
  const mouth=z=>{const y=z?34:27,w=7,ph=q=>{if(!z)thread([[64,2],[64,q*.5],[64,q]],w)},op=(f,ty)=>{g.fillStyle='#7b2b34';g.beginPath();f();g.fill();g.save();g.clip();g.fillStyle='#f08d8b';el(64,ty,24,15);g.fill();g.restore();g.strokeStyle=TH;g.lineWidth=w;g.beginPath();f();g.stroke()};return{
    smile:()=>{ph(y);if(z){const p=bz([[34,y-6],[44,y+18],[84,y+18],[94,y-6]]);thread(p,w+.5);thread([[29,y-9],[34,y-6],[38,y-9]],w-1);thread([[90,y-9],[94,y-6],[99,y-9]],w-1)}else thread(bz([[33,y-1],[38,y+17],[57,y+17],[64,y+1]],[[64,y+1],[71,y+17],[90,y+17],[95,y-1]]),w)},
    laugh:()=>{ph(y);op(()=>{g.moveTo(38,y);g.quadraticCurveTo(64,y+9,90,y);g.bezierCurveTo(90,y+44,38,y+44,38,y);g.closePath()},y+34)},
    o:()=>{ph(y-3);g.fillStyle='#7b2b34';el(64,y+14,12,14);g.fill();g.strokeStyle=TH;g.lineWidth=w;g.stroke()},
    wobbly:()=>{ph(y);thread(bz([[38,y+13],[46,y-2],[56,y-2],[64,y+8]],[[64,y+8],[72,y+16],[82,y+16],[90,y+6]]),w)},cat:()=>{ph(y);thread(bz([[33,y-1],[38,y+17],[57,y+17],[64,y+1]],[[64,y+1],[71,y+17],[90,y+17],[95,y-1]]),w)},
    flat:()=>{ph(y);thread(bz([[42,y+6],[54,y+8],[74,y+8],[86,y+5]]),w)},tongue:()=>{ph(y);g.fillStyle='#f08d8b';g.strokeStyle=TH;g.lineWidth=5;g.beginPath();g.moveTo(66,y+10);g.bezierCurveTo(66,y+34,88,y+34,86,y+8);g.fill();g.stroke();thread(bz([[36,y-2],[48,y+16],[80,y+16],[92,y-2]]),w)},
    grin:()=>{ph(y);op(()=>{g.moveTo(36,y-1);g.quadraticCurveTo(64,y+10,92,y-1);g.bezierCurveTo(88,y+31,40,y+31,36,y-1);g.closePath()},y+30)}}};
  for(const z of [0,1]){const S=mouth(z);WFM.forEach((k,i)=>cell(i*128,512+z*128,128,128,S[k]))}
  // brows: one satin stitch each, outer end right. thin and full
  for(const f of [0,1])WFB.forEach((k,i)=>cell((f*4+i)*128,768,128,64,()=>{const Y={soft:[36,24,34],up:[31,15,30],worry:[22,24,42],stern:[45,31,25]}[k],x0=f?20:34,x1=f?108:94,w=f?21:13;for(let q=0;q<=34;q++){const t=q/34,x=x0+(x1-x0)*t,y=(1-t)*(1-t)*Y[0]+2*t*(1-t)*Y[1]+t*t*Y[2],h=w*Math.pow(Math.max(.05,Math.sin(Math.PI*(.12+.8*t))),.55);g.strokeStyle=`rgb(0,${132+(q%3)*17},0)`;g.lineWidth=3.6;g.beginPath();g.moveTo(x-2,y+h*.5);g.lineTo(x+2,y-h*.5);g.stroke()}}));
  // lashes: two stitches. whisker dots. a felt cheek
  cell(0,832,128,64,()=>{for(const p of [[[30,46],[50,38],[66,26]],[[48,56],[70,51],[88,42]]])thread(p,7,'rgb(0,120,0)')});
  cell(256,832,128,64,()=>{g.fillStyle='rgba(58,30,30,.62)';for(const [x,y,r] of [[34,20,6.4],[66,28,6.4],[40,46,6.4]]){el(x,y,r,r);g.fill()}});
  cell(512,832,128,64,()=>{const q=g.createRadialGradient(0,0,.1,0,0,1);q.addColorStop(0,'rgba(250,138,146,.78)');q.addColorStop(.74,'rgba(250,138,146,.72)');q.addColorStop(.9,'rgba(250,140,148,.3)');q.addColorStop(1,'rgba(250,140,148,0)');g.save();g.translate(64,32);g.scale(58,30);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,P2);g.fill();g.restore()});
  g.restore()});
// ---------- 2. bodies. A bean: narrow shoulders, round belly and seat, short soft limbs. h height of the skull, hd head, nl < 0 = the head sits in the collar ----------
const zRO=(k,hw,f,b)=>[[-1.75,hw[0]*k*.97,f[0]*k*.97,b[0]*k*.97,0]].concat(WRO(hw.map(v=>v*k),f.map(v=>v*k),b.map(v=>v*k))),zHW=[.272,.279,.286,.288,.27,.24,.2,.168,.146,.134],zFR=[.246,.252,.26,.264,.248,.214,.174,.145,.126,.116],zBK=[.232,.236,.238,.234,.21,.186,.16,.136,.122,.113],   // straight down below the belly: skirts, coats and aprons hang on it
 zHWp=[.21,.25,.274,.28,.265,.238,.2,.168,.146,.134],zFRp=[.175,.22,.244,.255,.242,.21,.172,.145,.126,.116],zBKp=[.17,.21,.23,.228,.206,.184,.16,.136,.122,.113];   // for people in trousers: it narrows to the legs
Object.assign(WBD,{
 // everybody
  // the guy: the same bean, a little longer and squarer in the shoulder
 plg:{plush:1,h:2.02,hd:.735,nl:-.035,hip:.6,kn:.345,wa:.835,hx:.104,sh:[.236,.096],ax:[.078,.086],wup:.075,ar:1.48,lr:1.5,shoe:[.36,.096,.16],hk:1.38,hz:.02,ro:zRO(1,[.2,.232,.246,.25,.25,.25,.232,.186,.15,.134],[.165,.202,.22,.226,.22,.208,.18,.148,.126,.116],[.16,.196,.214,.212,.2,.188,.17,.142,.122,.114])},
 pl:{plush:1,h:1.76,hd:.76,nl:-.06,hip:.38,kn:.225,wa:.61,hx:.11,sh:[.2,.105],ax:[.08,.09],wup:.045,ar:1.55,lr:1.66,shoe:[.35,.094,.155],hk:1.42,hz:.02,ro:zRO(1,zHW,zFR,zBK)},
 // lighter: Rosalind, Willa, Clem
 pls:{plush:1,h:1.74,hd:.75,nl:-.05,hip:.41,kn:.24,wa:.64,hx:.098,sh:[.182,.1],ax:[.078,.09],wup:.06,ar:1.38,lr:1.44,shoe:[.32,.084,.145],hk:1.3,hz:.02,ro:zRO(.87,zHW,zFR,zBK)},
 plc:{plush:1,h:1.74,hd:.75,nl:-.05,hip:.41,kn:.24,wa:.64,hx:.098,sh:[.182,.1],ax:[.078,.09],wup:.06,ar:1.38,lr:1.44,shoe:[.32,.084,.145],hk:1.3,hz:.02,ro:zRO(.87,zHWp,zFRp,zBKp)},
 // Gus: a mountain
 plb:{plush:1,h:2.2,hd:.86,nl:-.09,hip:.46,kn:.275,wa:.80,hx:.17,sh:[.32,.15],ax:[.12,.14],wup:.1,ar:2.5,lr:2.55,shoe:[.46,.13,.2],hk:2.1,hz:.03,ro:zRO(1,[.4,.42,.44,.45,.432,.392,.33,.262,.215,.195],[.37,.39,.41,.42,.392,.33,.26,.21,.18,.165],[.33,.338,.347,.34,.315,.285,.25,.21,.18,.165])},
 // Mabel: an egg, the head is its top
 plo:{plush:1,h:1.6,hd:.76,nl:-.14,hip:.29,kn:.185,wa:.51,hx:.12,sh:[.22,.12],ax:[.09,.1],wup:.05,ar:1.55,lr:1.6,shoe:[.31,.088,.12],hk:1.4,hz:.01,ro:zRO(1,[.33,.336,.342,.342,.326,.302,.27,.24,.22,.205],[.305,.312,.318,.32,.302,.268,.23,.202,.184,.174],[.28,.284,.287,.28,.258,.232,.206,.186,.172,.162])},
 // Sol: small pear, thin arms and legs
 plf:{plush:1,h:1.62,hd:.66,nl:-.05,hip:.42,kn:.25,wa:.62,hx:.1,sh:[.175,.1],ax:[.085,.1],wup:.05,ar:1.12,lr:1.2,shoe:[.34,.09,.13],hk:1.4,hz:.02,ro:zRO(.98,[.23,.262,.288,.295,.272,.236,.19,.156,.136,.126],[.215,.232,.25,.258,.242,.21,.172,.145,.126,.116],[.2,.215,.232,.23,.206,.184,.16,.136,.122,.113])},
 // Odalie: tall, but round where it counts: a plump coat on two felt legs, a soft neck
 plh:{plush:1,h:2.44,hd:.64,nl:.235,hip:.72,kn:.42,wa:.99,hx:.085,sh:[.2,.12],ax:[.082,.092],wup:.1,ar:1.4,lr:.52,shoe:[.3,.082,.125],hk:1.34,hz:.05,ro:zRO(1,[.27,.28,.292,.295,.275,.238,.19,.148,.118,.1],[.25,.258,.266,.272,.254,.216,.17,.132,.108,.094],[.236,.242,.246,.24,.214,.184,.154,.13,.106,.092])}});
// ---------- 3. small parts of felt and plush ----------
// the head has its own density, whatever the outfit costs
const zHead=(h,m,paint,o)=>{const q=WQN;WQN=1;wkHeadMesh(h,m,paint,o);WQN=q};
// a strip of felt sewn on: from lon a0 to a1, between lo(lon) and up(lon); st stitch colour along the upper edge (st2 the lower one)
const zBand=(h,m,o)=>{const th=o.th||.0065,n=WHI?o.n||26:o.nf||9,R=WHI?o.nv||4:1,K=WHI?[[0,-.003]].concat(Array.from({length:R+1},(_,i)=>[i/R,th]),o.open?[]:[[1,-.003]]):Array.from({length:R+1},(_,i)=>[i/R,th*2.6]),P=(u,k,d)=>{const lo=wL(o.a0,o.a1,u),q=h.pt(lo,wL(o.up(lo),o.lo(lo),k));h.nv(q[0],q[1],q[2]);return[q[0]+WV[14]*d,q[1]+WV[15]*d,q[2]+WV[16]*d]};wkGrid(n,K.length-1,(u,v,i,j)=>{const q=P(u,K[j][0],K[j][1]);WV[0]=q[0];WV[1]=q[1];WV[2]=q[2];WV[4]=WHI&&(j===0||j===R+2)?.7:1;WV[11]=u*(o.a1-o.a0)*WD*.22/m.z;WV[12]=K[j][0]*(o.w||.1)/m.z;if(o.g)o.g(u,K[j][0])},m,{own:1,nrm:1,c:h.O});
  if(WHI)for(const [k,c] of [[o.sk||.1,o.st],[1-(o.sk||.1),o.st2]]){if(!c)continue;const L=[];for(let i=0;i<=n;i++)L.push(P(wL(.02,.98,i/n),k,th+.0015));w1Line(L,.0085,w1Th(m.c,c,.085),h.O)}};
// a felt piece sewn on the head: O(a) = [x,y] seen from the front, c its middle. st = stitch colour
const zPatch=(h,O,c,m,o)=>{o=o||{};const th=o.th||.0075,n=WHI?o.n||26:o.nf||9,K=WHI?[[0,1],[.55,1],[.93,1],[1,.35]]:[[0,1.6],[1,1.6]];wkGrid(n,K.length-1,(u,v,i,j)=>{const p=O(u*ZTP),k=K[j][0],q=o.ll?h.pt(c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k):h.front(c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k);h.nv(q[0],q[1],q[2]);const d=th*K[j][1]-(k===1&&WHI?.003:0);WV[0]=q[0]+WV[14]*d;WV[1]=q[1]+WV[15]*d;WV[2]=q[2]+WV[16]*d;WV[11]=q[0]/m.z;WV[12]=q[1]/m.z;WV[4]=j===3?.72:1;if(o.g)o.g(q[0],q[1])},m,{own:1,nrm:1,c:h.O});
  if(o.st&&WHI){const L=[];for(let i=0;i<=n;i++){const p=O(o.sa?(i/n*2-1)*o.sa:i/n*ZTP),k=o.sk||.87,X=c[0]+(p[0]-c[0])*k,Y=c[1]+(p[1]-c[1])*k,q=o.ll?h.pt(X,Y,th+.0015):h.front(X,Y,th+.0015);L.push(q)}w1Line(L,.0085,w1Th(m.c,o.st,.085),h.O)}};
const zOv=(cx,cy,a,b,r,e)=>t=>{const x=wPw(Math.sin(t),e||1)*a,y=wPw(Math.cos(t),e||1)*b,c=Math.cos(r||0),s=Math.sin(r||0);return[cx+x*c-y*s,cy+x*s+y*c]};
// inside an oval 1, outside 0, with an edge as sharp as the grid allows
const zIn=(x,y,cx,cy,a,b)=>wkSm(1.12,.92,Math.hypot((x-cx)/a,(y-cy)/b));
// the seam a toy has over the middle of its head: from the brow over the crown to the nape
const zSeam=(h,c,o)=>{if(!WHI)return;o=o||{};const L=[],a=o.a==null?58:o.a,b=o.b==null?-44:o.b,n=15;for(let i=0;i<=n;i++){const t=a+(180-a-b)*i/n;L.push(h.pt(t<90?0:180,t<90?t:180-t,.0015))}w1Line(L,.012,w1Th(o.m||c.L.fur,o.c||wkMul(c.L.fur,.74),.11),h.O)};
// a small satin-stitched nose: y, half width, half height
const zNose=(h,q,m)=>{const p=h.front(0,q[0]);wkBall([p[0],p[1],p[2]+q[2]*.1],[q[1],q[2],q[2]*.75],m,{nu:WHI?20:5,nv:WHI?12:3,r:[-.25,0,0],f:(u,v)=>{const y=WV[1]/q[2];WV[0]*=1+.3*y;WV[4]=.86+.14*Math.max(0,y)}})};
// a round plush ear: height, half width, inner felt
const zEar=(h,c,s,lo,la,H,W,th,o)=>{o=o||{};const p=h.pt(s*lo,la,-.035),q=h.pt(s*(lo+(o.dl||0)*.5),la+(o.da||0)*.5,H*.5),r=h.pt(s*(lo+(o.dl||0)),la+(o.da||0),H);wBone=c.J(WJ.ear[s<0?0:1]);wkEar([p,q,r],o.w||[W*.86,W,W*.92,W*.5],th,o.cup||.3,o.m||c.m.ear,{up:[s*(o.up==null?-.15:o.up),.08,1],nu:22,nv:15,rd:o.rd||.42,in:o.in});wBone=c.J(2)};
const zTuft=(h,m,s,lo,la,l,r,d)=>{if(!WHI)return;const a=h.pt(s*lo,la,-.012),n=h.nr(a),e=[a[0]+s*d[0]*l,a[1]+d[1]*l,a[2]+(d[2]||0)*l];wkTube([a,[wL(a[0],e[0],.5)+n[0]*r*.3,wL(a[1],e[1],.5)+n[1]*r*.3,wL(a[2],e[2],.5)+n[2]*r*.3],e],[r,r*.95,r*.42],m,{nu:14,nv:8,mv:3,c1:1,soft:h.O})};
// a chunk of felt hair laid on the head: path [lon,lat,off], half widths, thickness. Rounded, never a thin strand
const zLock=(h,m,P,W,th,o)=>{o=o||{};if(!WHI&&!o.far)return;const X=P.map(p=>h.pt(p[0],p[1],p[2])),n=h.nr(X[X.length>>1]);const Q=WQN;if(WHI)WQN=1;wkTube(X,W.map((w,i)=>[w,Math.min(th,w*.9)*(i===W.length-1?.7:1)]),m,{nu:WHI?o.nu||7:14,nv:WHI?o.nv||6:14,mv:3,up:o.up||n,c0:0,c1:WHI?1:0,soft:h.O,g:(u,t,s,c)=>{WV[4]=s<-.25?.66:.9+.1*s;wkMix(5,m.c2,.32*wkSm(.35,1,s)*wkSm(.1,.45,t)*(o.hl==null?1:o.hl))}});WQN=Q};
// the cap of hair under the chunks. line(lon) = hairline, vol(lon,lat), n clumps round
const zCap=(h,m,o)=>{const nu=WHI?o.nu||54:18,nv=WHI?o.nv||18:8,C=wkDir(o.crown?o.crown[0]:180,o.crown?o.crown[1]:70);wkGrid(WHI?wkSeg(nu,14):9,(WHI?wkSeg(nv,6):3)+1,(u,v,i,j)=>{const NV=WHI?wkSeg(nv,6):3,t=Math.min(1,j/NV),lo=u*360-180,la=o.line(lo),E=wkDir(lo,la),q=Math.acos(wCl(C[0]*E[0]+C[1]*E[1]+C[2]*E[2],-1,1))||.001,a=Math.sin((1-t)*q)/Math.sin(q),b=Math.sin(t*q)/Math.sin(q),x=C[0]*a+E[0]*b,y=C[1]*a+E[1]*b,z=C[2]*a+E[2]*b,r0=h.hit(x,y,z),cl=Math.abs(Math.sin(lo*WD*(o.n||9)*.5+(o.tw||1.1)*t)),d=j>NV?-.01:o.vol(lo,t)*(1-.4*Math.pow(t,6))+(o.amp==null?.012:o.amp)*cl*wkSm(.1,.5,t);WV[0]=h.O[0]+x*(r0+d);WV[1]=h.O[1]+y*(r0+d);WV[2]=h.O[2]+z*(r0+d);WV[4]=j>NV?.5:.68+.32*cl;wkMix(5,m.c2,.26*cl*wkSm(.15,.6,t)*wkSm(-.3,.6,y));WV[11]=u*o.n*.3;WV[12]=t*q*.3/m.z},m,{w:1,own:1,c:h.O})};
// round glasses in wire or horn that lie on the face: x,y middle of a lens, r, t wire, lat where the temples run
const zSpecs=(h,c,m,o)=>{const r=o.r,t=o.t||.0062,E=[];for(const s of WS){const p=h.front(s*o.x,o.y),n=h.nr(p),N=h2Nz([n[0]*.55,n[1]*.3-(o.pitch||0),n[2]*.6+.6]),X=h2Nz([N[2],0,-N[0]]),Y=[N[1]*X[2]-N[2]*X[1],N[2]*X[0]-N[0]*X[2],N[0]*X[1]-N[1]*X[0]],d=o.d==null?.026:o.d,C=[0,1,2].map(k=>p[k]+N[k]*d),at=(a,R,z)=>[0,1,2].map(k=>C[k]+X[k]*Math.cos(a)*R+Y[k]*Math.sin(a)*R*(o.hy||1)+N[k]*z);
  wkGrid(WHI?22:9,WHI?4:1,(u,v)=>{const a=u*ZTP,b=WHI?v*ZTP:v*3-1.5,q=at(a,r+t*Math.cos(b),t*Math.sin(b)+(WHI?0:.004));WV[0]=q[0];WV[1]=q[1];WV[2]=q[2]},m,{w:1,c:null});E.push([at(s>0?ZPI:0,r,0),at(s>0?.25:ZPI-.25,r,0)]);
  if(WHI){const a=E[E.length-1][1],la=o.lat==null?6:o.lat,q=h.pt(s*66,la,.016),e=h.pt(s*88,la+3,.007);wkTube([a,[wL(a[0],q[0],.6)+s*.004,wL(a[1],q[1],.5),wL(a[2],q[2],.45)+.008],q,e],t*.85,m,{nu:7,nv:9,c1:1})}}
  if(WHI){const a=E[0][0],b=E[1][0],q=h.front(0,(a[1]+b[1])/2+r*.16,.012);wkTube([a,q,b],t*.9,m,{nu:7,nv:7})}};
const h2Nz=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]};
// a braid: soft knots one under the other, a bow of felt and a tuft
const zBraid=(P,r,m,rb,n)=>{const Q=WQN;if(WHI)WQN=1;const q=[0,0,0],q2=[0,0,0],N=n*2;if(!WHI){wkTube(P,[[r*.8,r*.7],[r,r*.8],[r*.85,r*.7],[r*.5,r*.4]],m,{nu:22,nv:10,up:[0,0,1]});WQN=Q;return}
  // each strand comes from one side, crosses the middle and disappears under the next
  for(let i=0;i<N;i++){const t=i/N*.84,s=i%2?1:-1,k=1-.24*t;wkCR(P,t,q);wkCR(P,Math.min(1,t+.21),q2);wkTube([[q[0]+s*r*.36*k,q[1]+r*.12,q[2]-r*.12],[wL(q[0],q2[0],.42)+s*r*.5*k,wL(q[1],q2[1],.42),wL(q[2],q2[2],.42)+r*.16],[q2[0]-s*r*.16*k,q2[1],q2[2]+r*.02]],[[r*.36*k,r*.4*k],[r*.64*k,r*.56*k],[r*.3*k,r*.34*k]],m,{nu:6,nv:3,mv:3,up:[0,0,1],c0:0,c1:1,g:(u,T,S,c)=>{WV[4]=.88+.12*wkSm(-.6,.75,S);wkMix(5,m.c2,.34*wkSm(.45,1,S)*wkSm(.1,.5,T))}})}
  wkCR(P,.88,q);wkBall(q,[r*.5,r*.26,r*.5],rb,{nu:10,nv:5});wkCR(P,1,q2);wkTube([q,[q2[0],q2[1]+r*.3,q2[2]+.004],[q2[0]+r*.1,q2[1]-r*.8,q2[2]]],[[r*.34,r*.3],[r*.62,r*.5],[r*.12,r*.1]],m,{nu:9,nv:5,mv:3,c1:1,up:[0,0,1],g:(u,T,S)=>{WV[4]=.75+.25*wkSm(-.3,.6,S);wkMix(5,m.c2,.3*wkSm(.4,1,S))}});WQN=Q};
// a tail as one soft tube: points from the tail joint (side, up, back)
WTL.zt=(c,o)=>{const Q=WQN,q=c.B.tail,m=wkMat(c.L.fur,'fur',{c2:o.c2||c.L.mk||c.L.dk,g:.5,s:-.55});wBone=(x,y,z,u,v)=>{WB[0]=13;WB[1]=14;WB[2]=wkSm(.3,.62,v)};if(WHI)WQN=1;/* the rings need their own rows, however coarse the clothes are */wkTube(o.p.map(p=>[p[0],q[0]+p[1],q[1]-p[2]]),o.r,m,{nu:WHI?8:20,nv:WHI?o.nv||(o.ring?15:8):18,mv:4,c1:WHI?1:0,g:(u,t)=>{WV[3]=o.ring?(t<.12?0:t>.86?1:wkSm(-.25,.1,Math.sin((t-.12)*o.ring))):o.tip&&t>o.tip?1:0;WV[4]=.82+.18*t}});WQN=Q};
// a mitten: one soft paw with a thumb and two stitched lines
WHD.mit=(c,s,m,o)=>{const k=o.k||1,W=c.B.wr,x=s*W[0],y=W[1],z=W[2]+.004,I=-s,g=o.glove&&wkHex(o.glove);wBone=c.J(WJ.hand[s<0?0:1]);const M=wkX([x+I*.004*k,y-.04*k,z],[0,0,0]);
  wkBall([0,0,0],[.043*k,.062*k,.052*k],m,{nu:WHI?20:22,nv:WHI?15:14,m:M,f:(u,v)=>{const t=1-v;WV[4]=1-.18*wkSm(.75,1,v);if(g&&!WHI&&WV[1]>-.0*k)wkMix(5,g,1);WV[0]*=1-.12*t}});if(!WHI)return;
  if(g)wkGrid(11,3,(u,v)=>{const a=u*ZTP,yy=wL(.05,-.012,v)*k,e=Math.sqrt(Math.max(.05,1-Math.pow(yy/(.062*k),2)))+(v>.9?.0:.1);WV[0]=Math.sin(a)*.044*k*e;WV[2]=Math.cos(a)*.053*k*e;WV[1]=yy;WV[4]=v>.9?.7:1},zM(o.glove,'rib',{z:.1,s:-.4}),{w:1,m:M,c:[0,0,0]});
  wkTube([[x+I*.004*k,y-.014*k,z+.03*k],[x+I*.012*k,y-.036*k,z+.057*k],[x+I*.018*k,y-.058*k,z+.062*k]],[.02*k,.021*k,.017*k],m,{nu:10,nv:4,mv:2,c1:1});
  if(o.st!==0)for(const f of [-.016,.014]){const L=[];for(let i=0;i<4;i++){const a=i/3,yy=-.034-.026*a,zz=f,r=Math.sqrt(Math.max(0,1-Math.pow(yy/.063,2)-Math.pow(zz/.053,2)));L.push([x+I*.004*k-I*(.0445*r)*k,y-.04*k+yy*k,z+zz*k])}w1Line(L,.0065*k,o.line||c.m.dark,[x,y-.04*k,z])}};
// a soft shoe or boot in ONE piece, moulded like the heads: a round toe, a heel, and (top) a shaft that grows out of the instep. A thick sole with a row of big stitches, a rolled collar.
// o: c,t cloth · sc,st sole · sl its height · top height of the shaft · cuff [colour,cloth] · roll colour of a rolled rubber edge · lace · seam stitch colour (0 none) · k,h size
WG.zshoe=(c,o)=>{const D=c.L.shoeD||{L:.34,W:.09,H:.15},k=o.k||1,L=D.L*k,W=D.W*k,H=D.H*k*(o.h||(o.top?.8:.92)),sl=(o.sl||.034)*k,m=zM(o.c,o.t||'felt',{c2:o.c2,z:o.z,s:o.s==null?-.2:o.s,g:o.g==null?.8:o.g}),ms=zM(o.sc||wkMul(m.c,.5),o.st||'felt',{g:.5,s:0}),cf=o.cuff&&zM(o.cuff[0],o.cuff[1]||'felt',{c2:o.cuff[2],s:-.3,g:.8}),lr=c.legR(1),Q=WQN;WQN=1;
  const za=-.03,y1=Math.max(o.top||0,sl+H*(o.cy||.95)),R=[lr[0]+(o.ease||.02),lr[1]+(o.ease||.02)],
   sh=wkClay([[[0,sl+H*.36,L*.215],[W*1.06,H*.6,L*.285]],[[0,sl+H*.36,-L*.2],[W*.95,H*.5,L*.285],{k:.05}],[[0,o.top?y1*.6:sl+H*.55,za],[R[0],o.top?y1*.5:H*.6,R[1]],{k:.045}]].concat(o.top?[[[0,y1-R[0]*.3,za],[R[0]*1.04,R[0]*.75,R[1]*1.04],{k:.04}]]:[])),h=wkHead(sh,[0,sl+H*.46,-L*.04]);
  for(const s of WS){const x=s*c.B.hip[0],M=wkX([x,0,o.dz==null?.034*k:o.dz],[0,s*(o.turn==null?4:o.turn)*WD,0]),tr=(X,Y,Z)=>new THREE.Vector3(X,Y,Z).applyMatrix4(M).toArray();wBone=c.Ft(s);
    const nu=WHI?14:6,nv=WHI?o.top?8:7:o.top?3:2,la=v=>WHI?wL(o.top?82:68,-30,Math.pow(v,.8)):wL(74,-26,v);
    wkGrid(nu,nv,(u,v)=>{const p=h.pt(u*360,la(v));WV[0]=p[0];WV[1]=Math.max(sl*.7,p[1]);WV[2]=p[2];WV[4]=.72+.28*wkSm(sl*.6,sl+H*.5,p[1])},m,{w:1,m:M,c:[0,H*.5,0],rot:1});
    wkGrid(WHI?14:6,WHI?2:1,(u,v,i,j)=>{const t=u*ZTP,z=Math.cos(t),q=(WHI?[[1,0,.62],[1.085,sl*.5,1],[.98,sl*1.15,.95]]:[[1,0,.7],[1.06,sl,1]])[j];WV[0]=wPw(Math.sin(t),.88)*W*q[0]*(z>0?1.03:.95);WV[2]=z*L*.505*(q[0]>1?q[0]*.985:q[0]);WV[1]=q[1];WV[4]=q[2]},ms,{w:1,m:M,c:[0,sl*.5,0]});
    if(WHI){const T=o.seam===0?null:w1Th(m.c,o.seam||'#f3e2ba',.12),cc=tr(0,0,0),at=(lo,z)=>{let a=88,b=-20;for(let i=0;i<12;i++){const e=(a+b)/2;if(h.pt(lo,e)[2]<z)a=e;else b=e}return h.pt(lo,(a+b)/2,.0035)};
      if(T){const A=[];for(let i=0;i<=14;i++){const t=i/14*ZTP,z=Math.cos(t);A.push(tr(wPw(Math.sin(t),.88)*W*1.083*(z>0?1.03:.95),sl*.66,z*L*.505*1.066))}w1Line(A,.012,T,cc);
        const B=[];for(let i=0;i<=6;i++){const lo=(i/6*2-1)*40,p=at(lo,L*(.33-.06*Math.pow(i/3-1,2)));if(p[1]>sl*1.1)B.push(tr(...p))}w1Line(B,.011,T,tr(0,H*.3,z0_*L))}
      if(o.lace){const l=zM(o.lace,'felt',{g:.3}),bow=h.pt(0,o.top?44:36,.004),lo2=h.pt(0,o.top?31:26,.004),n=h.nr(bow);for(const q of [lo2])wkGrid(2,1,(u,v)=>{const e=u*2-1;WV[0]=e*W*.46;WV[1]=q[1]+.004-.016*e*e;WV[2]=q[2]+(v-.5)*.015},l,{m:M,c:[0,0,0]});gBowS(M.clone().multiply(wkX([bow[0],bow[1]+n[1]*.006,bow[2]+n[2]*.006],[-Math.asin(wCl(n[1],-1,1))*.8,0,0])),.62*k,l)}}
    const zc=za+(o.dz==null?.034*k:o.dz),P=[[x,y1-.06,zc],[x,y1,zc]];
    if(cf&&(WHI||!o.top))wkCuff(P,1,R,.052*k,.017*k,cf,{nu:WHI?11:5});if(o.roll&&WHI)wkCuff(P,.95,[R[0]*1.0,R[1]*1.0],.034,.012,zM(o.roll,'felt',{s:.2,g:.3}),{nu:15})}WQN=Q};
const z0_=.1,gBowS=(M,k,m)=>{for(const s of WS)wkTube([[0,0,0],[s*.05*k,.03*k,.02*k],[s*.1*k,.012*k,.016*k],[s*.07*k,-.022*k,.014*k],[0,-.002,.004]],[[.012*k,.01*k],[.02*k,.012*k],[.022*k,.013*k],[.018*k,.012*k],[.01*k,.01*k]],m,{nu:3,nv:4,m:M,up:[0,1,0]});wkBall([0,0,.012*k],[.02*k,.02*k,.018*k],m,{nu:5,nv:3,m:M})};
// plush dungarees: one round bag for belly and seat, two puffed legs with a rolled hem, a bib with a pocket, two straps. o: c,t,c2,z · tc hem colour · bib [colour,cloth] pocket · end T of the hem · st stitches
WG.zdung=(c,o)=>{const S=c.S,B=c.B,yN=B.neck[0]-.012,wy=B.waist+.045,m=zM(o.c,o.t||'canvas',{c2:o.c2,z:o.z,g:o.g==null?.6:o.g,s:-.2}),hm=zM(o.tc||o.c,'canvas',{g:.5}),T=w1Th(m.c,o.st||'#fbe6b4',.12),y0=c.y(-.12),of=.03,fo=(a,y)=>.018*Math.sin(ZPI*wCl((y-y0)/(wy-y0),0,1))+.004*Math.sin(a*6)*wGs(y-wy+.03,.05);
  wBone=c.C(.93);w1Shut(c,m,{ys:[y0,wL(y0,wy,.2),wL(y0,wy,.45),wL(y0,wy,.75),wy],off:of-.01,th:.01,fo,nu:WHI?46:30});const lr=[S.at(y0)[0]-B.hip[0]+.018,S.at(y0)[1]*.98],e=o.end||.62;
  for(const s of WS){wBone=c.Lg(s);const A=c.leg(s);wkTube((t,q)=>wkCR(A,.24+(e-.24)*t,q),[[lr[0],lr[1]],[lr[0]*1.02,lr[1]],[lr[0]*.9,lr[1]*.84]],m,{nu:WHI?26:20,nv:WHI?9:8,mv:2});const Q=WQN;if(WHI)WQN=1;wkCuff(A,e,[lr[0]*.9,lr[1]*.84],.055,.014,hm,{nu:WHI?13:7});WQN=Q}
  wBone=c.T;const top=c.y(2.05),bw=.62;wkPanel(9,6,(a,b,f)=>{const y=wL(wy-.03,top,b);S.pt((a-.5)*2*bw*(1-.18*b),y,f);WV[4]=.94+.06*b},of-.008,.014,m,{mu:3});wkPanel(7,4,(a,b,f)=>S.pt(ZPI+(a-.5)*1.25*(1-.45*b),wL(wy-.03,c.y(1.85),b),f),of-.012,.012,m,{mu:2});const o1=of+.007;w1Str(c,w1Belt(wy-.012,8),.034,.007,of+.004,m,{n:24,rot:1});w1Sti(c,[[-bw*.84,wy+.03],[-bw*.76,top-.022],[0,top-.022],[bw*.76,top-.022],[bw*.84,wy+.03]],o1,T,14);w1Pock(c,0,wL(wy,top,.42),.16,.1,o1,m,{st:o.st||'#fbe6b4',puff:.008,round:.35});
  for(const s of WS){w1Str(c,[[s*.44,top-.03],[s*.5,wL(top,yN,.6)],[s*.86,yN-.035],[s*1.6,yN-.02],[s*2.3,yN-.05],[s*2.8,c.y(2.1)],[s*2.98,c.y(1.8)]],.042,.009,(a,y)=>y>top-.01?.02+.012:o1,m,{n:20,rot:1});w1But(c,s*.44,top-.028,o1+.01,'flat',.019,zM(o.btn||'#e8b24a','felt',{s:.4,g:.2}))}w1Out(c,(a,y)=>y<wy?of+fo(a,y):o1,of+.01)};
// ---------- 4. heads. A soft ball, a little wider than tall, the widest line at the eyes, a round chin. The face is small and sits low ----------
const zEye=o=>Object.assign({w:.062,h:.062,flat:.55,bul:.011,bead:[.17,.25,.21,.23],far:1.28,round:.78},o),zHD=[36,20];   // bead eye; density of a head
// w width of the skull, h height, c fullness of the cheeks
const zBall=(w,h,c,more)=>[[[0,.022,-.015],[.227*w,.206*h,.206]],[[.086*w,-.052,.022],[.145*c,.13,.15],{k:.1,m:1}],[[0,-.098,.03],[.135*c,.1,.135],{k:.09}]].concat(more||[]);
const zCh=(x,y,w,h,up)=>({x,y,w:w||.043,h:h||.026,flat:.1,up:up||.004,lit:.5});   // a felt cheek
// a pale felt face from cheek to cheek, drawn with one smooth line: hill = how high it climbs at the nose, side = where it runs under the cheeks
const zMuzz=(h,c,o)=>{const up=q=>{const a=Math.abs(q);return o.side+(o.hill-o.side)*(o.rnd?Math.exp(-Math.pow(a/o.wide,4)):wGs(q,o.wide))+(o.end||0)*wkSm(50,o.a,a)};zBand(h,zM(c.L.light,'fur',{g:.4,s:-.4}),{a0:-o.a,a1:o.a,n:o.n||40,nf:o.nf,nv:o.nv||5,open:1,th:o.th||.0055,up,lo:q=>wL(o.low||-60,up(q),wkSm(o.a*.66,o.a,Math.abs(q))),st:o.st,sk:o.sk||.1})};
const ZSP={
 raccoon:{clay:zBall(1.02,1.04,1,[[[0,-.086,.162],[.068,.05,.06],{k:.055}]]),
  eye:zEye({x:.112,y:-.014,w:.065,h:.065,up:.006}),mouth:{x:0,y:-.107,w:.046,h:.046,flat:.35,up:.006},brow:null,blush:Object.assign(zCh(.16,-.122,.036,.021,.0085),{raw:1}),
  paint(c,x,y,z){const a=Math.abs(x),f=wkSm(-.02,.08,z);WV[3]=zIn(a,y,.114,-.016,.052,.05)*f;wkMix(5,c.lt,wkSm(-.075,-.1,y)*f);wkMix(5,c.lt,zIn(a,y,0,-.1,.07,.046)*f)},
  ears(h,c){for(const s of WS)zEar(h,c,s,48,45,.1,.07,.036,{da:4,dl:3})},
  extra(h,c){const k=zM(c.L.mk,'fur',{g:.4,s:-.4}),lt=zM(c.L.light,'fur',{g:.4,s:-.4});
   // pale cheeks first, the mask lies on them and runs out to the sides
   zMuzz(h,c,{a:104,side:-19,hill:-15,wide:26,low:-50,end:4,n:28,nv:3,th:.004});
   for(const s of WS)zPatch(h,t=>{const x=Math.sin(t),y=Math.cos(t),lo=35+(x>0?44:25)*x;return[s*lo,-1+17.5*y*(1-.3*Math.max(0,x))-(lo-35)*.24]},[s*37,-1],k,{ll:1,n:26,st:'#9a8fa4',sk:.9,th:.0062});
   zPatch(h,t=>[Math.sin(t)*6.5*(1+.25*Math.cos(t)),54+Math.cos(t)*27],[0,54],k,{ll:1,n:22,th:.005});
   zPatch(h,zOv(0,-.099,.074,.049),[0,-.099],lt,{st:'#c9b9a4',n:22});zNose(h,[-.062,.027,.019],c.m.nose);zSeam(h,c,{a:86});
   // two little tufts for brows, and the soft fluff of the cheeks
   for(const s of WS){zTuft(h,lt,s,24,25,.056,.017,[.62,.62,.12]);zTuft(h,lt,s,33,24,.058,.017,[.86,.42,.05]);
    zTuft(h,lt,s,82,-25,.075,.034,[.86,-.42,-.1]);zTuft(h,c.m.fur,s,86,-9,.07,.03,[.95,-.12,-.2]);zTuft(h,lt,s,70,-40,.07,.03,[.62,-.74,0])}}},
 otter:{clay:zBall(1.07,.93,1.1,[[[.036,-.084,.156],[.056,.044,.054],{k:.05,m:1}]]),
  eye:zEye({x:.118,y:-.006,w:.068,h:.068}),mouth:{x:0,y:-.106,w:.05,h:.05,flat:.35,up:.0075},brow:{x:.118,y:.082,w:.042,h:.021,tilt:0,flat:.4},blush:zCh(.19,-.066,.044,.027,.004),crow:{x:.066,y:-.09,w:.034,h:.017,flat:.2,up:.0078},
  paint(c,x,y,z){const a=Math.abs(x),la=Math.asin(wCl((y+.02)/Math.hypot(x,y+.02,z),-1,1))/WD,lo=Math.atan2(a,z)/WD;WV[3]=Math.max(wkSm(1,-6,la-(-29+9*wGs(lo,44)+3*wkSm(60,100,lo)))*wkSm(-.14,-.05,z),zIn(a,y,0,-.096,.092,.042)*wkSm(0,.1,z));wkMix(5,c.dk,wkSm(.06,.2,y)*.3)},
  ears(h,c){for(const s of WS)zEar(h,c,s,76,31,.056,.047,.03,{})},
  extra(h,c){zMuzz(h,c,{a:112,side:-29,hill:-20,wide:44,low:-62,end:3,n:32,nf:7,nv:4,th:.004});zPatch(h,t=>{const x=Math.sin(t),y=Math.cos(t);return[x*.108,-.094+y*(y>0?.05:.052)-(y>0?.012*wGs(x,.3):0)]},[0,-.094],zM(c.L.light,'fur',{g:.4,s:-.4}),{st:'#cfae86',sa:1.75,n:30,nf:7,th:.008});zNose(h,[-.06,.034,.022],c.m.nose)}},
 bear:{clay:zBall(1.07,1,1.08,[[[0,-.084,.166],[.094,.066,.064],{k:.055}]]),
  eye:zEye({x:.113,y:-.004,w:.067,h:.067}),mouth:{x:0,y:-.106,w:.054,h:.054,flat:.35,up:.006},brow:{x:.112,y:.076,w:.05,h:.025,tilt:0,flat:.4},blush:zCh(.186,-.07,.045,.028),
  paint(c,x,y,z){WV[3]=0;wkMix(5,c.dk,wkSm(.06,.2,y)*.25);wkMix(5,c.lt,zIn(x,y,0,-.092,.09,.054)*wkSm(0,.1,z))},
  ears(h,c){for(const s of WS)zEar(h,c,s,64,40,.135,.096,.046,{dl:2,da:3})},
  extra(h,c){zPatch(h,zOv(0,-.092,.1,.062),[0,-.092],zM(c.L.light,'fur',{g:.4,s:-.4}),{st:'#a8784e',n:30});zNose(h,[-.052,.036,.024],c.m.nose)}},
 rabbit:{clay:zBall(.97,1.02,1,[[[.02,-.086,.146],[.046,.042,.046],{k:.075,m:1}]]),
  eye:zEye({x:.11,y:-.016,w:.065,h:.065}),mouth:{x:0,y:-.099,w:.044,h:.044,flat:.35,up:.002},brow:{x:.108,y:.074,w:.04,h:.02,tilt:0,flat:.4},blush:zCh(.17,-.09,.044,.027),
  paint(c,x,y,z){WV[3]=0;wkMix(5,c.lt,wkSm(.02,-.14,y)*.8)},
  // one ear up, one folds over: both get narrower to the tip
  ears(h,c){for(const s of WS){const b=s>0&&c.L.flop,p=h.pt(s*21,66,-.05),P=b?[p,[p[0]+.035,p[1]+.13,p[2]-.012],[p[0]+.085,p[1]+.245,p[2]-.005],[p[0]+.165,p[1]+.305,p[2]+.02],[p[0]+.25,p[1]+.27,p[2]+.05],[p[0]+.3,p[1]+.17,p[2]+.07],[p[0]+.318,p[1]+.07,p[2]+.075]]:[p,[p[0]+s*.028,p[1]+.15,p[2]-.015],[p[0]+s*.05,p[1]+.29,p[2]-.02],[p[0]+s*.062,p[1]+.41,p[2]-.01]];wBone=c.J(WJ.ear[s<0?0:1]);wkEar(P,b?[.044,.062,.07,.068,.06,.05,.03]:[.044,.064,.07,.058,.032],.032,.32,c.m.ear,{fl:b?3:1,nv:26,nu:19,up:[s*-.2,.02,1],rd:.24})}wBone=c.J(2)},
  extra(h,c){zNose(h,[-.066,.021,.015],c.m.nose);zSeam(h,c,{a:84});const m=c.m.fur;zTuft(h,m,1,-4,66,.075,.026,[-.25,.7,.62]);zTuft(h,m,1,7,64,.062,.022,[.32,.62,.66])}},
 // two big felt dishes round the eyes, a beak like a button
 owl:{clay:zBall(1.08,1.02,1.07),
  eye:zEye({x:.1,y:-.014,w:.068,h:.068,up:.008}),mouth:null,brow:{x:.098,y:.1,w:.046,h:.023,tilt:-6,flat:.4},blush:zCh(.186,-.104,.038,.024),
  paint(c,x,y,z){const a=Math.abs(x);WV[3]=0;wkMix(5,c.dk,wkSm(.04,.2,y)*.4);wkMix(5,c.lt,Math.max(zIn(a,y,.101,-.012,.098,.094)*wkSm(.02,.08,z),wkSm(-.1,-.18,y)*.7))},
  ears(h,c){for(const s of WS)zEar(h,c,s,37,56,.125,.05,.036,{da:-10,dl:16,w:[.058,.056,.04,.014],rd:.14,in:0})},
  extra(h,c){zSeam(h,c,{a:44});const m=zM(c.L.light,'fur',{g:.4,s:-.4});for(const s of WS)zPatch(h,zOv(s*.102,-.012,.122,.116,s*.2),[s*.102,-.012],m,{n:34,st:'#b99566',sk:.91});const b=zM(c.L.beak||'#e8ac48','felt',{s:.15,g:.6}),p=h.front(0,-.05);wkBall([0,-.066,p[2]+.006],[.027,.034,.025],b,{nu:18,nv:14,r:[-.35,0,0],f:()=>{const y=WV[1]/.034;WV[0]*=1+.35*y;WV[2]*=1+.1*y}})}},
 // wide and flat, a big bead on each of two bumps, a long smile between them
 frog:{cloth:'fur',plain:1,clay:[[[0,.0,-.015],[.238,.15,.2]],[[.1,-.035,.02],[.152,.098,.15],{k:.09,m:1}],[[.122,.088,.05],[.092,.088,.086],{k:.055,m:1}],[[0,-.062,.03],[.14,.076,.135],{k:.08}]],
  eye:zEye({x:.124,y:.072,w:.078,h:.078,flat:.5,up:.002}),mouth:{x:0,y:-.036,w:.148,h:.062,flat:.5,up:.002},brow:null,blush:zCh(.186,-.022,.048,.029),
  cells:(k,n,s)=>k==='mouth'&&/^(smile|cat|flat)$/.test(n)?[128,896,256,104]:null,
  paint(c,x,y,z){const a=Math.abs(x);WV[3]=0;wkMix(5,c.dk,.3*wkSm(.08,.2,y)*wkSm(.1,-.1,z))},
  ears(){},extra(h,c){zSeam(h,c,{a:62});if(WHI)for(const s of WS)wkBall(h.front(s*.019,.026,.0),[.006,.0045,.003],c.m.nose,{nu:9,nv:6});zMuzz(h,c,{a:112,side:-35,hill:-31,wide:40,low:-66,end:6,n:32,nv:4,th:.0045,st:'#93a55a',sk:.13})}},
 // people. The guy: a soft jaw, no cheeks. Willa: smaller and narrower
 plman:{human:1,plush:1,plain:1,clay:[[[0,.02,-.012],[.223,.205,.205]],[[.078,-.056,.026],[.138,.12,.148],{k:.1,m:1}],[[0,-.128,.056],[.088,.066,.1],{k:.1}],[[0,-.062,.198],[.016,.0135,.016],{k:.022}]],
  eye:zEye({x:.104,y:-.02,w:.065,h:.065}),mouth:{x:0,y:-.112,w:.056,h:.056,flat:.35},brow:{x:.106,y:.054,w:.056,h:.028,tilt:0,flat:.4},blush:zCh(.158,-.088,.04,.024),freck:{x:.08,y:-.072,w:.034,h:.017,flat:.2,up:.003},
  paint(c,x,y,z){WV[3]=0;wkMix(5,c.pk,.2*wkSm(.045,.0,Math.hypot(x,(y+.062)*1.2))*wkSm(.1,.15,z));if(y>.065)wkMix(5,wkHex(c.L.hairC),c.L.noear?wkSm(.072,.09,y):wkSm(.138,.15,y))/* no bald line under a fringe or a hat */},
  ears(h,c){if(c.L.noear)return;for(const s of WS){const p=h.pt(s*92,-12,-.004);wkBall([p[0]+s*.012,p[1],p[2]],[.026,.044,.034],c.m.skin,{r:[0,s*-.35,0],nu:18,nv:12,f:(u,v)=>{const y=WV[1]/.044,z=WV[2]/.034,d=Math.hypot(y,z);if(WV[0]*s>0){WV[0]-=s*.012*wkSm(.7,.2,d);wkMix(5,c.pk,.35*wkSm(.75,.25,d))}}})}}},
 // a round soft head on a long soft neck, a short plump beak, slim plumes that lie back
 heron:{clay:[[[0,.012,-.015],[.186,.174,.178]],[[.066,-.048,.02],[.122,.11,.135],{k:.08,m:1}]],
  eye:zEye({x:.098,y:-.012,w:.062,h:.062}),mouth:null,brow:null,blush:zCh(.142,-.076,.037,.023),jaw:[0,-.05,.13],jawA:.3,
  paint(c,x,y,z){WV[3]=0;WV[5]=c.lt[0];WV[6]=c.lt[1];WV[7]=c.lt[2]},
  ears(){},extra(h,c){wkBeak(h,c,{y:-.056,sink:.035,len:.185,pitch:7,w:[.05,.048,.041,.03,.007],t:[.042,.039,.032,.022,.006],b:[.025,.023,.018,.011,.002],lo:.86,smile:.03,col:c.L.beak||'#e0a43c',tip:'#dda040',t0:.8,gl:.1,rg:1,nos:0});
   // a slim felt stripe on each side: a point behind the eye, widest over the ear, gone at the nape
   const m=zM(c.L.mk,'fur',{g:.4,s:-.35,c2:'#6a779c'}),e=wkSm;for(const s of WS)zBand(h,m,{a0:s*56,a1:s*172,n:22,nv:2,th:.006,up:q=>{const a=Math.abs(q);return 25+15*e(56,120,a)+1.2+5*Math.sin(ZPI*wCl((a-56)/116,0,1))},lo:q=>{const a=Math.abs(q);return 25+15*e(56,120,a)-1.2-5*Math.sin(ZPI*wCl((a-56)/116,0,1))},w:.08});
   // slim plumes: they start on the crown, lie on the back of the head and trail away from the nape
   const F=(P,w,th)=>wkTube(P,[[w*.35,th*.8],[w*.95,th],[w*1.15,th],[w*1.1,th*.95],[w*.75,th*.7],[w*.06,.003]],m,{nu:WHI?14:5,nv:WHI?28:6,mv:WHI?4:3,c1:WHI?1:0,up:[1,0,0],soft:h.O,g:(u,t,s,k)=>{WV[4]=.86+.14*Math.abs(k);wkMix(5,m.c2,.4*wkSm(.3,.0,Math.abs(k))*wkSm(.05,.3,t))}}),Z=(lo,la,o)=>h.pt(lo,la,o);
   // the long one from the crown, the short one from the nape: one line, one curve, a point
   F([Z(178,82,-.004),Z(180,62,.02),Z(180,45,.045),Z(180,34,.1),Z(180,30,.18),Z(180,30,.27)],.022,.013);
   if(WHI)F([Z(172,60,-.004),Z(172,46,.014),Z(172,33,.03),Z(173,22,.07),Z(173,15,.13),Z(173,12,.2)],.02,.012);
   // a small tuft leans back on the crown, so that the crest shows from the front
   for(const [q,l] of [[0,1],[-1,.74],[1,.66]]){const p=h.pt(180,87,-.014);if(WHI||!q)wkTube([p,[p[0]+q*.017,p[1]+.036*l,p[2]-.012],[p[0]+q*.036,p[1]+.058*l,p[2]-.046]],[[.017,.013],[.02,.014],[.008,.007]],m,{nu:12,nv:7,mv:3,c1:1,up:[0,.3,1],soft:h.O})}},
  neck(c,m,h,paint){const N=c.B.neck[0],H=c.hd,k=c.L.hs,b=H[1]-.12*k,lt=wkMat(c.L.light,'fur',{c2:c.L.fur,g:.5});wBone=(x,y)=>{WB[0]=1;WB[1]=2;WB[2]=wkSm(N-.02,b+.02,y)};wkTube([[0,N-.13,-.03],[0,N-.01,-.025],[0,wL(N,b,.5),-.012],[0,wL(N,b,.85),-.0],[0,b+.1,H[2]-.03]],[[.155,.145],[.118,.114],[.104,.102],[.116,.112],[.15,.15]],lt,{nu:22,nv:16,mv:4,g:(u,t,s)=>{WV[3]=0;WV[4]=.8+.2*wkSm(.1,.5,t)}})}},
 // a marshmallow skull: two soft sockets, a heart for a nose, a stitched smile
 skull:{cloth:'fur',plain:1,clay:[[[0,.036,-.015],[.232,.2,.21]],[[.08,-.045,.03],[.138,.112,.145],{k:.09,m:1}],[[0,-.12,.052],[.108,.066,.11],{k:.07}]],
  eye:zEye({x:.1,y:-.008,w:.075,h:.081,bul:-.003,bead:[.16,.27,.18,.195]}),mouth:{x:0,y:-.124,w:.078,h:.059,flat:.35},brow:null,blush:zCh(.17,-.084,.04,.025),
  paint(c,x,y,z){WV[3]=0;wkMix(5,c.dk,.18*wkSm(-.06,-.16,y))},ears(){},cells:(k,n,s)=>k==='mouth'&&/^(smile|flat|cat)$/.test(n)?[0,896,128,104]:null,
  extra(h,c){zSeam(h,c,{a:40});zPatch(h,t=>{const x=Math.sin(t),y=Math.cos(t);return[x*.02*(1-.35*y),-.068+.016*y-.009*Math.pow(Math.abs(x),1.5)*(y<0?1:0)+(y<0?.006*Math.exp(-x*x*18):0)]},[0,-.066],c.m.nose,{n:16,th:.009})}}};
ZSP.plwil=Object.assign({},ZSP.plman,{clay:[[[0,.02,-.012],[.215,.2,.2]],[[.072,-.054,.028],[.13,.122,.146],{k:.1,m:1}],[[0,-.118,.05],[.09,.072,.1],{k:.1}],[[0,-.062,.194],[.0145,.0125,.015],{k:.022}]],eye:zEye({x:.1,y:-.022,w:.066,h:.066}),brow:{x:.1,y:.052,w:.042,h:.021,tilt:0,flat:.4},blush:zCh(.15,-.088,.042,.026)});
for(const k in ZSP){const o=WSP[k]||{};WSP[k]=Object.assign({},o,{ruffs:[],crow:null,lash:null,freck:null,ud:null,nose:null,neck:null,cells:null,fr:.4,fa:.82,hd:zHD,mesh:zHead,O:[0,-.02,0],nl:undefined,headH:undefined,jaw:undefined,sd:undefined,hair:undefined,xj:undefined},ZSP[k])}
WFX.push(g=>{g.save();g.clearRect(0,896,128,104);g.translate(0,896);g.lineCap='round';g.strokeStyle='#3a2226';g.lineWidth=6;g.beginPath();g.moveTo(20,26);g.bezierCurveTo(40,54,88,54,108,26);g.stroke();g.lineWidth=5;for(const [x,y,a] of [[26,33,.5],[42,43,.28],[64,47,0],[86,43,-.28],[102,33,-.5]]){g.beginPath();g.moveTo(x+Math.sin(a)*9,y-Math.cos(a)*9);g.lineTo(x-Math.sin(a)*9,y+Math.cos(a)*9);g.stroke()}g.restore()});
// the frog smile: one long thread from cheek to cheek
WFX.push(g=>{g.save();g.clearRect(128,896,256,104);g.translate(128,896);g.lineCap=g.lineJoin='round';const P=[];for(let i=0;i<=60;i++){const t=i/60*2-1;P.push([128+t*92,66-44*Math.pow(Math.abs(t),2.2)])}g.strokeStyle='rgba(40,50,20,.2)';g.lineWidth=12;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]+2):g.moveTo(p[0],p[1]+2));g.stroke();g.strokeStyle='#3a2226';g.lineWidth=7.5;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();for(const s of [-1,1]){g.lineWidth=6.5;g.beginPath();g.moveTo(128+s*82,18);g.quadraticCurveTo(128+s*92,20,128+s*101,30);g.stroke()}g.strokeStyle='rgba(255,226,206,.2)';g.lineWidth=1.3;for(let i=2;i<60;i+=2){const p=P[i];g.beginPath();g.moveTo(p[0]-1.6,p[1]-2.4);g.lineTo(p[0]+1.6,p[1]+2.4);g.stroke()}g.restore()});
