// p-d-mask.js: Basil, Rowan, Otis, Tabitha, Pearl on the new bodies. Clothes idea, colours and things as in p-1.js and p-2.js
// ---- Basil: late twenties, dry, musical. Leans back and listens; the headphones are on, one record is always in his hand ----
FOLKB.basil=L9('dfox',{qf:.13,build:'ssm',h:1.94,headH:.75,girth:1,full:1,fur:'#e08a4a',light:'#fff3df',dk:'#b9652f',earIn:'#ffdec8',nose:'#2d2430',paw:'#6b463c',iris:'#e2a63c',eyeRest:'calm',browC:'#7a3d20',
 wear:[['pants',{side:0,c:'#5d566c',t:'cord',hem:'turn',tc:'#b7aec6',end:.86,z:.34}],C9(.74),Z9('#f6ead4',{sc:'#c9583f',lace:'#c9583f',bow:0}),
  ['top',{c:'#fff3de',t:'felt',g:.3,under:1,sleeves:0,y0:'v1.5',off:.003,hem:0}],['s9trunk',{hid:(a,y,c)=>y>c.y(1)&&(Math.abs(a)>.36||y<c.y(1.7))}],
  ['shirt',{c:'#3b8a7e',tuck:0,neck:'camp',sleeves:'short',pipe:'#fff0d2',vee:1.75,btn:'#fff0d2',y0:'v0.5',n:3}]],
 fore:{},hand:H9,tail:['s9brush',{}],
 own(c,h){if(h){WPR.maphones(c,h,{c:'#575068',d:'#f0a04a',k:'#fbeed2'});maFar(.05);return}},
 // a sleeve with a sun on it, the black disc looks out on one side
 holdFar:1,hold:c=>{const q9=WQN;if(WHI)WQN=1;const M=T9(c,1,[-.03,.15,.03],[-.1,-.12,.13],1.15),V=M9('#3b3648','felt',{g:.1,s:.55});if(WHI)wkLathe([[.128,-.004],[.13,.0],[.128,.005],[.05,.005]],V,{nu:28,m:M.clone().multiply(wkX([-.075,.012,0],[Math.PI/2,0,0]))});else wkGrid(1,1,(u,v)=>{WV[0]=-.2+u*.14;WV[1]=.01+(v-.5)*.19*(.5+u*.5)},V,{m:M,c:[0,0,-1]});
  wkBox([0,0,0],[.27,.27,.018],M9('#fbe6bd','felt',{g:.2}),{m:M});if(WHI){const d=(r,z,q,x,y)=>wkLathe([[r,0],[r,.004],[0,.005]],M9(q,'felt',{g:.1,s:.2}),{nu:26,m:M.clone().multiply(wkX([x||0,y||0,z],[Math.PI/2,0,0]))});d(.086,.008,'#e8694a',0,.018);wkBox([0,-.066,.01],[.222,.075,.006],M9('#4f97a0','felt',{g:.1}),{m:M});for(const q of [0,1])wkBox([0,-.052-.026*q,.0135],[.19-.05*q,.0095,.004],M9('#fbe6bd','felt',{g:.1}),{m:M})}else for(const [y,w,h,q] of [[.02,.16,.15,'#e8694a'],[-.066,.222,.075,'#4f97a0']])wkGrid(1,1,(u,v)=>{WV[0]=(u-.5)*w;WV[1]=y+(v-.5)*h;WV[2]=.013},M9(q,'felt',{g:.1}),{m:M,c:[0,0,-1]});WQN=q9},
 P:{ch:[-.07,.05,.03],hd:[.02,.07,.1],w:'R',sway:.045,R:{on:'pocket',v:.62,a:1.25,off:.055,p:[.95,-.1,-.4]},L:{at:[.2,'v1.05',.4],f:[-.5,.2,.6],n:[-.2,.95,-.2],p:[.95,-.5,-.2],lv:'up'},feet:[[-.11,0,-.05],[.16,.06,.3]]}});
