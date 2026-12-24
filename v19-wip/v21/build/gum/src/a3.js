// ---- the place
{const {wall,box,beam,cyl,sph,lathe,tube,plate,face,sub,lit,glow,jit,dim,mix,rr,R,pk}=K,PI=Math.PI,Y=GUM.y,IR='#2E2A2C',BR=GUM.br,CREAM='#E9DCC0',BRASS='#C2914A';
 // walls by the way they look: S towards +z, N towards -z, E towards +x, W towards -x
 const m2=h=>h&&h.map(q=>[-q[1],-q[0],q[2],q[3],q[4]]),wS=(x0,x1,y0,y1,Z,c,h,o)=>wall(x0,x1,y0,y1,Z,0,o&&o.band||1,c,h,o),wN=(x0,x1,y0,y1,Z,c,h,o)=>wall(-x1,-x0,y0,y1,-Z,PI,o&&o.band||1,c,m2(h),o),wE=(z0,z1,y0,y1,X,c,h,o)=>wall(-z1,-z0,y0,y1,X,PI/2,o&&o.band||1,c,m2(h),o),wW=(z0,z1,y0,y1,X,c,h,o)=>wall(z0,z1,y0,y1,-X,-PI/2,o&&o.band||1,c,h,o);
 const north=(X,Z,f)=>sub(X,0,Z,PI,0,0,f),hang=(x,z)=>{};// a frame on a wall that looks north: x runs to the west
 GUM.Z={};
 // an enamel lamp on a rod: the light under it is in the vertex colours and one soft pool
 const L=GUM.L,lamp=(x,y,z,r,k,o)=>{o=o||{};L.push([x,y-.45,z,r,k]);GUM.LP.push([x,y,z,o])};GUM.LP=[];
 lamp(-49.75,3.72,-12.6,1.8,.80);lamp(-47.5,3.72,-16.4,1.8,.80);lamp(-49.75,3.72,-20.2,1.8,.80);lamp(-43.2,4.4,-25.5,2.3,.80);lamp(-37.2,4.4,-23.4,2.3,.80);L.push([-48.7,2.4,-26.6,1.5,.75],[-46.6,3.5,-26.2,2.0,.65],[-32.7,2.7,-26.7,1.3,.85]);
 // soft pools on the ground, small halos (never wider than 1.6): warm, half as strong as a street lamp
 GUM.lights=()=>{for(const q of GUM.LP){const a=q[2]>-22;glowPt(q[0],q[1]-.05,q[2],'#FFD9A0',a?1.25:1.5,a?.34:.42,a?0:1,'gum');poolAdd(q[0]+(a?(q[0]<-48.7?.5:-.5):0),q[2],a?1.7:2.2,'#FFC98A',a?.34:.5,.168)}glowPt(-48.7,2.0,-26.2,'#FFC27A',1.6,.32,1,'gum');poolAdd(-48.7,-25.4,1.9,'#FFB066',.5,.168);poolAdd(-46.4,-25.2,2.3,'#FF9A6A',.42,.168);glowPt(-32.65,2.86,-26.6,'#FFE9B8',1.1,.5,0,'gum');poolAdd(-32.65,-26,1.5,'#FFE0A8',.4,.168);GUM.run_=[0,1,2].map(()=>glowPt(-46.6,3.7,-25.5,'#FFE3A8',.62,.0,1,'gum'))};
 const lampG=(x,y,z,top)=>{tube(IR,[[x,top,z],[x,y+.10,z]],.016,5);lathe('#2F5A4C',x,y,z,[[.05,.16],[.15,.07],[.37,-.07]],12);lathe('#EFE6D2',x,y,z,[[.365,-.072],[.0,.05]],12);glow('on',1.0,()=>sph('#FFEBC0',x,y-.03,z,.085,{n:8,m:4}))};
 // a low window behind bars, warm light and shelves inside: x middle, on the market's back (north side)
 const barred=(x,y,w,h,Z,o)=>north(x,Z,()=>{o=o||{};const sl=o.slot||'market:main';K.reveal(-w/2,w/2,y,y+h,0,.10,BR);K.behind(-w/2,w/2,y,y+h,-.10,{slot:'on',room:'#B98A52',cur:0,k:1.15,deep:.24});lit('on',0,y+h*.8,-.06,1.1,1.0,()=>{for(let i=0;i<4;i++){const X=-w/2+.2+i*(w-.4)/3;[()=>cyl(jit('#8E4A36',.1),X,y+.16,-.22,.10,.26,{n:8}),()=>box(jit('#B98A56',.1),X,y+.13,-.24,.24,.24,.14),()=>cyl(jit('#5F7F6A',.1),X,y+.19,-.22,.08,.34,{r2:.05,n:8}),()=>box(jit('#C9B48A',.1),X,y+.18,-.24,.2,.34,.13)][(i+(o.i||0))%4]()}});for(const [bx,bw] of [[0,w+.02]]){box('#4A3B34',bx,y+h+.05,-.03,bw+.2,.14,.14,{no:'b'});for(const s of [-1,1])box('#4A3B34',s*(w/2+.04),y+h/2,-.03,.11,h,.12,{no:'b'})}const n=Math.round(w/.21);for(let i=1;i<n;i++)box('#3A3231',-w/2+w*i/n,y+h/2,-.02,.032,h,.032,{e:0,j:.01,no:'bud'});for(const q of [.33,.68])box('#3A3231',0,y+h*q,-.012,w,.035,.03,{e:0,j:0});box('#6A5448',0,y-.06,.08,w+.34,.12,.30,{no:'b'})});
 const HN=[[-45.1,1.5],[-42.3,1.5],[-38.2,1.55],[-34.4,1.45],[-32.2,1.3]];GUM.wins=HN;
 V21.build.gumwall=(p,grp)=>{K.job='gum';K.at(null);K.seed(2101);for(let i=0;i<10;i++)GUM.poster(i);SGN.cell('gum','_b',2,50,()=>{});SGN.cell('gum','_s',2,31,()=>{});// (192 rows of the sign sheet are just enough: posters 110, large letters 50, small ones 31)
  // the block over the covered way: front with the arch, sea side, back, ceiling
  wS(-51,-46.4,0,4.2,-10,BR,[[-50.4,-47,0,3.65,1]],{foot:.15});wS(-51,-46.4,4.2,6.7,-10,'#A05F48',[[-49.45,-47.95,4.95,6.05]]);wW(-22.4,-10,0,6.7,-51,'#96563F',null,{foot:.2});wN(-51,-46.4,4.2,6.7,-22.4,'#96563F',[[-49.4,-48,4.95,6.0]]);
  wE(-22.4,-10.5,3.9,4.3,-50.62,BR);wW(-22.4,-10.5,3.9,4.3,-46.58,BR);wE(-11.2,-10.5,0,4,-50.62,BR);wW(-11.2,-10.5,0,4,-46.58,BR);
  K.reveal(-50.4,-47,0,3.65,-10,.52,'#8A5240',1);
  lit('night',-48.7,2.9,-8.9,2.4,.5,()=>{// thirteen tight wedge stones, two corner stacks, a lumpy crust of gum in the arch itself
   const cx=-48.7,r=1.7,ys=3.65-r,n=13;for(let i=0;i<n;i++){const a0=PI-i/n*PI,a1=PI-(i+1)/n*PI,g=.008,k=i===6?1.12:1,o=.40*k,P=(a,q)=>[cx+Math.cos(a)*q,ys+Math.sin(a)*q],aa=a0-g,bb=a1+g,pts=[P(aa,r-.02),P(aa,r+o),P((aa+bb)/2,r+o*1.015),P(bb,r+o),P(bb,r-.02),P((aa+bb)/2,r-.022)];plate(jit('#CDBD9E',.07),0,0,-9.94,pts.map(q=>[q[0],q[1]]),i===6?.26:.18,{e:.022,back:0})}
   for(const s of [-1,1])for(let i=0;i<5;i++){const h=ys/5;box(jit('#C6B596',.06),cx+s*(r+(i%2?.17:.22)),h*(i+.5),-9.94,i%2?.36:.46,h-.012,.18,{no:'b',e:.02})}
   for(const s of [-1,1])box('#A99877',cx+s*(r+.18),.13,-9.9,.62,.26,.3,{no:'b',e:.03})});
  K.sub(-48.7,0,-10,0,0,0,()=>{K.win('sash',0,4.95,1.5,1.1,{c:CREAM,wall:'#A05F48',lin:'brick',slot:'night',cur:'#D9A95B',lampIn:1,lite:1})});
  K.sub(-48.7,0,-22.4,PI,0,0,()=>K.win('sash',0,4.95,1.4,1.05,{c:CREAM,wall:'#96563F',lin:'brick',slot:'night',cur:'#B8605A',lite:1}));
  for(let i=0;i<4;i++)face('vc',jit('#5E524B',.05),[[-50.7,4.24,-22.4+i*3.1],[-46.5,4.24,-22.4+i*3.1],[-46.5,4.24,-19.3+i*3.1],[-50.7,4.24,-19.3+i*3.1]]);
  for(let i=0;i<6;i++){const z=-11.5-i*1.72;for(const s of [-1,1])box(jit('#77685D',.05),-48.6+s*1.02,4.15,z,2.02,.19,.22,{no:'ulr',e:0})}
  face('vc','#5B534C',[[-51,6.72,-10],[-46.4,6.72,-10],[-46.4,6.72,-22.4],[-51,6.72,-22.4]]);K.cornice(-51.1,-46.4,6.35,-10,'teeth','#D3C09B');sub(0,0,0,-PI/2,0,0,()=>K.cornice(-22.5,-9.9,6.35,51,'teeth','#D3C09B'));K.beam('#C9BDA8',-51.05,-46.4,6.98,-10.1,.14,.4,{e:.02});sub(-50.9,0,-16.2,PI/2,0,0,()=>beam('#C9BDA8',-6.3,6.3,6.98,0,.14,.4,{e:.02}));sub(-48.7,0,-22.3,PI,0,0,()=>beam('#C9BDA8',-2.3,2.35,6.98,0,.14,.4,{e:.02}));
  // pipes under the ceiling, lamps off the middle (the camera flies there)
  for(const [x,y,r,c] of [[-46.95,3.86,.075,'#7A4A3A'],[-47.18,3.93,.05,'#6D7A72'],[-50.3,3.9,.05,'#8E8A7E']]){for(let i=0;i<5;i++)tube(c,[[x,y,-10.8-i*2.32],[x,y,-13.12-i*2.32]],r,5);for(let i=0;i<5;i+=2)box('#4A4440',x,y+.02,-11.7-i*2.3,r*2.6,r*2.9,.06,{e:0})}
  for(const q of GUM.LP)lampG(q[0],q[1],q[2],q[2]>-22?4.0:5.2);
  glow('night',.42,()=>K.sign('gold','Bubblegum Alley',-48.7,3.02,-9.86,.27,{w:2.62,sub:'down here. mind the wall',bg:'#F2A9BE',c:'#5A2436',shade:'#F9D3DC',subc:'#7A2F48',fr:'#D98AA2',pw:3.1,ph:.74,font:'round',lv:2}));for(const s of [-1,1])tube(IR,[[-48.7+s*1.2,3.36,-9.86],[-48.7+s*1.2,3.62,-9.92]],.014,4);
  // the market's back from the corner to the court: brick over the gum, five low windows, a green staff door, pipes
  const holes=HN.map(([x,w])=>[x-w/2,x+w/2,.70,1.70]);wN(-46.6,-20.6,3.95,6.75,-22.3,'#96563F',[[-44.6,-43.2,4.9,6.0],[-33.9,-32.5,4.9,6.0],[-28.6,-27.2,4.6,5.7],[-24.6,-23.2,4.6,5.7]]);wN(-30.9,-20.6,0,4,-22.3,'#96563F',[[-25.6,-22.4,0,2.9]],{foot:.2});
  for(const [x,y] of [[-43.9,4.9],[-33.2,4.9],[-27.9,4.6],[-23.9,4.6]])north(x,-22.3,()=>K.win('sash',0,y,1.4,1.1,{c:'#C9BDA2',wall:'#96563F',lin:'brick',slot:'night',lite:1,cur:pk(['#D9A95B','#B8605A','#7E9A84'])}));
  HN.forEach(([x,w],i)=>barred(x,.70,w,1.0,-22.36,{i}));north(-33.6,-22.3,()=>K.cornice(-13,12.9,6.6,0,'plain','#B9A88A'));
  const pipe=(x,z,y0,y1,r,c,s)=>{tube(c,[[x,y1,z],[x,(y0+y1)/2,z],[x,y0+.2,z],[x,y0+.02,z+s*.14]],r,8);for(let y=y0+.8;y<y1;y+=1.7)cyl(dim(c,.8),x,y,z,r*1.35,.09,{n:8})};pipe(-40.6,-22.56,Y,5.6,.085,'#6E7B74',-1);pipe(-31.05,-26.72,Y,8,.08,'#6E7B74',1);
  north(-36.2,-22.36,()=>{box('#4A3B34',0,1.4,.0,1.5,2.7,.16,{no:'b'});box('#3E6B5C',0,1.32,.05,1.2,2.42,.12,{no:'b',e:.02});for(const y of [.75,1.85])box('#4C7D6C',0,y,.115,.86,.76,.03,{no:'b'});sph(BRASS,-.46,1.2,.17,.05,{n:8,m:5});K.sign('gold','Staff & fish',0,2.98,.02,.12,{px:25,bg:'#2B4A40',pw:1.2,ph:.24});box('#5E564E',0,Y+.04,.2,1.6,.12,.4,{no:'b'})});
  north(-35.05,-22.38,()=>{box('#8F958F',0,1.75,.09,.5,.7,.2,{no:'b',e:.03});box('#7D837D',0,1.75,.2,.4,.58,.02,{no:'b'});K.disk('#EDE9DC',0,1.88,.215,.13,12);tube('#8F958F',[[0,2.1,.08],[0,3.9,.05]],.028,5)});
  for(const [y,z,r] of [[4.62,-22.5,.05],[4.42,-22.46,.035]])for(let i=0;i<6;i++)tube('#7D756C',[[-46.2+i*2.55,y,z],[-43.65+i*2.55,y,z]],r,4);
  // the covered bridge between market and theatre: beams, a warm row of windows
  for(let i=0;i<6;i++)for(const s of [-1,1])box(jit('#6E5A4C',.06),-44.3+i*1.74,5.21,-24.5+s*1.25,.24,.30,2.5,{e:0,no:'ufb'});for(let i=0;i<4;i++)face('vc',jit('#54453C',.06),[[-44.6+i*2.3,5.37,-27],[-42.3+i*2.3,5.37,-27],[-42.3+i*2.3,5.37,-22],[-44.6+i*2.3,5.37,-22]]);
  for(const [X,s] of [[-44.6,-1],[-35.4,1]])sub(X,0,-24.5,s*PI/2,0,0,()=>{wall(-2.5,2.5,5.35,6.9,0,0,2,'#7E8F84',[[-2,-.75,5.75,6.6],[-.62,.62,5.75,6.6],[.75,2,5.75,6.6]]);for(const x of [-1.375,0,1.375])K.win('sash',x,5.75,1.24,.85,{c:CREAM,wall:'#7E8F84',lin:0,slot:'night',lite:1,cur:'#E9D9BC',split:.5});beam('#5E4A3E',-2.55,2.55,5.33,.04,.24,.16,{no:'b',e:.02});beam('#C9BDA8',-2.6,2.6,6.98,-.1,.14,.4,{e:.02})});face('vc','#5B534C',[[-44.7,6.92,-22],[-35.3,6.92,-22],[-35.3,6.92,-27],[-44.7,6.92,-27]]);
  // the postcard wall, a doorway beside it, the bend behind
  wW(-25.1,-22,0,5.2,-30.8,'#A8553F');wE(-25.1,-22,0,5.2,-30.5,'#96563F');wS(-30.8,-30.5,0,5.2,-22,BR);wN(-30.8,-30.5,0,5.2,-25.1,BR);sub(-30.65,0,-23.55,PI/2,0,0,()=>beam('#C9BDA8',-1.62,1.6,5.27,0,.16,.5,{e:.02}));
  box('#7A6A5A',-30.68,3.15,-26.1,.42,.34,2.2,{e:.03});wW(-27.05,-25.1,3.3,5.2,-30.8,BR);wE(-27.05,-25.1,3.3,5.2,-30.5,BR);
  wW(-27.6,-25.5,0,4.2,-29.1,'#8C5140',null,{foot:.2});wE(-27.6,-25.5,0,4.2,-28.8,'#96563F',null,{foot:.2});wS(-29.1,-28.8,0,4.2,-25.5,BR);sub(-28.95,0,-26.55,PI/2,0,0,()=>beam('#C9BDA8',-1.1,1.1,4.27,0,.14,.48,{e:.02}));wS(-31,-28.8,0,4.2,-27.02,BR,null,{foot:.2});K.bench(-24.4,-22.75,{ry:PI,y:Y,t:0});
  GUM.lights()};
 V21.std.gumwall=0;
 // ---- the gum itself
 GUM.make=function*(){const {sheet,lump,crust,drip,string,word,tint,TINT}=GUM,Z=GUM.Z,W=(n,o)=>Z[n]=sheet(o);K.seed(77);
  // u of the picture: places next to each other never show the same spot
  W('pe',{x:-46.62,z:-22.36,dx:0,dz:1,L:11.36,u:.6,b:1,h1:3.98});W('pw',{x:-50.58,z:-11,dx:0,dz:-1,L:11.4,u:5.2,a:1,b:1,h1:3.98});
  W('s',{x:-30.82,z:-22.34,dx:-1,dz:0,L:15.7,u:2.2,holes:HN.map(([x,w])=>[-30.82-x-w/2,-30.82-x+w/2,.55,1.55]).concat([[4.63,6.13,0,2.65]]),b:1});
  W('n',{x:-44.05,z:-26.96,dx:1,dz:0,L:12.9,u:7.4,holes:[[10.75,12.05,0,2.55]],a:1});W('nw',{x:-50.95,z:-26.96,dx:1,dz:0,L:.75,u:3.1,a:1});W('m',{x:-29.12,z:-27,dx:0,dz:1,L:1.45,u:9.1,b:1,g:.74});
  yield;const wads=(w,n,h0,h1)=>{for(let i=0;i<n;i++){const s=rr(.1,w.o.L-.1),h=h0+(h1-h0)*Math.pow(R(),1.15);if((w.o.holes||[]).some(q=>s>q[0]-.06&&s<q[1]+.06&&h>q[2]-.06&&h<q[3]+.06))continue;const r=.024+.05*R()*R();lump(w.at(s,h,-.004),w.n,r,r*rr(.45,.75),(R()*10)|0,R()*6.3,tint(),{sx:rr(.85,1.25)})}};
  wads(Z.pe,46,.3,3.2);wads(Z.pw,46,.3,3.2);yield;wads(Z.s,95,.3,3.3);yield;wads(Z.n,80,.3,3.3);wads(Z.nw,6,.4,2.6);wads(Z.m,10,.3,2.8);
  const strs=(w,n)=>{for(let i=0;i<n;i++){const s=rr(.3,w.o.L-1),h=rr(1.0,2.9),l=rr(.22,.75);if((w.o.holes||[]).some(q=>s+l>q[0]-.1&&s<q[1]+.1&&h>q[2]-.3&&h<q[3]+.2))continue;const c=tint(),a=w.at(s,h,.03),b=w.at(s+l,h+rr(-.12,.12),.03);string(a,b,rr(.04,.20),rr(.005,.011),c,w.n);lump(a,w.n,.024,.018,(R()*10)|0,R()*6,c);lump(b,w.n,.024,.018,(R()*10)|0,R()*6,c)}for(let i=0;i<n*1.1;i++){const s=rr(.2,w.o.L-.2),h=rr(1.0,2.7);if((w.o.holes||[]).some(q=>s>q[0]-.05&&s<q[1]+.05&&h>q[2]-.1&&h<q[3]+.5))continue;const c=tint(),r=rr(.010,.021);drip(w.at(s,h,.0),rr(.12,.38),r,c,w.n);lump(w.at(s,h,-.004),w.n,r*2.3,r*1.8,(R()*10)|0,R()*6,c)}};
  yield;strs(Z.pe,9);strs(Z.pw,9);yield;strs(Z.s,14);strs(Z.n,13);yield;
  // sills: a thick roll, pieces on it, drips under it
  const n=[0,0,-1];for(const [x,w] of HN){yield;const P=[],m=Math.round(w/.13);for(let i=0;i<=m;i++)P.push([x+w/2+.16-(w+.32)*i/m,.70+rr(-.02,.02),-22.64]);crust(P,[0,.42,-.9],.105,R()*9);for(let i=0;i<13;i++){const X=x+rr(-w/2,w/2)*1.08,r=rr(.035,.07);lump([X,.70+rr(-.02,.07),-22.69+rr(-.05,.03)],[rr(-.3,.3),rr(.2,.9),-1].map((v,k,a)=>v/Math.hypot(...a)),r,r*rr(.6,.9),(R()*10)|0,R()*6,tint())}for(let i=0;i<9;i++)drip([x+rr(-w/2,w/2),.64,-22.72+rr(-.02,.03)],rr(.10,.36),rr(.012,.024),tint(),n);
   for(const s of [-1,1]){const Q=[];for(let i=0;i<=8;i++)Q.push([x+s*(w/2+.13),.75+i*.135,-22.41]);crust(Q,n,.075,R()*9)}{const Q=[];for(let i=0;i<=m;i++)Q.push([x+w/2+.1-(w+.2)*i/m,1.86,-22.42]);crust(Q,n,.07,R()*9)}for(let i=0;i<4;i++){const c=tint(),X=x+rr(-w/2,w/2-.3);string([X,1.76,-22.46],[X+rr(.2,.5),1.78,-22.46],rr(.02,.1),.007,c,n)}}
  // the pipe wears a sleeve of gum, the staff door has a frame of it
  {const sl=(x,z,s)=>{for(const a of [-.9,0,.9]){const P=[],q=[Math.sin(a),0,s*Math.cos(a)];for(let i=0;i<=15;i++)P.push([x+q[0]*.04,.35+i*.155,z+q[2]*.04]);crust(P,q,.075,R()*9,{arc:.9})}for(let i=0;i<26;i++){const a=rr(-1.3,1.3),q=[Math.sin(a),0,s*Math.cos(a)],r=rr(.03,.06);lump([x+q[0]*.11,rr(.4,2.9),z+q[2]*.11],q,r,r*.7,(R()*10)|0,R()*6,tint())}};sl(-40.6,-22.56,-1);sl(-31.05,-26.72,1)}
  for(const s of [-1,1]){const Q=[];for(let i=0;i<=17;i++)Q.push([-36.2+s*.80,.25+i*.155,-22.42]);crust(Q,n,.07,R()*9)}
  yield;
  // the arch: the first step in. A broken rim against the light
  {const cx=-48.7,r=1.68,ys=1.97,z=-10.5,P=[],O=[];for(let i=0;i<=12;i++){P.push([cx-r,.2+i*.145,z]);O.push([.75,0,-.35])}for(let i=1;i<24;i++){const a=PI-i/24*PI;P.push([cx+Math.cos(a)*r,ys+Math.sin(a)*r,z]);O.push([-Math.cos(a)*.75,-Math.sin(a)*.75,-.35])}for(let i=12;i>=0;i--){P.push([cx+r,.2+i*.145,z]);O.push([-.75,0,-.35])}crust(P,O,.085,2.2);
   for(const s of [-1,1])for(let i=0;i<34;i++){const h=.3+2.6*Math.pow(R(),1.3),r2=rr(.022,.055),zz=rr(-10.45,-10.05),e=h>ys?Math.sqrt(Math.max(.01,1.7*1.7-(h-ys)**2)):1.7,N_=h>ys?[-s*e/1.7,-(h-ys)/1.7,0]:[-s,0,0];lump([cx+s*(e-.005),h,zz],N_,r2,r2*.6,(R()*10)|0,R()*6,tint())}
   for(let i=0;i<9;i++){const a=rr(.5,PI-.5);drip([cx+Math.cos(a)*1.6,ys+Math.sin(a)*1.6,rr(-10.5,-10.15)],rr(.12,.42),rr(.012,.022),tint(),[0,0,1])}
   for(let i=0;i<130;i++){const s=R()<.5?-1:1,r2=rr(.018,.049),q=R()*R(),h=rr(.3,2.0),t=h>1.95?.0:0;lump([cx+s*(1.73+q*.55),h+t,-9.845],[0,0,1],r2,r2*.6,(R()*10)|0,R()*6,tint())}for(let i=0;i<46;i++){const a=R()<.5?rr(.05,1.0):PI-rr(.05,1.0),q=r+.05+R()*R()*.34,r2=rr(.018,.042);lump([cx+Math.cos(a)*q,ys+Math.sin(a)*q,-9.845],[0,0,1],r2,r2*.6,(R()*10)|0,R()*6,tint())}for(const s of [-1,1])for(let i=0;i<7;i++)drip([cx+s*rr(1.74,2.0),rr(1.1,2.1),-9.845],rr(.12,.34),rr(.010,.02),tint(),[0,0,1])}
  yield;
  // words. Somebody was in love, somebody missed the rain
  const wh=TINT[0],pi=TINT[5],ho=TINT[6],mi=TINT[7],sk=TINT[8],la=TINT[10],bu=TINT[9];
  word('BOO',Z.pw,3.4,2.05,.44,wh);word('RAIN',Z.pw,7.1,1.55,.34,sk);word('MOM',Z.pe,3.0,1.55,.36,ho);yield;word('J+S',Z.pe,7.3,2.15,.30,mi);word('OK',Z.n,3.4,2.45,.30,bu);word('LOU WAS HERE',Z.n,6.4,2.30,.22,la);yield;word('SORRY KEVIN',Z.s,6.7,2.32,.23,wh);word('MOSS',Z.s,11.0,2.3,.28,mi);word('HI',Z.s,8.3,1.35,.34,pi);
  const heart=(w,s,h,z,c)=>{for(let i=0;i<30;i++){const a=i/30*2*PI,x=16*Math.sin(a)**3/17,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17;lump(w.at(s+x*z,h+y*z,.0),w.n,rr(.034,.05),.034,(R()*10)|0,R()*6,R()<.8?c:TINT[4],{lv:1.05})}};heart(Z.pw,5.6,2.1,.30,ho);heart(Z.pe,8.75,1.45,.26,pi);heart(Z.n,9.6,1.55,.27,ho);heart(Z.s,14.6,2.2,.24,pi);
  yield;
  // him, in white gum. Nobody says who made it
  {const C=GP.C.him,w=Z.n,s=2.15,h=1.5,W_=.98,H_=1.20,nx=5,ny=6,b=GUM.B.w,o0=b.P.length/3;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,p=w.at(s+(u-.5)*W_,h+(v-.5)*H_,.026+.05*(1-(2*u-1)**2)*(1-(2*v-1)**2)),l=GUM.lit(...p);b.P.push(...p);b.N.push((u-.5)*.5,(v-.5)*.3,.9);b.C.push(Math.min(.98,l[0]*.92),Math.min(.97,l[1]*.92),Math.min(.95,l[2]*.93));b.U.push((C[0]+u*(C[2]-C[0]))/2048,1-(C[3]-v*(C[3]-C[1]))/1024)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=o0+j*(nx+1)+i;b.I.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}}
  yield;
  // the postcard: gum creeps up from the ground
  for(let i=0;i<120;i++){const h=.12+2.2*Math.pow(R(),2.2),r=rr(.022,.06),s=rr(.06,3.05);lump([-30.83,Y+h,-22.02-s],[-1,0,0],r,r*.6,(R()*10)|0,R()*6,tint(),{b:GUM.B.e})}
  for(let i=0;i<44;i++){const h=.3+2.0*Math.pow(R(),1.5),r=rr(.02,.05);lump([-28.79,Y+h,rr(-27.4,-25.6)],[1,0,0],r,r*.6,(R()*10)|0,R()*6,tint(),{b:GUM.B.e})}
  // trodden flat near the walls
  for(let i=0;i<60;i++){const a=R()<.5,x=a?rr(-50.3,-46.9):rr(-46,-31.4),z=a?rr(-21.5,-10.8):(R()<.5?rr(-23.2,-22.4):rr(-26.7,-25.9)),r=rr(.03,.06);lump([x,Y+.006,z],[0,1,0],r,.012,(R()*10)|0,R()*6,dim(tint(),.62))}};
 // where nobody walks, what stops the camera, what stays dry
 V21.seg.push([-50.45,-22.4,-50.45,-10.6],[-51,-10,-51,-22.4],[-51,-22.4,-50.45,-22.4],[-46.75,-10.6,-46.75,-22.45],[-51,-10,-50.4,-10],[-50.4,-10,-50.4,-10.6],[-46.4,-10,-47,-10],[-47,-10,-47,-10.6],[-46.75,-22.45,-30.8,-22.45],[-51,-26.85,-50.2,-26.85],[-50.2,-26.85,-50.2,-26.2],[-50.2,-26.2,-47.2,-26.2],[-47.2,-26.2,-47.2,-26.8],[-47.2,-26.8,-30.8,-26.8],[-30.85,-22,-30.85,-25.1],[-30.85,-25.1,-30.45,-25.1],[-30.45,-25.1,-30.45,-22],[-29.15,-27.4,-29.15,-25.5],[-29.15,-25.5,-28.75,-25.5],[-28.75,-25.5,-28.75,-27.6],[-31,-26.95,-28.8,-26.95]);
 // the two lids: solid for the camera behind you; when you watch Mocha from above they fade instead
 GUM.solid=()=>camS.mode==='walk';GUM.see=(x,z)=>camS.mode!=='walk'&&!(CAM.cur&&CAM.cur.lock);V21.peel.push({id:'gumlidA',x:-48.7,z:-16.2,hw:2.6,hd:6.5,y0:3.62,y1:7.5,op:.10,want:(x,y,z)=>GUM.see()&&x>-51.5&&x<-46&&z>-23.5&&z<-9.5},{id:'gumlidB',x:-40,z:-24.5,hw:4.9,hd:2.42,y0:4.98,y1:7.3,op:.10,want:(x,y,z)=>GUM.see()&&x>-47&&x<-33&&z>-27.5&&z<-21.5});
 V21.box.push([-50.8,-16.2,0,.2,6.2,0,6.8],[-48.7,-16.2,0,2.3,6.2,4.04,6.8,null,GUM.solid],[-40,-24.5,0,4.65,2.6,5.0,7,null,GUM.solid],[-30.65,-23.5,0,.17,1.62,0,5.3],[-28.95,-26.5,0,.17,1.05,0,4.3],[-46.6,-26.4,0,2.7,.8,3.55,5.4]);
 // the arch, its sign and the wall over it step aside while the camera still stands out in the street and he is already inside
 V21.peel.push({id:'gumarch',x:-48.7,z:-9.95,hw:2.75,hd:.75,y0:2.45,y1:7.4,op:.10,want:(x,y,z)=>x>-51&&x<-46.4&&z<-10.4&&z>-22.5&&camera.position.z>-10.5&&camS.mode==='walk'});
 V21.floor.push([-41.9,-24.5,1,0,11.2,2.6,Y],[-48.6,-16.2,1,0,2,6.3,Y],[-25.7,-26.6,1,0,5.3,4.6,Y]);
 V21.cover.push([-51,-46.4,-22.4,-10,4.2],[-44.6,-35.4,-27,-22,5.3]);
 V21.hide.push(GUM.hide={in:[-54,-31,-27.5,-21.5,5],cut:(x,y,z,r)=>x-r>-32});
 // no snow mounds under the roofs: the drifts along the buildings stay out of the alley and the court
 {const f=pxWallSnow;pxWallSnow=function(TB){const a=TB.add;TB.add=function(k,g,c,x,y,z){if(x>-51.5&&x<-20&&z>-31.6&&z<-9.6)return;return a.apply(this,arguments)};try{return f.apply(this,arguments)}finally{TB.add=a}}}
}
