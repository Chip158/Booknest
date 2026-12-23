// p-3.js  townsfolk group 3: Sol, Reed, Mabel, Marigold, Jot, Odalie, Captain Barnaby, Willa, Morel.
// A person = the colours of the species + a body build + clothes from the skin outwards + a few own things + the way he or she stands. Small own things first, then one look table each.
const p3L=(sp,o)=>Object.assign({},WSP[sp].pal,{sp},o),p3M=(c,t,o)=>w1Mt(c,t||'felt',o);
// a thing in the hand: s side, its middle moved by p, turned by r; sets the joint
const p3H=(c,s,p,r)=>{wBone=c.J(WJ.prop[s<0?0:1]);return c.pr(s).multiply(wkX(p||[0,0,0],r))};
// a flat plate with an own outline: O(a) = [x,y] in units, th thick, in the frame M (z = out)
const p3Plate=(M,O,th,m,o)=>{o=o||{};const n=WHI?o.n||20:o.nf||9,ce=o.ce||[0,0],J=WHI?[[0,0],[1,0],[1.02,.5],[1,1],[0,1]]:[[0,0],[1,.5],[0,1]];wkGrid(n,J.length-1,(u,v,i,j)=>{const p=O(u*6.28319),k=J[j][0];WV[0]=ce[0]+(p[0]-ce[0])*k;WV[1]=ce[1]+(p[1]-ce[1])*k;WV[2]=J[j][1]*th;WV[4]=J[j][1]>.4?1:.7;WV[11]=WV[0]/m.z;WV[12]=WV[1]/m.z;if(o.g)o.g(WV[0],WV[1],j)},m,{m:M,c:[ce[0],ce[1],th*.5]})};
// a small block with soft edges, for things a few centimetres big. low = colour of its lower third
const p3Block=(M,p,s,m,low)=>wkGrid(4,low?4:3,(u,v,i,j)=>{const a=i*1.5708+.7854,J=low?[0,1,1,1,0][j]:[0,1,1,0][j],y=low?[-1,-1,-.4,1,1][j]:[-1,-1,1,1][j];WV[0]=p[0]+Math.sign(Math.sin(a))*s[0]*.5*J;WV[2]=p[2]+Math.sign(Math.cos(a))*s[2]*.5*J;WV[1]=p[1]+y*s[1]*.5;WV[4]=y<0?.86:1;if(low&&j<2)wkMix(5,low,1)},m,{w:1,m:M,c:p});
const p3Box=(p,s,m,M,r)=>WHI?wkBox(p,s,m,{m:M,r}):p3Block(r?M.clone().multiply(wkX([0,0,0],r)):M,p,s,m);
// a dab of paint, a dot of enamel, a round label: a low dome
const p3Dot=(M,x,y,a,b,h,m,r,n)=>wkGrid(WHI?n||9:5,1,(u,v)=>{const t=u*6.28319,k=1-v,X=a*k*Math.sin(t),Y=b*k*Math.cos(t),C=Math.cos(r||0),S=Math.sin(r||0);WV[0]=x+X*C-Y*S;WV[1]=y+X*S+Y*C;WV[2]=.001+h*Math.pow(v,.6);WV[4]=.75+.25*v},m,{w:1,m:M,c:[0,0,-1]});
// a cord from the ends of the glasses past the cheeks and round the neck, drawn with the head
const p3Cord=(c,h,m,o)=>{if(!WHI)return;if(o.goose){for(const s of WS){const a=h.pt(s*(o.lon||84),o.lat==null?-4:o.lat,.008),b=[s*.135,-.16,.0],d=[s*.092,-.215,-.06],e=[0,-.2,-.108];wkTube([a,[a[0]*1.03,a[1]-.08,a[2]+.0],b,d,e],o.r||.0036,m,{nu:3,nv:18})}return}const S=c.S,yN=c.B.neck[0],H=p=>[(p[0]-WO[0])/WO[3],(p[1]-WO[1])/WO[3],(p[2]-WO[2])/WO[3]],b0=wBone;wBone=c.N;for(const s of WS){const a=h.pt(s*(o.lon||84),o.lat==null?-4:o.lat,.008),e=h.pt(s*((o.lon||84)+8),-30,.03),k=H(S.P(s*1.62,yN-.05,.05)),d=H(S.P(s*2.5,yN-.035,.045)),z=H(S.P(s*3.14,yN-.03,.045));wkTube([a,e,[wL(e[0],k[0],.75),k[1]+.035,wL(e[2],k[2],.7)],k,d,z],o.r||.0032,m,{nu:3,nv:12})}wBone=b0};
// a smear of paint on the skin of the head
const p3Smudge=(h,c,lo,la,r,q,col)=>h2Fleck(h,c.m.fur,(x,y,z)=>WSP[c.L.sp].paint(c,x,y,z),lo,la,r,q,wkHex(col));

