// ==== DIRECTION C: the people. A later table with the same id wins. ====
WFX.length=0;   // drawings the old heads put on the face sheet
// Mocha himself, numbers of the game (scale 1.05), only here so he can stand in the pictures; the outline is his own hull
FOLKB.mocha=(()=>{const k=1.05,Y=.73,b=mfBuild({H:1.8,bw:.6,sw:.5});return Object.assign(b,{id:'mocha',sp:'c_human',fur:'#fffaf6',P:{},draw(L){const c=wkCtx(L);c.m=mfMats(L);wBone=c.J(0);const m=wkMat('#fffcfa','felt',{g:.1,s:-.1,lit:.68}),lav=wkHex('#d3cdec'),dk=wkMat('#26324a','felt',{g:0,s:0,lit:1}),wh=wkMat('#ffffff','felt',{g:0,s:0,lit:1}),pk=wkMat('#ffb6c6','felt',{g:0,s:0,lit:1}),n=WGP.length,X=(x,y,z)=>[x*k,(y+Y)*k,z*k];
  // the sheet as the game bends it: soft folds, and the two lowest rows wave
  const sheet=(a,j,o)=>{const q=WGP[j],w=wkSm(.5,-.5,q[1]),f=q[0]+wkFold(a)*.05*w*w,h=j<2?Math.sin(a*6+1)*(j?.03:.08):0,r=f*(1+h*.4)*(o?1.04:1);WV[0]=Math.sin(a)*r*k;WV[1]=((q[1]+h+(j?0:.012*Math.sin(a*6+.9)))*(o?1.04:1)-(o?.02:0)+Y)*k;WV[2]=Math.cos(a)*r*k};
  L.hullOf=()=>{wkGrid(72,n-1,(u,v,i,j)=>sheet(u*6.28319,j,1),m,{w:1,c:[0,1,0]});for(const s of WS)wkBall(X(s*.66,.2,.05),[.128*k,.178*k,.128*k],m,{nu:14,nv:10})};
  wkGrid(72,n-1,(u,v,i,j)=>{const a=u*6.28319,y=WGP[j][1],w=wkSm(.5,-.5,y);sheet(a,j);wkMix(5,lav,Math.min(1,.8*wkSm(.2,-.55,y)+Math.max(0,-wkFold(a)-.1)*.8*w*w))},m,{w:1,c:[0,1,0]});
  const at=(a,y,o)=>{let j=0;while(j<n-2&&WGP[j+1][1]<y)j++;const g=(y-WGP[j][1])/(WGP[j+1][1]-WGP[j][1]);sheet(a,j);const p=[WV[0],WV[1],WV[2]];sheet(a,j+1);const q=[0,1,2].map(i=>wL(p[i],WV[i],g)),l=Math.hypot(q[0],q[2]);return[q[0]*(1+o/l),q[1],q[2]*(1+o/l)]};
  const T=wkMat('#a79cc4','felt',{g:.2,lit:.6});for(let i=0;i<48;i++){const a=i/48*6.2832,da=.066;wkTube([at(a,-.455,.004),at(a+da*.5,-.455,.004),at(a+da,-.455,.004)],.0062,T,{nu:5,nv:2})}
  // the mended patch
  const bl=wkMat('#eef2fb','plaid',{c2:'#a9c0e4',z:.075,g:.2,lit:.5}),st=wkMat('#8f7fb4','felt',{g:.1,lit:.5}),pa=-.44,py=-.13,ps=.075;wkGrid(5,5,(u,v)=>{const p=at(pa+(u-.5)*ps*2/.63,py+(v-.5)*ps*2,.006);WV[0]=p[0];WV[1]=p[1];WV[2]=p[2]},bl,{c:[0,.6,0]});for(let e=0;e<4;e++)for(let i=0;i<4;i++){const s=(-.75+i*.5)*ps,c=Math.cos(e*1.5708),d=Math.sin(e*1.5708),Q=(x,y)=>at(pa+(x*c-y*d)/.63,py+x*d+y*c,.009);wkTube([Q(s,ps*.76),Q(s+.004,ps),Q(s+.008,ps*1.26)],.005,st,{nu:5,nv:2})}
  for(const s of WS){wkBall(X(s*.2,.62,.53),[.0975*k,.1365*k,.049*k],dk,{nu:24,nv:16});wkBall(X(s*.2+.0325,.672,.5755),.0325*k,wh,{nu:14,nv:10});wkBall(X(s*.33,.5,.47),[.12*k,.064*k,.037*k],pk,{nu:20,nv:10,r:[0,s*.6,0]});wkBall(X(s*.66,.2,.05),[.12*k,.165*k,.12*k],m,{nu:18,nv:12})}
  wkTube(Array.from({length:9},(_,i)=>{const a=Math.PI*(1+i/8);return X(Math.cos(a)*.069,.53+Math.sin(a)*.069,.572)}),.0196*k,dk,{nu:8,nv:16,c0:1,c1:1});wBone=null;return{c,F:{L:[],F:{}}}}})})();
window.mfHull=g=>{const u=g.userData,L=u.wk.L;wkFill(u,1);L.hullOf();const m=new THREE.SkinnedMesh(wkGeo(),WKM);m.bind(u.wk.R.sk,new THREE.Matrix4());m.userData.back=1;u.hull=m;g.add(m)};


