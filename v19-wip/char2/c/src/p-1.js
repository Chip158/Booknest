// p-1.js  townsfolk group 1: Wendell, Juniper, Gus, Rosalind, Basil, Bea, Pearl, Tabitha, Honey.
// A person = the colours of the species + a body build + clothes from the skin outwards + a few own things + the way he or she stands. Their own small things are built first, then one look table each.
const q1L=(sp,o)=>Object.assign({},WSP[sp].pal,{sp},o),q1M=(c,t,o)=>w1Mt(c,t||'felt',o);
// L.tint = [[x,y,rx,ry,colour,strength],...] soft colour on the face (eye shadow, a pale muzzle, berry juice), head units, both sides
for(const k of ['raccoon','otter','bear','rabbit','fox','beagle','possum','cat']){const S=WSP[k],P=S.paint;S.paint=function(c,x,y,z){P.call(S,c,x,y,z);const T=c.L.tint;if(T&&z>-.02)for(const t of T){const d=Math.exp(-Math.pow((Math.abs(x)-t[0])/t[2],2)-Math.pow((y-t[1])/t[3],2))*t[5],h=wkHex(t[4]);wkMix(5,h,d);wkMix(8,h,d)}}}
// density: draw something with fewer (or more) points. q1Lo(near,far,f)
const q1Lo=(k,q,f)=>{const n=WQN,z=WQK;WQN=n*k;WQK=z*(q||k);const r=f();WQN=n;WQK=z;return r};
// a garment of the wardrobe drawn with fewer points: ['q1q',{as:'shoes',q:.7,qf:1,...its own options, fo:{options that differ from far}}]
WG.q1q=(c,o)=>{if(!WHI&&o.fo)o=Object.assign({},o,o.fo);q1Lo(o.q||1,o.qf||1,()=>WG[o.as](c,wkDef(c,o.as,o)))};
// a garment that is only in the far version (a cheap stand-in for a layer that is mostly hidden)
WG.q1far=(c,o)=>{if(!WHI)WG[o.as](c,wkDef(c,o.as,o))};
// a flat dome of felt or enamel on a frame M
const q1Dot=(M,x,y,a,b,h,m,r,n)=>wkGrid(WHI?n||9:5,1,(u,v)=>{const t=u*6.2832,k=1-v,X=a*k*Math.sin(t),Y=b*k*Math.cos(t),C=Math.cos(r||0),S=Math.sin(r||0);WV[0]=x+X*C-Y*S;WV[1]=y+X*S+Y*C;WV[2]=.001+h*Math.pow(v,.6);WV[4]=.7+.3*v},m,{w:1,m:M,c:[0,0,-1]});
// ---- cheap versions for far away: from 14 units on only shape and colour count
// a tail as one tube through the same points (from the joint: side, up, back), the last part (from t0) in the second colour
const q1Tail=(c,o,P,R,m,t0,wx)=>{const q=c.B.tail,k=o.k||1;wBone=(x,y,z,u,v)=>{WB[0]=13;WB[1]=14;WB[2]=wkSm(.3,.62,v)};wkTube(P.map(p=>[p[0]*(o.side||1)*k*(wx||1),q[0]+p[1]*k,q[1]-p[2]*k]),R,m,{nu:20,nv:25,mv:5,c0:0,c1:0,g:(u,t)=>{WV[3]=t>t0?1:0}})};
// legs with socks: one tube each. The sock begins at T
WG.q1legs=(c,o)=>{if(WHI)return q1Lo(.8,1,()=>WG.legs(c,o));const m=wkMat(c.L.fur,'fur',{c2:o.sock.fc||o.sock.c,g:.6});for(const s of WS){wBone=c.Lg(s);const A=c.leg(s);wkTube((t,q)=>wkCR(A,.42+.58*t,q),[c.legR(.45,-.01),c.legR(.72,-.012),c.legR(1,-.004)],m,{nu:20,nv:10,mv:2,c0:0,c1:0,g:(u,t)=>{WV[3]=.42+.58*t>o.sock.top-.02?1:0}})}};
// a hat as one turned shape on the head: rows [radius, height] around a middle [y,z] and a pitch; the second colour between rows a and b
const q1Hat=(m,R,o)=>wkLathe(R,m,{nu:45,m:wkX([0,o.y,o.z],[o.pitch,0,o.roll||0]),c:[0,0,0],e:[1,o.d||1],g:(u,v)=>{WV[3]=o.b&&v>=o.a&&v<=o.b?1:0}});
WHAT.q1toque=(c,h,o)=>{if(WHI)return WHAT.toque(c,h,o);q1Hat(o.c,[[.255,-.03],[.262,.05],[.21,.135],[.01,.19]],{y:.095,z:-.03,pitch:-.2,d:.9})};
WHAT.q1straw=(c,h,o)=>{if(WHI)return q1Lo(.86,1,()=>WHAT.straw(c,h,o));q1Hat(q1M('#cfae72','straw'),[[.2,-.004],[.375,-.012],[.205,.02],[.165,.105],[.01,.125]],{y:.112,z:-.03,pitch:-.2})};
WTL.q1nub=(c,o)=>{if(WHI)WTL.nub(c,o)};
WTL.q1puff=(c,o)=>{if(WHI)return WTL.puff(c,o);const q=c.B.tail;wBone=c.J(13);wkBall([0,q[0],q[1]-.05],[.085,.08,.075],q1M(c.L.light,'fur'),{nu:20,nv:10})};
WTL.q1bare=(c,o)=>{if(WHI)return WTL.bare(c,o);q1Tail(c,o,[[0,.02,-.07],[.03,-.12,.07],[.12,-.27,.16],[.27,-.32,.2],[.4,-.2,.2],[.43,-.03,.19],[.35,.05,.18]],[.045,.034,.03,.026,.022,.018,.014],q1M('#e2a79f','felt'),2,1.15)};
WTL.q1cat=(c,o)=>{if(WHI)return WTL.cat(c,o);q1Tail(c,o,[[0,.02,-.07],[.03,-.1,.08],[.13,-.16,.19],[.27,-.08,.24],[.33,.1,.22],[.29,.27,.19],[.33,.41,.17],[.4,.46,.15]],[.034,.036,.036,.036,.036,.04,.042,.03],wkMat(c.L.fur,'fur',{c2:'#e6d6b4'}),.7,1.45)};
// a paw print sewn on: one pad, four toes
const q1Paw=(c,a,y,k,m,rot)=>{if(!WHI)return;const M=w1At(c,{a,y},.002).multiply(wkX([0,0,0],[0,0,rot||0]));q1Dot(M,0,-.012*k,.026*k,.02*k,.004,m);for(const [x,q,r] of [[-.03,.012,.5],[-.0115,.027,.15],[.0115,.027,-.15],[.03,.012,-.5]])q1Dot(M,x*k,q*k,.0082*k,.0115*k,.0035,m,r,7)};
// two keys on a ring at the belt
const q1Keys=(c,o)=>{if(!WHI)return;const M=w1At(c,o,.012),b=c.m.brass;wkGrid(9,2,(u,v)=>{const a=u*6.2832,q=v*3.1416,R=.025+.003*Math.cos(q);WV[0]=R*Math.sin(a);WV[1]=R*Math.cos(a)-.02;WV[2]=.003*Math.sin(q)},b,{w:1,m:M});[[-.2,.08,b],[.22,.066,c.m.steel]].forEach(([r,l,m],i)=>{const K=M.clone().multiply(wkX([Math.sin(r)*.022,-.044,.006+i*.004],[0,0,r]));q1Dot(K,0,-.004,.014,.014,.004,m,0,8);wkGrid(1,3,(u,v,i,j)=>{WV[0]=(u-.5)*(j>1?.014:.0075)+(j>1?.004:0);WV[1]=-[.012,.62,.64,1][j]*l;WV[2]=.003},m,{m:K,c:[0,0,-1]})})};
// a cord from the ends of the glasses, down past the cheeks and round the neck. Drawn with the head (h): body points are brought into head units
const q1Cord=(c,h,m,o)=>{if(!WHI)return;const S=c.S,yN=c.B.neck[0],H=p=>[(p[0]-WO[0])/WO[3],(p[1]-WO[1])/WO[3],(p[2]-WO[2])/WO[3]],b0=wBone;wBone=c.N;for(const s of WS){const a=h.pt(s*(o.lon||84),o.lat||-4,o.of||.004),e=h.pt(s*(o.lon+8||92),-30,.036),k=H(S.P(s*1.62,yN-.05,.05)),d=H(S.P(s*2.5,yN-.035,.045)),z=H(S.P(s*3.14,yN-.03,.045));wkTube([a,e,[wL(e[0],k[0],.75),k[1]+.035,wL(e[2],k[2],.7)],k,d,z],.0032,m,{nu:3,nv:18})}wBone=b0};
// fur at the nape, so the back of the head is not a ball: soft points that hang over the collar
const q1Nape=(c,h,o)=>{if(!WHI)return;o=o||{};const S=WSP[c.L.sp];h1Ruff(h,c,c.m.fur,(x,y,z)=>S.paint(c,x,y,z),{arc:[[108,-22,10,-14,.02],[132,-26,8,-18,.04],[158,-28,2,-20,.045],[180,-29,0,-19,.045]],n:o.n||4,lk:o.lk==null?.12:o.lk,sd:o.sd||31})};
// a frame that lies on hanging cloth: of(a,y) = how far it stands off, so a flared coat tilts the button with it
const q1On=(c,a,y,of)=>{const S=c.S,P=(p,q)=>new THREE.Vector3(...S.P(p,q,of(p,q))),o=P(a,y),v=P(a,y+.02).sub(P(a,y-.02)).normalize(),u=P(a+.05,y).sub(P(a-.05,y)).normalize(),n=u.clone().cross(v).normalize();u.crossVectors(v,n);return new THREE.Matrix4().makeBasis(u,v,n).setPosition(o)};
// a tomato in the pocket
const q1Tom=(c,a,y,of)=>{wBone=c.C(.93);const M=wkX(c.S.P(a,y,of),[.1,a*.7,-.15]);wkBall([0,0,0],[.041,.035,.041],wkMat('#d2402b','felt',{g:.3,s:.7}),{nu:17,nv:11,m:M});wkGrid(10,1,(u,v,i)=>{const t=u*6.2832,r=v*(i%2?.014:.04);WV[0]=Math.sin(t)*r;WV[2]=Math.cos(t)*r;WV[1]=.045-r*r*13;WV[4]=.8+.2*v},c.m.leaf,{w:1,m:M,c:[0,-1,0]})};
// ---------- 20 Wendell: late seventies, widower next door. Knitted cardigan with leather elbows, knitted tie, three bottle caps, a tomato from the garden, always a mug in both hands ----------
FOLKB.wendell=q1L('raccoon',{build:'elder',h:2.05,eyeRest:'kind',browC:'#fbf6ec',full:1,nl:.035,nk:1.1,whisk:.13,
 wear:[['pants',{side:0,c:'#6b4b34',t:'cord',hem:'turn',tc:'#7a573d',end:.95}],['q1q',{as:'shoes',q:.66,k:'slipper',c:['#8e3b34','plaid','#2f3a4a',.1]}],
  ['front',{c:'#f3ead8',t:'plaid',c2:'#d3dbd0',z:.12}],['collar',{c:'#f6eedd',c2:'#d3dbd0',gap:.16,edge:.05,pt:.05,stand:.03,off:.008}],['tie',{c:'#4a6b4f',t:'rib',sq:1,len:1.1}],
  ['q1q',{as:'cardigan',q:.88,c:'#d39b36',vee:'v1.32',wide:.6,band:.052,shawl:.8,btn:'#5e3823',elbow:'#7a4a2c',by:[.1,.42,.74]}]],
 hand:{kind:'paw',curl:.4},tail:['ringed',{side:1,k:1.05}],
 own(c,h){if(h){q1Lo(.8,1,()=>WPR.specs(c,h,{k:'round',c:'#c9964a',y:-.052,x:.088,r:.047,pitch:.3,yaw:.26}));q1Nape(c,h,{lk:.3});q1Cord(c,h,wkMat('#4a6b58','felt',{g:.3,s:.3}),{lon:86,lat:-8,of:-.02});return}
  q1Lo(.68,1,()=>{WPR.cap(c,{a:.62,y:c.y(2.06),c:'#b8392e',off:.043,r:.027,star:1});WPR.cap(c,{a:.8,y:c.y(1.88),c:'#3f7f8c',off:.043,r:.0225});WPR.cap(c,{a:.5,y:c.y(1.84),c:'#f0e2c0',d:'#7a3a2c',off:.043,r:.022});q1Tom(c,.72,c.y(.55),.066)})},
 hold:c=>q1Lo(.8,1,()=>WPR.mug(c,{s:1,c:'#ece0c8',c2:'#4f7f8c'})),
 P:{ch:[.2,.03,.01],hd:[.05,.08,.05],w:'R',R:{at:[-.03,'v1.52',.31],f:[-.8,.05,.55],n:[-.2,.95,-.25],wv:0},L:{at:[.055,'v1.68',.34],lv:'up',keep:1},feet:[[-.1,-.01,.2],[.14,.05,.3]]}});