// a patch sewn on a trouser leg: s side, T along the leg, w how wide the trousers are
function p3Patch(c,s,T,w,m){if(!WHI)return;const A=c.leg(s),r=w1Leg(c,w,.016),F=w1Limb(A,t=>wkCR(r,t/.64,[0,0]).map(v=>v+.014+.014*t/.64)),L=[];wBone=c.Lg(s);w1Panel((a,b,h)=>F((a-.5)*1.15+s*.12,T-(b-.5)*.125,h),4,4,.002,.006,p3M(m,'plaid'),A[2]);for(let i=0;i<=14;i++){const a=i/14*W1TP;F(wPw(Math.sin(a),.5)*.5+s*.12,T-wPw(Math.cos(a),.5)*.053,.0085);L.push([WV[0],WV[1],WV[2]])}w1Line(L,.011,w1Th(m[0],'#f6e6c4',.12),A[2])}
// =============================== 7. SOL, frog, the studio. Ageless, dreamy. Paints the rain, forgets lunch, never the light ===============================
FOLKB.sol=p3L('frog',{build:'lanky',h:1.97,fur:'#79b356',light:'#f1efc6',dk:'#4c8a45',iris:'#e0a324',nl:.05,
 wear:[['top',{c:'#f4ead4',t:'breton',c2:'#2f4463',z:.3,y0:'v0.8',off:.012,neck:'#f4ead4',end:.6,rib:'#f4ead4',cuff:1,cuffW:.05,hem:0,under:1}],['overalls',{c:'#c99a45',t:'splat',c2:'#3f8796',z:.55,g:.42,w:1.24,end:.64,hem:'turn',tc:'#dcbd78',st:'#fbe6b4',bare:0,bc:['#c99a45','splat','#c65a3c',.55]}],['kerchief',{c:'#2f7f86',c2:'#f3e3bd',a:.25,k:.92}]],
 feet:'frog',fore:{},shin:{t:.64},hand:{kind:'frog',curl:.24},hands:[null,{hold:1}],hat:['basque',{c:'#bb352d',z:-.1,y:.112,pitch:-.45,roll:-.12,k:.8}],
 own(c,h){if(h){if(WHI){p3Smudge(h,c,-56,-6,.03,.62,'#3f87b4');p3Smudge(h,c,-63,1,.017,.8,'#3f87b4');p3Smudge(h,c,20,20,.014,1.1,'#e2a93a')}return}WPR.brushes(c,{a:-.02,y:c.y(1.72),off:.05,cols:['#3f8f9c','#d9603a','#e9b93e']});WPR.rag(c,{a:-1.5,c:'#e9dcc4'});p3Patch(c,-1,.4,1.24,['#8a4f3c','plaid','#e9d3a4',.12])},
 hold(c){// the brush that measures the world, and a palette with six colours
  {const M=p3H(c,1,[-.02,.03,.01],[0,0,.06]);wkTube([[0,-.12,0],[0,.02,0],[0,.16,0]],[.0055,.0095,.008],c.m.wood,{nu:6,nv:3,m:M,c0:1});wkTube([[0,.155,0],[0,.195,0]],[.0105,.0105],c.m.steel,{nu:7,nv:2,m:M});wkTube([[0,.19,0],[0,.225,0],[0,.275,0]],[.0105,.0155,.002],p3M('#3f87b4','hair',{g:.9,z:.1}),{nu:8,nv:3,m:M})}
  const P=p3H(c,-1,[.05,.02,.06],[-1.35,0,-.25]),O=a=>{const r=.135*(1+.1*Math.cos(a*2+.5)-.2*wGs(((a-4.0+9.42)%6.283)-3.14,.34));return[-Math.sin(a)*r*1.22,Math.cos(a)*r*.88]};p3Plate(P,O,.011,p3M('#b98350','wood',{g:.8,s:.2,z:.3}),{n:24});if(WHI)[['#c23d35',-.09,.05,.026],['#e2a93a',-.03,.082,.024],['#f1e6cc',.042,.078,.026],['#3f87b4',.1,.034,.027],['#4c8a45',.112,-.026,.02],['#6b4a7a',.02,.02,.017]].forEach(([q,x,y,r],i)=>p3Dot(P.clone().multiply(wkX([0,0,.0112])),x,y,r,r*.82,.012,p3M(q,'felt',{s:.7,g:.2}),i))},
 P:{ch:[-.05,.1,-.03],hd:[-.02,-.02,-.14],w:'L',sway:.045,L:{at:[.4,'v2.75',.34],f:[-.35,.6,.7],n:[-.8,-.1,.35],p:[.75,-.8,-.1],lv:'up'},R:{at:[.2,'v1.12',.3],f:[-.5,.05,.85],n:[-.1,.98,.1],lv:'up'},feet:[[-.17,.07,.55],[.1,-.01,.35]]}});

// =============================== 31. REED, frog, the pier. Sixties, patient. Has said about forty words since spring, all of them useful ===============================
FOLKB.reed=p3L('frog',{build:'lanky',h:1.95,girth:1.06,belly:.03,fur:'#7d8a4a',light:'#e6dfb8',dk:'#4f5c33',nl:.045,qn:.48,qf:.17,mk2:'#5d6a38',nose:'#35402a',paw:'#7d8a4a',iris:'#b98a2e',eyeRest:'sleepy',F:{human:1},clay:[[[.15,-.12,.05],[.09,.06,.1],{k:.06,m:1}]],nk:1,
 wear:[['pants',{c:'#5d5546',t:'canvas',hem:'boot'}],['shoes',{k:'rain',c:'#4d5744'}],['jumper',{c:'#a34a3c',t:'moss',z:.13,neck:'crew',under:1,sleeves:'roll',rib:'#8f3f34',farOff:1}],['waistcoat',{c:'#8a7f4a',t:'canvas',square:1,zip:1,len:.35,vee:1.9,back:'#7d7343',st:'#d9cd98',s:.12,off:.03}]],
 hand:{kind:'frog',curl:.24},hands:[{hold:1},null],hat:['straw',{z:-.1,y:.1,pitch:-.42,k:.86,c:'#d3ad62',rb:'#7a3f35'}],
 own(c,h){if(h){// a grass stem in the corner of the mouth
   if(WHI){const p=h.front(.13,-.076,-.012);wBone=c.J(2);wkTube([p,[p[0]+.05,p[1]-.012,p[2]+.07],[p[0]+.11,p[1]+.012,p[2]+.13]],[.003,.0028,.0022],p3M('#8d8a3c','felt',{g:.3,s:-.1}),{nu:4,nv:5});wkTube([[p[0]+.1,p[1]+.006,p[2]+.122],[p[0]+.128,p[1]+.022,p[2]+.146],[p[0]+.15,p[1]+.042,p[2]+.164]],[.003,.0085,.001],p3M('#cdb765','hair',{z:.08}),{nu:6,nv:4})}return}
  if(!WHI){p3Front(c,'#a34a3c',.024,1.9);for(const s of WS)w1Slv(c,s,p3M('#a34a3c','moss',{z:.13}),{end:.68,ease:.021})}p3Pockets(c);p3Creel(c);p3Turn(c)},
 hold:c=>p3Rod(c),holdFar:1,
 P:{ch:[.24,.05,0],hd:[-.13,-.02,.04],w:'L',R:{at:[.33,'v1.3',.32],f:[-.3,.25,.9],n:[-.95,.1,-.2],lv:'up',keep:1},L:{on:'pocket'},feet:[[-.17,.08,.35],[.11,-.02,.2]]}});
// six pockets with flaps, and a patch of fleece with three flies on it
function p3Pockets(c){const k=w1K(c),of=c.x.of,m=p3M('#8a7f4a','canvas',{s:.12}),X=(x,y)=>c.S.ax(x*c.S.at(y)[0],y);if(!WHI)return;for(const [v,x,w,h] of [[.72,.62,.115,.115],[1.42,.6,.1,.095]]){const y=c.y(v);wBone=y<c.B.waist?c.C(.93):c.T;for(const s of WS)w1Pock(c,s*X(x,y),y,w*k,h*k,of,m,{flap:1,st:'#d9cd98',btn:['snap','#b98a4a',.0095],puff:.012})}
 const y=c.y(2.05);wBone=c.T;const a=X(.56,y);w1Pock(c,a,y,.095*k,.07*k,of,p3M('#efe3c8','sherpa',{z:.2}),{top:0,th:.012,round:.4});
 [['#c4452f',-.024,.012,.5],['#3f7f8c',.004,-.01,-.4],['#e2b43c',.028,.014,.9]].forEach(([q,x,d,r])=>{const M=c.S.on(a+x/c.S.da(a,y),y+d,w1Of(of,a,y)+.015).multiply(wkX([0,0,0],[0,0,r]));wkTube([[0,-.008,0],[0,.006,.002],[0,.022,0]],[[.001,.001],[.0042,.0035],[.002,.002]],p3M(q,'hair',{z:.06}),{nu:5,nv:3,m:M});wkGrid(4,1,(u,v)=>{const t=(u-.5)*1.7;WV[0]=Math.sin(t)*.017*v;WV[1]=.006-Math.cos(t)*.013*v;WV[2]=.003+.003*v},p3M(q,'hair',{z:.06}),{m:M,c:[0,0,-.1]})})}