const mfTail=(c,P,r,m,g,n)=>{const q=c.B.tail;wBone=c.Tl;wkTube(P.map(p=>[p[0],q[0]+p[1],q[1]+p[2]]),r,m,{nu:16,nv:n||16,mv:WHI?6:n>20?6:4,c1:1,g})};
const mfLt=s=>s;   // (marks a thread colour in the tables)

// ---------- 1 Wendell: an old gentleman. The big mustard cardigan with a mended elbow, both hands round his mug, glasses low on the nose, a striped tail ----------
mfP('wendell',{H:1.8,heads:2.36,lf:.26,bw:.335,sw:.262,al:.46,qn:.5},(Y,B)=>({sp:'c_raccoon',fur:'#b9b2c0',light:'#fff6ea',mk:'#75698a',earIn:'#665c72',dk:'#8f8799',paw:'#75698a',nose:'#2a2a40',pk:'#ff93a4',iris:'#d08f49',eyeRest:'kind',
 wear:[['mfPants',{under:.2,c:'#7a573c',t:'cord',z:.2,y0:.16}],['mfTop',{c:'#fdf4e4',r:0,hid:(x,y,z)=>z<.08,y0:.36,off:.008}],['mfCardi',{c:'#e8b045',y0:.06,flare:.014}]],
 shoes:{m:['#b24a3e','plaid','#3b4a63',.24],s:['#7a553a'],o:{L:.29,W:.11,H:.145,turn:3}},
 own(c,h){if(h){mfSpecs(h,c.m.brass,{x:.088,y:-.062,r:.049,t:.0052,dz:.034,pitch:.22,yaw:.36,lon:50,lat:-10,to:104,lat1:-6,lay:.012});return}
  mfTail(c,[[.0,.04,.1],[-.12,-.02,-.12],[-.32,-.02,-.19],[-.5,.16,-.15],[-.54,.46,-.1]],[.07,.125,.155,.15,.055],MZ(c.L.fur,'felt',{c2:c.L.mk,g:.3,s:-.25}),(u,t)=>{WV[3]=t<.14?0:t>.9?1:.5+.66*Math.sin((t-.1)*22-1.3)},26);
  wBone=c.T;const t=MZ('#4f8a6c');gStrip(c,[[0,c.B.neck[0]-.03],[0,Y(.66)],[0,Y(.5)]],v=>.05+.035*v,.018,.022,t,{n:7});wkBall(c.S.P(0,c.B.neck[0]-.045,.03),[.034,.03,.022],t,{nu:10,nv:7});wBone=c.A(-1);
  mfPatchLimb(c.arm(-1),.6,.75,()=>[.121,.121],.055,'#9cc0e2',{th:'#5d6aa0'});},
 hold(c){const M=mfHold(c,1,[-.075,.03,.03]),m=MZ('#fbf3e2','felt',{c2:'#4f9aa8',g:.1,s:.4});wkLathe([[0,-.09],[.064,-.09],[.082,-.074],[.09,0],[.09,.08],[.084,.09],[.074,.08],[.072,.055]],m,{nu:22,m:M,c:[0,-.02,0],g:(u,v)=>{WV[3]=v>.34&&v<.52?1:0}});wkLathe([[.074,.062],[0,.064]],MZ('#a8683a','felt',{g:.1,s:.6}),{nu:14,m:M,c:[0,-.2,0]});if(WHI){const w=MZ('#fff3e0','felt',{g:.1,lit:.2});for(const q of WS)wkBall([q*.017,.068,-.008],[.024,.005,.025],w,{nu:8,nv:4,m:M,r:[0,q*-.6,0]})}},
 P:{ch:[.05,.02,.0],hd:[.03,.05,.1],w:'R',sway:.02,R:{at:[.055,Y(.56),.43],f:[-.8,.15,.5],n:[-.35,.3,-.9],p:[.9,-.5,-.2],wv:0},L:{at:[.055,Y(.56),.43],f:[-.8,.15,.5],n:[-.35,.3,-.9],p:[.9,-.5,-.2],lv:'up',keep:1},feet:[[-.13,0,-.02],[.15,.03,.14]]}}));

