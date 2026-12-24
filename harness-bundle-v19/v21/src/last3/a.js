// Town Hall's outside, the Old Pioneer Cemetery, Lantern Square's lanterns. What stands still goes into the town's batches (0 draws)
const L3={on:'square:door',WIN:!!SEASON.snowy,S:SEASON_KEY,ms:0,gl:0,pl:0,
 glow:(x,y,z,c,s,a)=>L3.gl>=34?-1:(L3.gl++,glowPt(x,y,z,c,s,a,1,'last3')),pool:(x,z,r,k)=>L3.pl>=5?-1:(L3.pl++,poolAdd(x,z,r,'#ffb35a',k)),
 // the three names: one picture in a free corner of the sign sheet
 names:['TOWN HALL','LANTERN SQUARE','OLD PIONEER CEMETERY'],nw:[],
 sheet:()=>L3.uv||(L3.uv=SGN.cell('gum','l3names',720,110,(g,w,h)=>{g.clearRect(0,0,w,h);g.textBaseline='alphabetic';g.font="700 40px Georgia,'Times New Roman',serif";L3.names.forEach((t,i)=>{const y=i*35+30,G=g.createLinearGradient(0,y-28,0,y+2);[['#FFF3C4',0],['#F2C968',.4],['#C08A38',.75],['#F0CB78',1]].forEach(q=>G.addColorStop(q[1],q[0]));g.fillStyle=G;let x=3;for(const c of t){g.fillText(c,x,y);x+=g.measureText(c).width+2}L3.nw[i]=x+2})})),
 sign(i,x,y,z,w,o){const u=L3.sheet(),kx=(u[2]-u[0])/717,ky=(u[3]-u[1])/107,W=L3.nw[i],h=w*35/W,q=[u[0],u[3]-(i*35+34)*ky,u[0]+(W-1)*kx,u[3]-(i*35-.5)*ky],l={slot:o.slot};K.panel(x,y,z,o.pw,o.ph,K.col(o.bg),{d:o.d||.12,fr:o.fr});const zz=z+(o.d||.12)*.7+.02;K.card(q,x+h*.035,y-h*.05,zz,w,h,Object.assign({c:'#241610'},l));K.card(q,x,y,zz+.03,w,h,l)},
 // a window nobody looks through: lit glass, curtains, bars, a proud frame (90 to 150 triangles)
 win(x,y,w,h,z,c,slot,o){o=o||{};const D=K.dim,F=K.face,x0=x-w/2,x1=x+w/2,ys=o.arch?y+h-w/2:y+h,PI=Math.PI,cu=K.col(o.cur||'#D9C39A'),bar=(X,Y,a,b)=>F('vc',c,[[X-a/2,Y-b/2,z+.05],[X+a/2,Y-b/2,z+.05],[X+a/2,Y+b/2,z+.05],[X-a/2,Y+b/2,z+.05]]),A=o.arch?K.arc(x,ys,w/2,0,PI,8):0;
  K.glow(slot,1.25,()=>{const a=K.col('#4B4A4E'),b=K.col('#7C7470');F('vc',[a,a,b,b],[[x0,y,z+.012],[x1,y,z+.012],[x1,ys,z+.012],[x0,ys,z+.012]]);if(A)F('vc',b,A.map(q=>[q[0],q[1],z+.012]));for(const s of [-1,1]){const e=x+s*w/2,P=[[e,y,z+.02],[e-s*w*.13,y,z+.02],[e-s*w*.2,y+h*.4,z+.02],[e-s*w*.36,ys,z+.02],[e,ys,z+.02]];F('vc',[D(cu,.8),D(cu,.72),D(cu,.8),cu,D(cu,1.05)],s<0?P:P.reverse())}});
  bar(x,(y+ys)/2,.05,ys-y);bar(x,y+(ys-y)*.55,w,.06);if(A)for(const a of [PI*.25,PI*.5,PI*.75]){const u=[Math.cos(a),Math.sin(a)],n=[-u[1]*.022,u[0]*.022],r=w/2;F('vc',c,[[x+n[0]*-1,ys-n[1],z+.05],[x+u[0]*r-n[0],ys+u[1]*r-n[1],z+.05],[x+u[0]*r+n[0],ys+u[1]*r+n[1],z+.05],[x+n[0],ys+n[1],z+.05]])}else;if(A)bar(x,ys,w,.07);
  K.glas([[x0,y,z+.06],[x1,y,z+.06],[x1,ys,z+.06],[x0,ys,z+.06]]);for(const s of [-1,1])K.box(c,x+s*(w/2+.05),(y+ys)/2,z+.08,.16,ys-y+.04,.16,{no:'bud',e:.02,j:0});K.box(c,x,y-.06,z+.12,w+.42,.13,.26,{no:'b',e:.02,j:0});
  if(A){const Q=(r,k)=>K.arc(x,ys,r,0,PI,8).map(q=>[q[0],q[1],k]),a=Q(w/2-.03,z+.16),b=Q(w/2+.2,z+.16),e=Q(w/2+.2,z),g=Q(w/2-.03,z);for(let i=0;i<8;i++){F('vc',D(c,i%2?1:.95),[a[i],b[i],b[i+1],a[i+1]]);F('vc',D(c,.9),[b[i],e[i],e[i+1],b[i+1]]);F('vc',D(c,.6),[g[i],a[i],a[i+1],g[i+1]])}K.box(c,x,y+h+.1,z+.11,.26,.42,.24,{no:'b',e:.025,j:0})}
  else{K.box(c,x,y+h+.12,z+.1,w+.44,.24,.2,{no:'b',e:.025,j:0});if(o.key)K.box(D(c,1.03),x,y+h+.15,z+.13,.2,.32,.22,{no:'b',e:.02,j:0})}},

 geo(g,c,x,y,z,sx,sy,sz,ry){const P=[],N=[],C=[],a=g.attributes,q=K.col(c),n=a.position.count,I=Array.from(g.index.array);for(let i=0;i<n;i++){P.push(a.position.getX(i)*sx,a.position.getY(i)*sy,a.position.getZ(i)*sz);const l=[a.normal.getX(i)/sx,a.normal.getY(i)/sy,a.normal.getZ(i)/sz],m=Math.hypot(...l)||1,k=a.ao?a.ao.getX(i):1;N.push(l[0]/m,l[1]/m,l[2]/m);C.push(q[0]*k,q[1]*k,q[2]*k)}K.sub(x,y,z,ry||0,0,0,()=>K.put('vc',P,N,C,null,I,null))},
 // a ring lying flat on a wall: the frame of a clock
 rim(c,x,y,z,r,w,d,ry,n=20){K.lathe(c,x,y,z,[[r+w,0],[r+w*.4,d],[r-w*.3,d],[r-w,0]],n,{rx:Math.PI/2,ry:ry||0})}};