// ---------- 1 Juniper: thirties, quick, warm. She runs the cafe on her toes ----------
FOLKB.juniper=q1L('otter',{build:'sleek',h:1.95,lash:1,eyeRest:'open',nk:1.12,
 wear:[['q1q',{as:'pants',fo:{end:.98,c:'#5b78a0'},c:'#4b6a94',t:'denim',st:'#dfa65e',hem:'turn',tc:'#8aa3c0',end:.9,pk:1}],['shoes',{k:'clog',c:'#a8683c',sock:'#e9dcc4'}],
  ['top',{c:'#f3e8d2',t:'breton',c2:'#b5563c',z:.34,y0:'v0.85',off:.012,neck:'#f3e8d2',end:.62,rib:'#f3e8d2',cuff:1,cuffW:.05,hem:0}],
  ['apron',{c:'#2f6a58',t:'canvas',bibW:.72,wrap:2.2,off:.03,flare:.1,y0:'v-0.6',strap:'#8a5632',thread:'#e8c98f',pockets:[[-.62,'v0.4',.115,.105],[.62,'v0.4',.115,.105]],bow:.9}]],
 fore:{},hand:{kind:'paw',curl:.3},tail:['taper',{side:1,k:1.12}],hat:['headscarf',{c:'#c65a38',c2:'#f6e8cc',lon:14}],
 own(c,h){if(h){WPR.pencil(c,h,{lon:-74,lat:22,r:[.15,.25,0],len:.17});return}const y=c.y(.48);WPR.towel(c,{s:1,y0:c.y(1.25),y1:c.y(1.5),w:.105,off:.046,c:'#f6f0e2',c2:'#4f7f96',z:.62});WPR.patch(c,{kind:'cup',a:0,y:c.y(1.62),off:.044,k:.052,c:'#f1e2c4',st:'#b5563c'});
  if(WHI){wBone=c.C(.93);const M=c.S.on(-.62,y,c.apOff(y)+.004);wkBox([-.012,.03,.004],[.05,.066,.012],c.m.paper,{m:M,r:[0,0,.12]});wkTube([[.024,-.02,.006],[.03,.062,.006]],[.006,.006],wkMat('#b5563c','felt',{g:.2}),{nu:6,nv:2,m:M,c1:1})}},
 // a cup on its saucer, on the way to somebody
 hold:c=>{const g=c.grip(1),M=wkX([g[0]+.0,g[1]+.018,g[2]+.012]),m=q1M('#f3e8d2','felt',{g:.2,s:.5}),r=q1M('#b5563c','felt',{g:.2,s:.5,c2:'#f3e8d2'});wBone=c.J(WJ.prop[1]);wkLathe([[.0,-.004],[.03,-.004],[.074,.012],[.076,.016],[.03,.006]],m,{nu:20,m:M});wkLathe([[.018,.006],[.03,.014],[.041,.038],[.043,.064],[.038,.064],[.036,.054]],r,{nu:18,m:M,g:(u,v)=>{WV[3]=v>.72?1:0}});wkLathe([[.037,.055],[0,.056]],wkMat('#7a4526','felt',{g:.2,s:.6}),{nu:14,m:M,c:[0,-.1,0]});wkTube([[.038,.05,0],[.062,.046,0],[.058,.022,0],[.034,.026,0]],.0055,r,{nu:6,nv:7,m:M,up:[0,0,1]})},
 P:{ch:[-.05,-.05,-.02],hd:[-.05,.14,-.05],w:'R',sway:.04,R:{on:'hip'},L:{at:[.25,'v1.42',.27],f:[-.15,.12,.97],n:[-.12,.98,-.05],p:[.7,-.8,-.35],lv:'up'},feet:[[-.09,-.01,.12],[.17,.06,.34]]}});
