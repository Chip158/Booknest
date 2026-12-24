// ---------------- the sign corner: panel, neon, the open steel frame with PUBLIC MARKET and the clock ----------------
MKA.corner=()=>{bigPost(-50.9,-5.85);bigPost(-41.3,-5.85);const x0=-50.62,x1=-41.58,cx=(x0+x1)/2,w=x1-x0,z=-5.72;
  // the middle post stops under the panel
  K.box(C.gl,-46.4,F+.30,-5.95,.52,.60,.52,{no:'d',e:.03});K.box(K.dim(C.gl,1.12),-46.4,F+.63,-5.95,.56,.07,.56,{e:.018});K.box(C.g,-46.4,2.12,-5.95,.36,2.86,.36,{no:'ud',e:.025,j:0});for(const s of [-1,1])K.plate(C.g,-46.4+s*.16,3.60,-5.95,[[0,0],[s*.70,0],[s*.68,-.08],[s*.36,-.14],[s*.12,-.40],[0,-.72]],.10,{e:.014});V21.circ.push([-46.4,-5.95,.32,'mk']);
  // the cream panel in a green frame, a row of small blocks under it, a moulded beam and a red neon line over it
  for(let i=0;i<7;i++){const a=x0+w*i/7,b=x0+w*(i+1)/7;K.glow(NF,.34,()=>K.face('vc',K.jit(C.cr,.012),[[a+.012,3.72,z+.09],[b-.012,3.72,z+.09],[b-.012,4.86,z+.09],[a+.012,4.86,z+.09]]));K.box('#CDB994',a,4.29,z+.088,.022,1.14,.012,{no:'b',e:0,j:0})}
  K.beam('#E4D4B2',x0,x1,4.29,z,1.24,.14,{no:'f'});K.beam(C.g,x0,x1,4.92,z+.05,.13,.26,{e:.02});K.beam(C.g,x0,x1,3.66,z+.05,.13,.26,{e:.02});for(const s of [-1,1])K.box(C.g,s<0?x0+.05:x1-.05,4.29,z+.06,.10,1.2,.24,{no:'b',e:.015});
  K.sweep(C.g,x0,x1,[[4.98,z+.02],[4.98,z+.18],[5.06,z+.20,C.gl],[5.06,z+.26,C.gl],[5.18,z+.32,C.gl],[5.24,z+.32,C.g],[5.24,z-.14,C.g],[4.98,z-.14,C.g]]);
  K.glow(NF,1.5,()=>K.tube('#FF6A58',[[x0+.1,5.02,z+.24],[cx-2.2,5.02,z+.24],[cx,5.02,z+.24],[cx+2.2,5.02,z+.24],[x1-.1,5.02,z+.24]],.022,5));
  for(let i=0;i<12;i++){const X=x0+(i+.5)*w/12;K.box(C.gl,X,3.52,z+.06,.30,.16,.20,{no:'u',e:.02});if(i<11)bulb(X+w/24,3.50,z+.07,1.5)}
  LT.draw('FARMERS MARKET',{x:cx,y:4.29,z:z+.10,h:.72,t:.115,gap:.14,space:.52,sx:.90,d:.06,c:'#DB3424',side:'#8E2A1E',tube:'#F0402A',tw:.034,slot:()=>NF,k:.62,kt:1.1,ks:.3});
  // ---- on the roof, turned 24 degrees to Main Street
  const G=[-46.05,0,-7.55],ry=.42;K.sub(G[0],0,G[2],ry,0,0,()=>{const zf=-.16,I=C.ir,H=[[-4.05,7.0],[-2.75,8.85],[-1.35,8.85],[.05,8.85],[1.45,8.85],[2.85,8.85],[4.05,8.85]],yb=4.1;
   for(const [x,h] of H){bar(I,[x,yb,zf],[x,h,zf],.045);bar(I,[x,yb+.2,-1.75],[x,h-.25,zf-.05],.032);bar(I,[x,yb,-1.75],[x,yb+1.25,-1.30],.03);bar(I,[x,yb+1.3,zf],[x,yb+1.25,-1.28],.022)}
   for(const [y,a,r] of [[4.88,-4.05,.045],[5.10,-4.05,.022],[6.90,-4.05,.040],[7.02,-2.75,.022],[8.80,-2.75,.045]]){const n=Math.ceil((4.05-a)/2.4);for(let i=0;i<n;i++)bar(I,[a+(4.05-a)*i/n,y,zf],[a+(4.05-a)*(i+1)/n,y,zf],r)}
   for(let i=0;i<6;i++){const [a,h]=H[i],[b,k]=H[i+1];bar(I,i%2?[a,4.9,zf-.03]:[b,4.9,zf-.03],i%2?[b,6.9,zf-.03]:[a,6.9,zf-.03],.018);if(i>0)bar(I,i%2?[a,6.9,zf-.03]:[b,6.9,zf-.03],i%2?[b,8.8,zf-.03]:[a,8.8,zf-.03],.018)}
   for(const y of [5.8,7.7])bar(I,[-4.05,y>7?7.0:y,-.95],[4.05,y>7?7.0:y,-.95],.022);
   LT.draw('MARKET',{x:-1.42,y:5.97,z:.0,h:1.72,t:.30,gap:.145,sx:.80,d:.24,c:C.red,side:C.rd,tube:C.tube,tw:.034,two:1,slot:i=>SL('n'+(6+i),[1,.76,.68]),k:.75,kt:1.2});
   LT.draw('PUBLIC',{x:-.86,y:7.88,z:.0,h:1.66,t:.30,gap:.165,sx:.80,d:.24,c:C.red,side:C.rd,tube:C.tube,tw:.034,two:1,slot:i=>SL('n'+i,[1,.76,.68]),k:.75,kt:1.2});
   // little feet that hold the letters on the rails
   MKA.clock(2.98,6.98,.16);
   if(WIN)soft(()=>{const x=2.98,y=5.70,z=.60;K.tube('#2F5C3E',Array.from({length:13},(_,i)=>[x+Math.cos(i*PI/6)*.30,y+Math.sin(i*PI/6)*.30,z]),.085,5);for(let i=0;i<14;i++){const a=i*.449;K.tuft(x+Math.cos(a)*.30,y+Math.sin(a)*.30-.03,z+.05,.14,'#3F7350',3)}for(let i=0;i<5;i++)K.sph('#D8402F',x+Math.cos(i*1.3+.4)*.31,y+Math.sin(i*1.3+.4)*.31,z+.09,.035,{n:5,m:3});for(const s of [-1,1])K.box('#C8302A',x+s*.10,y-.30,z+.10,.19,.13,.06,{no:'b',rz:s*.35,e:.02})})});
  if(WIN&&SEASON.snowy)soft(()=>{const S='#F4F8FC',cap=(x,y,z,w,d,h=.09)=>K.box(K.jit(S,.02),x,y+h/2,z,w,h,d,{no:'d',e:h*.45,j:.02});for(let i=0;i<8;i++)cap(x0+(i+.5)*w/8,5.23,z+.08,w/8+.02,.40,.07+.04*K.R());for(const x of [-50.9,-41.3])cap(x,5.43,-5.85,.60,.60,.10);
   K.sub(G[0],0,G[2],ry,0,0,()=>{for(let i=0;i<7;i++)cap(-2.3+i*.93,8.83,-.16,.8,.10,.05);for(let i=0;i<9;i++){const a=(i-4)*.17;K.box(S,2.98+Math.sin(a)*1.46,6.98+Math.cos(a)*1.46,.33,.27,.10-.012*Math.abs(i-4),.36,{e:.03,rz:-a,j:.01})}for(const [x,y,q] of [[-3.0,8.73,.30],[-2.1,8.73,.16],[-1.35,8.73,.28],[-.62,8.73,.12],[-.02,8.73,.12],[.50,8.73,.34],[-3.45,6.84,.16],[-2.62,6.84,.16],[-1.75,6.84,.3],[-.98,6.84,.14],[-.2,6.84,.34],[.62,6.84,.42]])cap(x,y,.12,q,.22,.05)})});
  MK.sign={x:G[0],z:G[2],ry};MK.clockAt=K.sub(G[0],0,G[2],ry,0,0,()=>K.world(2.98,6.98,.16+.36))};
