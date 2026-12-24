// ---- 5 Wag & Whisker: mint boards with a round top, a great paw, a second door for small visitors
V21.front.petstore=(p,grp)=>{K.job='fronts';const U=FR_,{Z,W}=U.size(p),B='#9AC4CE',R='#A04058',C='#F4E8D0',h=7.5;
 U.body(p,'board',B,h,[['open',-4.55,.6,4.3,2.7],['open',4.75,.6,3.9,2.7],['open',0,0,1.86,3.4]],{side:[[-2.4,2.2,1.2,1.7,':main'],[2.4,2.2,1.2,1.7,':main']],back:[[-4,2.4,1.2,1.7,':main'],[4,2.4,1.2,1.7,':main']],fc:C});
 U.round(-W,W,h,2.45,Z,'board',B,C,{n:16});K.roof('gable',14.6,10.0,1.9,{y:h,dir:'z',c:'#4F6A5E',wall:['board',B],fas:C,over:.05,pipe:0});
 U.sc(0,7.72,Z+.09,2.25,()=>K.SHAPES.paw(C));for(const s of [-1,1])U.flat(s*4.9,6.1,1.25,1.3,Z,'petstore:up',{fc:C,cur:'#E8B9A4'});
 K.sign('gold','Wag & Whisker',0,4.86,Z,.66,{pw:7.4,ph:1.20,bg:'#6E2438',slot:'petstore:main',px:45,w:5.9});
 // the door is the big pad of a paw, four toes above it
 K.plate(C,0,0,Z+.05,[[-1.42,.0],[-1.42,2.7],[-1.25,3.25],[-.85,3.62],[-.3,3.80],[.3,3.80],[.85,3.62],[1.25,3.25],[1.42,2.7],[1.42,0],[.95,0],[.95,3.05],[-.95,3.05],[-.95,0]],.14,{e:.04,back:0});for(const [x,y,t] of [[-1.52,3.42,.5],[-.60,3.98,.16],[.60,3.98,-.16],[1.52,3.42,-.5]])K.plate('#E8A9A4',x,y,Z+.09,K.arc(0,0,.24,0,6.0,14,1.2),.16,{e:.05,rz:t,back:0});
 K.box(C,0,3.08,Z+.10,1.9,.10,.22,{no:'b'});
 // the small door
 K.plate(R,1.95,0,Z+.06,K.arc(0,.50,.33,Math.PI,0,8).concat([[.33,0],[-.33,0]]),.10,{e:.02,back:0});K.plate('#2F2428',1.95,.0,Z+.12,K.arc(0,.50,.23,Math.PI,0,8).concat([[.23,0],[-.23,0]]),.03,{e:.006,back:0});K.plate('#C9A46A',1.95,.0,Z+.15,K.arc(0,.44,.18,Math.PI,0,7).concat([[.18,.06],[-.18,.06]]),.02,{e:.004,back:0});U.t('also me',1.95,1.02,Z+.05,.13,{font:'hand',fill:'#7A2A3E'});
 // the puppy pen
 U.sw(p,-4.55,4.3,(w,H,d)=>{K.box('#D9B46A',0,.05,0,w-.1,.10,d-.1,{no:'bd',e:.03});for(let i=0;i<9;i++)K.box(C,-w/2+.25+i*(w-.5)/8,.30,.20,.10,.50,.04,{no:'b',e:.012});K.beam(C,-w/2+.1,w/2-.1,.42,.22,.07,.03,{no:'b'});U.pet(-1.25,.08,-.04,1.25,'#C98A4E',{c2:'#F4E2C4',ry:.3});U.pet(-.15,.08,-.08,1.1,'#F0E4D2',{c2:'#FFFFFF',ear:'#8A5A3A',ry:-.2});U.pet(.75,.08,-.02,1.2,'#5A4238',{c2:'#D9A86A',ry:-.4});
   U.g(g=>{g.add('toyball',1.45,.08,.05,{t:'#C8453A',s:1.3});g.add('bone',1.72,.12,-.05,{s:1.2,rz:.3});for(let i=0;i<7;i++)g.add(['sack:kibble,#E58A3A,.24,.36','sack:bird,#DDE8D2,.2,.29'][i%3===2?1:0],-1.75+i*.58,1.42,-d/2+.16,{s:1.25,ry:(i%3-1)*.12})});K.beam('#8A6A4A',-w/2,w/2,1.39,-d/2+.16,.05,.30,{no:'b'});},{c:R,back:'#B08A68',lamps:3,k:1.4,n:3,tc:['#5E9A86','#F2C14E','#E8A9A4','#6C86B4']});
 // the wall of tanks
 U.sw(p,4.75,3.9,(w,H,d)=>{for(let r=0;r<2;r++)for(let c=0;c<2;c++){const x=(c-.5)*1.84,y=.10+r*1.22,tw=1.66,th=1.0,zz=-.10;K.glow('petstore:main',2.0,()=>K.face('vc',['#2E86A0','#2E86A0','#7FD8D8','#7FD8D8'],[[x-tw/2,y,zz],[x+tw/2,y,zz],[x+tw/2,y+th,zz],[x-tw/2,y+th,zz]]));K.box('#E9CF96',x,y+.06,zz+.10,tw-.04,.12,.2,{no:'bd'});for(const s of [-1,1])K.box('#2F3E44',x+s*tw/2,y+th/2,zz+.12,.05,th+.06,.28,{no:'b',e:.01,j:0});for(const e of [0,1])K.box('#2F3E44',x,y+e*th,zz+.12,tw+.06,.06,.28,{no:'b',e:.01,j:0});
    K.glow('petstore:main',1.5,()=>{for(let i=0;i<3;i++){const q=['#F28A3A','#F2D24E','#E0504A','#F4F0E4','#8E6AC0'][(i+r*2+c)%5],fx=x-.5+i*.5,fy=y+.36+((i*7+c*3+r*5)%5)*.11,s=(i+c)%2?1:-1;K.sub(fx,fy,zz+.14,0,0,0,()=>{{const L=[[s*.13,0,0],[s*.07,.07,0],[-s*.05,.06,0],[-s*.10,.01,0],[-s*.10,-.01,0],[-s*.05,-.06,0],[s*.07,-.06,0]],T=[[-s*.09,0,0],[-s*.19,.08,0],[-s*.19,-.08,0]];if(s>0){K.face('vc',q,L);K.face('vc',K.dim(q,.85),T)}else{K.face('vc',q,L.reverse());K.face('vc',K.dim(q,.85),T.reverse())}};K.disk('#1B1920',s*.075,.02,.017,.014,5)})}K.tube('#4F9A5E',[[x+.62,y+.1,zz+.12],[x+.58,y+.4,zz+.12],[x+.65,y+.68,zz+.12]],[.03,.025,.006],4);K.tube('#6FB070',[[x-.7,y+.1,zz+.12],[x-.74,y+.34,zz+.12],[x-.66,y+.5,zz+.12]],[.03,.025,.006],4)})}},{c:R,back:'#4A5A62',lamps:0,lamp:0,k:1.2,n:2,tc:['#5E9A86','#F2C14E','#E8A9A4','#6C86B4']});
 K.awn('petstore',-4.55,3.76,4.7,{z:Z+.42,out:1.15,drop:.30,kind:'round',c:R,c2:C});K.awn('petstore',4.75,3.76,4.3,{z:Z+.42,out:1.15,drop:.30,kind:'round',c:R,c2:C});
 for(const [x,w] of [[-4.55,4.8],[4.75,4.4]])K.beam(R,x-w/2,x+w/2,3.52,Z+.22,.34,.46,{no:'b'});
 K.glow('petstore:main',1.2,()=>K.box('#F2D9A0',0,3.17,Z-.04,1.8,.16,.02,{no:'b',e:0,j:0}));
 // a water bowl with his name on it
 K.lathe('#6C8EBF',2.75,.0,Z+.92,[[.22,0],[.24,.24],[.19,.34],[.16,.34],[.15,.28],[0,.28]],12);U.solid(p,2.75,Z+.92,.24);
 FRO.rack.petstore=6.2;V21.line.petstore={y:7.32,fz:Z+.12}};
