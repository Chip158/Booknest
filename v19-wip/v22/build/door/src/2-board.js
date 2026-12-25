// ==== V22 DOOR 2 ==== THE BOARD AND THE DOOR: five hands on one piece of wood. The letters are our own pencil strokes (no font), so every friend writes differently on every phone
// one glyph: strokes of points, each point two hex digits (x 0..f, y: 4 = the line, a = small letters, f = capitals); the same point twice = a sharp corner
const DRG={M:'040f0f7878dfdfd4',O:'7f2c092574b6dabe7f',C:'dd9f4e0a165494d6',H:'0f04 cfc4 09ca',A:'046f6fc4 28a8',B:'040f 0f8fad7a0a 0a8ab78404',D:'040f 0f5fbcb75404',E:'bf0f0f0404b4 0a8a',F:'bf0f0f04 0a8a',G:'cd8f3e0a1654a4c6c9c979',I:'3f34',J:'9f965416',K:'0f04 af0909b4',L:'0f0404a4',N:'040f0fb4b4bf',P:'040f 0f8fbc8909',Q:'7f2c092574b6dabe7f 87d3',R:'040f 0f8fbc8909 69b4',S:'bd7f2e1b6ab8a55406',T:'0fcf 6f64',U:'0f074484b7bf',V:'0f6464cf',W:'0f44447b7ba4a4ef',X:'0fb4 bf04',Y:'0f6a6acf 6a64',Z:'0fbfbf0404b4',
 a:'995a18155497 9a95b4',c:'995a181554a5',e:'07988a4a08155495',g:'995a18155497 9a936011',h:'0f04 075a9994',i:'2a24 2d2e',n:'0a04 075a9994',o:'5a18155496995a',p:'0a00 085a99965406',t:'4e466495 0a9a',m:'0a04 084a6964 68aad9d4','!':'2f29 2425',',':'2513',"'":'2f2c','-':'2888','.':'2425',
 0:'5f1c09165496aa9d5f',1:'3c6f6f64',2:'0c2f9fcdb90404d4',3:'0e5fbd9a5a5ab8a55405',4:'8f0808c8 9b93',5:'cf2f2f1a6bb9b66405',6:'9f3c081554a5a95a18',7:'0fcfcf44',8:'691c6fbc690664c669',9:'bc7f1d1a69bbbca764'};
// write t at x,y (the line), h = height of a capital. o: c colour, w width, sl slant, sx how wide, wob how shaky, nib 0..1 thick down thin up, f how much of it is written (0..1). Gives back the width
function drWrite(g,t,x,y,h,o){o=o||{};let r=(o.sd||3)*7919;const R=()=>(r=(r*16807)%2147483647)/2147483647-.5,sx=(o.sx||1)*h/15,sy=h/11,st=[];let X=x;const rgb=o.c||'#4a4440';
  for(const ch0 of t){if(ch0===' '){X+=h*.34;continue}const ch=DRG[ch0]?ch0:DRG[ch0.toUpperCase()]?ch0.toUpperCase():'';if(!ch){X+=h*.3;continue}let wd=0;const a=R()*.16*(o.wob||0),dy=R()*h*.16*(o.wob||0),k=1+R()*.2*(o.wob||0),ca=Math.cos(a),sa=Math.sin(a);
    for(const s of DRG[ch].split(' ')){const P=[];for(let i=0;i<s.length;i+=2){const px=parseInt(s[i],16),py=parseInt(s[i+1],16)-4;wd=Math.max(wd,px);const u=px*sx*k,v=py*sy*k;P.push([X+u*ca+v*(o.sl||0)-v*sa,y+dy-v*ca-u*sa*.6])}st.push(P)}X+=wd*sx*k+h*.17*(o.gap||1)}
  let L=0;const Q=[];for(const P of st){const S=[];const n=P.length;if(n===2)S.push(P[0],P[1]);else{let a=P[0];S.push(a);for(let i=1;i<n-1;i++){const c=P[i],b=i===n-2?P[n-1]:[(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2];for(let j=1;j<=6;j++){const u=j/6,v=1-u;S.push([v*v*a[0]+2*u*v*c[0]+u*u*b[0],v*v*a[1]+2*u*v*c[1]+u*u*b[1]])}a=b}}Q.push(S);for(let i=1;i<S.length;i++)L+=Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1])}
  let m=L*(o.f==null?1:o.f);g.strokeStyle=rgb;g.lineCap=g.lineJoin='round';let at=null;for(const S of Q){if(m<=0)break;if(o.nib)for(let i=1;i<S.length&&m>0;i++){const dx=S[i][0]-S[i-1][0],dy=S[i][1]-S[i-1][1],l=Math.hypot(dx,dy);if(!l)continue;g.lineWidth=(o.w||4)*(1-o.nib+o.nib*1.5*Math.max(0,dy/l));g.beginPath();g.moveTo(...S[i-1]);g.lineTo(...S[i]);g.stroke();m-=l;at=S[i]}
    else{g.lineWidth=o.w||4;g.beginPath();g.moveTo(...S[0]);for(let i=1;i<S.length&&m>0;i++){g.lineTo(...S[i]);m-=Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]);at=S[i]}g.stroke()}}
  drWrite.at=at;return X-x}