// ---------- 2 Juniper: the coffee house. A long otter, green apron with a gingham pocket, red dotted headscarf, a latte with a heart ----------
mfP('juniper',{H:1.72,heads:2.46,lf:.25,qn:.49,qf:.12,bw:.275,sw:.225,al:.44},(Y,B)=>({sp:'c_otter',hidden:lo=>50-30*(.5-.5*Math.cos(lo*WD)),fur:'#b67e54',light:'#fdebcf',dk:'#8f5d3b',earIn:'#f0b9a2',paw:'#a56e47',nose:'#3a2a30',pk:'#ff8f92',iris:'#8fae4a',freck:{x:.058,y:-.092,w:.024,h:.012,flat:.2,tilt:14},freckC:'#7a5a48',F:{freckC:'#7a5a48'},
 wear:[['mfPants',{under:.4,c:'#5f86b5',t:'denim',z:.32,cuff:'#a9c0db',y0:.15}],['mfTop',{c:'#fdf3df',t:'breton',c2:'#d0674a',z:.5,neck:'#fdf3df',cuff:'#fdf3df',k:.88,off:.016,y0:.36,hid:(x,y,z)=>z>.1&&Math.abs(x)<.11&&y<Y(.74)}],['mfApron',{c:'#35805f',y0:.255,strap:'#9a6238',thread:'#f3d9a0',top:.8,wl:.46,w:1.45,bw:.6}]],
 shoes:{m:['#c07a48'],s:['#e2b980'],o:{L:.27,W:.1,H:.135,turn:7}},
 own(c,h){if(h){MFHAT.kerchief(c,h,{c:'#e0573f',c2:'#fff3dc',y:42,back:34,lon:22});return}
  mfTail(c,[[0,.06,.12],[-.06,-.03,-.12],[-.22,-.08,-.3],[-.42,.03,-.34],[-.55,.2,-.25]],[[.13,.12],[.125,.105],[.105,.085],[.085,.066],[.05,.042]],MZ(c.L.fur),null,14);
  MFP.cup(c,c.S.on(-.3,Y(.67),.056),1.1);mfPatchOn(c,.52,Y(.2),.06,'#f0a58e',c.x.ap(Y(.2))+.002,{bone:c.C(.93),th:'#f3d9a0',h:.9})},
 hold(c){MFP.latte(c,-1,'#fff6e6','#e0573f')},
 P:{ch:[0,.05,.035],hd:[.02,-.02,.11],w:'R',sway:.04,R:{at:[.4,Y(.6),.27],lv:'up',keep:1},L:{on:'hip',v:.75},feet:[[-.1,0,.0],[.17,.05,.25]]}}));

// ---------- 3 Gus: the fish stall. The biggest and the roundest; a soft tall beanie, red plaid, one long apron with a fish on it, a salmon ----------
mfP('gus',{H:2.16,heads:2.42,lf:.26,qn:.49,qf:.165,bw:.47,sw:.385,hk:1.4,ao:.42,al:.64},(Y,B)=>({sp:'c_bear',earLow:1,hidden:lo=>58-24*(.5-.5*Math.cos(lo*WD)),fur:'#b07c52',light:'#f3d3a8',dk:'#7a5034',earIn:'#e3ae84',paw:'#97663f',nose:'#33262b',pk:'#ff8c86',iris:'#d99a45',brows:1,browC:'#6b4430',
 wear:[['mfPants',{under:.2,c:'#6a6258',t:'canvas',z:.36,r:.18,y0:.24}],['mfTop',{c:'#d2483a',t:'plaid',c2:'#3a3447',z:.62,g:.5,k:1.4,cuff:'#a93a33',cuffT:0,off:.018,hid:(x,y,z)=>z>.2&&Math.abs(x)<.2&&y<Y(.8)}],['mfApron',{c:'#f8ecd4',y0:.36,strap:'#9a6238',thread:'#d9954f',z:.4,w:1.3,bw:.56,off:.04,top:.86,wl:.46,flare:.04}]],
 shoes:{m:['#7d9a52'],s:['#4b4a3c'],gl:.45,o:{L:.4,W:.15,H:.19,turn:4,shaft:[.36,.158],top:'#e9d9a0',st:'#dfe8b4'}},
 own(c,h){if(h){MFHAT.beanie(c,h,{c:'#46699a',y:47,back:-28,tall:.11,lean:-150,patch:'#e8a58e',plon:24});return}if(WHI){wBone=c.J(13);wkBall([0,c.B.tail[0]+.06,c.B.tail[1]-.05],.13,c.m.fur,{nu:12,nv:8})}
  MFP.patch(c,{kind:'fish',a:0,y:Y(.69),off:.062,k:.15,c:'#f08c6c',c2:'#ffe3c9',mk:(x,y)=>y<-.06?1:0,st:'#fff6e4',eye:[.62,.08]});
  const y=Y(.17),f=c.x.ap(y);wBone=c.C(.93);gPocket(c,.34,y,.26,.18,f,MZ('#f3e2c2','canvas',{z:.4,g:.4}),{th:.014,round:.35,st:mfTh('#f3e2c2','#d9954f',.24),puff:.012});mfPatchOn(c,-.42,Y(.21),.075,'#a9c0e4',c.x.ap(Y(.21))+.002,{bone:c.C(.93)})},
 hold(c){MFP.fish(c,-1)},
 P:{ch:[-.03,.03,0],hd:[.04,.03,-.07],w:'L',sway:.03,R:{at:[.68,Y(.66),.24],f:[-.1,-.6,.8],n:[-.9,0,0],lv:'hang'},L:{on:'belly',v:.75},feet:[[-.24,.04,-.18],[.21,.0,.05]]}}));