// the kit's bib apron; from far a skirt of cloth, a bib and two straps
WG.q1apron=(c,o)=>{o=wkDef(c,'apron',o);if(WHI)return q1Lo(o.q||1,1,()=>WG.apron(c,o));const m=q1M(o.c,o.t),S=c.S,of=o.off+.02,yb=o.y0,yw=o.waist,yt=o.top,sp=o.wrap;wBone=c.C(.93);wkGrid(7,2,(u,v)=>{const y=wL(yb,yw,v);S.pt((u*2-1)*sp,y,of+(yw-y)*(o.flare||.1));WV[4]=.88+.12*v},m,{c:[0,(yb+yw)/2,0]});wBone=c.T;wkGrid(3,1,(u,v)=>S.pt((u*2-1)*o.bibW*(1-.26*v),wL(yw-.02,yt,v),of),m,{c:[0,yw,0]});
 const d=q1M(o.strap,'leather'),yN=c.B.neck[0]-.012;for(const s of WS)gStrip(c,[[s*.36,yt-.03],[s*1.0,yN-.03],[s*2.6,yN-.12],[s*3.4,yw]],.04,.01,of,d,{});c.apOff=y=>of};
// ---------- 5 Gus: fifties, loud, generous. Shoulders like a door, and a salmon he is proud of ----------
WAP.q1fish=WAP.fish.filter((_,i)=>i%3!==1||i>10&&i<20);
// a silver salmon held by the tail: back dark, belly pale, fins, an eye that looks at you
const q1Fish=(c,s,k)=>{const g=c.grip(s),m=wkMat('#8598a4','scale',{c2:'#f4f0e6',g:1.1,s:.5,z:.2}),f=wkMat('#5f7684','felt',{g:.6,s:.3}),M=wkX([g[0],g[1]+.03*k,g[2]]);wBone=c.J(WJ.prop[s<0?0:1]);
 wkTube([[0,.02*k,0],[0,-.07*k,.004*k],[0,-.2*k,.016*k],[0,-.36*k,.018*k],[0,-.5*k,.004*k],[0,-.6*k,-.012*k]],[[.012*k,.022*k],[.018*k,.03*k],[.04*k,.076*k],[.047*k,.094*k],[.036*k,.068*k],[.006*k,.016*k]],m,{nu:14,nv:12,mv:5,m:M,up:[0,0,1],g:(u,t,sn)=>{WV[3]=wkSm(-.35,.12,sn);WV[4]=.92;if(sn<-.2)wkMix(5,wkHex('#3f5663'),wkSm(-.2,-.75,sn))}});
 wkGrid(WHI?6:2,WHI?2:1,(u,v)=>{const x=u*2-1;WV[1]=(.02+v*(.075+.055*Math.abs(x)))*k;WV[2]=x*(.02+.08*v)*k;WV[0]=.004*Math.sin(u*9)*v},f,{m:M,c:[-1,0,0]});if(!WHI)return;
 for(const [y,z,l] of [[-.26,-.074,.07],[-.42,.074,.04],[-.16,.06,.035]])wkGrid(3,1,(u,v)=>{WV[1]=(y-(u-.5)*l*1.2+v*l*.3)*k;WV[2]=(z+Math.sign(z)*v*l*.75)*k;WV[0]=.003},f,{m:M,c:[-1,0,0]});
 for(const e of WS){wkBall([e*.03*k,-.535*k,-.006*k],[.006*k,.0155*k,.0155*k],wkMat('#f6e7b8','felt',{g:.1,s:.6}),{nu:8,nv:5,m:M});wkBall([e*.0345*k,-.535*k,-.006*k],[.003*k,.0085*k,.0085*k],c.m.dark,{nu:7,nv:4,m:M});wkGrid(1,4,(u,v)=>{const a=(v-.5)*1.7;WV[0]=e*(.0435-.004*Math.cos(a)*0)*k;WV[1]=(-.445-.03*Math.cos(a)+(u-.5)*.006)*k;WV[2]=.048*Math.sin(a)*k},f,{m:M,c:[0,-.45*k,0],decal:1})}};