// what each friend scribbled next to it. Nobody explains these either
const DRD=[(g,x,y)=>{/* a lantern */g.beginPath();g.arc(x+12,y-26,5,3.4,6);g.moveTo(x+4,y-22);g.lineTo(x+20,y-22);g.moveTo(x+6,y-22);g.lineTo(x+4,y-4);g.lineTo(x+20,y-4);g.lineTo(x+18,y-22);g.moveTo(x+12,y-9);g.quadraticCurveTo(x+7,y-13,x+12,y-19);g.quadraticCurveTo(x+16,y-13,x+12,y-9);g.stroke()},
 (g,x,y)=>{/* a paper boat */g.beginPath();g.moveTo(x-4,y-14);g.lineTo(x+4,y-3);g.lineTo(x+24,y-3);g.lineTo(x+32,y-14);g.lineTo(x+20,y-12);g.lineTo(x+14,y-27);g.lineTo(x+8,y-12);g.closePath();g.stroke()},
 (g,x,y)=>{/* a sweet pea */g.beginPath();g.moveTo(x+2,y);g.quadraticCurveTo(x+4,y-14,x+15,y-17);g.moveTo(x+5,y-9);g.quadraticCurveTo(x-8,y-8,x-6,y-15);g.quadraticCurveTo(x+2,y-16,x+5,y-9);g.moveTo(x+15,y-17);g.bezierCurveTo(x+8,y-32,x+26,y-34,x+22,y-20);g.bezierCurveTo(x+34,y-22,x+28,y-6,x+15,y-17);g.moveTo(x+16,y-18);g.quadraticCurveTo(x+21,y-20,x+22,y-20);g.stroke()},
 (g,x,y)=>{/* a bottle cap */g.beginPath();for(let i=0;i<=36;i++){const a=i/36*6.283,r=12+(i%3?1.6:-1.4);g[i?'lineTo':'moveTo'](x+14+Math.cos(a)*r,y-14+Math.sin(a)*r)}g.moveTo(x+22,y-14);g.arc(x+14,y-14,8,0,6.29);g.stroke()}];
