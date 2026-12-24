// p-4.js  townsfolk group 4: Vesper, Clem, Hollis, Luma, Dot, Ambrose, the little ghosts Fennel, Tuffet and Hush, Tamarack the December visitor, and the plain crowd. (Pepper has her own builder in h1.js.)
// A person = the colours of the species + a body build + clothes from the skin outwards + a few own things + the way he or she stands. Small things that belong to one person are built right above the look table.
const r4L=(sp,o)=>Object.assign({},WSP[sp].pal,{sp},o),r4M=(c,t,o)=>w1Mt(c,t||'felt',o),R4P=6.28319;
// a flat dome of felt or enamel on a frame M; n points round
const r4Dot=(M,x,y,a,b,h,m,n)=>wkGrid(WHI?n||9:5,1,(u,v)=>{const t=u*R4P,k=1-v;WV[0]=x+a*k*Math.sin(t);WV[1]=y+b*k*Math.cos(t);WV[2]=.001+h*Math.pow(v,.6);WV[4]=.7+.3*v},m,{w:1,m:M,c:[0,0,-1]});
// a thin box without waste: s = [w,h,d]
const r4Box=(M,s,m,o)=>wkGrid(4,3,(u,v,i,j)=>{const X=[-1,1,1,-1,-1][i],Z=[1,1,-1,-1,1][i],e=j===0||j===3?0:1;WV[0]=X*s[0]*.5*e;WV[2]=Z*s[2]*.5*e;WV[1]=(j<2?-.5:.5)*s[1];WV[4]=j<2?.84:1},m,Object.assign({m:M},o||{}));

// ---------- 22 Clem: busker on the promenade. Thin as a rake, warm as soup; the daisy between his ribs is from a child who listened ----------
// a ukulele across the belly, on the chest joint: x runs from the end of the body to the head of the neck
const r4Uke=(c,o)=>{const S=c.S,y=c.y(1.02),z=S.at(y)[3]+S.at(y)[1]+.085,M=wkX([-.075,y,z],[.1,.06,.42]).scale(new THREE.Vector3(o.k,o.k,o.k)),w=t=>.098*Math.pow(Math.max(0,1-Math.pow(Math.abs(t+.42)/.6,2.6)),.5)*wkSm(.34,.1,t)+.076*Math.pow(Math.max(0,1-Math.pow(Math.abs(t-.46)/.54,2.6)),.5)*wkSm(-.02,.28,t),n=WHI?28:12,f=r4M('#c98a4a','wood',{c2:'#a5682f',g:.8,s:.35,z:.3}),sd=r4M('#7a4526','wood',{g:.8,s:.3,z:.3}),dk=r4M('#3a261c','felt',{g:.3,s:.3}),st=r4M('#f3e9d6','felt',{g:0});wBone=c.J(1);
 const E=i=>{const a=i/n*R4P,t=-Math.cos(a);return[t*.135,Math.sign(Math.sin(a))*(Math.abs(Math.sin(a))<.02?0:w(t))]};
 wkGrid(n,WHI?4:2,(u,v,i,j)=>{const e=E(i%n),k=WHI?[0,1,1.02,1.02,0][j]:[0,1.02,1.02][j],zz=WHI?[.031,.031,.026,-.026,-.029][j]:[.03,.026,-.03][j];WV[0]=e[0]*k;WV[1]=e[1]*k;WV[2]=zz;if(j<(WHI?2:1)){for(let q=0;q<3;q++)WV[5+q]=f.c[q];WV[4]=1.02}WV[4]*=j>2?.8:1;WV[11]=WV[1]/.3;WV[12]=WV[0]/.3},WHI?sd:f,{w:1,own:1,m:M,c:[0,0,0]});
 wkTube([[.11,0,.018],[.25,0,.02],[.335,0,.016]],[[.0185,.013],[.0155,.011],[.0145,.01]],dk,{nu:7,nv:2,m:M,up:[0,0,1],c1:1});r4Box(M.clone().multiply(wkX([.375,0,.01],[0,.12,Math.PI/2])),[.052,.08,.016],sd);if(!WHI)return;
 r4Dot(M,.032,0,.03,.03,.0,dk,14);wkGrid(16,1,(u,v)=>{const a=u*R4P,r=.031+.007*v;WV[0]=.032+Math.sin(a)*r;WV[1]=Math.cos(a)*r;WV[2]=.0325},r4M('#f3e0b4','stitch',{c2:'#7f3f2a',g:.7,z:.06,s:.1}),{w:1,m:M,c:[0,0,-1],decal:1});r4Box(M.clone().multiply(wkX([-.075,0,.036])),[.014,.058,.008],dk);
 for(let i=0;i<4;i++)wkGrid(1,1,(u,v)=>{WV[0]=wL(-.075,.37,u);WV[1]=(i-1.5)*(.0085-.003*u)+(v-.5)*.0018;WV[2]=.042-.012*u},st,{m:M,c:[0,0,-1]});for(let i=0;i<4;i++)wkBall([.362+(i%2)*.028,(i<2?1:-1)*.034,.008],[.008,.007,.007],r4M('#f3e9d6','felt',{s:.6,g:.1}),{nu:6,nv:4,m:M})};