// ---------- 4 Rosalind: the library. Two long ears, a curl between them, big glasses, cable vest, plaid skirt, a red bow, a green book ----------
mfP('rosalind',{H:1.64,heads:2.4,lf:.31,bw:.245,sw:.205,hk:.9,al:.42,qn:.435},(Y,B)=>({sp:'c_rabbit',lit:.4,flop:1,fur:'#efe2d5',light:'#fffaf2',dk:'#d2bfae',earIn:'#ffb9b6',paw:'#efe2d5',nose:'#f07f88',pk:'#ff9aa6',iris:'#7f9fe0',
 wear:[['mfLegs',{c:'#8d6470',t:'rib',z:.16}],['mfTop',{c:'#fffaf0',y0:.4,r:[.075,.1,.112,.115,.117,.106,.072],end:.94,cuff:'#fffaf0',cuffT:0,cw:.05,off:.01,hid:(x,y,z)=>y<Y(.68)||z<-.02}],['mfSkirt',{c:'#a34d5a',t:'plaid',c2:'#38506f',z:.42,y0:.28,y1:.42,flare:.13,n:12,st:'#ffe3c4'}],['mfVest',{c:'#6f94bd',y0:.38}]],
 shoes:{m:['#96603c'],s:['#5d3c2a'],gl:.3,o:{L:.25,W:.088,H:.12,turn:1}},
 own(c,h){if(h){mfSpecs(h,MZ('#a5643c','felt',{g:.1,s:.5}),{x:.1,y:-.012,r:.0725,t:.0062,cat:1,pitch:.04,lon:60,lat:0,to:128,lat1:14,dz:.026});return}wBone=c.J(13);wkBall([0,c.B.tail[0]+.07,c.B.tail[1]-.1],[.1,.095,.09],c.m.lt,{nu:12,nv:8});wBone=c.T;mfBow(c.S.on(0,c.B.neck[0]-.075,.05),.62,MZ('#d8434a'),{tail:.75});wBone=c.A(-1);mfPatchLimb(c.arm(-1),.6,.75,()=>[.121,.121],.046,'#a9c0e4')},
 hold(c){MFP.book(c,1,{c:'#3f8a70',at:[-.13,.1,.0],r:[-.18,-.0,.1],k:.96})},
 P:{ch:[-.02,.03,0],hd:[.05,.04,-.1],w:'L',sway:.03,L:{at:[.13,Y(.5),.36],f:[-.8,.3,.3],n:[-.2,0,-1],lv:'up'},R:{at:[.12,Y(.48),.36],f:[-.8,.3,.3],n:[-.2,0,-1]},feet:[[-.09,.07,-.22],[.09,.0,-.02]]}}));

// ---------- 5 Mabel: the bookshop. An egg in a big green cable cardigan with a lace collar, feather tufts, a red book ----------
mfP('mabel',{H:1.5,heads:2.02,kn:.17,bw:.36,sw:.3,hk:1.02,al:.38,lf:.21,seat:.9,qn:.54},(Y,B)=>({sp:'c_owl',fur:'#b88e66',light:'#fff0d6',dk:'#83603f',paw:'#a27850',beak:'#f2b24a',pk:'#ff9c98',iris:'#e0a23c',jaw:[0,-.05,.18],jawA:.8,
 wear:[['mfSkirt',{c:'#9a6552',t:'glen',c2:'#e8c39c',z:.3,g:.5,y0:.15,y1:.4,flare:.035,n:10,dp:.02,st:'#ffe6c8',sty:.03}],['mfCardi',{c:'#a9bd8c',t:'cable',z:.5,g:.7,y0:.14,vee:.62,wide:.5,shawl:.02,by:[.2,.72],btn:'#8a5230',flare:.02,k:.98,pockets:0}]],
 shoes:{m:['#e07f6c'],s:['#b85a4c'],o:{L:.25,W:.1,H:.115,turn:10}},
 own(c,h){if(h){mfSpecs(h,MZ('#9a5530','felt',{g:.1,s:.5}),{x:.099,y:-.01,r:.072,t:.0062,lon:62,lat:-1,to:128,lat1:10,dz:.03});return}
  const S=c.S,yN=c.B.neck[0]-.01,m=MZ('#fffaf0','dots',{c2:'#ead9bd',z:.14,g:.4});wBone=c.T;wkGrid(WHI?60:14,WHI?3:1,(u,v)=>{const a=u*6.2832-3.1416,sc=Math.abs(Math.cos(a*5)),y=yN+.02-v*(.085+.028*sc+.035*Math.max(0,Math.cos(a)));S.pt(a,y,.052+.012*Math.sin(v*3)+.01*v);WV[4]=.82+.18*v},m,{w:1,c:[0,yN-.1,0]});
  const M=S.on(0,yN-.085,.075);wkBall([0,0,0],[.026,.03,.014],MZ('#d8604f','felt',{s:.6,g:.1}),{nu:12,nv:7,m:M});if(WHI)wkGrid(14,4,(u,v)=>{const a=u*6.2832,b=v*6.2832,R=1+.2*Math.cos(b);WV[0]=.028*R*Math.sin(a);WV[1]=.032*R*Math.cos(a);WV[2]=.006*Math.sin(b)},c.m.brass,{w:1,m:M,c:null});
  wBone=c.A(-1);mfPatchLimb(c.arm(-1),.6,.75,()=>[.118,.118],.052,'#e8a58e',{th:'#7f6a9c'})},
 hold(c){MFP.book(c,1,{c:'#c94c42',at:[-.13,.07,.05],r:[-.2,0,-.08],k:1.04})},
 P:{ch:[.03,.02,0],hd:[.02,.03,.12],w:'L',sway:.02,L:{at:[.13,Y(.46),.46],f:[-.8,.3,.3],n:[-.2,0,-1],lv:'up'},R:{at:[.13,Y(.46),.46],f:[-.8,.3,.3],n:[-.2,0,-1]},feet:[[-.13,.05,.0],[.13,.03,.16]]}}));