// [what is written, the year, the height in units above or below your own mark, colour, style]
const DRM=[['Mocha','1926',-.18,'#453d4e',{sl:.34,nib:.72,w:5.4,sx:.92,sd:5}],['MOCHA','1951',.18,'#5b4a3c',{wob:1.25,w:5,sx:1.02,sd:23,sl:-.04}],['on tiptoe!','1976',.36,'#37524a',{w:3.7,sx:.86,sl:.1,sd:9}],['mocha, again','2001',-.36,'#6a4a34',{w:4.3,sx:.8,wob:.45,sl:.16,sd:31,gap:.8}],['Mocha','',0,'#232030',{w:5.2,sx:1,wob:.35,sl:.06,sd:12}]];
function drMark(g,i,f){const W=288,m=DRM[i],y=V2D.H0-(V2D.top+m[2])/V2D.bh*V2D.H0,o=Object.assign({c:m[3]},m[4]),L=m[0].length,h=L>9?27:L>5?33:42,s=drS();g.save();g.globalAlpha=i===4?.96:.84;
  const seg=(a,b)=>clamp((f-a)/(b-a),0,1),n=i===4,p=n?[0,.42,.42,.78,.78,1]:[0,1,0,1,0,1];g.strokeStyle=m[3];g.lineCap='round';g.lineWidth=n?4.6:3.8;const e=seg(p[0],p[1]);
  if(!n){g.beginPath();g.rect(0,y-60,W*Math.min(1,f*1.05),110);g.clip()}
  if(e>0){const x1=12+(W-26)*(n?e:1);g.beginPath();g.moveTo(12,y+(i*37%5)-2);g.quadraticCurveTo(12+(x1-12)*.5,y+(n?1:-3),x1,y+(i*13%4)-1);g.stroke();if(n)V2D.tip=[x1/W,1-y/V2D.H0]}
  // the year on the right, the name as big as the rest of the line allows
  const yr=n?String(s.y||new Date().getFullYear()):m[1],yh=24,yo=Object.assign({},o,{w:3.3,gap:.75,sx:.86}),yw=drWrite(g,yr,0,-99,yh,Object.assign({},yo,{f:0})),yx=W-14-yw-yh*Math.abs(o.sl||0),nw=drWrite(g,m[0],0,-99,h,Object.assign({},o,{f:0}))+h*Math.max(0,o.sl||0),fit=Math.min(1,(yx-15-14)/nw);
  const e2=n?seg(p[2],p[3]):1;if(e2>0){drWrite(g,m[0],15,y-9,h*fit,Object.assign({f:e2},o));if(n&&e2<1&&drWrite.at)V2D.tip=[drWrite.at[0]/W,1-drWrite.at[1]/V2D.H0]}
  const e3=n?seg(p[4],p[5]):1;if(e3>0){drWrite(g,yr,yx,y-9,yh,Object.assign({},yo,{f:e3}));if(n&&s.by){const b=s.by.toUpperCase().normalize('NFD').replace(/[^A-Z' .-]/g,''),q=Object.assign({},o,{f:0,w:3,sx:.86});if(b.length>1){const w=drWrite(g,b,0,-99,20,q);drWrite(g,b,W-16-w,y+27,20,Object.assign({},q,{f:e3}))}else{g.font='600 21px sans-serif';g.fillStyle=m[3];g.textAlign='right';g.textBaseline='alphabetic';g.globalAlpha*=e3;g.fillText(s.by,W-14,y+27)}}
    if(n&&e3<1&&drWrite.at)V2D.tip=[drWrite.at[0]/W,1-drWrite.at[1]/V2D.H0];if(!n){g.lineWidth=2.6;g.globalAlpha=.7;DRD[i](g,W-52,y+38)}}
  g.restore()}
// the wood under it, once; the finished marks are kept on it, only the growing one is drawn anew
function drWood(){const c=V2D.wd||(V2D.wd=document.createElement('canvas')),g=(c.width=288,c.height=V2D.H0,c.getContext('2d')),W=288,H=V2D.H0;const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'#d9c8a6');q.addColorStop(.14,'#eadfc4');q.addColorStop(.86,'#eee3c9');q.addColorStop(1,'#d8c7a4');g.fillStyle=q;g.fillRect(0,0,W,H);
  let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<230;i++){g.fillStyle=`rgba(${R()<.55?'150,118,78':'255,250,235'},${.04+R()*.1})`;g.fillRect(R()*W,R()*H,1.5+R()*2.5,30+R()*210)}
  for(const [x,y,k] of [[228,150,1],[40,905,.8],[190,1010,.6]]){g.strokeStyle='rgba(126,92,56,.4)';for(let i=0;i<4;i++){g.lineWidth=2;g.beginPath();g.ellipse(x,y,(5+i*5)*k,(9+i*9)*k,0,0,7);g.stroke()}g.fillStyle='rgba(110,78,48,.55)';g.beginPath();g.ellipse(x,y,5*k,9*k,0,0,7);g.fill()}
  // the grey of a hundred years at the bottom, the fingers at the height of small hands
  const d=g.createLinearGradient(0,H*.72,0,H);d.addColorStop(0,'rgba(90,70,56,0)');d.addColorStop(1,'rgba(90,70,56,.3)');g.fillStyle=d;g.fillRect(0,H*.7,W,H*.3)}
function drDraw(){const c=V2D.cv,g=c.getContext('2d');const full=V2D.k.map(x=>x>=1?1:0).join('');if(V2D.kf!==full){V2D.kf=full;drWood();const w=V2D.wd.getContext('2d');for(let i=0;i<5;i++)if(V2D.k[i]>=1)drMark(w,i,1)}
  g.globalAlpha=1;g.drawImage(V2D.wd,0,0);for(let i=0;i<5;i++)if(V2D.k[i]>0&&V2D.k[i]<1)drMark(g,i,V2D.k[i]);V2D.tx.needsUpdate=true}
// ---- the things on the wall. Late, in two steps (a few milliseconds each), the first time somebody comes near his house
function drParts(){const P=[],B=(c,x,y,z,sx,sy,sz,r)=>P.push({g:'b',c,p:[x,y,z],s:[sx,sy,sz],r:r||[0,0,0]}),w=.56,h0=1.12;
  // five old planks under a round top, two straps, a brass plate with a keyhole. No handle
  for(let i=0;i<5;i++){const x=-w+w*.2+i*w*.4,top=h0+Math.sqrt(Math.max(.01,w*w-Math.pow(Math.abs(x)+.07,2)))*.98;B(['#3f6c63','#47776b','#3c675f','#4a7a6d','#40705f'][i],x,top/2+.03,.02,w*.4-.012,top,.07);B('#2f544d',x+w*.2-.004,top/2,.045,.012,top-.06,.03)}
  for(const y of [.42,1.12]){B('#2c2a33',-.08,y,.065,.84,.07,.02);P.push({g:'s8',c:'#2c2a33',p:[.36,y,.07],s:[.05,.05,.02]});for(const x of [-.42,-.1,.2])P.push({g:'s8',c:'#4a4854',p:[x,y,.077],s:[.022,.022,.012]})}
  P.push({g:'cy:.075,.075,.03,16',c:'#d9ab4e',p:[.38,.78,.07],r:[1.57,0,0],s:[1,1,1.35]});P.push({g:'cy:.026,.026,.034,10',c:'#1c1720',p:[.38,.8,.072],r:[1.57,0,0]});B('#1c1720',.38,.755,.088,.018,.06,.004);
  // the frame: two posts and nine wedges, honey wood, worn at the height of small hands
  for(const s of [-1,1]){B('#9a6a3f',s*(w+.07),h0/2,.03,.13,h0,.14);B('#b88452',s*(w+.07),.66,.035,.134,.3,.142);B('#7f5531',s*(w+.07),.05,.035,.17,.1,.17)}for(let i=0;i<9;i++){const a=(i+.5)/9*Math.PI;B(i===4?'#c08a54':i%2?'#9a6a3f':'#a57447',Math.cos(a)*(w+.07),h0+Math.sin(a)*(w+.07),i===4?.045:.03,.135,.235,.14,[0,0,a])}
  B('#b98a58',0,.02,.1,1.34,.05,.34);P.push({g:'s8',c:'#8a5a34',p:[0,.048,.14],s:[.34,.006,.1]});
  // the board, its little roof, a nail and a string
  B('#c9b691',V2D.bx,V2D.bh/2,0,.56,V2D.bh,.05);B('#8a6a48',V2D.bx,V2D.bh+.03,.02,.66,.07,.12);B('#6f5236',V2D.bx,.05,.02,.6,.1,.08);P.push({g:'c',c:'#5a4636',p:[V2D.bx-.315,1.62,.05],s:[.012,.09,.012],r:[1.57,0,0]});B('#efe6d2',V2D.bx-.315,1.36,.07,.008,.5,.008);return P}
const drPencil=()=>{const P=[{g:'cy:.02,.02,.24,6',c:'#e0a03c',p:[0,0,0]},{g:'cy:.0205,.0205,.03,6',c:'#c9c4bc',p:[0,.13,0]},{g:'cy:.02,.018,.035,8',c:'#d98a86',p:[0,.162,0]},{g:'k',c:'#f0dcb8',p:[0,-.145,0],s:[.02,.05,.02],r:[3.14,0,0]},{g:'k',c:'#2e2a34',p:[0,-.163,0],s:[.008,.018,.008],r:[3.14,0,0]}];const m=new THREE.Mesh(mergeParts(P,null),CHIBI_MAT);m.castShadow=false;m.name='dr:pencil';return m};
// where on his wall: behind the light bulb (between the shelf and the blanket tent); an old house full of furniture has only the wall to the bedroom free; if one of his own things stands there, the next free piece
function drSpot(){let on=true,L=[];try{on=nestWant();L=on?nestItems().filter(e=>!e.pre&&e.placed):[]}catch(e){}if(!on)return[3.72,-3.35,-Math.PI/2];
  const hit=x=>L.some(e=>{const it=catItem(e.code);if(!it||(+it.h||0)<.2)return false;const [hw,hd]=dFp(it,e.rot);return e.lx+hw>x-1.32&&e.lx-hw<x+.72&&e.lz-hd<-5.75});for(const x of [.44,-2.55,-4.35])if(!hit(x))return[x,-6.6,0];return[.44,-6.6,0]}
function drPut(){const p=byId.home,s=drSpot(),k=s.join();if(V2D.sk===k)return;V2D.sk=k;V2D.ry=s[2]+(p.ry||0);const w=toWorld(p,s[0],s[1]);V2D.q=new THREE.Vector3(w.x,.65,w.z);if(V2D.g){V2D.g.position.set(s[0],.65,s[1]);V2D.g.rotation.y=s[2];V2D.g.updateMatrix()}}
// a point of the little stage before the door: x along the wall (to the right), z out into the room
const drW=(x,z)=>{const c=Math.cos(V2D.ry),s=Math.sin(V2D.ry);return[V2D.q.x+x*c+z*s,V2D.q.z-x*s+z*c]};
const drP=(x,y,z,d,pi,yw)=>{const w=drW(x,z);return[w[0],V2D.q.y+y,w[1],d,pi,(yw||0)+V2D.ry]};
// the line of this year is where his head was that evening, whatever he grows later
function drTop(){const k=drS().h?drS().h/100:growScale();V2D.top=.24+.5*k+.93*k}
function drBuild(){const p=byId.home,n=V2D.bn|0;V2D.bn=n+1;const t0=performance.now();if(n===0){drTop();V2D.bh=Math.max(2.34,+(V2D.top+.56).toFixed(2));V2D.H0=Math.round(V2D.bh*466);V2D.G0=new THREE.Group();V2D.G0.name='drdoor';const m=new THREE.Mesh(mergeParts(drParts(),null),CHIBI_MAT);m.receiveShadow=true;m.castShadow=false;V2D.G0.add(m);V2D.door=m;V2D.pen=drPencil();V2D.G0.add(V2D.pen)}
  else if(n===1){const G0=V2D.G0;V2D.cv=document.createElement('canvas');V2D.cv.width=288;V2D.cv.height=V2D.H0;V2D.tx=new THREE.CanvasTexture(V2D.cv);V2D.tx.anisotropy=4;const y=drS().y>0?1:0;V2D.k=[y,y,y,y,y];drDraw();const bd=new THREE.Mesh(new THREE.PlaneGeometry(.54,V2D.bh-.02),new THREE.MeshBasicMaterial({map:V2D.tx,color:'#ddcfb9'})/* its own even light: in a room full of lamps the pencil would drown */);bd.position.set(V2D.bx,V2D.bh/2,.028);G0.add(bd);V2D.bd=bd;
   // the light under the door and in the keyhole: one thing
   const a=new THREE.PlaneGeometry(1.06,.055).toNonIndexed(),b=new THREE.CircleGeometry(.03,10).toNonIndexed();a.translate(0,.075,.058);b.translate(.38,.8,.095);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a.attributes.position.array,...b.attributes.position.array],3));const lm=V2D.lm=new THREE.MeshBasicMaterial({color:'#ffd27e',transparent:true,opacity:0});G0.add(new THREE.Mesh(g,lm));
   V2D.gl=glow('#ffc070',2.4,0,false);V2D.gl.position.set(0,.12,.35);G0.add(V2D.gl);V2D.g2=glow('#ffe0a0',.5,0,false);V2D.g2.position.set(.38,.8,.16);G0.add(V2D.g2);
   drPut();V2D.g=G0;V2D.sk='';drPut();drPenHome();p.obj.add(G0);try{HMN.radio=[1.2,.65,-4.4];nestVis()}catch(e){}}
  V2D.ms=Math.max(V2D.ms||0,performance.now()-t0)}