// the town's string bulb with 25 triangles instead of 40 (up to 500 in every view)
v21BulbG=()=>{const r=.125,g=new THREE.LatheGeometry([[0,-r],[r*.90,-r*.42],[r*.80,r*.50],[r*.34,r*1.36]].map(q=>new THREE.Vector2(q[0],q[1])),5),n=g.attributes.normal,I=g.index.array,J=[];for(let i=0;i<n.count;i+=4)n.setXYZ(i,0,-1,0);for(let i=0;i<I.length;i+=3)if((I[i]%4===0)+(I[i+1]%4===0)+(I[i+2]%4===0)<2)J.push(I[i],I[i+1],I[i+2]);g.setIndex(J);return g};
{const PI=Math.PI,WIN=L3.WIN,SN='#ECEAF3',col=K.col,J=K.jit;
// the lamps, names and door light of Town Hall and the gate: a slot of their own, so a power cut darkens them
{const s=WLT.S[wltSlot(L3.on)];s.thr=.46;s.ease=5;WLT.force[L3.on]=1}
// ---- Town Hall
L3.hall=(p,grp)=>{const BR='#BD6A4E',ST='#B5A894',TR='#E9DEC6',CU='#5F9C8B',RF='#55606E',IR='#2B4A40',D=p.d/2,W=p.w/2+.12,B=D+.12,U='townhall:up',M='townhall:main',wall=K.wall,box=K.box,bay=[-6.75,-4.55,4.55,6.75];

 for(const s of [-1,1])wall(s<0?-W-.1:3.3,s<0?-3.3:W+.1,0,1.04,D+.12,0,3,ST,null,{foot:.25});
 for(const [a,z,x0,x1] of [[PI/2,W+.1,-D-.12,B+.1],[-PI/2,W+.1,-B-.1,D+.12],[PI,B+.1,-W-.1,W+.1]]){wall(x0,x1,0,1.04,z,a,3,ST,null,{foot:.25});K.sub(0,0,0,a,0,0,()=>K.beam(J(ST,.03),x0,x1,1.09,z-.06,.12,.26,{no:'bd',e:.03}))}
 for(const s of [-1,1])K.beam(ST,s<0?-W-.1:3.25,s<0?-3.25:W+.1,1.09,D+.06,.12,.26,{no:'bd',e:.03});
 // walls and windows, lit in the evening and on council nights
 for(const [a,z,x0,x1] of [[PI/2,W,-D,B],[-PI/2,W,-B,D],[PI,B,-W,W]])wall(x0,x1,1.04,9,z,a,1,BR,null,{top:1});wall(-W,W,1.04,9,D,0,1,BR,[[-1.32,1.32,1.07,5.19]],{top:1});
 for(const x of bay){L3.win(x,1.95,1.36,3.1,D,TR,M,{arch:1,cur:'#D8B078'});L3.win(x,6.72,1.1,1.62,D,TR,U,{key:1})}for(const x of [-2.1,2.1])L3.win(x,6.72,.95,1.62,D,TR,U);L3.win(0,6.72,1.5,1.62,D,TR,U,{cur:'#D8B078',key:1});
 for(const a of [PI/2,-PI/2])K.sub(0,0,0,a,0,0,()=>{for(const x of [-2.2,2.3]){L3.win(x,2.1,1.2,2.5,W,TR,M,{cur:'#D8B078',key:1});L3.win(x,6.72,1.1,1.62,W,TR,U)}});K.sub(0,0,0,PI,0,0,()=>{for(const x of [-5.4,0,5.4])L3.win(x,6.72,1.1,1.62,B,TR,U);for(const x of [-2.7,2.7])L3.win(x,2.3,1.1,2.1,B,TR,M)});

 const pil=(x,z,w,ry)=>K.sub(0,0,0,ry||0,0,0,()=>{box(J(TR,.02),x,4.95,z+.07,w,7.3,.15,{no:'bud',e:.03,j:0});box(TR,x,1.42,z+.1,w+.14,.55,.22,{no:'bd',e:.03,j:0});box(TR,x,8.42,z+.11,w+.16,.24,.24,{no:'b',e:.03,j:0})});
 for(const x of [-7.86,-5.65,5.65,7.86])pil(x,D,.44);for(const s of [-1,1])for(const z of [D-.2,-B+.2])box(TR,s*(W-.13),4.95,z,.5,7.3,.6,{no:'d',e:.03,j:0});
 const belt=(a,z,x0,x1)=>K.sub(0,0,0,a,0,0,()=>K.beam(TR,x0,x1,6.18,z+.06,.2,.16,{no:'b',e:.025}));belt(0,D,-W,-3.3);belt(0,D,3.3,W);belt(PI/2,W,-D,B);belt(-PI/2,W,-B,D);
 for(let i=0;i<19;i++)box(J(TR,.03),-W+.35+i*(W*2-.7)/18,8.78,D+.17,.24,.17,.13,{no:'bu',e:0,j:0});const eave=[[8.6,0],[8.66,.1],[8.9,.12],[8.92,.24],[9.02,.34],[9.12,.34],[9.15,0]];for(const [a,z,x0,x1] of [[0,D,-W-.1,W+.1],[PI/2,W,-D-.3,B],[-PI/2,W,-B,D+.3],[PI,B,-W-.1,W+.1]])K.sub(0,0,0,a,0,0,()=>K.sweep(TR,x0,x1,eave.map(([y,q])=>[y,z+q])));
 {const w=W+.4,f=D+.42,b=-B-.36,y=9.16,t=11.1,e=3.6,zc=-.05,q=[[-w,y,f],[w,y,f],[w,y,b],[-w,y,b]],r=[[-e,t,zc],[e,t,zc]],S=(A,B1,C,E)=>K.slope(4,RF,A,B1,C,E,{sag:0});S(q[0],q[1],r[1],r[0]);S(q[2],q[3],r[0],r[1]);S(q[1],q[2],r[1],r[1]);S(q[3],q[0],r[0],r[0]);K.beam(K.dim(RF,1.15),-e-.1,e+.1,t+.02,zc,.1,.2,{no:'d',e:.03})}

 box(J(ST,.04),0,.985,D+.96,6.7,.23,1.92,{no:'bd',e:.03});box(J(ST,.05),0,.75,D+1.05,6.7,.3,1.1,{no:'bd',e:.03});for(const [w,y,z] of [[7.1,.45,1.9],[7.6,.15,2.75]])for(const s of [-1,1])box(J(ST,.05),s*w/4,y,D+z,w/2-.01,.3,1.1,{no:'bd',e:.035});
 for(const s of [-1,1]){K.lathe(TR,s*2.3,1.1,D+1.45,[[.5,0],[.5,.2],[.4,.42],[.4,1.6],[.34,4.2],[.42,4.3],[.5,4.52],[.5,4.7]],10);

  box(J(ST,.04),s*3.62,.68,D+1.3,.56,1.36,2.6,{no:'bd',e:.05});K.sub(s*3.62,1.36,D+2.2,0,0,0,()=>{K.lathe(IR,0,0,0,[[.2,0],[.2,.08],[.08,.2],[.055,1.15],[.13,1.22],[.13,1.27],[0,1.28]],7);K.glow(L3.on,1.8,()=>K.sph('#FFF0CC',0,1.5,0,.24,{n:8,m:5}))});
  const q=toWorld(p,s*3.62,D+2.2);L3.glow(q.x,2.86,q.z,'#ffd08a',3.2,.6);if(WIN)box(SN,s*3.62,1.39,D+1.0,.6,.1,1.4,{no:'d',e:.04})}
 {const q=toWorld(p,0,D+2.6);L3.pool(q.x,q.z,3.6,1)}
 const zp=D+2.02;K.lit(L3.on,0,3.6,D+1.2,3,.55,()=>K.face('vc',K.dim(TR,.86),[[-2.9,5.79,D],[2.9,5.79,D],[2.9,5.79,zp],[-2.9,5.79,zp]]));
 box(TR,0,6.14,D+1.03,5.9,.7,2.02,{no:'bd',e:.02,j:0});K.sweep(TR,-3,3,[[6.36,zp],[6.4,zp+.1],[6.52,zp+.16],[6.56,zp+.16],[6.58,zp-.3]]);for(const s of [-1,1])K.sub(0,0,0,s*PI/2,0,0,()=>K.sweep(TR,s>0?-zp:D,s>0?-D:zp,[[6.36,2.95],[6.4,3.05],[6.52,3.11],[6.56,3.11],[6.58,2.7]]));
 K.job='last3';L3.sign(0,0,6.05,zp-.02,3.5,{pw:4.5,ph:.66,bg:'#2B4A40',fr:'#C9A24A',slot:L3.on});

 K.beam(TR,-2.9,2.9,7.16,zp-.14,.1,.2,{e:.025});for(let i=0;i<=12;i++)box(TR,-2.8+i*.4667,6.85,zp-.14,i%6?.1:.2,.6,i%6?.1:.2,{no:'ud',e:.02,j:0});for(const s of [-1,1]){K.sub(0,0,0,s*PI/2,0,0,()=>K.beam(TR,s>0?-zp+.1:D,s>0?-D:zp-.1,7.16,2.8,.1,.2,{e:.025}));for(let i=0;i<3;i++)box(TR,s*2.8,6.85,D+.3+i*.5,.09,.6,.09,{no:'ud',e:.02,j:0})}
 K.door(0,2.6,4.1,{z:D,y:1.07,c:'#5A3226',tr:.28,slot:L3.on,tile:0,jw:.26});K.lantern(0,5.36,D+1.1,{s:1.35,slot:L3.on});
 // the tower: clock on three sides, bell room, copper dome, a ghost for the wind
 K.sub(0,0,1.95,0,0,0,()=>{const h=1.85,cy=11.55;for(const a of [0,PI/2,-PI/2,PI]){wall(-h,h,9,13,h,a,'brick',BR);K.sub(0,0,0,a,0,0,()=>{for(const s of [-1,1])box(TR,s*(h-.16),11,h+.04,.4,4,.12,{no:'bud',e:.03,j:0});K.beam(TR,-h-.1,h+.1,13.06,h,.2,.36,{no:'b',e:.03});K.beam(TR,-h-.2,h+.2,13.22,h+.04,.14,.5,{no:'b',e:.03})});
   if(a!==PI)K.sub(0,0,0,a,0,0,()=>{L3.rim('#C9A24A',0,cy,h,1.34,.2,.15,0,16);box(TR,0,cy+1.52,h+.1,.3,.34,.2,{no:'b',e:.03})})}
  K.face('vc',K.dim(ST,.9),[[-h,13.28,h],[h,13.28,h],[h,13.28,-h],[-h,13.28,-h]]);for(const a of [0,PI/2,PI,-PI/2])K.sub(0,0,0,a,0,0,()=>{for(const s of [-1,1])K.plate(s<0?K.dim(TR,.8):TR,s*.88,13.25,1.55,[[-.88,0],[-.55,0],[-.55,.95],...K.arc(0,.95,.55,PI,0,6).slice(1),[.55,0],[.88,0],[.88,1.9],[-.88,1.9]],.26,{e:.02});K.beam(TR,-1.86,1.86,15.1,1.6,.16,.4,{e:.03,no:'d'})});
  K.lathe('#B98A3E',.25,14,.1,[[.52,0],[.46,.08],[.34,.4],[.26,.62],[0,.7]],9);K.tube('#3A2E28',[[.25,14.7,.1],[.25,15,.1]],.03,4);// the bell
  K.lathe('#6B4E34',-.75,13.3,.95,[[.36,0],[.5,.24],[.46,.26],[.3,.06],[0,.04]],9);for(let i=0;i<4;i++){const a=i*1.6;K.tube(J('#7A5A3C',.2),[[-.75+Math.cos(a)*.5,13.42,.95+Math.sin(a)*.5],[-.75+Math.cos(a+1.2)*.52,13.58,.95+Math.sin(a+1.2)*.52]],.022,3)}K.sph('#E9C24A',-.62,13.42,1.0,.07,{n:6,m:4});// Jot's nest, with a shiny button
  K.lathe(CU,0,0,0,[[2.0,15.16],[1.98,15.26],[1.72,15.34],[1.62,15.75],[1.3,16.3],[.8,16.75],[.34,17],[.3,17.2],[.36,17.28],[.1,17.4],[0,17.42]],8,{ry:PI/8});
  K.tube('#C9A24A',[[0,17.3,0],[0,18.4,0]],.035,5);K.beam('#C9A24A',-.5,.5,17.72,0,.04,.04,{e:0});K.plate('#C9A24A',.02,18.42,0,K.SHAPE.ghost.map(([a,b])=>[a*.42,b*.42]),.05,{e:.01})});
 // the flag pole stands where it stood
 {const fx=5.65,fz=D+1.2;K.lathe('#DAD5C8',fx,0,fz,[[.2,0],[.2,.14],[.09,.2],[.07,10.3],[0,10.32]],7);K.sph('#C9A24A',fx,10.42,fz,.14,{n:7,m:5});const q=toWorld(p,fx,fz);V21.circ.push([q.x,q.z,.2,'last3'])}

 for(const s of [-1,1]){box('#6B4630',s*4.55,.34,D+.72,.7,.68,.7,{no:'d',e:.03});K.sph(L3.S==='fall'?'#7E7A3E':'#4F7A50',s*4.55,1.12,D+.72,.52,{n:9,m:6});if(WIN)K.sph(SN,s*4.55,1.4,D+.72,.4,{n:9,m:4,sy:.6});const q=toWorld(p,s*4.55,D+.72);V21.circ.push([q.x,q.z,.42,'last3'])}
 // one clock face for three sides
 TCLK.c=document.createElement('canvas');TCLK.c.width=TCLK.c.height=128;TCLK.tex=new THREE.CanvasTexture(TCLK.c);TCLK.tex.anisotropy=4;{const P=[],N=[],T=[],I=[],n=28,r=1.17;for(const a of [0,PI/2,-PI/2]){const b=P.length/3,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<=n;i++){const q=i/n*2*PI,x=i<n?Math.cos(q)*r:0,y=i<n?Math.sin(q)*r:0,z=1.92;P.push(x*c+z*s,11.55+y,1.95-x*s+z*c);N.push(s,0,c);T.push(.5+x/r/2,.5+y/r/2);if(i<n)I.push(b+n,b+i,b+(i+1)%n)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:TCLK.tex}));m.name='hallClock';grp.add(m);p.clock=m;drawClock()}
 // seen from above, the balcony fades while somebody stands under it
 {const q=toWorld(p,0,D+1.03),c=Math.cos(p.ry),n=Math.sin(p.ry);V21.peel.push({id:'hallporch',x:q.x,z:q.z,ry:p.ry,hw:3.25,hd:1.35,y0:5.55,y1:7.35,op:.12,want:(x,y,z)=>{const a=x-q.x,b=z-q.z;return camera.position.y>5.2&&Math.abs(a*c-b*n)<3.1&&Math.abs(a*n+b*c)<1.5}})}
 // nobody walks through the stair's cheeks
 for(const s of [-1,1]){const w=[[s*3.34,D],[s*3.34,D+2.6],[s*3.9,D+2.6],[s*3.9,D]].map(([a,b])=>toWorld(p,a,b));for(let i=0;i<3;i++)V21.seg.push([w[i].x,w[i].z,w[i+1].x,w[i+1].z])}};