MKA.clock=(x,y,z)=>{const D=.34,r=1.42;K.sub(x,y,z,0,PI/2,0,()=>{K.lathe('#A8281C',0,0,0,[[0,0],[r-.05,0],[r,.05],[r,D-.05],[r-.04,D]],30);K.lathe(C.red,0,0,0,[[r-.04,D],[r-.055,D+.02],[r-.21,D+.02],[r-.225,D-.02],[r-.225,D-.04]],30)});
  K.sub(x,y,z,0,0,0,()=>{K.glow(CLK,.50,()=>K.disk('#FFF6E2',0,0,D-.03,r-.21,30));for(let i=0;i<40;i++){const a=i/40*2*PI;K.glow(CLK,1.9,()=>K.lathe('#FFF0CC',Math.sin(a)*(r-.13),Math.cos(a)*(r-.13),D+.02,[[.04,0],[0,.03]],5,{rx:PI/2}))}
   for(let i=0;i<60;i++){const a=i/60*2*PI,q=i%5?0:1,c=Math.cos(a),s=Math.sin(a),w=q?.022:.010,r0=q?1.045:1.10,r1=1.155;K.face('vc','#2A2225',[[s*r0+c*w,c*r0-s*w,D-.022],[s*r1+c*w,c*r1-s*w,D-.022],[s*r1-c*w,c*r1+s*w,D-.022],[s*r0-c*w,c*r0+s*w,D-.022]])}
   for(let i=1;i<=12;i++){const a=i/12*2*PI,h=.29;LT.draw(String(i),{x:Math.sin(a)*.845,y:Math.cos(a)*.845,z:D-.022,h,t:.052,gap:.03,sx:.94,c:'#231D20'})}});
  // the two red hands: one small mesh, turned once a minute by block B
  MK.hand=K.part(()=>{const h=(l,w,t,z)=>K.plate('#C9281C',0,0,z,[[-w*.7,-t],[-w,0],[-w*.62,l*.72],[-w*1.25,l*.76],[0,l],[w*1.25,l*.76],[w*.62,l*.72],[w,0],[w*.7,-t]],.03,{e:.008});h(.66,.062,.20,.02);K.box('#C9281C',0,0,.06,.002,.002,.002,{e:0,j:0});h(.98,.046,.26,.065);K.lathe('#8E1A12',0,0,.02,[[.11,0],[.11,.08],[.07,.10],[0,.10]],12,{rx:PI/2})},false);
  const w=K.world(x,y,z+D-.015);MK.hand.position.set(w[0],w[1],w[2]);MK.hand.rotation.y=.42;worldAdd(MK.hand)};