// a willow creel on his left hip with a leather lid strap, on a strap across the chest
function p3Creel(c){const S=c.S,k=w1K(c),yN=c.B.neck[0]-.012,yb=c.y(.3),of=(a,y)=>w1Of(c.x.of||.03,a,Math.max(y,c.B.hip[1]-.2))+.004,le=p3M('#7a4a2c','leather',{s:.14,g:1.1}),wi=p3M('#c79a5c','straw',{c2:'#a27a45',z:.15,s:-.05,g:1});wBone=c.T;
 const F=w1Diag(c,.97,yb+.12,-.62,yN-.045,7),B=w1Diag(c,-.66,yN-.06,.97,yb+.12,6,1).map(q=>[q[0]-W1TP,q[1]]);w1Str(c,F.concat([[-1.75,yN-.022]],B),.034*k,.008,of,le,{n:34,rot:1});
 wBone=c.C(.93);const a=1.12,p=S.P(a,yb,w1Of(of,a,yb)+.068),M=wkX(p,[0,a,.03]);wkLathe((WHI?[[0,-.085,.6],[.08,-.085,.7],[.104,-.05,.9],[.106,.01,1],[.098,.045,.95]]:[[.09,-.085,.7],[.114,.045,1],[0,.075,1]]).map(q=>[q[0]*k,q[1]*k,q[2]]),wi,{nu:20,m:M,e:[1.5,.62]});if(!WHI)return;wkLathe([[.1,.04,.6],[.117,.045,1],[.114,.058,1],[.08,.074,1],[0,.08,1]].map(q=>[q[0]*k,q[1]*k,q[2]]),p3M('#b98a4e','straw',{c2:'#94703f',z:.11,s:-.05,g:1}),{nu:20,m:M,e:[1.5,.62]});
 wkGrid(3,5,(u,v,i)=>{const q=[-1,-.8,.8,1][i],P=0;WV[0]=q*.014*k;WV[1]=[.088,.076,.052,.034,.0,-.035][Math.round(v*5)]*k;WV[2]=[.03,.056,.079,.081,.078,.076][Math.round(v*5)]*k+(i%3?.004:0);WV[4]=i%3?1:.66},le,{m:M,c:[0,0,-.1]});w1Buck(M.clone().multiply(wkX([0,-.004,.084*k])),.017*k,.015*k,c.m.brass,{t:.0036})}
// waders turned down at the knee: the pale lining shows
function p3Turn(c){for(const s of WS){const m=p3M('#8f9576','felt',{s:.4,g:.4}),x=s*c.B.hip[0],y=.385;wBone=c.Ft(s);wkLathe((WHI?[[.078,y-.02,.4],[.089,y+.012,.8],[.099,y+.016,1],[.107,y-.02,1],[.104,y-.085,.95],[.094,y-.088,.6]]:[[.1,y+.014],[.103,y-.088]]).map(q=>[q[0],q[1],q[2]]),m,{nu:14,m:wkX([x,0,-.012]),e:[1,1.06],f:(u,v)=>1+.02*Math.sin(u*19+v*3)})}}
// the rod: cork grip, brass reel, a long tip that bends, line, red and white float
function p3Rod(c){const g=c.grip(-1),M=p3H(c,-1,[0,0,0],[.36,0,.56]),ck=p3M('#cfa574','felt',{g:1}),bl=p3M('#5b3a26','wood',{s:.4,g:.6});if(WHI)wkTube([[0,-.24,0],[0,-.1,0],[0,.16,0]],[.0125,.0155,.0135],ck,{nu:7,nv:3,m:M,c0:1,c1:1});const T=[[0,.15,0],[0,.6,.01],[0,1.02,.05],[0,1.34,.14]];wkTube(T,WHI?[.0085,.0068,.0048,.0026]:[.013,.012,.011,.009],bl,{nu:5,nv:9,mv:3,m:M,up:[1,0,0]});if(!WHI)return;
 for(const t of [.02,.5,.98]){const q=wkCR(T,t,[0,0,0]);wkTube([[-.007,q[1],q[2]],[.007,q[1],q[2]]],.0052,c.m.brass,{nu:5,nv:1,m:M})}const R=M.clone().multiply(wkX([0,-.15,.04],[0,0,1.5708]));wkLathe([[0,-.024],[.034,-.022],[.018,-.014],[.018,.014],[.034,.022],[0,.024]],c.m.brass,{nu:11,m:R});wkTube([[0,.024,0],[.022,.03,.0],[.024,.05,0]],.004,c.m.dark,{nu:5,nv:3,m:R});
 // the line falls straight down in the world: undo the lean of the rod
 const e=new THREE.Vector3(0,1.34,.14).applyMatrix4(M),ln=p3M('#f3ecd8','felt',{g:0}),x=e.x,y=e.y,z=e.z;wkTube([[x,y,z],[x,y-.3,z+.012],[x,y-.62,z]],.0018,ln,{nu:3,nv:4});wkLathe([[0,-.03],[.014,-.024],[.021,0]],p3M('#f3ecd8','felt',{s:.5}),{nu:8,m:wkX([x,y-.63,z])});wkLathe([[.021,0],[.0175,.014],[.004,.026],[.0,.05]],p3M('#c4452f','felt',{s:.5}),{nu:8,m:wkX([x,y-.63,z])})}

