// ==== s5: the tools for the people's tables (they used to live inside p-9.js, where nobody else could reach them). Shared by all p files:
// L9(head,{table}) a person · Z9(colour,{}) the moulded shoe · C9('level') cuts what a coat hides · sc9(front,back) cuts the scalp under hair or hat · M9(colour,cloth,{}) material · H9 mitten · T9(c,side,[x,y,z],[turn],k) frame of a thing in the hand
// patch9 the mended gingham patch · bow9 a bow · wave9 the wave beside a big head · garments s9cull s9trunk s9in d9coat s9hem ====
// a wave beside the head, not behind it: these heads are wider than the shoulders
const wave9={wave(q,i,s,t){if(!i)return null;const B=q.B,l=q.al,w=Math.sin(t*9.5),r=.29*(q.L.hs||1)+.1,G=q.L.wv||[0,0];/* wv = the waving hand that much further out and higher: his stays below the chin */return{T:[s*(Math.min(B.sh[0]+l*(G[0]?.86:.8),r+.06+G[0])+l*.09*w),B.sh[1]+l*(.4-.02*w*w)+G[1],B.sh[2]+l*.26],p:[s*.7,-.95,-.05],f:[s*(.2+.34*w),1,.04],n:[0,0,1]}}};
// a moulded shoe (A) in the size of B's: ['zshoe',{...}]
const Z9=(c,o)=>['zshoe',Object.assign({c,sc:'#6b4a34',seam:'#ffe9c4',ease:.014,cy:.92,turn:2},o)];
// cuts away what nobody sees (trousers under a coat, the back under a pack): hid(x,y,z,c) of everything drawn before it, near and far
WG.s9cull=(c,o)=>{mfCull(0,(x,y,z)=>o.hid(x,y,z,c))};
// the same, but only what hangs on the trunk (never a sleeve): f(angle, y, c)
WG.s9trunk=(c,o)=>{if(!WHI)return;const J={0:1,1:1,19:1,20:1,21:1,22:1};let q=0;for(let i=0;i<wi;i+=3){let n=0;for(let k=0;k<3;k++){const v=wI[i+k];let w=0;for(let e=0;e<4;e++)if(J[wSi[v*4+e]])w+=wSw[v*4+e];if(w>=250&&o.hid(Math.atan2(wP[v*3],wP[v*3+2]),wP[v*3+1],c))n++}if(n===3)continue;wI[q++]=wI[i];wI[q++]=wI[i+1];wI[q++]=wI[i+2]}wi=q};const C9=v=>['s9cull',{hid:(x,y,z,c)=>y>c.y(v)}];
// clothes are cut with an inner side; nobody ever sees it (the material is double sided, so no hole appears). Drops what hangs on the trunk and faces inwards
WG.s9in=c=>{if(!WHI)return;const J={0:1,1:1,19:1,20:1,21:1,22:1};let o=0;for(let i=0;i<wi;i+=3){let x=0,z=0,nx=0,nz=0,ok=1;for(let k=0;k<3;k++){const v=wI[i+k];let w=0;for(let e=0;e<4;e++)if(J[wSi[v*4+e]])w+=wSw[v*4+e];if(w<250){ok=0;break}x+=wP[v*3];z+=wP[v*3+2];nx+=wNn[v*3];nz+=wNn[v*3+2]}if(ok&&(x*nx+z*nz)/((Math.hypot(x,z)||1)*3)<-.4)continue;wI[o++]=wI[i];wI[o++]=wI[i+1];wI[o++]=wI[i+2]}wi=o};
// scalp under hair or hat: line(lon) in degrees
const sc9=(f,b)=>lo=>wL(f,b,.5-.5*Math.cos(lo*WD));
// the coat of C on a body of this kit
WG.d9coat=(c,o)=>{c.L.Y=t=>wL(c.y(0),c.B.neck[0],t);WG.mfCoat(c,o)};
const L9=(sp,o)=>Object.assign({sp,crow:0,whisk:0,cap:7000,act:wave9},o,{wear:o.wear.concat([['s9in',{}]])}),M9=(c,t,o)=>w1Mt(c,t||'felt',o),H9={kind:'mitt'};
// a thing in the hand: s side
const T9=(c,s,p,r,k)=>{wBone=c.J(WJ.prop[s<0?0:1]);return c.pr(s).multiply(wkX(p||[0,0,0],r,k))};
const Sh9=(k,c,o)=>['shoes',Object.assign({k,c,turn:0,o:Object.assign({th:.092,H:.105},(o||{}).o)},o,(o||{}).o?{o:Object.assign({th:.092,H:.105},o.o)}:{})];
// everybody wears one mended place: the blue gingham of Mocha's own patch, sewn on with his lilac thread (stitches that climb over the edge)
const patch9=(M,w,h,bone)=>{if(bone)wBone=bone;if(!WHI)return;const m=M9('#f2f5fc','plaid',{c2:'#9fb9e2',z:.085,g:.2,s:-.3}),q=M9('#8674b0','felt',{g:.1});wkGrid(3,3,(u,v)=>{WV[0]=(u-.5)*w;WV[1]=(v-.5)*h;WV[2]=.004-.03*((u-.5)*(u-.5)*w/.1*.35);WV[4]=1},m,{m:M,c:[0,0,-.2]});for(let e=0;e<4;e++)for(let i=0;i<4;i++){const x=(-.375+i*.25)*(e%2?h:w)*1.04,y=(e%2?w:h)*.5,c=[1,0,-1,0][e],d=[0,1,0,-1][e];wkGrid(1,1,(u,v)=>{const X=x+(u-.5)*.0085+(v-.5)*.006,Y=y+(v-.5)*.034;WV[0]=X*c-Y*d;WV[1]=X*d+Y*c;WV[2]=.0085-.03*WV[0]*WV[0]/(w*.1)*.35},q,{m:M,c:[0,0,-.2]})}};
// a fat little bow: two round loops, a knot, two short ends
const bow9=(M,k,m)=>{for(const s of WS){wkBall([s*.056*k,.012*k,0],[.054*k,.038*k,.022*k],m,{nu:15,nv:9,m:M,r:[0,0,s*.28],f:()=>{const q=wkSm(-.9,.5,WV[0]*s/(.054*k));WV[1]*=.35+.65*q;WV[4]=.74+.26*q}});wkBall([s*.03*k,-.045*k,-.002],[.018*k,.036*k,.012*k],m,{nu:10,nv:6,m:M,r:[0,0,s*.45]})}wkBall([0,0,.006*k],[.021*k,.022*k,.022*k],m,{nu:10,nv:7,m:M})};
// a line of big hand stitches along the hem of the garment before it
WG.s9hem=(c,o)=>{if(!WHI)return;const y=c.v(o.y),of=c.x.of||(()=>.03),a=o.a||0;wBone=c.C(.93);w1Sti(c,Array.from({length:17},(_,i)=>[wL(a-3.1416,a*-1+3.1416,i/16),y+(o.w||0)*Math.sin(i)]),(a,q)=>w1Of(of,a,q)+(o.off||.004),w1Th(o.b||'#6d5f7c',o.c),o.n||34)};