// ---- Rowan: the station. Exact and kind; the watch is never wrong, so the clock tower must be ----
FOLKB.rowan=L9('dpanda',{qf:.13,build:'ssm',h:1.84,headH:.76,girth:1.04,fur:'#c25c3a',light:'#fff3df',mk:'#f3b67e',dk:'#7e3527',earIn:'#fff0d8',nose:'#2d2430',paw:'#fff6e8',iris:'#9cc062',eyeRest:'open',hidden:0,
 wear:[['pants',{side:0,c:'#a39bab',t:'felt',hem:'hem',end:.86,z:.3}],C9(.5),Z9('#6d4a42',{sc:'#40333a',s:.35,lace:'#fff0d0',bow:0}),
  ['front',{c:'#fff8ea',t:'felt'}],['collar',{c:'#fffaf0',gap:.12,edge:.055,pt:.05,stand:.03,off:.012}],['tie',{c:'#cf4b45',t:'felt',sq:1,len:2.25,w:.085,off:.034}],['s9trunk',{hid:(a,y,c)=>Math.abs(a)>1.5&&y>c.y(1.5)}],
  ['coat',{c:'#46719f',t:'felt',g:.4,len:.12,close:'dbl',dw:.34,neck:'notch',bk:'dome',br:.021,n:3,pipe:'#fff0d0',pock:'none',back:'none',cuff:'turn',cc:'#3a5a80',vee:2.1,flare:.05,amp:.004,wide:.5,lw:.09,nu:40}]],
 hand:H9,tail:['maring',{}],hat:['macap',{c:'#46719f',bd:'#3a5a80',pipe:'#fff0d0'}],
 own(c,h){if(h){maFar(.03);return}},
 // the watch: as big as his care for it, on a chain that goes to the middle button
 holdFar:1,hold:c=>{const q9=WQN;if(WHI)WQN=1;const M=T9(c,-1,[.0,.075,.045],[-.12,.1,.08],1.25),X=M.clone().multiply(wkX([0,0,0],[1.571,0,0])),b=c.m.brass;wkLathe(WHI?[[0,-.022,.7],[.06,-.02,.8],[.076,-.004,1],[.076,.01,1],[.066,.018,1],[.06,.012,.85]]:[[0,-.02,.8],[.078,.004,1],[.06,.014,1]],b,{nu:WHI?24:8,m:X});wkLathe([[.061,.011,1],[0,.014,1]],M9('#fff8ea','felt',{g:.05,s:.2,lit:.3}),{nu:WHI?20:8,m:X});
  if(WHI){const k=M9('#33405e','felt',{g:0});for(const [a,l,w] of [[.75,.034,.009],[-.85,.044,.007]])wkBox([Math.sin(a)*l*.5,Math.cos(a)*l*.5,.0165],[w,l,.003],k,{m:M,r:[0,0,-a]});for(let i=0;i<4;i++)wkBox([Math.sin(i*1.571)*.049,Math.cos(i*1.571)*.049,.0155],[.007,.007,.003],k,{m:M});wkBall([0,0,.017],[.007,.007,.004],M9('#cf4b45','felt'),{nu:8,nv:5,m:M});
   wkTube([[0,.074,0],[0,.092,0]],[.012,.014],b,{nu:9,nv:2,c1:1,m:M});wkTube([[-.016,.094,0],[0,.122,0],[.016,.094,0]],.0052,b,{nu:6,nv:7,m:M,up:[0,0,1]})}WQN=q9},
 P:{ch:[-.05,.02,0],hd:[.03,-.06,-.08],w:0,R:{at:[-.09,'v1.6',.36],f:[-.6,.5,.4],n:[-.1,.35,-.95],p:[.95,-.45,-.15],lv:'up'},L:{on:'back',v:1,p:[.95,-.1,-.3]},feet:[[-.1,0,-.32],[.1,0,-.32]]}});