FOLKB.gus=q1L('bear',{build:'broad',h:2.3,full:1,eyeRest:'open',belly:.03,F:{mmap:{smile:'grin'}},
 wear:[['pants',{side:0,c:'#4a4238',t:'canvas',hem:'boot',end:.76}],['q1q',{as:'shoes',q:.74,qf:.8,k:'rain',c:'#5d6b3f'}],
  ['q1q',{as:'shirt',q:.9,fo:{cuff:'hem'},c:'#b43a2c',t:'plaid',c2:'#33272b',z:.4,g:1,tuck:0,sleeves:'roll'}],
  ['q1apron',{q:.88,c:'#eee3cc',t:'canvas',y0:'v-0.5',bibW:.62,wrap:1.62,off:.045,flare:.05,strap:'#6e4428',thread:'#c98a4a',s:.05,pockets:[[0,'v0.42',.26,.12]],bow:1.05}]],
 hand:{kind:'paw',curl:.35},tail:['q1nub',{}],hat:['q1toque',{c:wkMat('#33475f','rib',{z:.17,g:1.1,s:-.45}),patch:'#a9683a',tuck:0}],
 own(c,h){if(h){q1Lo(.7,1,()=>WPR.pencil(c,h,{lon:72,lat:20,r:[.1,-.2,0],len:.15,c:'#c4452f'}));return}WPR.patch(c,{kind:'q1fish',a:0,y:c.y(1.62),off:.062,k:.088,c:'#e08a6a',c2:'#f6d9bd',mk:(x,y)=>y<-.06?1:0,st:'#fff2dc',eye:[.62,.08]});WPR.towel(c,{s:1,y0:c.y(1.5),y1:c.y(1.7),w:.16,off:.066,c:'#e9e4d6',c2:'#4f7f8c'})},
 hold:c=>q1Fish(c,-1,1.18),
 P:{ch:[-.08,.06,.02],hd:[.04,.02,-.04],w:'L',R:{at:[.5,'v1.15',.2],f:[-.2,.1,.95],n:[-.9,.1,-.3],p:[.9,-.6,-.4],lv:'hang',yw:-.95},L:{on:'strap',a:.62,v:1.72,off:.075,f:[-.75,.6,.1]},feet:[[-.2,.06,.3],[.17,-.01,.14]]}});
// ---------- 4 Rosalind: fifties, precise, humorous. One ear up, one ear folded, a finger in the book ----------
FOLKB.rosalind=q1L('rabbit',{build:'slim',h:2,flop:1,lash:1,eyeRest:'kind',fg:.4,nk:1.14,B:{tail:[.8,-.205,.8,-.3]},F:{crow:{x:.15,y:.004,w:.03,h:.018,flat:.2}},
 wear:[['legs',{c:'#7b5a62',t:'rib'}],['q1q',{as:'shoes',q:.74,k:'brogue',c:'#7a4a30',c2:'#5a321f',sock:0}],
  ['skirt',{c:'#7a4450',t:'plaid',c2:'#2f3f55',z:.3,y0:'v-0.86',n:16,flare:.125}],
  ['top',{c:'#fbf3e4',t:'canvas',y0:'v0.9',off:.008,g:.28,under:1,hem:0}],['vest',{c:'#58789c',t:'cable',y0:'v0.86'}],['collar',{c:'#fff8ea',gap:.1,edge:.058,pt:.012,stand:.02,off:.03,th:.01,thread:'#c98a8a'}]],
 hand:{kind:'paw',curl:.35},tail:['puff',{}],
 own(c,h){if(h){q1Lo(.85,1,()=>WPR.specs(c,h,{k:'round',c:'#8a4f2c',r:.056,t0:.0068}));q1Nape(c,h,{lk:.5,sd:33});q1Cord(c,h,wkMat('#c9964a','felt',{g:.3,s:.6}),{lon:84,lat:8});return}
  q1Keys(c,{a:-.85,y:'v0.9'});const M=c.S.on(0,c.B.neck[0]-.045,.042);wBone=c.T;gBow(M,.62,wkMat('#8f2f3c','felt',{g:.8}),{tail:1.1});
  if(WHI){const D=c.S.on(.95,c.y(1.0),.04);wkBox([0,.02,0],[.05,.034,.028],c.m.wood,{m:D});wkBox([0,.0,0],[.046,.012,.026],c.m.red,{m:D});wkTube([[0,.03,0],[0,.075,0],[0,.092,0]],[.007,.0085,.0115],c.m.dark,{nu:7,nv:3,m:D,c1:1})}},
 hold:c=>WPR.book(c,{s:1,c:'#2f5a52'}),
 P:{ch:[-.03,.05,0],hd:[.05,-.08,-.04],w:'L',L:{at:[.09,'v1.72',.2],f:[-.7,.35,.4]},R:{on:'belly',v:1.0,a:.35,p:[.6,-.6,-.6]}}});
// ---------- 2 Basil: late twenties, dry, musical. Leans back and listens ----------
FOLKB.basil=q1L('fox',{build:'sleek',h:2.05,eyeRest:'calm',full:1,browC:'#5a2c18',blush:0,nk:1.16,shW:1.06,
 F:{brow:{x:.096,y:.083,w:.052,h:.026,tilt:-1,flat:.4},cells:(k,n,s)=>k==='brow'&&n==='soft'&&s>0?[640,768,128,64]:null},
 wear:[['pants',{side:0,c:'#2f2b2e',t:'cord',w:.92,hem:'hem',end:.95}],['q1q',{as:'shoes',q:.74,k:'brogue',c:'#f0e6d2',c2:'#3a2620',sock:'#a8483c'}],['q1q',{as:'jumper',q:.6,c:'#b9b4ac',t:'felt',under:1,rib:'#b9b4ac',sleeves:0,farOff:1}],['q1far',{as:'front',c:'#b9b4ac',t:'felt',y0:'v0.9'}],
  ['q1q',{as:'shirt',fo:{cuff:'hem'},c:'#2f4f6f',tuck:1,y0:'v1.0',neck:'camp',sleeves:'short',pipe:'#efe3cb',pocket:1,vee:1.06,btn:'#efe3cb'}],['girdle',{c:'#7a4a2c'}]],
 hand:{kind:'paw',curl:.35},tail:['brush',{side:1}],
 own(c,h){if(h){q1Nape(c,h);return}if(!WHI){wBone=c.T;const y=c.B.neck[0]-.05;for(const s of WS)wkBall(c.S.P(s*.62,y,.045),[.05,.05,.03],q1M('#d98a3a'),{nu:5,nv:3});return}q1Lo(.8,1,()=>{WPR.phones(c,{c:'#2f2b30',d:'#d98a3a',l:'#4a3a33'});WPR.pin(c,{k:'star',c:'#e9b93e',a:.7,y:'v2.05',r:.021});WPR.pin(c,{k:'disc',c:'#c4452f',d:'#f3e9d6',a:.9,y:'v1.9',r:.021});WPR.pin(c,{k:'moon',c:'#e9e2cf',a:.66,y:'v1.84',r:.02})});
  if(WHI){const M=w1At(c,{a:-1.0,y:'v0.98'},.018);wBone=c.T;for(const [r,z] of [[.034,0],[.03,.004]])wkGrid(14,3,(u,v)=>{const a=u*6.2832,b=v*6.2832,R=r+.0022*Math.cos(b);WV[0]=R*Math.sin(a);WV[1]=-.03+R*Math.cos(a)*1.1;WV[2]=z+.0022*Math.sin(b)},c.m.brass,{w:1,m:M,c:null})}},
 hold:c=>{const g=c.grip(1),M=wkX([g[0]+.004,g[1]+.075,g[2]+.01],[0,0,0]);wBone=c.J(WJ.prop[1]);wkBox([0,0,0],[.225,.225,.009],q1M('#e8dcc0','felt',{g:.4}),{m:M});if(WHI)for(const z of [1,-1]){const N=M.clone().multiply(wkX([0,0,z*.0045],[0,z>0?0:Math.PI,0]));q1Dot(N,0,0,.09,.09,.003,q1M('#3f7f86'),0,14);q1Dot(N,0,0,.072,.072,.006,c.m.dark,0,14);q1Dot(N,0,0,.026,.026,.009,q1M('#e9a24a'))}},
 P:{ch:[-.13,-.06,.03],hd:[-.01,.12,.06],w:'R',sway:.045,R:{on:'belt',a:.62,p:[.75,-.25,-.75]},L:{at:[.27,'v0.62',.1],f:[.0,-.3,.95],n:[-1,.1,0],lv:'up',yw:.55},feet:[[-.09,-.01,.14],[.17,.08,.36]]}});