// ---------- 6 Sol: the painter. Beret, wide dungarees that end above the ankle, splashes, palette and brush, the widest smile in town ----------
mfP('sol',{H:1.54,heads:2.34,lf:.32,qf:.15,qn:.55,bw:.285,sw:.22,hc:.335,al:.43,hx:.128,seat:.86},(Y,B)=>({sp:'c_frog',fur:'#93cc6a',light:'#fbf6cf',dk:'#6fb257',paw:'#93cc6a',pk:'#ff9a8a',iris:'#f0b23c',
 wear:[['mfLegs',{c:'#93cc6a',r:.055,g:.2}],['mfTop',{c:'#fff4de',t:'breton',c2:'#3d5f8c',z:.46,k:.86,off:.01,cuff:'#fff4de',y0:.4}],['mfPants',{c:'#f0b545',t:'splat',c2:'#4aa3b0',z:.7,g:.3,cuff:'#ffd27a',top:.5,y0:.215,r:.125,st:'#fff6dc'}],['mfBibs',{c:'#f0b545',t:'splat',c2:'#4aa3b0',z:.7,btn:'#e4574a',ny:.055}],['mfScarf',{c:'#2f8f97',t:'dots',c2:'#fff1d0',z:.22,r:[.05,.05],ends:[[-.6,.1],[.55,.11]],a:.5}]],
 shoes:{k:'frog',m:['#93cc6a'],s:['#93cc6a'],o:{}},
 own(c,h){if(h){MFHAT.beret(c,h,{c:'#e24b3e',p:[.03,.128,-.05],r:[-.12,0,-.16],k:.88});return}
  mfPatchOn(c,-.62,Y(.27),.056,'#a9c0e4',.036)},
 holdFar:1,hold(c){MFP.palette(c,1);if(WHI)MFP.brush(c,-1,'#e4574a',[.35,0,-.25])},
 P:{ch:[0,.06,.03],hd:[-.02,.03,.1],w:'R',sway:.03,L:{at:[.17,Y(.5),.4],lv:'up',keep:1},R:{at:[.42,Y(.76),.28],f:[.1,.7,.6],n:[-.6,0,.7],lv:'up'},feet:[[-.13,0,.2],[.16,.03,.4]]}}));

// ---------- 7 Willa: the nursery. A hat two sizes too big with a gingham patch, a fat braid, freckles, a seedling ----------
mfP('willa',{H:1.66,heads:2.46,lf:.31,qn:.52,qf:.12,bw:.245,sw:.205,hk:.92,al:.42},(Y,B)=>({sp:'c_human',fur:'#ffdcc2',skin:'#ffdcc2',light:'#ffdcc2',pk:'#ff9790',iris:'#6fb06a',hidden:lo=>{const a=Math.abs(lo);return(a<30?34:a<72?31-(a-30)*.8:a<104?-2.6-(a-72)*1.15:-39)+15},noEars:1,hairC:'#c0602f',hair2:'#e89a58',freck:{x:.074,y:-.066,w:.036,h:.02,flat:.15,tilt:-8},freckC:'#c27a52',browC:'#a4512a',brows:1,F:{freckC:'#c27a52'},
 wear:[['mfLegs',{c:'#7d5a94',t:'breton',c2:'#fdeccb',z:.2,g:.4}],['mfTop',{c:'#9468a0',y0:.4,r:[.075,.096,.108,.11,.112,.102,.072],end:.94,cuff:'#ab80b4',cuffT:0,cw:.05,neck:'#ab80b4',neckT:'felt',nr:[.03,.03],off:.012,hid:(x,y,z)=>y<Y(.5)}],['mfSkirt',{c:'#6f9a56',t:'cord',z:.24,g:.4,y0:.29,y1:.48,flare:.13,n:11,st:'#f6e6b0'}],['mfBibs',{c:'#6f9a56',t:'cord',z:.24,wl:.48,top:.8,btn:'#f0c04e'}]],
 shoes:{m:['#a86f43'],s:['#6b452d'],gl:.2,o:{L:.26,W:.096,H:.14,turn:1,lace:'#f0c04e'}},
 own(c,h){if(!h)return;const m=MZ(c.L.hairC,'felt',{c2:c.L.hair2,g:.2,s:-.1,z:.3,lit:.14}),line=lo=>{const a=Math.abs(lo);return a<30?31-a*.1:a<72?28-(a-30)*.72:a<104?-2.6-(a-72)*1.15:-39.4-(a-104)*.08},HP=[0,.11,-.03],HR=[-.16,0,.07],pl=(x,z)=>HP[1]-.006+x*.07+.16*(z-HP[2])-.03*wkSm(.24,.36,Math.hypot(x,z));
  const i1=wi,v1=wn;mfHair(h,m,{crown:[180,72],n:12,k:4,nv:7,line,swirl:16,jit:7,tip:13,tipf:lo=>Math.abs(lo)<70?1:.4,dep:.42,vol:(lo,t)=>(.032+.02*Math.sin(Math.min(1,t*1.15)*3)+.018*wkSm(60,110,Math.abs(lo))*t)*(.12+.88*wkSm(.3,.58,t)),sd:9.1});
  // nothing of the hair may stand above the brim
  mfCull(i1,(x,y,z)=>y>pl(x,z)+.03,1);for(let k=v1;k<wn;k++){const x=(wP[k*3]-WO[0])/WO[3],y=(wP[k*3+1]-WO[1])/WO[3],z=(wP[k*3+2]-WO[2])/WO[3],q=pl(x,z);if(y>q)wP[k*3+1]=(q)*WO[3]+WO[1]}
  // the braid: fat beads and a tuft, over her left shoulder
  wBone=c.J(2);if(!WHI)wkTube([[.19,-.12,.08],[.2,-.24,.12],[.197,-.36,.16],[.186,-.46,.16]],[.05,.055,.042,.008],m,{nu:4,nv:3});else mfQ(.95,()=>{for(const [x,y,z,r,t] of [[.19,-.15,.075,.056,.25],[.2,-.21,.11,.055,-.25],[.2,-.268,.136,.051,.25],[.196,-.322,.152,.046,-.25]])wkBall([x,y,z],[r,r*.84,r*.94],m,{nu:12,nv:7,r:[0,0,t],f:(u,v)=>{WV[4]=.74+.26*Math.sin(v*3.1);wkMix(5,m.c2,.4*wGs(v-.55,.2)*Math.max(0,Math.cos(u*6.28)))}});wkBall([.193,-.364,.161],[.027,.017,.027],MZ('#f0c04e'),{nu:9,nv:5});wkTube([[.193,-.366,.161],[.192,-.406,.166],[.182,-.452,.16]],[.024,.038,.006],m,{nu:9,nv:6})});
  MFHAT.witch(c,h,{c:'#544884',rb:'#a873b4',patch:['#6fa05c','plaid','#ffe9b8'],leaf:'#8cc463',p:HP,r:HR,br:.4})},
 hold(c){MFP.pot(c,1,[-.14,.05,.03])},
 P:{ch:[0,.03,0],hd:[.02,.02,.11],w:'R',sway:.03,L:{at:[.1,Y(.5),.38],f:[-.5,.1,.8],n:[-.8,.1,-.3],lv:'up'},R:{at:[.1,Y(.48),.38],f:[-.5,.1,.8],n:[-.8,.1,-.3],lv:'up'},feet:[[-.085,0,-.02],[.095,.07,.22]]}}));