// =============================== 3. MABEL, owl, the bookstore. Sixties, tender, sharp. Has read everything twice, will not say how it ends ===============================
FOLKB.mabel=p3L('owl',{build:'pear',h:1.8,step:.2,xj:[{on:'pv',at:[0,0,0],step:1}],nl:.01,qn:.51,qf:.17,lash:1,eyeRest:'kind',
 wear:[['shoes',{k:'felt',c:'#9a5a4a'}],['gown',{c:'#7c5648',t:'glen',c2:'#d9b48c',g:.7,y1:'v0.4',len:-1.5,flare:.07,n:8,dp:.016}],['shirt',{c:'#f4e8d2',neck:0,sleeves:0,btn:'#e9d2a4'}],['coat',{c:'#a5a98a',t:'cable',g:.75,z:.24,len:-.12,close:'btn',neck:'shawl',nc:'#989d7e',nt:'rib',nz:.13,vee:1.45,n:2,wide:.5,bc:'#6e4428',pock:'patch',pflap:0,cuff:'rib',flare:.07,back:'none',lw:.08,sl:{far:0}}]],
 hand:{kind:'wing'},tail:null,
 own(c,h){if(h){WPR.specs(c,h,{k:'round',c:'#7a4426',r:.077,x:.098,y:.0});p3Cord(c,h,p3M('#c9964a','felt',{g:.3,s:.6}),{lon:80,lat:4});return}
  p3Lace(c);p3Lamp(c);p3Stool(c)},
 hold:c=>p3Poems(c),
 P:{ch:[.05,.05,0],hd:[-.02,.06,.13],w:0,R:{at:[.13,'v0.95',.35],f:[-.9,.05,.35],n:[-.1,.25,-.95]},L:{at:[.12,'v1.3',.33],f:[-.75,.35,.4],n:[-.2,.1,-.97],lv:'up'}}});
// the library stool behind her counter (only there while she stands on it: L.step)
function p3Stool(c){if(!WHI)return;const H=c.L.step,w=p3M('#8a5c3a','wood',{z:.22,s:.1,g:1});wBone=c.J(WJ.x);p3Block(null,[0,-.02,.04],[.56,.04,.4],w);for(const s of WS)p3Block(null,[s*.22,-H*.5-.02,.04],[.05,H-.04,.36],w)}
// a round lace collar with a scalloped edge
function p3Lace(c){const S=c.S,yN=c.B.neck[0]-.012,of=(a,y)=>Math.max(w1Of(c.x.of||.03,a,y),.03)+.008,m=p3M('#fbf3e2','dots',{c2:'#dccfb4',g:.8,z:.1,s:-.2});wBone=c.T;wkGrid(WHI?44:14,WHI?3:1,(u,v)=>{const a=.1+u*6.083,sc=Math.abs(Math.sin(a*5.5)),y=yN+.016-v*(.1+.022*sc+.03*Math.max(0,Math.cos(a)));S.pt(a,y,of(a,Math.min(y,yN-.02))+.006*Math.sin(v*3));WV[4]=.8+.2*v},m,{c:[0,yN-.1,0]})}
// a brooch: a small brass reading lamp with a green shade
function p3Lamp(c){if(!WHI)return;const M=w1At(c,{a:.72,y:'v2.02'},.006),b=c.m.brass;p3Dot(M,0,-.028,.016,.006,.005,b);wkTube([[0,-.026,.004],[0,.006,.006],[.006,.014,.006]],.0032,b,{nu:5,nv:3,m:M});wkTube([[-.008,.024,.006],[.03,.012,.006]],[[.0125,.008],[.0125,.008]],p3M('#3f7a4f','felt',{s:.7,g:.2}),{nu:7,nv:2,m:M,c0:2,c1:2})}
// the poems: a worn red book with five paper slips, held shut against the heart
function p3Poems(c){const g=c.grip(1),M=p3H(c,1,[-.09,.1,-.045],[-.12,.1,.14]),cv=p3M('#8c3f38','leather',{g:1.2,s:.12});p3Box([0,0,0],[.19,.255,.05],cv,M);if(!WHI)return;wkBox([.004,0,0],[.188,.262,.036],c.m.paper,{m:M});wkBox([0,.02,.0262],[.1,.05,.003],p3M('#d9b45c','felt',{s:.6,g:.3}),{m:M});[['#e2b43c',-.06,.03],['#5f8f86',-.032,.022],['#d9764a',.0,.034],['#8a6ab0',.03,.02],['#7fa05a',.06,.028]].forEach(([q,x,l],i)=>wkBox([x,.13+l*.5,-.012+i*.006],[.014,l+.02,.002],p3M(q),{m:M}))}

// =============================== 33. MARIGOLD, goose, the town clerk. Fifties, brisk. Every form in triplicate, every puddle out of her lobby ===============================
FOLKB.marigold=p3L('goose',{fur:'#dad2c2',light:'#e5ddcc',build:'pear',h:1.85,nl:.2,qn:.52,qf:.17,behind:.05,lash:1,eyeRest:'open',
 wear:[['gown',{c:'#8d8a96',t:'felt',len:-.85,flare:.11,pleat:1,n:13,dp:.024}],['jumper',{c:'#c3b0d6',t:'knit',neck:'crew',under:1,sleeves:0,rib:'#c3b0d6',farOff:1}],['cardigan',{c:'#8f78ac',vee:'v1.85',wide:.55,shawl:.2,band:.04,btn:'#f6efe0',y0:'v0.8',end:.7,by:[.16,.5,.84]}]],
 hand:{kind:'wing'},feet:'web',feetO:{k:1.2},tail:['fan',{n:5,l:.25,w:.085,up:.8,in:-.15,bend:.02}],
 own(c,h){if(h){WPR.specs(c,h,{k:'half',c:'#8a3f5a',r:.05});p3Cord(c,h,p3M('#d3a04c','felt',{g:.3,s:.7}),{lon:76,lat:2,goose:1});return}
  p3Front(c,'#c3b0d6',.03);p3Cuffs(c);p3Stamps(c);WPR.flower(c,{a:.62,y:'v2.0',c:'#e58a2e',k:1.5,n:8,hc:'#b8562a'})},
 hold(c){if(!WHI)return;p3Forms(c);p3Stamp(p3H(c,-1,[.02,-.02,.03],[.1,0,-.15]),2,'#c4452f',c)},
 P:{ch:[-.06,.05,0],hd:[.04,.26,.03],w:'L',sway:.05,roll:1.5,R:{at:[.28,'v1.75',.3],f:[-.4,.6,.7],n:[-.8,.0,.1],lv:'up'},L:{at:[.25,'v1.05',.2],f:[-.6,-.35,.7],n:[-.8,.2,-.4],lv:'up'}}});