// ---- Otis: Evergreen Furniture. Sixties, gruff, then kind: he shows the little chair he has made, with a heart in its back ----
FOLKB.otis=L9('dbadger',{qf:.13,build:'spear',h:1.9,headH:.78,shW:1.06,fur:'#f7efe2',light:'#fffaf0',mk:'#64596f',dk:'#b9aeb4',earIn:'#fffaf0',nose:'#2d2430',paw:'#6d6276',iris:'#dc9a42',eyeRest:'open',
 wear:[['p2arms',{c:'#75697f',c2:'#75697f'}],['pants',{side:0,c:'#a58d6a',t:'canvas',hem:'turn',tc:'#cdb893',end:.86,z:.34}],['s9cull',{hid:(x,y,z,c)=>y>c.y(.68)||y>c.y(.1)&&z>.0}],Z9('#a4633a',{sc:'#5a3b2a',lace:'#f3d9a4',bow:0}),
  ['jumper',{c:'#8b9ab4',t:'knit',z:.4,sleeves:'roll',neck:'roll',rib:'#8b9ab4',len:.6}],
  ['s9trunk',{hid:(a,y,c)=>Math.abs(a)<.42&&y<c.y(1.9)||Math.abs(a)<1.5&&y<c.y(1.12)}],['q1apron',{q:1,c:'#bb7c48',t:'leather',g:.5,z:.3,bibW:.62,wrap:2.0,off:.036,flare:.08,y0:'v-0.5',strap:'#7f4e30',thread:'#ffdca0',s:.08,pockets:[[-.62,'v0.35',.15,.14],[.62,'v0.35',.15,.14]],bow:1.1}]],
 hand:H9,tail:['mastub',{}],
 own(c,h){if(h){// a carpenter's pencil behind his right ear
   {const p=h.pt(-80,17,.03),M=wkX(p,[.25,-.16,-.1],1);wBone=c.J(2);const y=M9('#f2b234','felt',{s:.3,g:.1}),w=M9('#f6dcae','felt',{g:.1}),r=M9('#e0604f','felt',{g:.1}),b=[.0135,.0135];wkTube([[0,0,-.12],[0,0,.1]],[b,b],y,{nu:WHI?9:5,nv:WHI?2:1,mv:1,m:M,up:[0,1,0],c0:0,c1:0});if(WHI){wkTube([[0,0,.1],[0,0,.145]],[b,[.001,.001]],w,{nu:9,nv:2,m:M,up:[0,1,0]});wkTube([[0,0,-.12],[0,0,-.15]],[[.0145,.0145],[.013,.013]],r,{nu:9,nv:2,m:M,up:[0,1,0],c1:1})}}maFar(.04);return}
  c.m.fur=c.p2f||c.m.fur;const y=c.y(1.72);WPR.patch(c,{kind:'mapine',a:0,y,off:.05,k:.075,c:'#4f8f62',st:'#e8f0c8'});
  // two chisels and a rule look out of the pocket on his right
  if(WHI){const S=c.S,y2=c.y(.35)+.09;wBone=c.C(.93);for(const [a,d,q] of [[-.72,.03,'#e0604f'],[-.6,.045,'#f2b234'],[-.48,.024,'#5f97b0']])wkTube([[0,-.05,0],[0,.0,0],[0,.04,0]],[[.012,.012],[.015,.015],[.017,.017]],M9(q,'felt',{s:.3,g:.1}),{nu:9,nv:4,c1:1,m:S.on(a,y2+d,.075)})}},
 // the chair stands on his palm
 holdFar:1,hold:c=>{const q9=WQN;if(WHI)WQN=1;const M=T9(c,1,[0,.035,.02],[0,-.5,0],1.05),w=M9('#eab56c','wood',{g:.5,s:.1,z:.3}),d=M9('#d4964f','wood',{g:.5,s:.1,z:.3}),R=M9('#e0523f','felt',{g:.1,s:.2});
  if(WHI){for(const x of WS){wkTube([[x*.098,0,.085],[x*.082,.13,.07]],[.0135,.016],d,{nu:7,nv:1,mv:1,m:M,c0:0,c1:0});wkTube([[x*.1,0,-.09],[x*.084,.14,-.068],[x*.086,.38,-.1]],[.0135,.016,.014],d,{nu:7,nv:4,m:M,c0:0,c1:1})}
   wkBall([0,.14,0],[.108,.02,.096],w,{nu:12,nv:5,box:.45,m:M});wkBall([0,.325,-.092],[.105,.062,.015],w,{nu:12,nv:6,box:.6,m:M,r:[-.12,0,0]});wkTube([[-.082,.05,.077],[.082,.05,.077]],.009,d,{nu:6,nv:1,mv:1,m:M,up:[0,1,0]});
   for(const q of WS)wkBall([q*.0155,.336,-.077],[.022,.024,.007],R,{nu:11,nv:6,m:M});wkTube([[0,.336,-.077],[0,.296,-.075]],[[.034,.007],[.004,.004]],R,{nu:8,nv:3,m:M,up:[0,0,1]})}
  else{const Q=(x0,x1,y0,y1,z0,z1,m)=>wkGrid(1,1,(u,v)=>{WV[0]=wL(x0,x1,u);WV[1]=wL(y0,y1,v);WV[2]=wL(z0,z1,v)},m,{m:M,c:[0,(y0+y1)/2,-.4]});Q(-.108,.108,.135,.155,.09,-.09,w);Q(-.108,.108,.115,.14,.09,.092,w);Q(-.105,.105,.265,.388,-.085,-.1,w);Q(-.035,.035,.295,.36,-.075,-.08,R);for(const x of WS){Q(x*.1-.014,x*.1+.014,0,.14,.085,.075,d);Q(x*.09-.014,x*.09+.014,0,.3,-.085,-.09,d)}}WQN=q9},
 P:{ch:[-.05,.05,0],hd:[.02,.05,-.12],w:'R',sway:.035,R:{on:'hip',v:.95,off:.07},L:{at:[.45,'v1.02',.34],f:[-.1,.15,.97],n:[-.12,.98,-.05],p:[.85,-.8,-.25],lv:'up'},feet:[[-.13,0,-.05],[.16,.03,.12]]}});