function drPenHome(){const m=V2D.pen;if(!m)return;if(m.parent!==V2D.G0)V2D.G0.add(m);m.position.set(V2D.bx-.315,1.0,.075);m.rotation.set(0,0,.03);m.scale.setScalar(1);m.visible=true}
// REPAIR (an old bug of the house): two pieces of the roof were taken for furniture 14 wide and 6 deep, so nobody but Mocha could walk into the back half of his living room
// and in a house full of the old furniture a pouf stood in the only gap round the sofa: he may step over it
const drPf=a=>a[0]>1.2&&a[2]<2.5&&a[1]>.5&&a[3]<1.8;
const drBig=a=>a[2]-a[0]>9&&a[3]-a[1]>2&&a[1]<=-6.9;
{const f=nestSol;nestSol=function(p){const r=f.apply(this,arguments);try{if(p&&p.id==='home'){if(B32.sol0&&B32.sol0.sol.some(drBig))B32.sol0.sol=B32.sol0.sol.filter(a=>!drBig(a));if(p.sol&&p.sol.some(drBig)){p.sol=p.sol.filter(a=>!drBig(a));V2D.rg=1}if(!nestWant()&&p.solB&&p.solB.some(drPf)){p.solB=p.solB.filter(a=>!drPf(a));V2D.rg=1}if(V2D.rg){V2D.rg=0;regrid(p);navDirty()}}}catch(e){drErr(e,'sol')}return r}}
// the wall in front of it stays free when he furnishes
{const f=nestRoomDef;nestRoomDef=function(ri){const R=f.apply(this,arguments);try{if(ri===0&&V2D.q&&V2D.ry===(byId.home.ry||0)){const s=drSpot();R.blk.push([s[0]-1.3,-6.8,s[0]+.72,-5.2])}}catch(e){}return R}}