drawClock=()=>{if(!TCLK.c)return;const g=TCLK.c.getContext('2d'),d=new Date(),h=d.getHours()%12,mi=d.getMinutes(),T=2*PI;g.setTransform(2,0,0,2,0,0);g.fillStyle='#F9F0DA';g.fillRect(0,0,64,64);g.strokeStyle='#8A6A34';g.lineWidth=1;g.beginPath();g.arc(32,32,18,0,7);g.stroke();
 g.fillStyle=g.strokeStyle='#2E2A28';g.textAlign='center';g.textBaseline='middle';g.font="700 9px Georgia,serif";['XII','III','VI','IX'].forEach((t,i)=>{const a=i*PI/2;g.fillText(t,32+Math.sin(a)*24,32.5-Math.cos(a)*24)});for(let i=0;i<12;i++)if(i%3){const a=i/12*T;g.lineWidth=2.4;g.beginPath();g.moveTo(32+Math.sin(a)*22,32-Math.cos(a)*22);g.lineTo(32+Math.sin(a)*27,32-Math.cos(a)*27);g.stroke()}
 g.lineCap='round';for(const [a,l,w] of [[(h+mi/60)/12*T,14,4],[mi/60*T,22,2.4]]){g.lineWidth=w;g.beginPath();g.moveTo(32-Math.sin(a)*4,32+Math.cos(a)*4);g.lineTo(32+Math.sin(a)*l,32-Math.cos(a)*l);g.stroke()}g.fillStyle='#B08A3A';g.beginPath();g.arc(32,32,2.6,0,7);g.fill();TCLK.tex.needsUpdate=true;TCLK.m=Math.floor(Date.now()/60000)};