// ---- Tabitha: three thousand years, tidy. Linen under the cardigan, a drawer of index cards she lets nobody else carry ----
FOLKB.tabitha=L9('dcat',{xj:[{on:'hd',hu:1,at:[-.2,.12,-.09],sw:[.09,.05,.13,1.15,0]},{on:'hd',hu:1,at:[-.18,.14,-.12],sw:[.07,.05,.12,1.5,1.7]}],qf:.13,build:'ssm',h:1.82,headH:.76,linen:1,fur:'#98a6d0',light:'#fbf5ec',mk:'#6a76a0',dk:'#7985ac',earIn:'#f6b6b2',nose:'#e5868c',paw:'#8b97bd',iris:'#4fbfae',eyeRest:'open',
 wear:[['legs',{c:'#fbefd6',t:'canvas',from:.3,r:null}],C9(-.2),Z9('#8a5a86',{sc:'#4f3a58',seam:'#f3dcec'}),
  ['skirt',{c:'#e2bd80',t:'canvas',y0:'v-0.5',y1:'v0.96',n:9,flare:.13,st:'#fff3d4',z:.3}],['s9cull',{hid:(x,y,z,c)=>y>c.y(WHI?.5:.42)}],
  ['top',{c:'#fff6e4',t:'felt',y0:'v0.9',off:.01,g:.28,under:1,hem:0,sleeves:0}],['s9trunk',{hid:(a,y,c)=>y>c.y(.9)&&Math.abs(a)>.7}],
  ['cardigan',{c:'#7d6594',vee:'v1.5',y0:'v0.42',wide:.62,band:.055,shawl:.5,btn:'#f0c050',by:[.2,.75],pockets:0,end:.7,z:.5}]],
 hand:H9,tail:['macat',{}],
 own(c,h){const m=maLin();if(h){wBone=c.J(2);dBand(h,[[96,30],[92,58],[60,84],[-88,62],[-96,34]],t=>.24,m,{th:.007,n:16,far:3});dBand(h,[[20,40],[10,62],[-20,82],[-170,62],[-176,40]],t=>.17,m,{th:.012,n:14,far:0});
   for(const q of WHI?[[45,8,8,-6,.018],[32,8.5,-10,-3,.011]]:[[37,14,-3,-4,.014]])maWrap(h,m,...q);
   // the end that never stays in: it hangs behind her right cheek and turns up; a short one beside it
   for(const [lo,la,P,w,j] of WHI?[[-112,34,[[-.045,-.03,-.0],[-.072,-.085,-.024],[-.066,-.142,.01],[-.066,-.198,-.018],[-.09,-.25,.014],[-.134,-.272,.0],[-.172,-.252,.02]],.037,26],[-122,40,[[-.04,.012,.004],[-.075,-.012,-.03],[-.09,-.056,-.002],[-.108,-.1,-.03],[-.142,-.118,-.006],[-.174,-.104,-.014]],.031,27]]:[[-112,34,[[-.095,-.1,-.03],[-.08,-.2,-.02],[-.19,-.25,.03]],.04,26]]){const p=h.pt(lo,la,.004);wBone=c.L.xj?c.J(j):c.J(2);maRib([p].concat(P.map(q=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]])),[.9,.1,-.42],w,m,P.length+1)}wBone=c.J(2);
   // a scarab of turquoise where the strips cross
   if(WHI){const p=h.pt(3,41,.026),M=new THREE.Matrix4().makeRotationY(.05).setPosition(...p).multiply(wkX([0,0,0],[-.62,0,-.1])),g=M9('#f0c050','felt',{s:.7,g:.1,lit:.3}),b=M9('#3fa89f','felt',{s:.7,g:.1,lit:.3});mfQ(1,()=>{wkBall([0,-.004,.004],[.031,.038,.014],b,{nu:14,nv:8,m:M});wkBall([0,.034,.004],[.019,.014,.012],g,{nu:10,nv:6,m:M});for(const s of WS)wkTube([[s*.024,.016,.003],[s*.044,.028,.002],[s*.05,.012,.001]],.0055,g,{nu:5,nv:3,m:M});wkBox([0,-.006,.0175],[.004,.052,.004],g,{m:M})})}
   maFar(.03);return}
  // forearms in linen, two turns stand out
  for(const s of WS){gFore(c,s,.62,[c.armR(.7,.004),c.armR(.85,.006),c.armR(1,.004)],m);if(WHI)for(const T of [.77,.9]){const r=c.armR(T,.011);wBone=c.A(s);wkCuff(c.arm(s),T,r,.05,.006,m,{nu:16})}}
  if(WHI)for(const s of WS){wBone=c.Lg(s);for(const T of [.66,.78]){const r=c.legR(T,.012);wkCuff(c.leg(s),T,r,.05,.006,m,{nu:16})}}
  // the broad collar: gold, turquoise, gold
  {const y=c.B.neck[0]-.02,g=M9('#f0c050','felt',{g:.1,s:.6}),b=M9('#4fb3aa','felt',{s:.5,g:.1});wBone=c.T;for(const [d,w,k,t] of WHI?[[.004,.026,g,.014],[-.028,.034,b,.012],[-.062,.026,g,.016]]:[[-.03,.09,b,.014]])gStrip(c,[[-1.5,y+d*.6+.01],[-.75,y+d*.9-.01],[0,y+d*1.1-.03],[.75,y+d*.9-.01],[1.5,y+d*.6+.01]],w,t,.034-d*.12,k,{n:18})}},
 holdFar:1,hold:c=>{const q9=WQN;if(WHI)WQN=1;const M=T9(c,1,[-.155,.035,.05],[.1,0,0],1.0),w=M9('#b9794a','wood',{g:.6,s:.1,z:.3}),pp=M9('#fff6e2','felt',{g:.2});
  if(WHI){wkBox([0,-.02,0],[.3,.11,.17],w,{m:M});wkBox([0,-.02,.0875],[.13,.055,.006],pp,{m:M});wkBox([0,-.058,.092],[.05,.018,.014],c.m.brass,{m:M});for(let i=0;i<5;i++)wkBox([(i%2?.006:-.004),.055+.004*(i%3),-.06+i*.03],[.262,.062,.006],pp,{m:M,r:[-.12+.05*i,0,0]});for(const [x,z,q] of [[-.075,.052,'#e0523f'],[.01,-.008,'#4f9fb0'],[.08,.022,'#f2b234']])wkBox([x,.1,z],[.056,.036,.007],M9(q,'felt',{g:.1}),{m:M})}
  else{const Q=(w0,h0,y,z,m)=>wkGrid(1,1,(u,v)=>{WV[0]=(u-.5)*w0;WV[1]=y+(v-.5)*h0;WV[2]=z},m,{m:M,c:[0,y,-.4]});Q(.3,.11,-.02,.085,w);Q(.262,.07,.065,.05,pp);Q(.13,.055,-.02,.09,pp);wkGrid(1,1,(u,v)=>{WV[0]=(v-.5)*.3;WV[1]=.034;WV[2]=(u-.5)*.17},w,{m:M,c:[0,-.4,0]});Q(.056,.036,.11,.052,M9('#e0523f'))}WQN=q9},
 P:{ch:[-.02,.03,0],hd:[-.02,.05,.08],w:0,R:{at:[.13,'v1.05',.38],f:[-.5,.15,.8],n:[-.4,.9,-.2],p:[.95,-.45,-.25],wv:0},L:{at:[.13,'v1.05',.38],f:[-.5,.15,.8],n:[-.4,.9,-.2],p:[.95,-.45,-.25],lv:'up'},feet:[[-.1,0,-.2],[.1,0,-.14]]}});