// ---------- 10 Bea: thirties, cheerful. Every dog in town knows her ----------
FOLKB.bea=q1L('beagle',{fur:'#e0d4bf',light:'#e8ddc8',build:'dog',h:1.9,lash:1,eyeRest:'open',nk:1.1,iris:'#8a5a30',
 wear:[['q1legs',{sock:{c:'#f3e6d2',c2:'#3f7f8c',t:'breton',z:.2,top:.66,fc:'#a9c0bb'}}],['shoes',{k:'plim',c:'#e9b04a',sock:0}],['top',{c:'#f6eedd',t:'breton',c2:'#7fb0b0',z:.26,y0:'v0.85',off:.012,neck:'#f6eedd',end:.52,rib:'#f6eedd',cuff:1,cuffW:.03,hem:0}],
  ['dress',{c:'#d8837c',t:'cord',top:'pinafore',pock:1,st:'#fff0dc',len:-.55}],['girdle',{c:'#8a5a34'}]],
 fore:{},hand:{kind:'paw',curl:.3},tail:['up',{}],
 own(c,h){if(h){q1Nape(c,h,{sd:37});return}const m=q1M('#fbf0dc','felt',{g:.6});q1Paw(c,.02,'v1.62',1.2,m,.1);q1Paw(c,-.95,'v-0.22',1.35,m,-.3);q1Paw(c,2.3,'v-0.1',1.35,m,.3);if(WHI)WPR.pouch(c,{a:-1.0,c:'#7a4a2c'});WPR.pendant(c,{k:'whistle',c:'#c9d2d6',l:.17,cord:'#3f7f8c'});
  // three leashes over his left shoulder, brass clips in front, loops behind
  const yN=c.B.neck[0]-.012;wBone=c.T;[['#3f7f8c',.0,1.2],['#e9b04a',.16,1.0],['#a8483c',.32,1.35]].forEach(([q,d,l],i)=>{if(!WHI&&i!==1)return;const M=q1M(q,'canvas',{g:.9,s:.0});gStrip(c,[[.86+d*.8,c.y(l)],[.9+d*.6,c.y(1.8)],[1.0+d*.35,yN-.07],[1.5,yN-.028-d*.04],[2.1-d*.3,yN-.05],[2.45-d*.5,c.y(1.7)],[2.5-d*.5,c.y(l-.1)]],.02,.006,.034+d*.02,M,{n:20});if(WHI){const K=c.S.on(.86+d*.8,c.y(l)-.012,.045);wkBox([0,0,0],[.022,.022,.008],c.m.brass,{m:K});wkTube([[0,-.008,0],[.012,-.026,.002],[0,-.042,.002],[-.01,-.026,.002]],.0035,c.m.brass,{nu:4,nv:6,m:K})}})},
 // a dog brush: oval of wood, bristles
 hold:c=>{const g=c.grip(-1),M=wkX([g[0],g[1],g[2]+.0],[0,0,0]);wBone=c.J(WJ.prop[0]);wkTube([[0,-.075,0],[0,.01,0],[0,.05,0]],[.01,.013,.012],c.m.wood,{nu:8,nv:3,m:M,c0:1});wkBall([0,.11,0],[.034,.068,.0125],c.m.wood,{nu:12,nv:7,m:M});wkBall([0,.112,.016],[.027,.056,.016],wkMat('#4a3a33','hair',{c2:'#8a7a6a',g:1,z:.08}),{nu:12,nv:5,m:M,box:.8})},
 P:{ch:[.07,.04,0],hd:[-.1,.08,.07],w:'L',R:{at:[.25,'v1.7',.25],f:[-.35,.35,.85],n:[-.8,.1,-.3],lv:'up',yw:.75},L:{at:[.29,'v0.72',.2],f:[-.05,-.4,.9],n:[-.75,-.25,.5],p:[.7,-.35,-.75]}}});