V21.build.townhall=(p,grp)=>{const t=performance.now();K.job='last3';K.at(p).seed(1889);L3.hall(p,grp);b38HallShell(p,grp);L3.ms+=performance.now()-t};
// ---- Lantern Square: lanterns on wires, a colour set per season, lit wire by wire at dusk
L3.pal={winter:['#F0A24E','#E0483A','#F4DCAC','#DE7F38','#F0A24E','#4F9474'],spring:['#F2A0B4','#F6E2B4','#9CC98A','#F2C35E','#E888A0'],summer:['#F6C445','#F08A4B','#5FB8B0','#F6E2B4','#E86E5A'],fall:['#F09A32','#F6C860','#C8553A','#8E5A8E','#F2B25E']}[SEASON_KEY]||['#F2B25E','#F6E2B4'];
L3.shapes=[[[[.1,-.27],[.28,-.1],[.28,.1],[.1,.27]],7],[[[.17,-.3],[.2,.25],[.14,.3]],6],[[[.06,-.32],[.28,.02],[.1,.27]],6],[[[.13,-.25],[.2,.2],[.15,.24]],4],[[[.05,-.3],[.25,-.05],[.13,.12],[.07,.3]],6]];
L3.lamp=(k,x,y,z,c,slot,s=1)=>{const [P,n]=L3.shapes[k%5],T=P[P.length-1],Q=P[0],ir='#3A2E28',a=K.rr(0,6);K.push(x,y-.42*s,z,a);K.M.scale(new THREE.Vector3(s,s,s));K.glow(slot,1.05,()=>K.lathe(c,0,0,0,P,n));K.lathe(ir,0,T[1],0,[[T[0]+.05,-.02],[0,.1]],n>5?5:4);K.lathe(ir,0,Q[1],0,[[0,-.07],[Q[0]+.03,0]],n>5?5:4);if(k%5===0||k%5===4)K.face('vc',K.dim(c,.8),[[-.03,Q[1]-.3,0],[.03,Q[1]-.3,0],[.02,Q[1],0],[-.02,Q[1],0]]);K.pop()};
// wires [from, to, own sag]. The first two carry the winter garland and hang as it does. None crosses the front of Town Hall: its lanterns stood on the name
L3.halo=[];L3.wires=[...POLBU.map(([a,b])=>[[a[0],a[1]-.27,a[2]],[b[0],b[1]-.27,b[2]],Math.min(.6,Math.hypot(b[0]-a[0],b[2]-a[2])*.05)]),[[-22.5,5.8,25.2],[-25,5.8,41],.15],[[-37.5,5.8,25.2],[-42.86,6.4,29.3]],[[-33,5.8,41.2],[-42.86,6.4,36.7]],[[-22.5,5.8,25.2],[-18.15,6.6,31.8]],[[-25,5.8,41],[-20.4,6.6,42.35]]];
POLSW.length=0;// no old bulbs there
L3.lanterns=()=>{K.at(null).seed(77);let k=0;L3.wires.forEach(([a,b,g],i)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),sag=g||Math.min(.45,L*.035),sl='square:l'+i,s=WLT.S[wltSlot(sl)],n=Math.max(2,Math.round(L/2.2));s.thr=.47-.022*i;s.ease=5;WLT.force[sl]=1;
  const m=Math.max(4,Math.round(L/1.8));K.tube('#2A2626',Array.from({length:m+1},(_,j)=>dSpan(a,b,j/m,sag)),.014,3);
  for(let j=0;j<n;j++){const q=dSpan(a,b,(j+.5)/n,sag);k++;if(WIN&&Math.hypot(q[0]+23.6,q[2]-38.9)<2.7)continue;const c=L3.pal[k%L3.pal.length];L3.lamp(k*3+i,q[0],q[1],q[2],J(c,.05),sl,K.rr(.95,1.2));L3.halo.push([L3.glow(q[0],q[1]-.45,q[2],new THREE.Color(c).lerp(new THREE.Color('#FFC46B'),.45),2.7,.5),i])}})};