// ---------------- above the canopy: warm stucco, red-brown windows, a cornice with teeth, a flat roof, MEET THE GROWERS ----------------
MKA.upper=()=>{// the piece over the passage (x -51 to -46.4) belongs to job gum; until it is built, ours goes on to the corner
  const gum=!!V21.build.gumwall,XL=gum?-46.4:-51,y0=3.2,y1=6.72,wn=[],X=gum?[]:[-48.6];for(const x of BX)X.push(x);for(const x of X)if(x!==BX[2])for(const s of [-1,1])wn.push(['sash',x+s*.92,4.72,1.50,1.42,{c:C.fr,wall:'#B99C72',lite:1,lin:'lite',linc:'#C9B187',sill:'#A9563F',slot:'market:up',cur:s>0?'#C98A5A':'#E3CDA4',n:3}]);
  K.front(XL,-21,y0,y1,ZW+.02,0,'stone',C.st,wn);
  for(const x of (gum?[]:[-51]).concat([-46.2,-41.32,-36.24,-31.16,-26.08,-21.2]))K.box('#D8C299',x+.1,5.42,ZW+.06,.34,2.5,.12,{no:'b',e:.02}),K.box('#C9B187',x+.1,6.52,ZW+.09,.44,.16,.18,{no:'b',e:.02});
  K.sign('wall','Salmon Street',BX[2],5.80,ZW+.03,.40,{w:4.0,c:'#7E3B30'});K.sign('wall','Market',BX[2],5.24,ZW+.03,.40,{w:4.0,c:'#7E3B30'});
  for(const q of [-1.1,1.1]){const x=BX[2]+q;enamel(x,6.10,ZW+.42);soft(()=>K.tube(C.g,[[x,6.52,ZW+.05],[x,6.58,ZW+.22],[x,6.50,ZW+.40],[x,6.30,ZW+.42]],.022,5))}
  // the sides: brick below, stucco above. West side over the passage (x -51), east side to Needle Way
  K.sub(-21,0,-16,PI/2,0,0,()=>{K.wall(-6,6,3.9,y1,.03,0,'stone',C.st);K.wall(-6,6,0,3.9,.03,0,'brick','#9A5A44',null,{foot:.25});K.beam('#B9A078',-6.05,6.05,3.92,.07,.16,.16,{e:.02,no:'b'})});// the next house stands .7 away: nobody sees more than the corner
  if(!gum)K.sub(-51,0,-16,-PI/2,0,0,()=>{const w=[-2.9,2.9].map(x=>['sash',x,4.72,1.4,1.42,{c:C.fr,wall:'#B99C72',lite:1,lin:'lite',linc:'#C9B187',sill:'#A9563F',slot:'market:up',cur:'#D9B98A',n:3}]);K.front(-6,6,3.9,y1,.03,0,'stone',C.st,w);K.beam('#B9A078',-6.05,6.05,3.92,.07,.16,.16,{e:.02,no:'b'})});
  K.sub(-36,0,-22,PI,0,0,()=>K.wall(-15,gum?10.4:15,5.4,y1,.03,0,'stone',K.dim(C.st,.94)));
  // cornice and roof
  K.cornice(gum?-46.4:-51.2,-20.8,y1-.37,ZW+.02,'teeth','#D3C09B',{c2:'#C9B187'});K.sub(-21,0,-16,PI/2,0,0,()=>K.cornice(-6.1,6.1,y1-.37,.03,'plain','#D3C09B'));if(!gum)K.sub(-51,0,-16,-PI/2,0,0,()=>K.cornice(-6.1,6.1,y1-.37,.03,'plain','#D3C09B'));
  K.sweep(C.g,gum?-46.4:-51.3,-20.7,[[y1+.18,ZW+.30],[y1+.20,ZW+.42],[y1+.34,ZW+.46],[y1+.36,ZW+.30],[y1+.36,ZW-.1]]);
  const nr=gum?10:12;for(let i=0;i<nr;i++)for(let j=0;j<5;j++){const w=(-21-XL)/nr,a=XL+i*w,z=-22+j*2.4;K.face('vc',K.jit('#6B645C',.05),[[a,y1+.05,z+2.4],[a+w,y1+.05,z+2.4],[a+w,y1+.05,z],[a,y1+.05,z]])}
  for(const [x,z,s] of [[-37.5,-18,1],[-30,-19.5,.8]]){K.box('#8E979C',x,y1+.45*s,z,1.5*s,.8*s,1.1*s,{no:'d'});K.cyl('#A6AEB2',x,y1+1.0*s,z,.36*s,.3,{n:9})}
  // the green roof sign
  const gx=-28.9,gw=12.4,gy=7.86,gz=-10.9;K.beam('#4E7F6B',gx-gw/2,gx+gw/2,gy,gz,1.55,.12,{e:.015});for(const s of [-1,1]){K.beam('#DCE8D6',gx-gw/2,gx+gw/2,gy+s*.70,gz+.075,.05,.03,{no:'b',e:0});K.box('#DCE8D6',gx+s*(gw/2-.07),gy,gz+.075,.05,1.36,.03,{no:'b',e:0});K.beam(C.gd,gx-gw/2-.06,gx+gw/2+.06,gy+s*.80,gz,.08,.2,{e:.015})}
  LT.draw('MEET THE GROWERS',{x:gx,y:gy,z:gz+.075,h:.80,t:.145,gap:.115,space:.40,sx:.92,c:'#F6F1E2',slot:()=>SL('up2',[1,.95,.85]),k:.55});
  for(let i=0;i<7;i++){const x=gx-gw/2+.5+i*(gw-1)/6;bar(C.ir,[x,y1+.1,gz-.06],[x,gy+.7,gz-.08],.035);bar(C.ir,[x,y1+.1,gz-1.2],[x,gy+.4,gz-.08],.028)}
  K.into(MK.soft);// flower boxes on the canopy: the season's own
  const S=SEASON_KEY,FL={spring:['#F6D03E','#F2B92E','#FBE88A','#F6D03E','#E8607E'],summer:['#E0452E','#E9567E','#F07A4A','#F4E4D4'],fall:['#9A5AA8','#C77AB8','#E8A24A','#B2486E'],winter:['#C8332B','#D8402F']}[S]||['#E0452E'],lf={spring:'#6FA04E',summer:'#5C8A4E',fall:'#6E7A46',winter:'#3F6B4A'}[S];
  for(const cx of BX.slice(1).concat([-43.86])){if(cx<-42)continue;const w=4.5,z=-6.05,y=3.86;K.beam('#365447',cx-w/2,cx+w/2,y+.15,z+.17,.27,.05,{no:'b',e:.012});K.beam('#365447',cx-w/2,cx+w/2,y+.15,z-.17,.27,.05,{no:'f',e:.012});for(const s of [-1,1])K.box('#365447',cx+s*w/2,y+.15,z,.05,.27,.36,{e:.012});K.face('gd','#3B2C22',[[cx-w/2,y+.25,z+.16],[cx+w/2,y+.25,z+.16],[cx+w/2,y+.25,z-.16],[cx-w/2,y+.25,z-.16]]);
   const n=10;for(let i=0;i<n;i++){const X=cx-w/2+(i+.5)*w/n+K.rr(-.05,.05),Z=z+K.rr(-.05,.08);if(S==='winter'){for(let q=0;q<2;q++)K.lathe(K.jit('#3F6B4A',.12),X+K.rr(-.08,.08),y+.2,Z+(q-.5)*.12,[[.15,0],[.13,.05],[.05,.20],[.085,.20],[.0,.40]],6,{key:'gd'});if(i%3===1)K.lathe('#D8402F',X,y+.36,Z+.13,[[0,-.04],[.035,-.01],[.03,.03],[0,.04]],5,{key:'gd'})}
     else{K.tuft(X,y+.22,Z,K.rr(.24,.36),lf,6);if(S==='fall'&&i%5===2)K.put('gd',...pumpk(X,y+.34,Z+.05,.16));else for(let q=0;q<3;q++){const sp=S==='spring',tu=sp?q===2:S==='fall'?0:q===2,h=K.rr(.40,.62)+(sp?.08:0),hx=X+K.rr(-.20,.20),hz=Z+K.rr(.0,.12);K.put('gd',[hx-.008,y+.2,hz,hx+.008,y+.2,hz,hx,y+h,hz],[0,0,1,0,0,1,0,0,1],K.col(lf),null,[0,1,2],null);head(tu?'tulip':'daisy',hx,y+h,hz,tu?.085:K.rr(.075,.095),K.rr(-.4,.4),tu?.25:1.5,K.jit(FL[sp?(tu?4:q):Math.floor(K.R()*FL.length)],.06),sp?'#E8861E':'#F2CE5A')}}}}K.into(null)
};
// a small ribbed pumpkin as plain numbers for K.put
const pumpk=(x,y,z,r)=>{const P=[],N=[],I=[],Cc=[],n=12,m=4,o=K.col('#E07A2A');for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const b=-PI/2+PI*j/m,a=i/n*2*PI,k=1-.10*(i%2),q=Math.cos(b)*r*k*1.12;P.push(x+Math.sin(a)*q,y+Math.sin(b)*r*.78,z+Math.cos(a)*q);N.push(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b));const d=i%2?.80:1.05;Cc.push(o[0]*d,o[1]*d,o[2]*d)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;I.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}return[P,N,Cc,null,I,null]};