// what shows of a jumper in the opening of a jacket, for the far version only
function p3Front(c,q,of,v){if(WHI)return;const yN=c.B.neck[0]-.01,y0=c.y(v||1.6);wBone=c.T;wkGrid(3,2,(u,t)=>{const y=wL(y0,yN,t);c.S.pt((u-.5)*wL(.5,1.5,t),y,of);WV[4]=.95},p3M(q,'knit'),{c:[0,yN-.2,-.2]})}
// black sleeve protectors with elastic at both ends
function p3Cuffs(c){for(const s of WS){const m=p3M('#3b3647','felt',{s:.25,g:.4}),A=c.arm(s),R=[[.68,-.004],[.69,.012],[.72,.006],[.8,.02],[.9,.016],[.955,.006],[.965,.012],[.975,-.004]],J=WHI?R:[R[1],R[3],R[6]];wBone=c.A(s);wkSweep(A,J.map(([T,e])=>{const r=c.armR(T,.02+e);return[T,r[0],r[1]]}),m,{nu:14})}}
// one rubber stamp: a turned handle on a block
function p3Stamp(M,k,col,c){const w=p3M('#a8683c','wood',{s:.35,z:.12});wkLathe((WHI?[[0,.055],[.0135,.05],[.0165,.036],[.0085,.004],[.0125,-.02]]:[[0,.055],[.0165,.036],[.0125,-.02]]).map(q=>[q[0]*k,q[1]*k]),w,{nu:8,m:M,flip:1});p3Block(M,[0,-.034*k,0],[.048*k,.032*k,.03*k],w,wkHex(col))}
// a leather belt with a row of stamps in loops
function p3Stamps(c){const y=c.y(.74),k=w1K(c),of=(a,q)=>.062;WG.girdle(c,{y,c:'#6b4630',w:.042,off:.056});const S=c.S;if(!WHI){for(const q of WS)w1Str(c,[[q*.42,y-.03*k],[q*1.05,y-.03*k]],.08*k,.03,of,p3M('#a8683c'),{});return}[[-.95,'#c4452f'],[-.72,'#3f7f8c'],[-.49,'#5f8f4a'],[.5,'#e2a93a'],[.73,'#8a3f5a']].forEach(([a,q],i)=>{wBone=c.C(.93);p3Stamp(S.on(a,y-.03*k,of(a,y)+.028),1.12*k,q,c);if(WHI)w1Str(c,[[a-.06,y-.004],[a,y-.004],[a+.06,y-.004]],.018,.026,of,p3M('#6b4630','leather'),{n:3})})}
// forms under the wing: a board with papers and a brass clip
function p3Forms(c){const M=p3H(c,1,[-.03,-.03,-.03],[0,-1.2,.12]);p3Box([0,0,0],[.23,.31,.012],p3M(WHI?'#8a5a34':'#d9c4a0','wood',{g:.8,z:.3}),M);if(!WHI)return;for(const [x,y,r,z] of [[.004,-.008,.03,.009],[-.004,-.004,-.02,.012]]){wkBox([x,y,z],[.21,.28,.003],c.m.paper,{m:M,r:[0,0,r]});}for(let i=0;i<4;i++)wkBox([-.02+(i%2)*.012,.06-i*.04,.0142],[.13-(i%3)*.03,.006,.001],p3M('#8f8a92'),{m:M});wkBox([0,.148,.012],[.07,.026,.016],c.m.brass,{m:M});p3Dot(M,.055,-.09,.026,.026,.0165,p3M('#c4452f'),0,10)}

// =============================== 34. JOT, crow, the mail. Thirties, cheeky. Reads no postcards. Well. Only the backs ===============================
FOLKB.jot=p3L('crow',{build:'sleek',h:1.9,girth:.94,qn:.455,qf:.17,eyeRest:'open',fur:'#353b52',mk:'#485890',light:'#93a5d6',dk:'#232841',beak:'#4b4d5a',iris:'#a8d0ee',browC:'#a9b8de',F:{human:1,cells:h1Lt,eye:Object.assign({},WSP.crow.eye,{w:.062,h:.062,lit:.26})},
 wear:[['shorts',{c:'#8d9098',t:'canvas',g:.5,end:.52,hem:'hem',bare:0,stripe:'#3a5a8a'}],['shirt',{c:'#f3e9d4',neck:'point',tuck:1}],['tie',{c:'#c65a38',t:'rib',sq:1}],['coat',{c:'#3f649c',t:'felt',len:.5,close:'dbl',neck:'notch',vee:1.9,pipe:'#f0e2c2',pock:'flap',bk:'dome',bc:'#d3a04c',cuff:'turn',cc:'#f0e2c2',n:2,flare:.02}]],
 hand:{kind:'wing'},feet:'bird',feetO:{r:.022,k:1.1},tail:['fan',{n:5,l:.3,w:.05,up:-.7}],hat:['cap',{k:.95,roll:-.1,y:.115,c:'#3f649c',bc:'#2f4a78',badge:['shield','#d3a04c'],cord:'#d3a04c',pipe:'#f0e2c2'}],
 own(c,h){if(h)return;WPR.satchel(c,{side:1,a:.85,c:'#8f5c34',w:.27,h:.21,cap:[[.3,'#c4452f'],[.42,'#3f7f8c','#f2d38a'],[.54,'#e2b43c','#7a3a2c'],[.66,'#6f9a5a'],[.78,'#f0e6d0','#c4452f']]});p3Post(c)},
 holdFar:1,hold(c){const M=p3H(c,-1,[.01,.09,.03],[0,.3,-.2]);p3Box([0,0,0],[.2,.13,.006],p3M('#f6ecd6','felt',{g:.3,s:-.05}),M);if(!WHI)return;for(const s of WS)wkTube([[s*.098,.062,.004],[0,-.004,.0045]],[[.0024,.001],[.0024,.001]],p3M('#c9b48c'),{nu:3,nv:2,m:M,up:[0,0,1]});p3Dot(M.clone().multiply(wkX([0,0,.004])),0,-.004,.014,.014,.005,p3M('#b8352e','felt',{s:.6,g:.2}))},
 P:{ch:[-.04,.1,.02],hd:[.02,.36,-.13],w:'R',sway:.04,R:{at:[.34,'v2.05',.3],f:[.1,.75,.6],n:[-.6,-.1,.6],lv:'up'},L:{at:[.33,'v0.72',.12],f:[-.25,-.8,.45],n:[-.9,-.3,0]},feet:[[-.1,-.01,.1],[.17,.07,.45]]}});

// letters that look out of the bag
function p3Post(c){if(!WHI)return;const k=w1K(c),y=c.y(.42),of=(a,q)=>w1Of(c.x.of||.03,a,q)+.004,p=c.S.P(.85,y,of(.85,y)+.034*k),M=wkX(p,[0,.85,.02]);wBone=c.C(.93);for(const [x,z,r,q] of [[-.05,-.012,.12,'#f4ead2'],[.02,-.002,-.08,'#e2cda6'],[.065,.01,.06,'#dfe6ea']])wkGrid(1,1,(u,v)=>{const a=(u-.5)*.095*k,b=(v-.35)*.1*k;WV[0]=(x+a*Math.cos(r)-b*Math.sin(r));WV[1]=.1*k+a*Math.sin(r)+b*Math.cos(r);WV[2]=z;WV[4]=.8+.2*v},p3M(q,'felt',{g:.3}),{m:M,c:[0,0,-1]})}