// ---------- 8 Odalie: the mayor. A soft white head on a long neck, a plump coat with piping, two reeds of legs, plum sash, her medal, the minutes ----------
mfP('odalie',{H:2.36,hs:1.7,heads:3.6,nk:1.37,hc:.7,bw:.305,sw:.2,leg:.6,hy:.68,kn:.35,hx:.1,al:.46,ao:.24,hk:1,seat:.9,qn:.5,qf:.17},(Y,B)=>({sp:'c_heron',lit:.4,fur:'#fbf4ea',light:'#fffaf2',mk:'#4a5688',dk:'#d9cfc6',paw:'#b9c4dc',pk:'#ff9fae',iris:'#e6ac3e',beak:'#f5b63f',jaw:[0,-.05,.13],jawA:.65,
 wear:[['mfLegs',{c:'#eab04e',r:.047,g:.2}],['mfCoat',{c:'#6a76a8',y0:.555,cut:.1,flare:.07,col:'#525d8e',pipe:'#f3dca6',st:'#cdd4f2',by:[.62,.4,.18],bs:.034,bt:'#fff4d8',btn:'#eebc50',k:.84,off:.02}]],
 shoes:{m:['#8a5686'],s:['#4c2f4a'],gl:.3,o:{L:.27,W:.09,H:.13,turn:6,shaft:[.2,.066],top:'#f3dca6',}},
 own(c,h){const S=c.S;if(h)return;
  const y0=c.B.neck[0];
  // cravat: two frills and a brooch
  wBone=c.T;const nc=MZ('#fffaf0','felt',{g:.15,lit:.14});if(WHI)mfRing(c,y0-.0,.05,[.03,.036],nc,{nu:26});for(const [d,w,l,z] of [[-.03,.105,.17,.05],[.005,.09,.1,.068]]){const M=S.on(0,y0-.05,z);wkGrid(WHI?14:3,WHI?4:1,(u,v)=>{const x=u*2-1;WV[0]=x*w*(.4+.6*v);WV[1]=.03+d-v*l*(1-.22*x*x)+.008*Math.cos(x*9)*v;WV[2]=.022*Math.cos(x*9)*(.3+v)*.7+.024*Math.sin(v*2.6);WV[4]=.84+.16*Math.cos(x*9)*v},nc,{m:M,c:[0,0,-.3]})}if(WHI)wkBall(S.P(0,y0-.035,.092),[.03,.03,.02],MZ('#b65a9c','felt',{s:.7,g:.1}),{nu:12,nv:8});
  // sash and medal
  const sm=MZ('#a8559a','felt',{g:.25,s:.05});gStrip(c,[[-1.0,Y(.97)],[-.55,Y(.8)],[.1,Y(.5)],[.8,Y(.22)],[1.7,Y(.1)],[3.0,Y(.26)],[4.2,Y(.68)],[5.28,Y(.97)]],.11,.018,t=>.055+.03*wkSm(.2,.4,t)*wkSm(.85,.65,t),sm,{n:34,rot:1});if(WHI)for(const e of [-.05,.05])gStrip(c,[[-1.0,Y(.97)+e*.2],[-.55,Y(.8)+e*.8],[.1,Y(.5)+e*.86],[.8,Y(.22)+e*.95],[1.7,Y(.1)+e]],.015,.006,t=>.074+.03*wkSm(.35,.75,t),MZ('#f3cf7a','felt',{g:.1}),{n:16,rot:1});
  const M=S.on(.12,Y(.5),.082);wkLathe([[0,-.004],[.062,-.004],[.066,.01],[.052,.018],[.032,.015],[0,.02]],c.m.brass,{nu:20,m:M.clone().multiply(new THREE.Matrix4().makeRotationX(Math.PI/2)),f:(u,v)=>v<.7?1+.07*Math.sin(u*6.2832*8):1});
  // even the mayor mends her coat
  wBone=c.C(.93);const yp=.7;mfPatch((x,y,f)=>{const a=-.72+x/.33;S.pt(a,Y(.25),.02+.022+.055+f);WV[1]=yp+y},.056,'#a9c0e4',{c:[0,.7,0],th:'#f3dca6'})},
 hold(c){MFP.scroll(c,1,'#d8604f',[-.3,.2,.5])},
 P:{ch:[-.02,.03,0],hd:[.03,.0,.09],w:'L',sway:.02,L:{at:[.19,Y(.52),.36],f:[-.5,.3,.7],n:[-.8,.1,-.3],lv:'up'},R:{on:'back'},feet:[[-.105,.05,-.1],[.1,.0,.12]]}}));