// ---- Pearl: sixties, glamorous on a budget. Everything she wears had another life first; the hanger rides on the curl of her tail ----
FOLKB.pearl=L9('dpossum',{qf:.13,build:'ssm',h:1.84,headH:.76,girth:1.06,fur:'#a9a3b8',light:'#fff8ee',dk:'#7d6f90',earIn:'#f7b7b8',nose:'#f08a96',paw:'#f7bdb6',iris:'#b98ad8',eyeRest:'open',
 wear:[['legs',{c:'#8a6f9a',t:'rib',from:.3,r:null}],C9(.1),Z9('#dd5145',{sc:'#8a3040',s:.45,seam:0}),
  ['front',{c:'#f7cf62',t:'dots',c2:'#fff6e0',z:.3,y0:'v1.2'}],
  ['coat',{c:'#e597b0',t:'felt',g:.4,len:.05,close:'btn',neck:'none',n:1,vee:1.9,flare:.12,amp:.012,cuff:'turn',cc:'#fbe3e6',ct:'sherpa',back:'none',pock:'none',bc:'#e597b0',wide:.5,sl:{end:.8},nu:42}]],
 hand:H9,tail:['macurl',{}],
 own(c,h){if(h){WPR.specs(c,h,{k:'cat',up:1,lens:'#5c4a78',c:'#e0483c',r:.07,x:.081});maFar(.03);return}
  WPR.mahanger(c);
  // a collar like a cloud
  mafluff(c);
  // a bow of the scarf she wore in 1974
  {const M=c.S.on(.06,c.B.neck[0]-.13,.115),m=M9('#4fa3b0','dots',{c2:'#fff0d6',z:.16,g:.4});wBone=c.T;if(WHI)mfQ(.8,()=>bow9(M,1.55,m));else for(const s of WS)wkGrid(1,1,(u,v)=>{WV[0]=s*u*.14;WV[1]=.01+(v-.5)*(.03+.08*u);WV[2]=.012},m,{m:M,c:[0,0,-.3]})}
  // three buttons, none from the same coat
  if(WHI){wBone=c.C(.93);const of=(a,y)=>c.x.of?c.x.of(a,y):.04;for(const [l,q,r] of [[1.3,'#f2b234',.036],[.78,'#4fa3b0',.033],[.34,'#8a5aa8',.038]]){const y=c.y(l),M=c.S.on(.03,y,of(.03,y)+(l<.5?.034:.02)).multiply(new THREE.Matrix4().makeRotationX(Math.PI/2)),m=M9(q,'felt',{s:.5,g:.1});mfQ(1,()=>wkLathe([[r,-.004],[r*1.04,.007],[r*.84,.014],[r*.66,.01],[0,.01]],m,{nu:16,m:M}))}
   patch9(c.S.on(-.62,c.y(.5),of(-.62,c.y(.5))+.022),.13,.13,c.C(.93))}
  if(WHI)for(const [T,q] of [[.945,'#f0c050'],[.89,'#4fa3b0']]){const r=c.armR(T,.016);wBone=c.A(1);mfQ(1,()=>wkCuff(c.arm(1),T,r,.024,.012,M9(q,'felt',{s:.6,g:.1}),{nu:16}))}},
 P:{ch:[-.04,.07,.02],hd:[-.02,-.08,-.1],w:'R',sway:.04,R:{on:'hip',v:.98,off:.075},L:{at:[.4,'v1.75',.2],f:[.35,.6,.6],n:[-.3,.8,.35],p:[.6,-1,-.2]},feet:[[-.1,0,.05],[.14,.05,.3]]}});