// =============================== 32. ODALIE STILLWATER, heron, the mayor. Sixties, stately. The room goes quiet before she speaks ===============================
FOLKB.odalie=p3L('heron',{light:'#d2cbbb',build:'wader',h:2.5,lapK:.5,eyeRest:'calm',lash:0,
 wear:[['shirt',{c:'#f1ebdf',neck:'stand',tuck:1,sleeves:0}],['coat',{c:'#53525b',t:'felt',len:-.62,close:'btn',neck:'peak',vee:1.75,n:3,cut:.42,tail:.12,nc:'#36343c',st:'#7b7984',cuff:'turn',cc:'#36343c',back:'vent',flare:.06,pock:'flap',bk:'dome',bc:'#cdb98a',lin:'#6b3f63'}],['sash',{c:'#75406c',edge:'#d9b45c',medal:'#d3a04c'}],['shoes',{k:'oxford',c:'#3a2f3a',lace:'#1f1c22',sock:0}]],
 hand:{kind:'wing'},tail:null,
 own(c,h){if(h)return;for(const s of WS)h2Leg(c,s,p3M('#6f6852','scale',{g:.8,z:.1,s:.12,c2:'#4c4a40'}),{y:1.1,r:.0185,th:[.7,'#8fa3b5']});p3Jabot(c);p3Pen(c)},
 hold:c=>p3Minutes(c),holdFar:1,
 P:{ch:[-.05,.04,0],hd:[.05,.2,.02],w:0,R:{on:'back'},L:{at:[.13,'v1.42',.3],f:[-.55,.35,.75],n:[-.75,.35,-.4],lv:'up'},wag:.4}});
// a small folded neckcloth with a pearl
function p3Jabot(c){if(!WHI)return;const M=c.S.on(0,c.B.neck[0]-.05,.036),m=p3M('#f7f1e4','felt',{g:.5});wBone=c.T;for(const [y,w,h,z] of [[-.075,.052,.075,.004],[-.035,.044,.06,.012]])wkGrid(WHI?8:3,2,(u,v)=>{const x=u*2-1;WV[0]=x*w*(.55+.45*v);WV[1]=y+h*.5-v*h+.006*Math.cos(x*9)*v;WV[2]=z+.008*Math.cos(x*9)*(.3+v)+.004;WV[4]=.78+.22*v},m,{m:M,c:[0,0,-.1]});if(WHI){wkBall([0,.006,.022],.0125,p3M('#f6f0e6','felt',{s:1,g:.05}),{nu:9,nv:6,m:M});w1Badge(M.clone().multiply(wkX([0,.006,.012])),'disc',.018,c.m.brass)}}
// a fountain pen in the breast pocket
function p3Pen(c){if(!WHI)return;const M=w1At(c,{a:-.78,y:'v2.02'},.008);w1Pock(c,-.78,c.y(1.98),.07,.018,c.x.of,p3M('#36343c'),{k:'welt',tilt:-.08});wkTube([[0,-.01,.004],[0,.045,.007]],[.0062,.0072],p3M('#75406c','felt',{s:.8,g:.2}),{nu:7,nv:2,m:M,c1:1});wkTube([[0,.008,.012],[0,.042,.0145]],.0022,c.m.brass,{nu:4,nv:2,m:M})}
// the minutes: three sheets folded once, with a plum ribbon
function p3Minutes(c){const M=p3H(c,1,[-.05,.1,.03],[-.1,-.3,.16]);for(let i=0;i<(WHI?3:1);i++)wkGrid(2,WHI?4:2,(u,v)=>{const y=(v-.5)*.26;WV[0]=(u-.5)*.17+i*.004;WV[1]=y+i*.006;WV[2]=-.02*Math.pow(Math.abs(v-.5)*2,1.5)+.007*i+.006;WV[4]=.86+.14*Math.abs(v-.5)*2},c.m.paper,{m:M});if(!WHI)return;wkBox([0,0,.024],[.178,.018,.004],p3M('#75406c'),{m:M});p3Dot(M.clone().multiply(wkX([0,0,.026])),.03,0,.015,.015,.006,p3M('#b8352e','felt',{s:.6}))}

// =============================== 37. CAPTAIN BARNABY, harbour seal, retired from the tugs. Seventies. The story is different every time, the storm is always bigger ===============================
FOLKB.barnaby=p3L('seal',{build:'elder',h:2,qn:.475,qf:.17,girth:1.15,belly:.04,eyeRest:'open',whisk:.2,
 wear:[['pants',{c:'#585f6b',t:'canvas',w:1.02,hem:'boot',end:.78}],['shoes',{k:'rain',c:'#3a3a40',o:{gl:.22}}],['jumper',{c:'#efe3cb',t:'cable',neck:'roll',under:1,rib:'#efe3cb',farOff:1}],['coat',{c:'#303a4f',t:'felt',len:-.32,close:'dbl',neck:'peak',vee:1.7,n:3,bk:'dome',bc:'#d3a04c',pock:'welt',lw:.105,cuff:'hem',flare:.05,st:'#4d5a78',sl:{seam:0},back:'belt'}]],
 hand:{kind:'flipper'},F:{human:1,brow:{x:.108,y:.098,w:.058,h:.03,tilt:4,flat:.4}},hat:['cap',{y:.145,c:'#efe6d2',bc:'#303a4f',pc:'#2a2a33',soft:.9,cord:'#d3a04c',badge:['disc','#d3a04c','#8a3f38']}],
 own(c,h){if(h){p3Tache(c,h);return}if(!WHI){p3Front(c,'#efe3cb',.03);const M=w1At(c,{a:-1.12,y:'v0.62'},.03);wkGrid(7,1,(u,v)=>{const a=u*6.28319,r=wL(.075,.045,v);WV[0]=Math.sin(a)*r*.9;WV[1]=Math.cos(a)*r*1.3-.06;WV[2]=.006},p3M('#d9c294'),{w:1,m:M,c:[0,0,-1]});return}WPR.rope(c,{a:-1.12,y:'v0.62',c:'#d9c294',k:1.05});WPR.pendant(c,{k:'whistle',c:'#d3a04c',l:.24,cord:'#8a3f38'})},
 hold:c=>p3Glass(c),
 P:{ch:[-.05,.08,0],hd:[-.05,-.1,.05],w:'R',R:{at:[.36,'v2.0',.3],f:[.15,.6,.75],n:[-.3,.2,.9],lv:'up'},L:{at:[.22,'v1.05',.36],f:[-.5,.05,.85],n:[-.75,.5,-.3],lv:'up',yw:0},feet:[[-.13,0,.25],[.18,.06,.35]]}});