// ---------- 9 Clem: the street musician. A soft skull, a knotted headband, a teal vest over a hoodie with ribs, a ukulele ----------
mfP('clem',{H:1.82,heads:2.46,lf:.31,bw:.25,sw:.232,al:.46,qn:.55},(Y,B)=>({lit:.46,sp:'c_skull',fur:'#fff6e2',light:'#fff6e2',dk:'#e8cfa8',paw:'#fff6e2',pk:'#ffb3a8',iris:'#2fa8a4',
 wear:[['mfPants',{under:.28,cr:.1,c:'#565a7a',t:'denim',z:.32,cuff:'#8d95b8',y0:.17}],['mfTop',{c:'#857d95',y0:.07,neck:'#857d95',nr:[.066,.058],ny:-.012,neckT:'felt',cuff:'#746c86',hem:'#746c86',k:.92,off:.018,hid:(x,y,z)=>z<.0&&y>Y(.4)}],['mfVest',{c:'#2f9a96',t:'cable',y0:.26,vee:.4,off:.036}]],
 shoes:{m:['#b87544'],s:['#5d3c2a'],gl:.2,o:{L:.3,W:.108,H:.15,turn:5,lace:'#e4574a'}},
 own(c,h){if(h){MFHAT.band(c,h,{c:'#f0a03c',c2:'#b8432f',y:35,knot:-104,back:6});return}
  // ribs on the front of the hoodie: three soft bones
  wBone=c.T;const S=c.S,b=c.m.fur;for(const [y,w] of [[.86,.42],[.745,.44],[.63,.36]])for(const s of WS)gStrip(c,[[s*.0,Y(y)+.008],[s*w*.55,Y(y)+.004],[s*w,Y(y)-.024]],v=>.036-.006*v,.022,.034,b,{n:5});for(const y of [.805,.69])wkBall(S.P(0,Y(y),.04),[.017,.02,.012],b,{nu:7,nv:5});
  const M=wkX([.02,Y(.38),S.P(0,Y(.38),0)[2]+.13],[-.12,-.05,.42]);wBone=c.J(1);MFP.ukulele(c,M);
  gStrip(c,[[.75,Y(.62)],[.9,Y(.9)],[1.6,c.B.neck[0]-.03],[2.6,Y(.86)],[3.6,Y(.56)],[4.6,Y(.34)]],.055,.014,.062,MZ('#e4574a','stitch',{c2:'#ffe3a8',z:.2,g:.5}),{n:18,rot:1});
  const x=c.B.hip[0],r=x*.86;wBone=c.Lg(1);mfPatch((a,b,f)=>{const q=a/r;WV[0]=x+Math.sin(q)*(r*.985+f);WV[1]=.33+b;WV[2]=Math.cos(q)*(r*1.045+f)},.05,'#e8a58e',{c:[x,.3,-.1],th:'#c9b8ea'})},
 P:{ch:[-.04,.03,.02],hd:[.03,.05,-.12],w:'R',sway:.035,R:{at:[.02,Y(.47),.42],f:[-.7,-.3,.3],n:[-.2,.1,-1],p:[.9,-.3,-.3],keep:1},L:{at:[.32,Y(.66),.36],f:[-.2,.9,.12],n:[-.3,0,.95],p:[.9,-.5,-.2],keep:1},feet:[[-.12,0,.0],[.16,.06,.35]]}}));