L3.bench=(par,x,z,ry)=>K.sub(x,0,z,ry,0,0,()=>{for(let i=0;i<3;i++)K.beam(J('#9A6440',.1),-1.1,1.1,.59,.2-i*.19,.06,.17,{no:'d',e:.018});for(let i=0;i<2;i++)K.box(J('#9A6440',.1),0,.82+i*.2,-.3-i*.05,2.2,.17,.05,{e:.015,rx:-.2,no:'d'});for(const s of [-.92,.92])K.tube('#2F4A40',[[s,0,.26],[s,.55,.2],[s,.55,-.24],[s,1.12,-.42]],.045,3),K.tube('#2F4A40',[[s,.5,-.2],[s,0,-.34]],.045,3)});
V21.build.square=(p,grp)=>{const t0=performance.now(),st='#B8B0A4',st2='#8F897F',G='#2F4A44';K.job='last3';autSquare(p,grp);SQUARE.bench=L3.bench;K.at(null).seed(303);
 // the fountain: same sizes (snow, ice, wreath and heron sit on them), a turned rim and stem
 K.lathe(st,-30,0,33,[[3.5,0],[3.5,.1],[3.36,.16],[3.36,.5],[3.52,.58],[3.52,.72],[3.44,.75],[3.02,.75],[3.0,.55]],24);K.lathe('#5A9DB8',-30,0,33,[[3.02,.69],[0,.7]],24);K.lathe(st,-30,0,33,[[.72,.68],[.64,.86],[.4,1.02],[.33,1.45],[.48,2.0],[.54,2.3],[1.05,2.6],[1.6,2.9],[1.6,3.02],[1.42,3.02]],11);K.lathe('#7FC0E0',-30,0,33,[[1.43,2.99],[0,3.0]],14);K.lathe(st2,-30,0,33,[[.3,2.98],[.2,3.1],[.18,3.7],[.3,3.95],[.2,4.2],[0,4.26]],8);
 for(const a of [.5,1.55,2.6,3.65,4.7,5.75])L3.bench(null,-30+Math.sin(a)*6.4,33+Math.cos(a)*6.4,a+PI);
 for(const [x,z] of [[-39.6,25.4],[-29.5,41],[-20.4,25.4],[-20.4,40.6]]){K.box(J(st2,.05),x,.32,z,1.54,.64,1.54,{no:'d',e:.05});K.box(st,x,.67,z,1.66,.12,1.66,{no:'d',e:.03});K.face('vc','#5A4632',[[x-.68,.735,z+.68],[x+.68,.735,z+.68],[x+.68,.735,z-.68],[x-.68,.735,z-.68]]);L3.geo(leafTierG(8,2),SEASON_KEY==='fall'?AUT.shrub:'#5AA65A',x,.74,z-.28,.6,.62,.5)}

 for(const s of [-1.8,1.8])K.box('#6A4A32',-30+s,1.6,25.5,.2,3.2,.2,{no:'d',e:.03});K.box('#6A4A32',-30,1.95,25.5,3.9,2.72,.14,{e:.03});for(const s of [-1,1])K.slope(4,'#5B4E76',s>0?[-32.2,3.2,26.05]:[-27.8,3.2,24.95],s>0?[-27.8,3.2,26.05]:[-32.2,3.2,24.95],s>0?[-27.8,3.62,25.5]:[-32.2,3.62,25.5],s>0?[-32.2,3.62,25.5]:[-27.8,3.62,25.5],{sag:0});K.beam('#E9DDC4',-32.2,-27.8,3.17,26.05,.12,.05,{no:'b',e:.01});
 {const c=document.createElement('canvas');c.width=256;c.height=192;const tex=new THREE.CanvasTexture(c),face=new THREE.Mesh(new THREE.PlaneGeometry(3.5,2.62),lam('#ffffff',{map:tex}));face.position.set(-30-p.x,1.95,25.58-p.z);grp.add(face);SQUARE.board={c,tex,face,draw:boardDraw};boardDraw()}
 // the gate to the square
 K.sub(-14.5,0,27,PI/2,0,0,()=>{for(const s of [-1,1]){K.box(J(st,.04),s*2.7,.5,0,.84,1,.84,{no:'d',e:.05});K.box(G,s*2.7,2.9,0,.42,3.9,.42,{no:'d',e:.05});K.box(G,s*2.7,4.9,0,.66,.2,.66,{e:.04});K.tube(G,[[s*2.5,3.7,0],[s*2.1,4.3,0],[s*1.5,4.55,0]],.05,5);K.sph('#C9A24A',s*2.7,5.16,0,.2,{n:8,m:5});V21.circ.push([-14.5,27-s*2.7,.5,'last3'])}
  for(const [r,k] of [[2.7,.09],[2.38,.05]])K.tube(G,K.arc(0,5.0,r,0,PI,14,.62).map(q=>[q[0],q[1],0]),k,4);for(let i=1;i<8;i++){const a=i/8*PI,c=Math.cos(a),s=Math.sin(a)*.62;K.tube(G,[[c*2.38,5+s*2.38,0],[c*2.7,5+s*2.7,0]],.03,4)}
  K.box(G,0,5.02,0,5.1,.12,.2,{e:.02,j:0});for(const a of [0,PI])K.sub(0,0,0,a,0,0,()=>L3.sign(1,0,5.43,0,4.0,{pw:4.6,ph:.7,bg:'#27463C',fr:'#C9A24A',d:.1,slot:L3.on}));
  for(const s of [-1,1]){K.tube('#3A2E28',[[s*1.5,4.98,0],[s*1.5,4.8,0]],.025,4);L3.lamp(s<0?1:0,s*1.5,4.86,0,s<0?L3.pal[0]:L3.pal[1],L3.on,1.25)}});
 L3.glow(-14.5,4.4,25.5,'#ffc46b',2.8,.5);L3.glow(-14.5,4.4,28.5,'#ffc46b',2.8,.5);
 K.box('#CDBE9F',-14.75,.06,27,8.6,.04,4.2,{no:'d',e:0,j:0});

 {const T=pbG(),jx=-38,jz=40,ry=Math.atan2(-30-jx,33-jz),j=pbG(jx,jz,ry);T.add(j);box(1.5,1.7,.85,'#7a2f45',0,.85,0,j);const tp=cyl(.75,.75,.85,'#7a2f45',0,1.7,0,j,16);tp.rotation.x=PI/2;const ar=new THREE.Mesh(new THREE.TorusGeometry(.6,.09,5,14,PI),lam('#ffb0e0'));ar.position.set(0,1.62,.44);pbW(ar);j.add(ar);pbW(box(1.05,.55,.05,'#ffe2a8',0,1.15,.44,j,false));for(const sx of [-.45,.45])pbW(box(.12,.95,.05,'#9fe0ff',sx,.5,.44,j,false));pbDone(T);
  const w={x:jx+Math.sin(ry)*.5,z:jz+Math.cos(ry)*.5};SQUARE.jukebox={x:jx,z:jz,ry,glow:glowPt(w.x,1.6,w.z,'#ffb0e0',3,.55,1,'jukebox')}}
 L3.lanterns();L3.pool(-30,26,3.4,.7);L3.pool(-24,33,3.4,.7);L3.pool(-12.2,27,3.4,.95);L3.ms+=performance.now()-t0};