// a sea dog's moustache: two combed sweeps over the whisker pads
function p3Tache(c,h){const m=wkMat('#f1ece0','hair',{c2:'#cfc6b4',g:.8,s:-.3,z:.2});wBone=c.J(2);for(const s of WS)for(const [x0,y0,x1,y1,w,z] of WHI?[[.012,-.05,.17,-.112,.03,.014],[.016,-.06,.13,-.132,.026,.01],[.02,-.042,.19,-.078,.022,.01]]:[[.012,-.05,.17,-.105,.05,.014]]){const P=[h.front(s*x0,y0,.004),h.front(s*wL(x0,x1,.35),wL(y0,y1,.18),z+.012),h.front(s*wL(x0,x1,.7),wL(y0,y1,.6),z+.012)],e=P[2],q=P[1];P.push([e[0]+(e[0]-q[0])*.75,e[1]+(e[1]-q[1])*.3+.004,e[2]+(e[2]-q[2])*.5]);wkTube(P,[[w*.5,.012],[w,.02],[w*.8,.017],[.003,.003]],m,{nu:8,nv:8,mv:3,up:[0,.3,1],c0:1,g:(u,t,S)=>{WV[4]=.8+.2*Math.abs(Math.sin(u*18))}})}}
// a brass spyglass, pulled out
function p3Glass(c){const M=p3H(c,1,[-.02,.02,.05],[1.25,-.5,0]),b=c.m.brass,l=p3M('#5a3426','leather',{s:.2});wkLathe([[0,-.14],[.017,-.14],[.019,-.13],[.0165,-.12],[.0165,-.03],[.0205,-.028],[.0215,.0],[.0215,.075],[.0275,.078],[.0285,.09],[.0285,.2],[.032,.203],[.032,.216],[.026,.218],[0,.214]],b,{nu:12,m:M});if(!WHI)return;wkLathe([[.0295,.095],[.0305,.098],[.0305,.192],[.0295,.196]],l,{nu:12,m:M})}

// =============================== 17. WILLA THORNBURY, young witch, the nursery. Twenty, eager. Talks to the ferns; the ferns are getting tired ===============================
FOLKB.willa=p3L('witch',{build:'slim',h:1.98,qn:.44,hairN:13,lapK:.42,qf:.18,eyeRest:'open',tieC:'#e2b43c',
 wear:[['legs',{from:.36,sock:{c:'#6b4a7a',t:'breton',c2:'#efe0c4',z:.17,top:.36}}],['shoes',{k:'work',c:'#8a5c38',lace:'#e2b43c'}],['shirt',{c:'#70526f',t:'felt',neck:'round',sleeves:'full',btn:'#e2b43c'}],['dress',{c:'#64804f',t:'cord',top:'pinafore',pock:1,st:'#f0dda4',len:-.62,flare:.13,btn:'#c79a4a'}]],
 hat:['witch',{c:'#322a48',rb:'#7a4f8a',patch:['#58804c','plaid','#e9d3a4'],fern:'#7fae5a',buckle:'#d3a04c'}],
 own(c,h){if(h)return;p3Seeds(c);if(!c.L.bare)p3Can(c)},
 hold:c=>p3Trowel(c),
 P:{ch:[.02,-.05,0],hd:[-.04,.1,.08],w:'R',sway:.045,R:{at:[.035,'v1.02',.27],f:[-.75,-.35,.5],n:[-.35,.2,-.9]},L:{at:[.035,'v1.12',.29],f:[-.75,-.35,.5],n:[-.35,.2,-.9],lv:'up'},feet:[[-.085,-.01,.12],[.1,.1,.2]]}});
// seed packets that look out of the pockets
function p3Seeds(c){if(!WHI)return;const y=c.y(.35),of=(a,q)=>w1Of(c.x.of||.03,a,q);wBone=c.C(.93);[[-.62,-.12,'#f3e6c8','#e58a2e'],[-.5,.1,'#dfe6d2','#c4452f'],[.58,-.05,'#f3e6c8','#8a6ab0']].forEach(([a,r,q,f])=>{const M=c.S.on(a,y+.075,of(a,y)+.012).multiply(wkX([0,0,0],[0,0,r]));p3Block(M,[0,0,0],[.055,.08,.004],p3M(q,'felt',{g:.4}));p3Dot(M.clone().multiply(wkX([0,.012,.003])),0,0,.014,.014,.003,p3M(f),0,6)})}
// a tiny watering can on a cord, a spool of twine at the hip
function p3Can(c){if(!WHI)return;const M=w1At(c,{a:-.02,y:'v1.78'},.018),b=c.m.brass;wkLathe([[0,-.016],[.014,-.016],[.013,.01],[.009,.012]],b,{nu:9,m:M});wkTube([[.012,-.01,0],[.024,.002,0],[.03,.012,0]],[.004,.0032,.0055],b,{nu:5,nv:3,m:M});wkTube([[-.012,.006,0],[-.024,.006,0],[-.022,-.01,0],[-.012,-.01,0]],.0022,b,{nu:4,nv:5,m:M});
 const T=w1At(c,{a:-1.25,y:'v0.88'},.03).multiply(wkX([0,0,0],[0,0,1.2]));for(const q of WS)wkLathe([[0,q*.036],[.026,q*.034],[.012,q*.026]],c.m.wood,{nu:9,m:T});wkLathe([[.012,-.027],[.0235,-.012],[.0235,.012],[.012,.027]],p3M('#d9bd84','rib',{z:.05}),{nu:9,m:T})}
// a trowel, blade down, both hands on the handle
function p3Trowel(c){const M=p3H(c,1,[-.03,.01,.035],[-.28,0,-.3]);wkTube([[0,.1,0],[0,.06,0],[0,-.05,0]],[.0135,.0165,.0125],c.m.wood,{nu:8,nv:4,m:M,c0:1});wkTube([[0,-.045,0],[0,-.1,.01],[0,-.13,.004]],[.007,.0065,.008],c.m.steel,{nu:6,nv:3,m:M});wkGrid(WHI?6:2,WHI?6:3,(u,v)=>{const x=u*2-1,w=.042*Math.pow(1-Math.pow(v,2.6),.6)*(.75+.25*Math.min(1,v*5));WV[0]=x*w;WV[1]=-.12-.17*v;WV[2]=.014*x*x*(1-v*.5)+.004;WV[4]=.9;WV[3]=0;if(v>.62)wkMix(5,wkHex('#6b4a33'),.7*wkSm(.62,.8,v+.1*Math.sin(u*9)))},c.m.steel,{m:M,c:[0,-.2,.2]})}