// ---------- 0 his guy: a man in his twenties. Denim jacket with the corduroy collar, tee, a mended knee, the pack with the red blanket; hair that never lies down ----------
mfP('guy',{H:2.02,heads:2.84,lf:.385,qn:.46,qf:.14,bw:.245,sw:.292,hk:1.02,al:.56,hx:.112,seat:.8,shy:.8},(Y,B)=>({sp:'c_man',mat:'you',fur:'#fbd3b2',skin:'#fbd3b2',light:'#fbd3b2',pk:'#fb9a84',iris:'#b9783f',brows:1,full:1,stub:.42,stubC:'#9b7458',browC:'#54331f',hd:[36,18],hfr:.6,hidden:lo=>{const a=Math.abs(lo);return(a<40?36:a<66?36-(a-40)*.65:a<92?19-(a-66)*.95:-5-(a-92)*.24)+13},hairC:'#77482c',hair2:'#b57a48',
 wear:[['mfPants',{under:.3,cr:.1,c:'#d3b07e',t:'canvas',z:.36,g:.4,cuff:'#e8cfa4',y0:.17,r:.1}],['mfTop',{c:'#fff7e8',r:0,hid:(x,y,z)=>z<.05||Math.abs(x)>.175,y0:.2,off:.018,neck:'#fbeeda',ny:.02}],['mfJacket',{c:'#5b90c8',collar:'#cf9a5e',y0:.07,hid:(x,y,z)=>z<-.1&&Math.abs(x)<.17&&y>Y(.3)&&y<Y(.86)}]],
 shoes:{m:['#b8744a'],s:['#664531'],gl:.15,o:{L:.31,W:.104,H:.155,turn:5,lace:'#fbeccd'}},
 own(c,h){if(h){const m=MZ(c.L.hairC,'felt',{c2:c.L.hair2,g:.25,s:-.1,z:.3,lit:.14}),line=lo=>{const a=Math.abs(lo);return a<40?36-a*.05:a<66?34-(a-40)*.6:a<92?18.4-(a-66)*.9:-5-(a-92)*.24},n0=WQN;if(WHI)WQN=1;
   mfMop(h,m,{crown:[165,64],n:12,k:4,nv:5,line,swirl:20,tip:15,tipf:lo=>Math.abs(lo)<60?.3:1,sd:5.2,amp:.024,vol:(lo,t)=>.02+.026*Math.sin(Math.min(1,t*1.1)*3)+.012*Math.max(0,-Math.cos(lo*WD))*t});
   for(const [P,W,t,o] of [
    [[[48,56,.01],[41,46,.058],[29,32,.05],[15,16,.022]],[.05,.066,.05,.012],.034],            // the fringe falls to his right in loose points
    [[[22,62,.015],[9,49,.066],[-7,33,.054],[-21,17,.026]],[.055,.07,.054,.012],.036],
    [[[-4,66,.015],[-28,51,.064],[-44,35,.05],[-57,16,.026]],[.055,.068,.05,.012],.034],
    [[[70,50,.0],[66,38,.043],[60,24,.036],[53,8,.018]],[.045,.054,.042,.011],.03],
    [[[-40,62,.02],[-68,51,.062],[-84,34,.058],[-96,14,.05]],[.055,.066,.05,.012],.034],
    [[[96,62,.015],[74,78,.058],[-30,84,.07],[-76,66,.098]],[.066,.088,.07,.014],.046,{far:1}],       // the big sweep over the top, its point leaves the head
    [[[158,64,.01],[136,74,.05],[104,72,.068],[80,58,.092]],[.06,.076,.056,.013],.042],                  // a second one the other way
    [[[-160,66,.01],[-132,66,.05],[-108,56,.074],[-96,44,.108]],[.056,.068,.05,.013],.038],
    [[[176,58,.01],[172,34,.055],[166,10,.052],[160,-12,.046]],[.06,.072,.056,.012],.034],            // and the back lies in layers
    [[[128,50,.01],[124,30,.052],[118,10,.048],[112,-10,.046]],[.055,.064,.048,.012],.032],
    [[[-136,52,.01],[-136,28,.052],[-140,8,.05],[-146,-12,.048]],[.055,.066,.05,.012],.032]])mfLock(h,m,P,W,t,Object.assign({nu:6,nv:7},o||{}));WQN=n0;return}
  MFP.pack(c);MFP.sunflower(c,c.S.on(-.72,Y(.82),.06),1);
  const x=c.B.hip[0],r=.1;wBone=c.Lg(1);mfPatch((a,b,f)=>{const q=a/r;WV[0]=x+Math.sin(q-.1)*(r*.985+f);WV[1]=.33+b;WV[2]=Math.cos(q-.1)*(r*1.045+f)},.052,'#a9c0e4',{c:[x,.3,-.1]})},
 P:{ch:[-.02,.05,.0],hd:[-.02,-.02,-.08],w:'R',sway:.045,R:{at:[.215,Y(.77),.3],f:[-.5,.75,.2],n:[-.1,.1,-1],p:[1,-.5,.2]},L:{at:[.33,Y(.19),.13],f:[.0,-1,.25],n:[-.75,0,-.65],p:[.9,-.2,-.6]},feet:[[-.11,0,.02],[.18,.05,.3]]}}));