// from far: a band round the neck and one end
WG.q1scarf=(c,o)=>{if(WHI)return WG.scarf(c,o);const yN=c.B.neck[0],m=q1M(o.c);wBone=c.T;gStrip(c,[[-3.1416,yN-.01],[-1.5,yN-.015],[0,yN-.05],[1.5,yN-.015],[3.1416,yN-.01]],.075,.03,.03,m,{});gStrip(c,[[.2,yN-.05],[.28,yN-.3]],.07,.02,.05,m,{})};
// ---------- 6 Pearl: sixties, glamorous on a budget. Everything she wears had another life first ----------
FOLKB.pearl=q1L('possum',{light:'#e2d5c6',build:'sleek',h:1.95,lash:1,eyeRest:'sleepy',girth:1.03,hipsW:1.06,nk:1.14,tint:[[.09,.055,.052,.018,'#9a7bb8',.6]],
 wear:[['q1q',{as:'pants',side:0,fo:{end:.98},c:'#2b272d',t:'felt',w:.84,hem:'hem',end:.88}],['shoes',{k:'pump',c:'#8e3b34',sock:['#d9a29a','felt']}],['front',{c:'#d8a63c',t:'dots',c2:'#f6ecd6',z:.2,y0:'v1.2'}],
  ['coat',{c:'#c08898',t:'felt',len:-.05,close:'btn',neck:'shawl',n:1,vee:1.7,flare:.15,cuff:'turn',cc:'#e3b6c4',back:'none',amp:.016,pock:'none',bc:'#c79a4a',sl:{end:.86}}],['q1scarf',{c:'#3f7f8a',t:'floral',c2:'#f3dcc0',ends:'one',k:.66,len:.3,fr:0}]],
 hand:{kind:'paw',curl:.25},tail:['q1bare',{side:1}],
 own(c,h){if(h){if(WHI)WPR.specs(c,h,{k:'cat',up:1,lens:'#3a2f3a',c:'#c4452f',r:.056});else for(const s of WS)wkGrid(2,2,(u,v)=>{WV[0]=(u-.5)*.125;WV[1]=(v-.5)*.09;WV[2]=.02*Math.sin(u*3.1)},q1M('#3f2c34','felt',{s:.4,c2:'#c4452f'}),{m:wkX([s*.094,.15,.17],[-.6,s*.24,0]),c:[0,0,-.1]});q1Nape(c,h,{lk:.3,sd:35});return}if(WHI)WPR.tape(c,{});WPR.tag(c,{a:-.75,y:'v1.92'});WPR.bangle(c,{side:1,T:.99,c:['#d3a04c','#3f7f8c','#c4452f'],r:c.armR(.98,.006)});
  if(WHI){wBone=c.C(.93);const of=(a,y)=>c.x.of?c.x.of(a,y):.04;[[1.24,'#3f7f8a',.0275],[.72,'#5a3f6a',.025],[.24,'#c4452f',.029]].forEach(([l,q,r])=>{const y=c.y(l);q1Lo(1.35,1,()=>w1Btn(q1On(c,.02,y,(a,q)=>of(a,q)+.004),'flat',r,q1M(q,'felt',{s:.5,g:.3}),c.m.thr))})}
  // a coat hanger on the curl of her tail
  if(WHI){const q=c.B.tail,M=wkX([.4,q[0]+.055,q[1]-.175],[0,.25,.1]);wBone=c.J(WJ.tl2);wkTube([[.0,-.03,0],[.0,.0,0],[.022,.03,0],[0,.052,0],[-.02,.034,0]],.0038,c.m.steel,{nu:5,nv:9,m:M,up:[0,0,1]});wkTube([[-.17,-.1,0],[-.09,-.052,0],[0,-.03,0],[.09,-.052,0],[.17,-.1,0]],[[.007,.007],[.0115,.009],[.0125,.01],[.0115,.009],[.007,.007]],wkMat('#c79a62','wood',{g:.9,s:.25,z:.2}),{nu:8,nv:9,m:M,c0:1,c1:1,up:[0,0,1]});wkTube([[-.155,-.1,0],[.155,-.1,0]],.0055,wkMat('#c79a62','wood',{g:.9,s:.25,z:.2}),{nu:6,nv:2,m:M,up:[0,0,1]})}},
 P:{ch:[-.05,.08,.02],hd:[-.04,-.14,-.08],w:'R',sway:.065,tilt:-.085,R:{on:'hip',v:.98,off:.06},L:{at:[.34,'v1.75',.16],f:[.5,.5,.6],n:[-.3,.8,.2],p:[.4,-1,-.2]},feet:[[-.09,-.01,.1],[.1,.12,.2]]}});