V21.lampNo.push([-10.6,28,1.5]);
// ---- the cemetery
// [x, z, kind, size, name, line, line] from the middle of the ground
L3.stones=[[-2.4,-6.4,'r',1,'EDNA FOGG','told you it','would rain'],[4.2,-4,'s',1,'OLD MR. PINDLE','wound the clock','every morning'],[-1.8,4.6,'r',.92,'TILDA MAY','loved by','eleven cats'],[3.6,4.2,'s',1.04,'HATTIE QUILL','gone to see','about a noise'],[-5.7,-7.3,'s',1.02,'BIG ED, SALMON','swam all','the way home'],[5.4,-7.4,'r',1.05,'OLIVE BRINE','owed nobody','but one pickle'],[6.8,-4.5,'h',1.1,'NELL & WALT','still holding','hands'],[-3.9,-4.6,'r',.96,'THE KNITTER','the mittens','are still warm'],[-4.9,1.4,'o',1,'CAPT. PUDDLE','waiting for the','last ferry'],[6.3,.9,'d',1,'MOSSY','good dog.','best dog.'],[6.9,4.7,'r',.9,'AUNT PLUM','the kettle','is on'],[-8,.1,'s',.9,'NOBODY YET','take your','time'],[-3.6,8,'s',.95,'POSTIE FERN','every letter','got there'],[5.2,8.2,'r',1,'WREN HOLLOW','I was here.','it was lovely'],[.05,9.1,'b',1,'SIT DOWN.','we have time','' ],[-6.4,7.6,'x',.62,'','','']];
{const c=byId.cemetery;for(const q of L3.stones)if(q[2]==='b'){for(const k of [-.6,.6])V21.circ.push([c.x+q[0]+k,c.z+q[1],.42,'stone'])}else V21.circ.push([c.x+q[0],c.z+q[1],q[2]==='o'?.7:q[2]==='x'?.4:.58,'stone']);V21.circ.push([c.x-9.1,c.z+5.6,.55,'maple']);for(const s of [-1,1])V21.seg.push([c.x+1.5+s*1.36,c.z-11.8,c.x+1.5+s*1.42,c.z-10.4])}
L3.face=(i,q)=>SIGN.cell('l3:s'+i,(g,w,h)=>{const r=seeded(i*77+5),c=['#A29C93','#948E86','#ADA79C'][i%3];g.fillStyle=c;g.fillRect(0,0,w,h);for(let k=0;k<46;k++){g.fillStyle=r()<.6?`rgba(60,56,50,${.05+r()*.08})`:`rgba(134,142,90,${.12+r()*.2})`;g.beginPath();g.ellipse(r()*w,r()*h,1+r()*7,1+r()*4,r()*3,0,7);g.fill()}
 g.textAlign='center';g.textBaseline='middle';const T=(t,y,f,z)=>{let s=z;do g.font=f.replace('#',s--);while(g.measureText(t).width>w-10&&s>9);g.fillStyle='rgba(255,250,235,.5)';g.fillText(t,w/2+1,y+1.4);g.fillStyle='#322D2A';g.fillText(t,w/2,y)};
 T(q[4],h*.24,"700 #px Georgia,serif",24);g.fillStyle='#5A534C';g.fillRect(w*.3,h*.40,w*.4,1.6);T(q[5],h*.58,"italic 700 #px Georgia,serif",22);T(q[6],h*.80,"italic 700 #px Georgia,serif",22)});
