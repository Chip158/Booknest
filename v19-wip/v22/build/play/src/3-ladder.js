// ==== V22 LADDER ==== the tall new machine in the arcade: FISH LADDER. One button: hold, let go, leap. All drawn into a small picture of 160 x 216 dots
const FLG_=(()=>{const W=160,H=216,B=new Uint32Array(W*H),C=s=>{const n=parseInt(s.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const px=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)B[y*W+x]=c},R=(x,y,w,h,c)=>{x=Math.round(x);y=Math.round(y);const x1=Math.min(W,x+w),y1=Math.min(H,y+h);x=Math.max(0,x);for(let j=Math.max(0,y);j<y1;j++)B.fill(c,j*W+x,Math.max(j*W+x,j*W+x1))},
 mix=(a,b,k)=>{const f=s=>{const p=a>>>s&255,q=b>>>s&255;return Math.round(p+(q-p)*k)<<s};return(f(0)|f(8)|f(16)|255<<24)>>>0},dith=(x,y,w,h,c,k)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(((i*7+j*13+(i^j)*5)&15)/16<k)px(x+i,y+j,c)};
// letters of 5 x 7, one number per row
const FT={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[14,17,1,6,1,17,14],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],'!':[4,4,4,4,4,0,4],'.':[0,0,0,0,0,12,12],'?':[14,17,1,2,4,0,4],'-':[0,0,0,14,0,0,0],"'":[4,4,8,0,0,0,0],',':[0,0,0,0,4,4,8],':':[0,4,4,0,4,4,0],'>':[8,4,2,1,2,4,8],'*':[0,10,31,31,14,4,0]};
const tw=(s,z=1)=>s.length*6*z-z,tx=(s,x,y,c,z=1,sh)=>{s=String(s).toUpperCase();if(sh)tx(s,x+z,y+z,sh,z);for(let i=0;i<s.length;i++){const g=FT[s[i]];if(g)for(let j=0;j<7;j++)for(let k=0;k<5;k++)if(g[j]>>4-k&1)R(x+(i*6+k)*z,y+j*z,z,z,c)}},tc=(s,y,c,z=1,sh)=>tx(s,Math.round((W-tw(String(s),z))/2),y,c,z,sh);
// the salmon: 15 x 8 dots, turned by hand of the sine
const SP=['...oooooo......','.oorrrrrroo..oo','orwkrrrrrrroor.','orkkrprprprrr..','oppppppppprroo.','.oppwwwwppo..oo','..ooooooo......'],SC={o:C('#3a1c2c'),r:C('#e0564a'),p:C('#f4a08a'),w:C('#fff1dc'),k:C('#241420')};
const fish=(cx,cy,a,f,sq=1)=>{const c=Math.cos(a),s=Math.sin(a);for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){let u=(i*c+j*s)*f,v=(-i*s+j*c)/sq;/* head to the right */const X=Math.round(7-u),Y=Math.round(v+3);const r=SP[Y];const q=r&&r[X];if(q&&q!=='.')px(cx+i,cy+j,SC[q])}};
const HER=['....www...','...wwkooo.','...www....','....ww....','.....ww...','.....ww...','....www...','..sswww...','.ssssww...','.sssss....','..sss.....','...l.l....','...l.l....','...l.l....'],HC={w:C('#e8eef4'),k:C('#1c1a2c'),o:C('#f2b84a'),s:C('#7f93ae'),l:C('#c78a4a')};
const her=(x,y,f,pk)=>HER.forEach((r,j)=>{for(let i=0;i<r.length;i++){const q=r[i];if(q!=='.')px(x+(f>0?i:9-i)+(j<4?f*pk:0),y+j+(j<4?Math.abs(pk)*.6:0),HC[q])}});
// four stretches of the way home: sky top, sky low, wall, wall light, water, water light
const Z=[['THE LOCKS','#2b2350','#b8607e','#5a5878','#8c8aa8','#2f9aa8','#9fe4e0'],['THE RIVER','#1f3a4a','#e79a62','#4a5a44','#7f9a5a','#2a86a0','#a8e6d8'],['THE CREEK','#141a38','#4a6aa0','#5a5470','#d8e2f0','#3a78b8','#cfeaff'],['HOME','#10142c','#3a3a78','#4a4460','#c9b8e8','#5a7ad0','#ffe9b0']].map(q=>q.map((c,i)=>i?C(c):c));
const INK=C('#1b1430'),WH=C('#fff4dc'),GO=C('#ffd45a'),PK=C('#ff6fae'),CY=C('#5fe0ea'),GR=C('#8ce08a'),SH=C('#241a3c');
const rnd=s=>{let a=s|0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// one game: seed = the ladder of the day (the same for everybody), flags = [[name, step, colour], ...]
function make(seed,flags,ev){const G={st:'title',t:0,n:0,best:0,bub:3,ch:0,hold:0,p:0,fly:null,cam:0,shake:0,clean:0,P:[],pt:[],txt:[],wait:0,over:0,zone:0,flies:0,seed,flags};const r=rnd(seed);const say=e=>ev&&ev(e);
 const pool=i=>{while(G.P.length<=i){const k=G.P.length,l=G.P[k-1];if(!k){G.P.push({x:48,y:0,w:22,k:0});continue}const hard=Math.min(1,k/38),far=Math.min(1,Math.max(0,k-38)/60),side=l.x<W/2?1:-1,same=k>14&&r()<.12,d=36+r()*(30+hard*46),x=clamp_(l.x+(same?-side:side)*d,20,W-20),dx=Math.abs(x-l.x)<30?(l.x<W/2?l.x+38:l.x-38):x;const u=r();G.P.push({x:dx,y:l.y-(30+r()*14),w:Math.round(17-hard*7-far*3+r()*2),mv:k>8&&u<.34+.2*hard?8+r()*(6+10*hard):0,ph:r()*6.28,fl:r()<.3?1:0,k})}return G.P[i]},clamp_=(v,a,b)=>v<a?a:v>b?b:v;
 const X=q=>q.x+(q.mv?Math.sin(G.t*1.5+q.ph)*q.mv:0),reach=p=>28+p*104;G.X=X;G.pool=pool;
 const pop=(s,x,y,c)=>{G.txt.push({s,x,y,c,t:0});if(G.txt.length>4)G.txt.shift()},spl=(x,y,n,c)=>{for(let i=0;i<n;i++)G.pt.push({x,y,vx:(r2()-.5)*70,vy:-30-r2()*70,t:0,l:.4+r2()*.4,c})},r2=rnd(seed+7);
 G.start=()=>{G.st='play';G.t=G.t%50;G.n=0;G.bub=3;G.clean=0;G.fly=null;G.hold=0;G.p=0;G.cam=0;G.wait=0;G.zone=0;G.passed={};G.pt.length=G.txt.length=0;say('start')};
 G.down=()=>{if(G.st==='title'){G.start();return}if(G.st==='over'){if(G.over>1)G.start();return}if(!G.fly&&!G.gold){G.hold=1;G.p=0;G.pd=1;say('charge')}};
 G.up=()=>{if(G.st!=='play'||!G.hold)return;G.hold=0;const a=pool(G.n),b=pool(G.n+1),x0=X(a),d=Math.sign(X(b)-x0)||1,R_=reach(G.p);G.fly={t:0,T:.50+R_*.0022,x0,y0:a.y,d,R:R_,A:18+G.p*20,dy:a.y-b.y,b};G.wait=0;spl(x0,a.y,6,CY);say('leap')};
 const land=(q,b,gap)=>{G.n++;const cl=Math.abs(gap)<=3.2;G.fly=null;G.land=.2;spl(X(b),b.y,cl?16:9,cl?GO:CY);if(cl){G.clean++;pop(G.clean>1?'CLEAN *'+G.clean:'CLEAN',X(b),b.y-16,GO);say('clean'+Math.min(6,G.clean));if(G.clean%3===0){G.gold={t:0,a:b,b:pool(G.n+1)};if(G.bub<3){G.bub++;pop('+1 BUBBLE',W/2,b.y-34,CY)}}}else{G.clean=0;say('plop')}mark()};
 const mark=()=>{if(G.n>G.best)G.best=G.n;for(const f of G.flags)if(G.n>f[1]&&!G.passed[f[0]]&&f[1]>0){G.passed[f[0]]=1;pop('PASSED '+f[0]+'!',W/2,G.P[G.n].y-30,PK);say('pass')}const z=Math.min(3,Math.floor(G.n/21));if(z>G.zone){G.zone=z;G.zt=2.2;say('zone')}};
 const oops=why=>{G.bub--;G.clean=0;G.shake=.3;G.wait=0;say(why);if(G.bub<=0){G.st='over';G.over=0;G.hold=0;say('over')}};
 G.step=dt=>{G.t+=dt;if(G.shake>0)G.shake-=dt;if(G.zt>0)G.zt-=dt;if(G.land>0)G.land-=dt;for(const p of G.pt){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt}G.pt=G.pt.filter(p=>p.t<p.l);for(const p of G.txt){p.t+=dt;p.y-=14*dt}G.txt=G.txt.filter(p=>p.t<1);
  if(G.st==='over'){G.over+=dt;return}if(G.st==='title'){/* it plays by itself while nobody does */return}
  const a=pool(G.n);pool(G.n+7);G.cam+=((-a.y)+0-G.cam)*Math.min(1,dt*(G.fly?3:6));
  if(G.gold){const q=G.gold;q.t+=dt*1.7;if(q.t>=1){G.gold=null;G.n++;spl(X(q.b),q.b.y,14,GO);say('plop');mark()}return}
  if(G.hold){G.p+=G.pd*dt*1.12;if(G.p>1){G.p=1;G.pd=-1}if(G.p<0){G.p=0;G.pd=1}}
  if(G.fly){const q=G.fly;q.t+=dt;const k=q.t/q.T;if(k>=1&&!q.ms){const x=q.x0+q.d*q.R,g=x-X(q.b);if(Math.abs(g)<=q.b.w+1)land(q,q.b,g);else{q.ms=1;pop(Math.abs(q.R)<Math.abs(X(q.b)-q.x0)?'SHORT':'LONG',clamp_(x,20,W-20),q.b.y-8,WH)}}else if(q.ms&&k>1.75){G.fly=null;spl(X(a),a.y,10,CY);oops('miss')}return}
  G.wait+=dt;const lim=Math.max(2.6,5.2-G.n*.06);if(G.wait>lim+.35){spl(X(a),a.y,8,WH);pop('PECK!',X(a),a.y-14,PK);oops('peck');G.wait=0;G.hold=0;G.p=0}G.lim=lim};
 G.draw=()=>{const z=G.zone,q=Z[z],sx=G.shake>0?Math.round((Math.random()-.5)*4):0,Y0=150+G.cam+(G.shake>0?Math.round((Math.random()-.5)*3):0),t=G.t;
  // sky in bands with a dotted edge
  for(let i=0;i<9;i++)R(0,i*24,W,24,mix(q[1],q[2],i/8));for(let i=1;i<9;i++)dith(0,i*24-3,W,3,mix(q[1],q[2],i/8),.5);
  for(let i=0;i<26;i++){const a=i*97.3%160,b=((i*53.7+G.cam*.12)%216+216)%216;if(z>=2||b<90)if((t*2+i)%7>.6)px(a,b,z>=2?WH:mix(q[2],WH,.6))}
  if(z>=1)for(let k=0;k<2;k++)for(let x=0;x<W;x++){const h=(k?34:58)+Math.sin(x*.05+k*2)*12+Math.sin(x*.13+k)*5,o=(G.cam*(.10+k*.08))%60;R(x,H-h+o*.4,1,90,mix(q[1],q[2],k?.18:.42))}
  else{for(let i=0;i<9;i++){const h=40+(i*37%50);R(i*19-4,H-h+G.cam*.10,17,h+80,mix(q[1],q[2],.35));for(let j=0;j<h/9;j++)for(let w=0;w<3;w++)if((i*5+j*3+w*7)%4)px(i*19+w*5,H-h+5+j*9+G.cam*.10,mix(q[2],GO,.7))}}
  const first=Math.max(0,G.n-5);
  // the pools and the water that runs from one to the next
  for(let i=G.n+6;i>=first;i--){const p=pool(i),x=X(p),y=p.y+Y0;if(y<-30||y>H+44)continue;const n=i?pool(i-1):null;if(n){const s=Math.sign(X(n)-x)||1,x2=x+s*(p.w+1),y2=n.y+Y0;for(let j=0;j<Math.max(0,y2-y);j++){const w=2+(j>4?1:0);for(let e=0;e<w;e++)px(x2+s*e,y+j+1,((j-Math.floor(t*46)+e*3)%7+7)%7<2?q[6]:q[5])}}
   R(x-p.w-3,y,p.w*2+7,11,q[3]);R(x-p.w-3,y,3,11,q[4]);R(x+p.w+1,y,3,11,mix(q[3],INK,.3));R(x-p.w-3,y+11,p.w*2+7,2,INK);if(z===0)for(let k=0;k<3;k++)px(x-p.w+4+k*p.w*.7,y+8,mix(q[3],INK,.35));if(z===1){R(x-p.w-3,y-1,3,2,C('#9cc46a'));R(x+p.w+1,y-1,4,2,C('#7faa52'))}if(z>=2){R(x-p.w-4,y-1,5,2,WH);R(x+p.w,y-1,5,2,WH)}
   R(x-p.w,y,p.w*2+1,7,q[5]);for(let k=-p.w;k<=p.w;k++)px(x+k,y+(Math.sin(k*.5+t*4+i)>.2?0:-1),q[6]);R(x-p.w+2,y+3,p.w>12?5:3,1,mix(q[5],q[6],.5));if(i===G.n+1&&G.st==='play'&&!G.fly){const s=Math.sin(t*6)>0?1:0;px(x-1,y-7-s,GO);px(x,y-6-s,GO);px(x+1,y-7-s,GO)}
   if(i&&i%5===0){tx(i,x+(x<W/2?p.w+7:-p.w-7-tw(String(i))),y+2,mix(q[4],WH,.4))}
   for(const f of G.flags)if(f[1]===i&&i){const l=x<W/2,fx=l?x+p.w+3:x-p.w-4;R(fx,y-15,1,15,WH);R(l?fx+1:fx-tw(f[0])-3,y-16,tw(f[0])+3,9,f[2]);tx(f[0],l?fx+3:fx-tw(f[0])-1,y-15,INK)}}
  if(G.st!=='title'){const a=pool(G.n),f=G.fly,x=X(a),y=a.y+Y0,b=pool(G.n+1),d=Math.sign(X(b)-x)||1;
   if(G.gold){const k=G.gold.t,p=G.gold.a,o=G.gold.b,gx=X(p)+(X(o)-X(p))*k,gy=p.y+(o.y-p.y)*k-26*4*k*(1-k)+Y0;for(let i=0;i<5;i++)px(gx-(X(o)-X(p))*.05*i,gy+i*3,GO);fish(gx,gy,k*6.28*d,d);}
   else if(f){const k=f.t/f.T,fx=f.x0+f.d*f.R*k,fy=f.y0-f.dy*k-f.A*4*k*(1-k)+Y0+(k>1?(k-1)*(k-1)*70:0),v=-f.dy-f.A*4*(1-2*k)+(k>1?(k-1)*140:0);fish(clamp_(fx,4,W-4)+sx,fy,Math.atan2(v,f.R)*f.d,f.d)}
   else{const s=G.hold?1+G.p*2:0;fish(x+(G.hold?Math.round(Math.sin(t*50)*G.p):0),y+2+s+(G.land>0?2:0)+Math.sin(t*3)*.6,G.hold?-.25*d-G.p*.5*d:0,d,G.hold?.86:1);
    if(G.hold){// the mark: where this leap would come down. It leaves you after step 8, then you have it in the thumb
     const e=G.n<8?1:G.n<12?.4:0,mx=x+d*reach(G.p),my=b.y+Y0-3;if(e&&(e===1||Math.sin(t*40)>0)){const on=Math.abs(mx-X(b))<=b.w+1,c=Math.abs(mx-X(b))<=3.2?GO:on?GR:WH;for(let i=0;i<4;i++)R(mx-3+i,my-4+i,7-i*2,1,c)}
     R(x-11,y+15,23,4,INK);R(x-10,y+16,Math.round(21*G.p),2,G.p>.8?PK:GO)}
    else if(G.wait>G.lim-1.5){const w=G.wait-(G.lim-1.5),in_=Math.min(1,w*1.5),pk=G.wait>G.lim+.1?6:G.wait>G.lim-.4?-2:0,l=x>W/2;her(l?x-a.w-14-(1-in_)*30:x+a.w+5+(1-in_)*30,y-14,l?1:-1,pk)}}}
  for(const p of G.pt)px(p.x,p.y+Y0,p.c);for(const p of G.txt){const s=String(p.s),x=clamp_(p.x-tw(s)/2,2,W-tw(s)-2);tx(s,x,p.y+Y0,p.c,1,INK)}
  if(G.st==='play'){R(0,0,W,13,INK);tx('STEP '+G.n,4,3,WH);for(let i=0;i<3;i++){const x=W-12-i*10;R(x+1,3,5,7,i<G.bub?CY:SH);R(x,4,7,5,i<G.bub?CY:SH);if(i<G.bub)R(x+2,4,2,2,WH)}if(G.clean>0)for(let i=0;i<3;i++)R(68+i*8,4,6,5,i<(G.clean-1)%3+1?GO:SH);if(G.zt>0){R(0,86,W,24,INK);tc(z===3?'YOU ARE HOME':Z[z][0],90,GO,z===3?1:2);if(z===3)tc('GRAVEL, MOONLIGHT, QUIET',101,WH)}}
  else if(G.st==='title')G.title();
  else{const k=Math.min(1,G.over*2);R(14,44,W-28,Math.round(122*k),INK);if(k>=1){R(14,44,W-28,1,PK);R(14,165,W-28,1,PK);tc('STEP '+G.n,52,GO,2);const L=G.table(),y=74;L.slice(0,5).forEach((q,i)=>{const c=q[0]==='YOU'?PK:q[2];tx(i+1+' '+q[0],26,y+i*13,c);tx(q[1],W-28-tw(String(q[1])),y+i*13,c)});if(Math.sin(G.t*5)>-.3||G.over<1)tc('AGAIN? TAP',150,WH)}}
  // glass: soft corners
  for(let i=0;i<3;i++){R(0,i,3-i,1,INK);R(W-3+i,i,3,1,INK);R(0,H-1-i,3-i,1,INK);R(W-3+i,H-1-i,3,1,INK)}};
 G.table=()=>{const m={};for(const f of G.flags)m[f[0]]=f;const L=G.flags.filter(f=>f[0]!=='YOU').map(f=>[f[0],f[1],f[2]]);L.push(['YOU',Math.max(G.best,(m.YOU||[0,0])[1]),PK]);return L.sort((a,b)=>b[1]-a[1]||(a[0]==='YOU'?-1:1))};
 G.title=()=>{const t=G.t,pg=Math.floor(t/5)%2;if(pg){R(12,30,W-24,120,INK);tc("TODAY'S LADDER",38,CY);G.table().slice(0,5).forEach((q,i)=>{const c=q[0]==='YOU'?PK:q[2];tx(i+1+' '+q[0],24,56+i*16,c);tx(q[1],W-26-tw(String(q[1])),56+i*16,c)});if(G.ever)tc('YOUR BEST EVER '+G.ever,138,GO)}
  else{tc('FISH',26,GO,4,C('#a03a4a'));tc('LADDER',58,WH,3,C('#a03a4a'));const k=(t*.5)%1;fish(20+k*120,118-Math.sin(k*3.14)*26,(k-.5)*1.7,1)}if(Math.sin(t*5)>-.4)tc('HOLD. LET GO. LEAP.',176,WH,1,INK);tc('1 BUTTON, 3 BUBBLES',190,CY,1,INK)};
 // the hand of BOB: it waits a little, holds, lets go at the right moment. Nobody stands at the machine
 G.bot=dt=>{if(G.st!=='play'||G.fly||G.gold)return;const a=pool(G.n),b=pool(G.n+1);if(!G.hold){if(G.wait>.35){G.bt=(Math.abs(X(b)-X(a))-28)/104+(r2()-.5)*.05;G.down()}}else if(G.p>=G.bt-.02)G.up()};
 return G}
return{make,W,H,B}})();
// ==== V22 LADDER GAME END ====