// ---------- 24 Tabitha: three thousand years, tidy. Linen under the cardigan ----------
// the calm eye of a cat: the kit's eye with a slit for a pupil (face sheet, x 384 to 511, y 896 to 1023)
WFX.push(g=>{g.save();g.beginPath();g.rect(384,896,128,128);g.clip();g.clearRect(384,896,128,128);g.drawImage(g.canvas,896,128,128,128,384,896,128,128);const G=g.createLinearGradient(0,936,0,992);G.addColorStop(0,'rgb(0,74,0)');G.addColorStop(.45,'rgb(0,150,0)');G.addColorStop(1,'rgb(0,240,0)');g.fillStyle=G;g.beginPath();g.ellipse(448,964,14.6,17,0,0,7);g.fill();g.fillStyle='#1a1216';g.beginPath();g.moveTo(448,939);g.bezierCurveTo(455,952,455,976,448,989);g.bezierCurveTo(441,976,441,952,448,939);g.fill();g.restore()});
const q1Lin=()=>wkMat('#e6d6b4','bandage',{c2:'#c4ae84',g:.8,s:-.3,z:.3});
// a narrow skirt to the knee, a seam and a small slit behind
WG.q1skirt=(c,o)=>{const m=q1M(o.c,'canvas',{g:.7,s:-.2,z:.16}),y0=c.y(-.94),y1=c.y(1.02),S=c.S,of=(a,y)=>.016+w1Hp(c,y)*1.2+(.012+.016*Math.max(0,Math.cos(a)))*wkSm(c.y(-.1),y0,y),nv=wkSeg(9,3),tk=WHI?1:0;wBone=c.C(.93);wkGrid(wkSeg(30,9),nv+tk,(u,v,i,j)=>{j=tk?j:j+1;const y=wL(y0,y1,j?(j-1)/nv:0),a=u*6.28319-3.14159;S.pt(a,y,j?of(a,y):of(a,y)-.02);WV[4]=(j?1:.5)*wkAO(c,a,y)*(.88+.12*wkSm(y0,y1,y));WV[11]=u;WV[12]=v},m,{w:1,c:[0,(y0+y1)/2,0]});if(WHI){const d=wkMat(wkMul(m.c,.62),'felt',{g:.4});gStrip(c,[[3.1416,y0+.004],[3.1416,wL(y0,y1,.3)]],.012,0,of(0,y0+.05)+.003,d,{n:4});gStitch(c,Array.from({length:13},(_,i)=>[(i/6-1)*3.1416,y0+.028]),of(0,y0+.028)+.003,w1Th(m.c,'#f0dcb0'),.013,24)}};
// a strip of linen round the head: la latitude, w half width (degrees), roll and pitch of the loop (degrees), of = how high it lies
const q1Band=(h,m,q)=>{const [la,w,ro,pi,of]=q,cr=Math.cos(ro*WD),sr=Math.sin(ro*WD),cp=Math.cos(pi*WD),sp=Math.sin(pi*WD),J=WHI?[[-1,-.004,.6],[-.9,1,1],[.9,1,1],[1,-.004,.6]]:[[-1,1,1],[1,1,1]];wkGrid(WHI?26:9,J.length-1,(u,v,i,j)=>{const a=u*6.2832,q=J[j],l=(la+w*q[0]*(1+.12*Math.sin(a*3+la)))*WD,x0=Math.sin(a)*Math.cos(l),y0=Math.sin(l),z0=Math.cos(a)*Math.cos(l),x=x0*cr-y0*sr,y1=x0*sr+y0*cr,y=y1*cp-z0*sp,z=y1*sp+z0*cp,r=h.hit(x,y,z)+(q[1]===1?of+.003*Math.sin(a*5+la):0);WV[0]=h.O[0]+x*r;WV[1]=h.O[1]+y*r;WV[2]=h.O[2]+z*r;WV[4]=q[2]},m,{w:1,c:h.O})};
FOLKB.tabitha=q1L('cat',{build:'sleek',h:1.9,lash:1,eyeRest:'calm',girth:.95,nk:1.05,F:{cells:(k,n,s)=>k==='eye'&&n==='calm'?(s>0?[384,896,128,128]:[512,896,-128,128]):null},
 wear:[['legs',{c:'#e6d6b4',t:'bandage'}],['shoes',{k:'mary',c:'#3a2f2c',sock:0}],['front',{c:'#f0e4cc',y0:'v0.9'}],['q1skirt',{c:'#b99f77'}],['q1q',{as:'cardigan',q:.92,c:'#4a474f',t:'moss',y0:'v0.38',vee:'v1.9',wide:.4,shawl:.2,band:.036,btn:'#c79a4a',pockets:0,end:.72}]],
 hand:{kind:'paw',curl:.3},tail:['q1cat',{side:1}],
 // two loose ends at the back of the head
 xj:[{on:'hd',hu:1,at:[.07,.02,-.2],sw:[.07,0,.05,1.2,0]},{on:26,hu:1,at:[.1,-.34,-.24],sw:[.1,0,.08,1.2,-.7]}],
 own(c,h){const m=q1Lin();if(h){for(const q of WHI?[[14,9,5,-92,.008],[41,9.5,-5,-2,.012],[56,9,12,-10,.017],[72,10,-10,4,.012]]:[[42,12,-3,-2,.012],[68,15,0,0,.012]])q1Band(h,m,q);
   if(WHI){const p=h.pt(-40,40,.02),M=new THREE.Matrix4().makeRotationY(-.6).setPosition(...p).multiply(wkX([0,0,0],[-.5,0,.4]));const g=q1M('#d3a04c','felt',{s:.8,g:.25}),b=q1M('#3f8f8a','felt',{s:.8,g:.2});wkBall([0,0,.006],[.02,.027,.012],b,{nu:12,nv:7,m:M});wkBall([0,.03,.005],[.012,.009,.009],g,{nu:9,nv:5,m:M});for(const s of WS)for(const [y,d] of [[.014,.6],[-.004,0],[-.02,-.6]])wkTube([[s*.014,y,.003],[s*.03,y+d*.016,.002]],[.003,.0018],g,{nu:4,nv:2,m:M})}return}
  // forearms, wrists and the tip of the tail in linen
  for(const s of WS){gFore(c,s,.68,[c.armR(.7,.006),c.armR(.85,.008),c.armR(1,.006)],m);if(WHI)for(const [T,e] of [[.8,.012],[.9,.013]]){const r=c.armR(T,e);wBone=c.A(s);wkCuff(c.arm(s),T,r,.045,.004,m,{nu:12})}}
  if(WHI){const q=c.B.tail,P=[[0,.02,-.07],[.03,-.1,.08],[.13,-.16,.19],[.27,-.08,.24],[.33,.1,.22],[.29,.27,.19],[.33,.41,.17],[.4,.46,.15]].map(p=>[p[0]*1.45,q[0]+p[1],q[1]-p[2]]);wBone=c.J(WJ.tl2);wkSweep(P,[.7,.76,.765,.83,.835,.9,.905,.96].map((t,i)=>{const r=(i%2?.043:.039)-(t>.94?.012:0);return[t,r,r]}),m,{nu:10})}
  // her neck
  if(WHI){const B=c.B,y=B.neck[0],z=(B.neck[1]||0);wBone=c.N;const nr=c.S.at(1e3),q=(nr[0]+(nr[1]+nr[2])*.5)*.5*1.2;wkSweep([[0,y-.05,z-.01],[0,y+.01,z-.004],[0,c.hd[1]-.19*c.L.hs,c.hd[2]-.03]],[[0,q],[.3,q*1.03],[.31,q*1.1],[.62,q*1.1],[.63,q*1.18],[.98,q*1.3]].map(p=>[p[0],p[1],p[1]*.98]),m,{nu:18})}
  // a broad gold collar with a row of turquoise
  {const y=c.B.neck[0]-.012,g=wkMat('#d3a04c','felt',{g:.3,s:.75}),b=q1M('#3f8f8a','felt',{s:.6,g:.3});wBone=c.T;for(const [d,w,k,t] of WHI?[[-.004,.024,g,.01],[-.026,.022,b,.008],[-.049,.026,g,.01]]:[[-.026,.07,g,.01]])gStrip(c,[[-3.1416,y+d*.5],[-1.57,y+d*.55],[-.7,y+d*.9-.012],[0,y+d-.03],[.7,y+d*.9-.012],[1.57,y+d*.55],[3.1416,y+d*.5]],w,t,.03+Math.abs(d)*.12,k,{n:22})}
  q1Lo(.7,1,()=>WPR.pendant(c,{k:'lens',l:.26,cord:'#3a2f2c'}))},
 // the loose ends (they swing on their own joints) are drawn with her, near and far
 hold:c=>{const m=q1Lin(),k=c.L.hs,H=(x,y,z)=>[c.hd[0]+x*k,c.hd[1]+y*k,c.hd[2]+z*k],y1=c.hd[1]-.34*k;for(const [dx,l,w] of WHI?[[0,1,.028],[-.055,.6,.024]]:[[0,1,.034]]){const P=[H(.06+dx,.085,-.19),H(.08+dx,-.1,-.24),[.12+dx,wL(c.hd[1],c.y(1),.62*l),c.S.at(c.y(1.8))[3]-c.S.at(c.y(1.8))[2]-.075],[.15+dx,wL(c.hd[1],c.y(.8),l),c.S.at(c.y(1))[3]-c.S.at(c.y(1))[2]-.09]];wBone=(x,y)=>{WB[0]=26;WB[1]=27;WB[2]=wkSm(y1+.12,y1-.12,y)};wkTube(P,[[w,.005],[w*1.05,.005],[w,.005],[w*1.1,.005]],m,{nu:6,nv:17,mv:3,up:[0,0,1],c0:2,c1:2})}
  // a small drawer of index cards in her arms
  if(!WHI)return;const g=c.grip(1),M=wkX([g[0]-.115,g[1]+.02,g[2]+.03]);wBone=c.J(WJ.prop[1]);wkBox([0,-.03,0],[.24,.075,.14],wkMat('#8a5a34','wood',{g:1,s:.1,z:.24}),{m:M});wkBox([0,.012,-.004],[.216,.05,.115],c.m.paper,{m:M});for(const [x,q] of [[-.05,'#c4452f'],[.02,'#3f7f8c'],[.07,'#d9a53a']])wkBox([x,.04,-.02+x*.3],[.04,.02,.004],q1M(q),{m:M});wkBox([0,-.03,.071],[.06,.03,.006],c.m.brass,{m:M})},holdFar:1,
 P:{ch:[-.03,0,0],hd:[-.03,.05,0],w:0,tl:[0,.6,0],R:{wv:0,at:[.115,'v1.02',.3],f:[-.6,.15,.75],n:[-.4,.9,-.2]},L:{at:[.115,'v1.02',.3],f:[-.6,.15,.75],n:[-.4,.9,-.2],lv:'up'}}});