L3.stone=(i,q,c,uv,w,y,z)=>K.face('sign','#ffffff',[[-w/2,y,z],[w/2,y,z],[w/2,y+w,z],[-w/2,y+w,z]],[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]);
L3.yard=function*(p){const S=SEASON_KEY,iron='#2A2B30',R=12.0,gA=Math.atan2(1.5,-11.8),wc='#9C978C',gr={fall:'#A3954F',spring:'#7FA85C',summer:'#6F9E54'}[S]||'#8A8F7A',ms='#7C8A4E';K.at(p).seed(1880);

 const P=[[-14.4,1.0],[-12.6,1.3],[-11,1.15],[-8.6,1.0],[-6.2,1.12],[-3.8,.95],[-1.4,1.1],[1,.98],[3.2,1.2],[4.6,1.9],[6.2,2.3],[7.6,1.9],[8.3,1]];for(let i=0;i<P.length-1;i++){const [a,u]=P[i],[b,v]=P[i+1],o=K.rr(-.08,.08);K.face('vc',J(WIN?'#C9C0B4':'#C4B696',.04),[[1.5-v+o,.062,b],[1.5+v+o,.062,b],[1.5+u,.062,a],[1.5-u,.062,a]])}
 for(let i=0;i<26;i++){const z=-11+i*.75,s=i%2?1:-1;K.box(J(wc,.1),1.5+s*(z>4?2.3-Math.abs(z-6.2)*.3:1.2),.035,z,K.rr(.2,.28),.1,K.rr(.42,.6),{no:'d',e:.03,ry:K.rr(-.15,.15)})}
 yield;// the wall
 const n=36,a0=gA+.17,da=(2*PI-.34)/n;for(let i=0;i<n;i++){if(i%6===5)yield;const a=a0+i*da,b=a+da,h=.78+.07*Math.sin(i*2.1)+K.rr(-.04,.04),mo=K.rr(0,.5),L=2*(R+.17)*Math.sin(da/2),m=(a+b)/2;K.sub(Math.sin(m)*R,0,Math.cos(m)*R,m,0,0,()=>{for(const t of [0,PI])K.sub(0,0,0,t,0,0,()=>K.wq(3,K.mix(wc,ms,mo*.6),[[-L/2,0,.17],[L/2,0,.17],[L/2,h,.17],[-L/2,h,.17]],[[i*2.1,.05],[i*2.1+2.1,.05],[i*2.1+2.1,.05+h],[i*2.1,.05+h]]));
   K.box(K.mix(J('#AAA498',.08),ms,mo),0,h+.06,0,L+.03,.15,.46,{no:'d',e:.04,rz:K.rr(-.02,.02)});if(WIN)K.box(SN,0,h+.16,0,L+.02,.11,.4,{no:'d',e:.05})})}
 yield;// the gate
 K.sub(1.5,0,-11.8,PI,0,0,()=>{for(const s of [-1,1]){for(const t of [0,PI/2,PI,-PI/2])K.sub(s*1.85,0,0,t,0,0,()=>K.wall(-.42,.42,0,2.5,.42,0,3,K.mix(wc,ms,.15),null,{foot:.3}));K.box(J('#AAA498',.04),s*1.85,2.56,0,1.04,.16,1.04,{e:.04});if(WIN)K.box(SN,s*1.85,2.68,0,.96,.12,.96,{no:'d',e:.05});K.lantern(s*1.85,3.06,0,{s:1.5});K.cyl(iron,s*1.85,2.7,0,.1,.3,{n:6});
   K.tube(iron,[[s*1.45,2.62,0],[s*1.5,3.0,0],[s*1.2,3.55,0],[s*.6,3.92,0],[0,4.02,0]],.055,5);K.tube(iron,[[s*1.42,2.75,0],[s*1.1,3.42,0],[s*.55,3.72,0],[0,3.8,0]],.03,4);K.tube(iron,K.arc(s*.95,3.52,.14,0,PI*1.7,8).map(q=>[q[0],q[1],0]),.022,4)}
  for(const t of [0,PI])K.sub(0,0,0,t,0,0,()=>L3.sign(2,0,3.06,0,2.62,{pw:2.9,ph:.42,bg:'#26282C',fr:'#54565A',d:.07,slot:'night'}));K.plate('#E9E4D8',0,4.3,0,K.SHAPE.ghost.map(([a,b])=>[a*.27,b*.27]),.06,{e:.01,holes:[-1,1].map(e=>K.arc(e*.075,.1,.034,0,PI*2,5,1.4).slice(1))});

  for(const s of [-1,1])K.sub(s*1.38,0,-.1,s*(PI/2+.05)+(s>0?PI:0),0,0,()=>{for(const y of [.22,1.1,1.62])K.box(iron,.62,y,0,1.24,.05,.05,{no:'d',e:0,j:0});for(let i=0;i<6;i++){const x=.04+i*.235,h=1.72+.22*Math.sin(i/5*PI);K.tube(iron,[[x,.08,0],[x,h,0]],.02,3);K.lathe(iron,x,h,0,[[.045,0],[0,.14]],4)}})});
};
L3.yard2=function*(p){const S=SEASON_KEY,iron='#2A2B30',gr={fall:'#A3954F',spring:'#7FA85C',summer:'#6F9E54'}[S]||'#8A8F7A';K.at(p).seed(1881);
 for(let i=0;i<L3.stones.length;i++){yield;const q=L3.stones[i],s=q[3],k=q[2],c=['#A29C93','#948E86','#ADA79C'][i%3],tx=K.rr(-.05,.05),tz=K.rr(-.07,.07),ry=k==='b'?PI:PI+Math.sign(q[0]-1.5)*.22+K.rr(-.12,.12),uv=q[4]?L3.face(i,q):null;
  K.sub(q[0],0,q[1],ry,k==='b'?0:tx,k==='b'?0:tz,()=>{const w=1.16*s,cap=(y,ww,d)=>WIN&&K.box(SN,0,y,0,ww,.12,d,{no:'d',e:.05});
   if(k==='b'){for(const e of [-.62,.62])K.box(J(c,.05),e,.2,0,.24,.42,.5,{no:'d',e:.04});K.box(J(c,.04),0,.48,0,1.8,.15,.62,{e:.04});K.box(J(c,.05),0,.95,-.3,1.8,.86,.14,{no:'d',e:.05});L3.stone(i,q,c,uv,.82,.54,-.222);if(WIN)K.box(SN,0,1.4,-.3,1.76,.1,.18,{no:'d',e:.04});return}
   K.box(K.dim(c,.8),0,.06,0,w+.2,.18,.52,{no:'d',e:.04});
   if(k==='o'){K.box(J(c,.04),0,.62,0,1.02,1.0,.9,{no:'d',e:.05});K.box(c,0,1.16,0,1.12,.12,1.0,{e:.03});K.lathe(J(c,.04),0,0,0,[[.46,1.2],[.32,2.7],[0,3.05]],4,{ry:PI/4});L3.stone(i,q,c,uv,.88,.17,.462);if(WIN)K.box(SN,0,1.25,0,1.02,.1,.92,{no:'d',e:.05});return}
   if(k==='d'){// a small stone dog asleep on his stone
    K.box(J(c,.04),0,.56,0,1.14,.9,.62,{no:'d',e:.05});L3.stone(i,q,c,uv,.84,.13,.322);const u=K.dim(c,1.14);K.push(0,1.12,0);K.M.scale(new THREE.Vector3(1.25,.72,.8));K.sph(u,0,0,0,.33,{n:9,m:6});K.pop();K.sph(u,.4,1.14,.12,.19,{n:8,m:5});K.sph(u,.53,1.07,.2,.1,{n:7,m:4});for(const e of [-.02,.22])K.box(K.dim(u,.8),.36,1.16,e+.02,.12,.22,.06,{e:.02,rz:.5});K.tube(u,[[-.38,1.04,.0],[-.5,1.04,.2],[-.3,1.03,.32]],.05,4);K.box('#2A2624',.61,1.09,.24,.05,.04,.05,{e:.01});return}
   const H=1.52*s,x=w/2,out=k==='r'?[[-x,0],...K.arc(0,H-x,x,PI,0,9),[x,0]]:k==='h'?[[-x,0],[-x,H-.3],...K.arc(-x/2,H-.3,x/2,PI,0,6).slice(1),...K.arc(x/2,H-.3,x/2,PI,0,6).slice(1),[x,0]]:k==='x'?[[-x,0],...K.arc(0,H-x,x,PI,0,6),[x,0]]:[[-x,0],[-x,H-.24],[-x+.14,H-.22],[-x+.2,H],[x-.2,H],[x-.14,H-.22],[x,H-.24],[x,0]];
   K.plate(J(c,.04),0,.1,0,out,.24,{e:.035});if(uv)L3.stone(i,q,c,uv,w-.2,.2,.126);
   if(WIN){if(k==='s')cap(H+.14,w-.4,.26);else if(k==='h')for(const e of [-1,1])K.sph(SN,e*x/2,H+.0,0,x*.42,{n:7,m:4,sy:.45});else K.sph(SN,0,H-.02,0,x*.8,{n:8,m:4,sy:.42})}});

  for(let j=0;j<2;j++)K.tuft(q[0]+K.rr(-.6,.6),.02,q[1]+K.rr(-.35,.35),K.rr(.16,.28),WIN?'#A9A88C':gr,5);if((i*5+Math.floor(Date.now()/6048e5))%4===0||k==='x')for(let j=0;j<(k==='x'?1:5);j++)K.bloom(q[0]+K.rr(-.22,.22)-Math.sign(q[0]-1.5)*.1,.14+K.rr(0,.1),q[1]-.5+K.rr(-.1,.1),k==='x'?.13:.1,k==='x'?'#F4F0E4':K.pk(['#D9536B','#F2C14E','#F4E4D4','#B878C0']))}

 yield;for(const [x,z] of [[-.8,-9],[3.8,-9],[-.8,-4.5],[3.8,-4.5],[1.5,6.5]]){K.lathe(iron,x,0,z,[[.14,0],[.12,.1],[.05,.24],[.04,2.05],[.1,2.1],[0,2.12]],6);K.lantern(x,2.36,z,{s:1.35})}
 yield;// one old maple with roots, bare in winter
 {const x=-9.1,z=5.6,b='#7A5238';for(let i=0;i<5;i++){const a=i*1.257+.3;K.tube(b,[[x+Math.cos(a)*1.15,0,z+Math.sin(a)*1.15],[x+Math.cos(a)*.6,.16,z+Math.sin(a)*.6],[x+Math.cos(a)*.2,.9,z+Math.sin(a)*.2]],[.07,.16,.24],5)}K.tube(b,[[x,0,z],[x+.1,1.6,z],[x+.35,3.1,z-.1]],[.52,.42,.36],8);
  const T=[[-2.1,5.6,.6,1.7],[2.6,5.3,-.6,1.9],[.7,6.9,.2,2.1],[.9,5.2,1.9,1.6],[.4,5.4,-2.2,1.6]];for(const [a,y,d,r] of T){K.tube(b,[[x+.3,2.9,z-.1],[x+.3+a*.5,3.9,z+d*.5],[x+.2+a,y,z+d]],[.26,.17,.07],5);if(WIN)for(let k=0;k<3;k++){const e=k*2.1+a;K.tube(b,[[x+.25+a*.75,4+(y-4)*.65,z+d*.75],[x+a+Math.cos(e)*1.1,y+.7+k*.2,z+d+Math.sin(e)*1.1]],[.08,.03],4)}}
  // the streets' leafy crown, half as big again, over the boughs above; its colours run from the inside to the tips
  const Q=V21.st||{};if(!WIN&&Q.crownG&&Q.crownC){yield;const [g,,W,A]=Q.crownG(2),a=g.attributes,P=[],N=[],C=[],M=({fall:['#D06A30','#D9822F','#E0A038'],spring:['#8FBF5E','#84B556','#9CCB68']}[S]||['#5C9A4A','#548F44','#6AA855']).map(c=>[1,new THREE.Color(c)]),[ci,co,cs]=Q.crownC(M,1),c=new THREE.Color();
   for(let i=0;i<W.length;i++){P.push(a.position.getX(i)*1.55,a.position.getY(i)*1.35,a.position.getZ(i)*1.55);N.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.copy(ci).lerp(co,W[i]);A[i]<1?c.lerp(cs,Math.min(.85,(1-A[i])*1.7)):c.multiplyScalar(A[i]);C.push(c.r,c.g,c.b)}
   K.sub(x+.4,-.5,z,0,0,0,()=>K.put('vc',P,N,C,null,Array.from(g.index.array),null))}}
 // the captain's crow; daffodils, mushrooms
 {const A=V21.mk&&V21.mk.A;if(A&&A.gull)A.gull(-4.9,2.94,1.4,2.4,{c:'#26262E',w:'#34343E',b:'#4A4A50',s:1.35})}
 if(!WIN)for(let i=0;i<14;i++){const a=i*2.4,r=9.6+K.rr(-1,1.2),x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x-1.5)<1.9)continue;K.tuft(x,.02,z,K.rr(.25,.42),gr,6);if(S==='spring')for(let k=0;k<3;k++)K.bloom(x+K.rr(-.3,.3),.3+K.rr(0,.12),z+K.rr(-.3,.3),.1,k?'#F4D03E':'#F6EFD8','#E8921E');else if(S==='fall'&&i%3===0)K.cyl('#E8DCC6',x+.3,.08,z,.03,.16,{n:5}),K.sph('#C9783E',x+.3,.17,z,.1,{n:7,m:4,sy:.6})}};
V21.build.cemetery=(p,grp)=>{for(const [x,z] of [[-.8,-9],[3.8,-9],[-.8,-4.5],[3.8,-4.5],[1.5,6.5]])glowPt(p.x+x,2.38,p.z+z,'#ffc46b',2.6,.6,1,'cemetery');for(const s of [-1,1])L3.glow(p.x+1.5+s*1.85,3.06,p.z-11.8,'#ffc46b',2.8,.55);L3.pool(p.x+1.5,p.z-12.6,2.8,.9);LM.later('cemetery',()=>L3.yard(p));LM.later('stones',()=>L3.yard2(p))}}