// =============================== 29. MOREL, gnome, the forager. Old, content. Knows where the chanterelles are and will tell you a different place ===============================
FOLKB.morel=p3L('gnome',{build:'small',h:1.35,headH:.5,girth:1.12,belly:.03,qn:.47,qf:.16,beardN:12,eyeRest:'kind',beard:.9,skin:'#e3a67e',fur:'#e3a67e',
 wear:[['pants',{c:'#8a5a3c',t:'canvas',w:1.1,get end(){return WHI?.72:.97},knee:[[-1,'#5f7a8a','plaid','#e2d2a8']]}],['shoes',{k:'wrap',c:'#7a4a2c'}],['coat',{c:'#7b7a45',t:'felt',len:-.45,close:'btn',neck:'rib',nc:'#8a5a34',nt:'leather',n:1,bl:.42,flare:.12,cuff:'turn',cc:'#8a5a34',ct:'leather',pock:'none',back:'none',bc:'#b98350'}],['girdle',{c:'#6b4228',lv:.95,w:.05}]],
 hand:{kind:'human'},hands:[{hold:1},null],hat:['morel',{c:'#b08a58',c2:'#6e4c30',k:.96,nu:24,nv:13}],
 own(c,h){if(h)return;p3Basket(c);p3Knife(c)},
 hold:c=>p3Staff(c),holdFar:1,
 P:{ch:[.12,.04,0],hd:[-.12,.05,.05],w:'R',R:{at:[.34,'v1.75',.27],f:[-.35,.15,.9],n:[-.95,.0,-.2],p:[.8,-.7,-.2],lv:'up',keep:1},L:{on:'belly',v:1.02}}});
// a hazel staff, leather round the grip, one leaf still on
function p3Staff(c){const M=p3H(c,-1),y0=-c.y(1.75)+.043,w=p3M('#8a6238','wood',{g:1,s:.1,z:.16});wkTube([[.0,y0,0],[.012,y0*.5,.01],[-.004,0,0],[.01,.2,.0],[-.006,.36,.0],[.03,.47,.0],[.09,.49,.01],[.115,.43,.012]],[.0165,.0155,.016,.0155,.016,.0165,.014,.008],w,{nu:WHI?7:3,nv:WHI?20:4,mv:4,m:M,up:[0,0,1],c0:WHI?1:0,c1:WHI?1:0,f:WHI?(u,t)=>1+.14*Math.sin(t*31)*Math.sin(u*6.28+t*5):null});if(!WHI)return;wkCuff([[0,-.06,0],[0,.06,0]],.5,.0175,.1,.004,p3M('#5e3823','leather',{s:.1}),{nu:9,m:M});wkTube([[.012,.27,.012],[-.03,.31,.04],[-.075,.315,.05]],[.006,.004,.002],w,{nu:5,nv:3,m:M});for(const [x,y,z,r] of [[-.075,.315,.05,1.2],[-.04,.325,.045,.3]])wkGrid(4,4,(u,v)=>{const q=(u*2-1)*.02*Math.sin(Math.min(1,v*.95+.05)*3.1);WV[0]=q;WV[1]=v*.075;WV[2]=.004*Math.cos(u*6);WV[4]=.8+.2*Math.abs(u*2-1)},c.m.leaf,{m:M.clone().multiply(wkX([x,y,z],[.5,0,r])),c:[0,.03,-.1]})}
// a pack basket of willow with chanterelles, on two leather straps
function p3Basket(c){const S=c.S,k=w1K(c),yN=c.B.neck[0]-.012,out=(c.x.out||.03),y=c.y(1.55),z=S.P(3.1416,y,out)[2]-.105,wi=p3M('#c4965a','straw',{c2:'#86602f',z:.15,s:-.05,g:1.3}),M=wkX([0,y,z],[.06,0,0]);wBone=c.T;wkLathe(WHI?[[0,-.19,.5],[.095,-.19,.7],[.125,-.02,.95],[.142,.13,1],[.153,.137,1],[.15,.157,1],[.13,.15,.7],[0,.11,.4]]:[[.09,-.19,.7],[.147,.15,1],[0,.13,.7]],wi,{nu:20,m:M,e:[1.12,.74]});
 const g=p3M('#e2a53a','felt',{s:.1,g:.6}),b=p3M('#9a7048','felt',{g:.8,s:.1});for(const [x,h,d,r,a,q] of WHI?[[-.065,.13,.0,1.1,.35,0],[.03,.15,-.02,1.3,-.2,0],[.09,.125,.03,.95,-.5,0],[-.015,.13,.055,1,.1,1]]:[[0,.14,.01,1.9,0,0]])wkLathe((WHI?[[.012,.0,.7],[.015,.03,.8],[.046,.072,1],[.05,.08,1.05],[.0,.056,.8]]:[[.015,.03,.8],[.05,.08,1.05],[.0,.056,.8]]).map(p=>[p[0]*r,p[1]*r,p[2]]),q?b:g,{nu:9,m:M.clone().multiply(wkX([x,h-.03,d],[.2,0,a])),f:(u,v)=>v>.5?1+.09*Math.sin(u*18.85+r*4):1});
 const le=p3M('#6b4228','leather',{s:.14});for(const s of WS)gStrip(c,[[s*2.65,y+.04],[s*2.35,yN-.05],[s*1.6,yN-.03],[s*1.02,yN-.08],[s*.86,c.y(1.9)],[s*1.05,c.y(1.3)],[s*1.7,c.y(1.12)],[s*2.5,c.y(1.1)]],.036,.009,out+.006,le,{n:24,rot:1})}
// a short knife with a brush at its end, in a sheath on the belt; an acorn for a button
function p3Knife(c){if(!WHI)return;const M=w1At(c,{a:1.02,y:'v0.6'},.012);wBone=c.C(.93);wkTube([[0,.05,0],[0,-.03,.004],[.01,-.1,.002]],[[.0215,.009],[.0205,.009],[.006,.005]],p3M('#5e3823','leather',{s:.15}),{nu:8,nv:5,m:M,c1:1,up:[0,0,1]});wkTube([[0,.045,.004],[-.004,.12,.01]],[.0115,.0135],p3M('#a8683c','wood',{s:.3,z:.12}),{nu:7,nv:2,m:M,c1:0});wkTube([[-.004,.118,.01],[-.006,.135,.011],[-.01,.165,.012]],[[.012,.01],[.0145,.011],[.017,.008]],p3M('#e6d3a6','hair',{z:.07}),{nu:7,nv:3,m:M,c1:1});
 const A=w1At(c,{a:-.03,y:'v0.35'},.012);wBone=c.C(.93);wkBall([0,-.008,.006],[.0145,.02,.013],p3M('#b9803c','felt',{s:.6,g:.3}),{nu:9,nv:6,m:A});wkBall([0,.011,.006],[.0175,.0105,.0155],p3M('#6b4a2c','moss',{z:.05}),{nu:9,nv:5,m:A});wkTube([[0,.02,.006],[.003,.033,.006]],.003,c.m.wood,{nu:4,nv:2,m:A})}