// ---------- 30 Honey: thirties, sunny. Two hives behind the nursery, and half the town's toast is hers ----------
FOLKB.honey=q1L('rabbit',{build:'slim',h:1.98,earBack:2,lash:1,fur:'#cf9f68',light:'#fbeed6',dk:'#a06a3c',paw:'#c4935c',iris:'#a8743a',nose:'#b9705c',eyeRest:'open',nk:1.12,B:{tail:[.8,-.205,.8,-.3]},F:{freck:{x:.125,y:-.05,w:.045,h:.024,flat:.2}},freck:1,tint:[[.09,.03,.05,.045,'#cf9f68',.75]],
 wear:[['q1legs',{sock:{c:'#e8d8c0',top:.84}}],['q1q',{as:'shoes',q:.7,k:'clog',c:'#8a5a34',sock:0}],['q1q',{as:'dress',q:.86,fo:{cuff:'hem'},c:'#f3e8d2',t:'floral',c2:'#a58ac0',btn:'#c98a4a',st:'#d9a860',len:-.72,sleeves:'puff',n:8}],['q1q',{as:'waistapron',q:.8,qf:.8,c:'#cf8f2c',len:-.5,off:.042}]],
 hand:{kind:'paw',curl:.3},tail:['q1puff',{}],hat:['q1straw',{rb:'#8a78b0',}],
 own(c,h){if(h){const H=c.x.hat;
   // the bee veil, rolled up round the crown
   if(WHI&&H&&H.R){wBone=c.J(2);wkGrid(34,4,(u,v)=>{const a=u*6.2832,b=v*6.2832,p=1+.4*Math.sin(a*17+Math.sin(a*5)*2),k=.8+.5*Math.pow(Math.max(0,-Math.cos(a)),2),r=H.R(a)+.018+.017*k*p*Math.cos(b);WV[0]=Math.sin(a)*r;WV[2]=Math.cos(a)*r;WV[1]=.022+.02*k*Math.sin(b)*(1.2-.3*p)+.004*Math.sin(a*9);WV[4]=.74+.26*wCl(.5+.3*(p-1)*2+.4*Math.sin(b),0,1)},wkMat('#e9dfc6','scale',{c2:'#a99670',g:.8,s:-.2,z:.1}),{w:1,m:H.M,c:null})}return}if(!WHI)return;const of=(a,y)=>c.x.of?c.x.of(a,y):.05;
  // long gloves tucked in the strings of the apron
  {const M=w1At(c,{a:-.95,y:'v0.86'},.012),m=q1M('#e4cb94','leather',{g:1,s:.05});for(const [x,r] of [[-.014,.14],[.018,-.08]]){const X=M.clone().multiply(wkX([x,0,.004+x*.1],[-.05,0,r]));wkTube([[0,.04,0],[0,-.04,.004],[0,-.1,.003],[0,-.15,0]],[[.018,.006],[.021,.0075],[.026,.008],[.012,.005]],m,{nu:7,nv:5,m:X,c1:1});}}
  // lavender in the pocket
  {const y=c.y(.5),M=c.S.on(.55,y,of(.55,y)+.004);wBone=c.C(.93);const l=q1M('#9a82c4','felt',{g:.9});for(const [x,r,q] of [[-.012,.12,.1],[.004,-.04,.125],[.018,-.2,.1]]){const X=M.clone().multiply(wkX([x,0,.004],[-.1,0,r]));wkTube([[0,0,0],[0,q,0]],.0026,c.m.leaf,{nu:4,nv:2,m:X});wkTube([[0,q*.72,0],[0,q*.86,0],[0,q*1.0,0],[0,q*1.14,0],[0,q*1.28,0]],[.004,.0105,.009,.0085,.001],l,{nu:6,nv:7,m:X})}}},
 // a jar of honey with a cloth lid in one hand, the smoker in the other
 hold:c=>{{const M=c.pr(1).multiply(wkX([-.018,.0,.02],[0,0,0]));wBone=c.J(WJ.prop[1]);wkLathe([[0,-.062],[.042,-.062],[.05,-.052],[.052,.012],[.044,.03],[.04,.034]],wkMat('#d98a1e','felt',{g:.15,s:.75,lit:.18}),{nu:12,m:M,g:(u,v)=>{WV[4]=.82+.3*v}});wkLathe([[.064,.026,.7],[.05,.036],[.047,.056],[.03,.064],[0,.065]],wkMat('#f3e6d0','plaid',{c2:'#c4574a',g:.9,z:.1}),{nu:14,m:M,f:(u,v)=>1+(v<.3?.1*Math.sin(u*6.283*7):0)});wkCuff([[0,.02,0],[0,.046,0]],.5,.046,.006,.003,c.m.red,{nu:10,m:M});q1Dot(M.clone().multiply(wkX([0,-.018,.0525])),0,0,.026,.02,.001,c.m.paper)}
  if(!WHI)return;const g=c.grip(-1),M=wkX([g[0],g[1]-.03,g[2]+.03]);wBone=c.J(WJ.prop[0]);const t=wkMat('#b9b2a8','felt',{g:.4,s:.65});wkLathe([[0,-.13],[.046,-.13],[.048,-.125],[.048,-.012],[.05,-.008],[.034,.02],[.018,.04]],t,{nu:13,m:M});wkTube([[0,.03,.0],[0,.055,.02],[0,.07,.05]],[.018,.014,.01],t,{nu:8,nv:4,m:M,up:[1,0,0]});wkBox([0,-.07,-.075],[.06,.11,.045],wkMat('#8a5a34','leather',{g:1.1,s:.15}),{m:M,r:[-.12,0,0]});wkBox([0,-.07,-.102],[.066,.12,.008],c.m.wood,{m:M,r:[-.12,0,0]})},
 P:{ch:[-.05,-.06,.02],hd:[-.04,.12,.06],w:'R',R:{at:[.31,'v0.62',.08],f:[-.05,-.6,.75],n:[-.95,0,-.1],lv:'hang',yw:-.7},L:{at:[.16,'v1.62',.27],lv:'up'}}});
// ---------- Wendell goes out: brown lace-up shoes, and socks that do not match. He changes while nobody is looking (the new mesh is built one a frame like everybody else's) ----------
{const T=FOLKB.wendell,O=T.out=Object.assign({},T,{id:'wendell',wear:T.wear.map(w=>w[1].k==='slipper'?['q1q',{as:'shoes',q:.62,k:'oxford',c:'#7a4b30',lace:'#e8d6b0',sock:'#d9a13a',odd:{sock:'#4f8f8a'}}]:w[0]==='pants'?['pants',Object.assign({},w[1],{end:.9})]:w)}),f=wkFrame,v=new THREE.Vector3();let t=0,on=0;
 wkFrame=function(dt){f(dt);if((t-=dt)>0)return;t=1.5;try{const g=CASTB.wendell&&CASTB.wendell.obj,u=g&&g.userData,q=u&&u.wk,want=W.inside?0:1;if(!q||want===on||q.bn===2)return;let vis=true;for(let p=g;p;p=p.parent)if(!p.visible)vis=false;if(q.bn&&vis&&g.getWorldPosition(v).distanceTo(camera.position)<38)return;
  const L=wkFit(want?O:T);q.L=L;q.P=L.P;q.c=wkCtx(L);q.B=L.B;L.B.grip=q.c.grip;u.look=L;wkPlan(u);q.bn=q.bf=0;if(!WKQ.includes(u))WKQ.push(u);on=want}catch(e){t=1e9}}}