// a knitted waistcoat worn open over the hoodie: shell, ribbed edge, ribbed arm holes
const r4Vest=(c,o)=>{const S=c.S,m=r4M(o.c,o.t||'cable',{g:1.05,s:-.45,z:.34}),rb=r4M(wkMul(m.c,.86),'rib',{s:-.4,z:.13}),yN=c.B.neck[0]-.016,y0=c.y(o.len),e=y=>o.open+.16*wkSm(yN-.1,yN,y)-.05*wkSm(c.B.waist,y0,y),off=w1Off(c,{},.03)+(WHI?0:.016),fo=w1Fold(c,{y0,flare:.012,amp:.006}),of=w1Shell(c,m,{y0:y0+.03,y1:yN,e,off,th:.016,fo,nu:26,nv:9});w1Out(c,of,off+.016);const P=[];for(let i=0;i<=8;i++){const y=wL(y0+.006,yN-.02,i/8);P.push([e(y)+.02,y])}P.push([1.3,yN-.004],[2.3,yN],[W1PI,yN]);if(!WHI)return;w1Str(c,P.concat(P.slice(0,-1).reverse().map(q=>[W1TP-q[0],q[1]])),.036,.013,(a,y)=>of(a,y)-.004,rb,{n:34});w1Str(c,Array.from({length:9},(_,i)=>[e(y0)+(W1TP-2*e(y0))*i/8,y0+.024]),.052,.012,(a,y)=>of(a,y)-.006,rb,{n:26,rot:1});if(WHI)for(const s of WS){const q=wkCR(w1Arm(c,.03,.4),.42,[0,0]);wBone=c.A(s);w1Ring(c.arm(s),.165,q,[[-.02,-.008,.6],[-.015,.01],[.013,.01],[.018,-.006,.6]],rb,{nu:16})}wBone=c.T};
WPR.r4uke=r4Uke;WG.r4vest=r4Vest;

WSP.moth.ruffs.forEach((r,i)=>{r.n=[9,5,6][i]});   // she wears a smock over her own collar: a little less of it is enough

// ---------- 25 Ambrose: the concierge of the Fogwell since 1893. He floats a hand's breadth above the carpet and bows from the waist ----------
// a sheet with a waist and shoulders: he was a gentleman before he was a ghost
WBD.r4gent=Object.assign({},WBD.sheet,{ro:[[-2,.375,.325,.335,0],[-1,.318,.272,.282,0],[0,.258,.22,.228,0],[1,.204,.17,.176,0],[1.5,.203,.165,.172,0],[2,.214,.158,.166,0],[2.55,.2,.14,.146,0],[2.85,.158,.12,.128,0],[3.0,.138,.116,.122,0],[3.4,.142,.12,.126,0]],sh:[.19,.05],hd:.57,nl:.02});

