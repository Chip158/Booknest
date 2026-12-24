// p-d-water.js: Hank, Dale, Birch, Captain Barnaby, Pippin, Chip on the new bodies. Clothes idea, colours and things as in p-2.js and p-3.js
const Ha={kind:'mitt'};
// an apple: k = radius; a stalk and one leaf
const waApple=(M,k,col)=>{const m=M9(col,'felt',{g:.2,s:.4,c2:'#f3b45a'});wkBall([0,0,0],[k,k*.92,k],m,{nu:WHI?22:7,nv:WHI?14:4,m:M,f:()=>{const y=WV[1]/k,q=Math.hypot(WV[0],WV[2])/k;WV[1]-=k*.3*wGs(q,.3)*(y>0?1:-.5);const e=1+.08*y;WV[0]*=e;WV[2]*=e;WV[3]=.0}});if(!WHI)return;wkTube([[0,k*.55,0],[k*.05,k*.95,0],[k*.18,k*1.22,0]],[k*.08,k*.07,k*.1],c9lead,{nu:7,nv:3,m:M,c1:1});wkTube([[k*.08,k*.92,0],[k*.5,k*1.2,k*.12],[k*.98,k*1.06,k*.12]],[[k*.06,k*.03],[k*.27,k*.05],[k*.03,k*.02]],M9('#86b85a','felt',{g:.3}),{nu:10,nv:6,m:M,up:[0,1,0]})};
const c9lead=M9('#6e4a32','felt',{g:.2});
// ---- Hank: the grocer. Steady as a bench, a joke about wood for everybody, and the best apple of the box is for you ----
FOLKB.hank=L9('dbeaver',{ear9:[76,27,.043],qf:.155,build:'spear',h:1.86,headH:.76,fur:'#a9713f',light:'#f9e6c4',dk:'#7d4f2b',earIn:'#e2ab80',nose:'#33262b',paw:'#8d5c35',iris:'#c98f45',eyeRest:'open',browC:'#5a3722',full:1,
 wear:[['pants',{side:0,c:'#7f6148',t:'cord',hem:'turn',tc:'#b2946f',end:.86,z:.34}],C9(.1),Z9('#b9804a',{sc:'#e2c094',st:'wood',sl:.046}),
  ['shirt',{c:'#a9bf8f',t:'canvas',tuck:1,neck:'point',sleeves:'roll',btn:'#fff3da'}],['s9trunk',{hid:(a,y,c)=>Math.abs(a)<.5&&y<c.y(1.9)||y<c.y(.9)}],
  ['p2apron',{c:'#fff2dc',t:'breton',c2:'#d8705a',z:.42,g:.5,rot:1,y0:'v-0.5',top:'v1.95',bw:.2,bt:.15,wrap:2.0,flare:.06,strap:'#a86c40',tie:'back',tc:'#d8705a',pk:[[0,'v0.42',.26,.14,{puff:.01}]]}],
  ['bowtie',{farOff:1,c:'#3f8a68',t:'dots',c2:'#fbeed2',k:1.9,z:.16,dy:.1,off:.075}]],
 fore:{},hand:Ha,tail:['wapaddle',{c:'#7d6355'}],hat:['washade',{c:'#5fb27a',c2:'#b9e08e',bc:'#478a62',L:.12}],
 own(c,h){if(h)waTuft(c,h)},
 holdFar:1,hold:c=>waApple(T9(c,1,[-.01,.085,.03],[.1,0,-.12]),.094,'#df5545'),
 P:{ch:[-.03,.05,-.01],hd:[-.02,-.04,.07],w:'R',sway:.04,R:{on:'hip',v:.95,off:.05},L:{at:[.4,'v1.85',.28],f:[-.1,.2,.97],n:[-.12,.98,-.05],p:[.8,-.8,-.3],lv:'up'},feet:[[-.12,0,-.08],[.15,.03,.12]]}});
// ---- Dale: the builder. Measures twice, then once more ----
const waLevel=(c,s)=>{const M=T9(c,s,[-.2*s,.02,.06],[0,0,0]),y=M9('#f3c64c','felt',{s:.2,g:.2}),d=M9('#5a5162','felt',{s:.1,g:.2});wkBall([0,0,0],[.36,.05,.034],y,{nu:16,nv:9,box:.3,m:M});if(!WHI)return;for(const q of WS)wkBall([q*.35,0,0],[.034,.056,.04],d,{nu:14,nv:8,box:.5,m:M});for(const [x,w] of [[0,.075],[-.21,.04],[.21,.04]]){wkBall([x,.006,.022],[w,.032,.02],M9('#fff6df','felt',{g:.2}),{nu:14,nv:8,box:.5,m:M});wkTube([[x-w*.7,.006,.038],[x+w*.7,.006,.038]],.018,M9('#a8e07a','felt',{s:.6,g:.1}),{nu:10,nv:2,m:M,c0:1,c1:1,up:[0,1,0]});wkBall([x+(x?0:.012),.012,.052],[.012,.01,.006],M9('#f4ffe4','felt',{g:0}),{nu:9,nv:5,m:M})}};
FOLKB.dale=L9('dbeaver',{qf:.155,build:'spear',h:1.92,headH:.78,girth:1.06,shW:1.06,ear9:0,fur:'#7c5540',light:'#edd0a8',dk:'#583a2b',earIn:'#c99478',nose:'#2d2228',paw:'#5e4032',iris:'#d9a24a',eyeRest:'open',browC:'#3c261c',full:1,hidden:sc9(50,42),
 wear:[['pants',{side:0,c:'#a58f68',t:'canvas',hem:'turn',tc:'#cdb88e',end:.86,z:.34}],C9(.5),Z9('#a8683a',{sc:'#5d3c2a',lace:'#f8ead0',bow:0}),
  ['p2under',{c:'#d5d6da',t:'knit',z:.5,g:.55,neck:'roll',rib:'#c4c5cb',under:1}],['waistcoat',{get c(){return WHI?'#f08c44':'#de8650'},t:'canvas',bands:['#fff3cc'],get zip(){return WHI},s:.0,back:'#e88240',pock:0,len:.3}],['p2tools',{c:'#a06a40',farOff:1}]],
 hand:Ha,tail:['wapaddle',{k:1.05,c:'#6b5348'}],hat:['wahard',{c:'#f2c244',muff:'#dc5846',st:[[34,58,'star','#dc5846',.1],[-36,60,'leaf','#7fae58',-.3]]}],
 holdFar:1,hold:c=>waLevel(c,1),
 P:{ch:[.02,0,.02],hd:[.05,-.03,-.06],w:0,feet:[[-.15,.0,-.1],[.15,.0,.0]],R:{at:[.2,'v1.1',.42],f:[-.5,-.1,.85],n:[-.2,.95,.2],p:[.95,-.5,-.2]},L:{at:[.2,'v1.1',.42],f:[-.5,-.1,.85],n:[-.2,.95,.2],p:[.95,-.5,-.2],lv:'up'}}});
// ---- Birch: the other builder. Draws the plans and climbs where Dale will not ----
const waPlan=(c,s)=>{const M=T9(c,s,[.01*s,.09,.03],[.12,0,-.34*s]),b=M9('#5f97c8','felt',{g:.3}),w=M9('#eaf3fa','felt',{g:.2});wkTube([[0,-.25,0],[0,.27,0]],.062,b,WHI?{nu:26,nv:2,m:M,c0:2,c1:2}:{nu:5,nv:1,mv:1,m:M,c0:0,c1:2});if(!WHI)return;for(const y of [-.25,.27]){const e=Math.sign(y);wkGrid(26,2,(u,v)=>{const a=u*sT*2.2,r=.018+.042*u;WV[0]=Math.sin(a)*(r-v*.006);WV[2]=Math.cos(a)*(r-v*.006);WV[1]=y+e*.004*v},w,{m:M,c:[0,y-e,0]})}wkTube([[0,.02,0],[0,.07,0]],.068,M9('#f3c64c','felt',{g:.2}),{nu:18,nv:2,m:M});wkGrid(5,4,(u,v,i,j)=>{const a=(u-.5)*1.5+.1,y=-.2+v*.16;WV[0]=Math.sin(a)*.0635;WV[2]=Math.cos(a)*.0635;WV[1]=y;WV[3]=(i+j)%2?1:0},M9('#5f97c8','felt',{c2:'#eaf3fa',g:0}),{m:M,c:[0,0,0]})};
FOLKB.birch=L9('dbeaver',{qf:.15,build:'ssm',h:1.8,headH:.76,hipsW:1.04,ear9:[80,17,.056],fur:'#cf9a5c',light:'#fff0d2',dk:'#a5713c',earIn:'#f0c496',nose:'#3a2a2c',paw:'#b07c46',iris:'#7fae68',eyeRest:'open',browC:'#7a4c28',hidden:sc9(46,46),
 wear:[['pants',{side:0,c:'#6f9ac6',t:'denim',hem:'turn',tc:'#bdd3ea',end:.86,z:.34}],C9(.6),Z9('#b9703f',{sc:'#6b452d',lace:'#f5c64c',bow:0}),
  ['p2under',{c:'#fff6e4',t:'felt',neck:'crew',sleeves:'short',under:1}],['waistcoat',{c:'#b9d160',t:'canvas',bands:['#fffbe0'],get zip(){return WHI},s:.0,pock:0,len:.5}],['p2tied',{c:'#d8604c',t:'plaid',c2:'#fbeed2',z:.3}]],
 fore:{},hand:Ha,tail:['wapaddle',{k:.95,c:'#92755c'}],hat:['wahard',{c:'#ea8042',back:1,st:[[-30,60,'star','#fff3da',.1]]}],own(c,h){if(h)waFringe(c,h)},
 holdFar:1,hold:c=>waPlan(c,1),
 P:{ch:[.03,-.05,0],hd:[-.03,.06,-.09],w:'L',sway:.045,R:{on:'hip',v:.95,off:.05},L:{at:[.5,'v1.7',.24],f:[-.2,.6,.7],n:[-.8,-.1,.35],p:[.8,-.8,-.1],lv:'up'},feet:[[-.13,.04,-.15],[.11,.0,.1]]}});
// ---- Captain Barnaby: retired from the tugs. The storm gets bigger every time he tells it ----
const waGlass=(c,s)=>{const M=T9(c,s,[-.02,.02,.05],[1.15,-.45,0],1.35),b=M9('#e8b44c','felt',{g:.1,s:.6}),l=M9('#8a4a3a','felt',{g:.3,s:.1});wkLathe(!WHI?[[0,-.16],[.026,-.12],[.045,.2],[0,.214]]:[[0,-.16,.8],[.024,-.16],[.028,-.15],[.024,-.13],[.024,-.03],[.031,-.026],[.032,.05],[.041,.056],[.042,.19],[.05,.196],[.05,.216],[.04,.22],[0,.214,.7]],b,{nu:WHI?26:6,m:M});if(WHI)wkLathe([[.043,.066],[.0455,.072],[.0455,.178],[.043,.184]],l,{nu:26,m:M})};
FOLKB.barnaby=L9('dseal',{qf:.15,build:'spear',h:1.9,headH:.77,girth:1.06,fur:'#9db2c6',light:'#f4f0e6',dk:'#6f87a0',nose:'#2b3040',paw:'#8ea4b9',iris:'#5f8fc0',eyeRest:'open',hidden:sc9(58,50),
 wear:[['pants',{side:0,c:'#7b8496',t:'canvas',hem:'boot',end:.76,z:.34}],C9(-.1),Z9('#eab54a',{top:.29,roll:'#ffe09a',sc:'#5a4a44',s:.0,g:.2,seam:0,ease:.03}),
  ['front',{c:'#fff6e4',t:'rib',z:.4}],['waroll',{c:'#fffaf0',dy:.05,r:.05,off:.0,dip:.05}],['coat',{nu:46,amp:0,get c(){return WHI?'#4a5f8e':'#54678f'},t:'felt',g:.5,len:-.06,close:'dbl',neck:'peak',vee:1.6,n:3,bk:'dome',bc:'#e8b44c',br:.022,wide:.62,pock:'welt',cuff:'hem',cc:'#43577f',flare:.03,st:'#a9b8da',back:'none',sl:{seam:0}}]],
 hand:Object.assign({n:0,mk:1.08},Ha),tail:['wafluke',{}],hat:['wacap',{c:'#fdf3de',bc:'#465a8a',pc:'#3b4468',cord:'#eab850'}],
 holdFar:1,hold:c=>waGlass(c,1),
 P:{ch:[-.05,.05,.02],hd:[.03,.03,-.05],w:'R',R:{on:'belly',a:.7,v:1.25,off:.09},L:{at:[.34,'v1.6',.34],f:[-.3,.2,.9],n:[-.6,.6,-.2],p:[.9,-.7,-.2],lv:'up'},feet:[[-.13,0,-.05],[.16,.04,.1]]}});
// ---- Pippin: the baker, and the smallest of them all. Up at half past four, sold out by noon ----
FOLKB.pippin=L9('dhedgehog',{act:waWave,qf:.17,build:'ssm',h:1.45,headH:.74,girth:1.05,fur:'#f7e0bd',light:'#fff6e4',mk:'#93694c',dk:'#d6b088',earIn:'#f0b8a0',nose:'#33262e',paw:'#f0cfa4',iris:'#a8743c',eyeRest:'open',browC:'#7a5238',
 wear:[['pants',{side:0,c:'#aab4c0',t:'glen',c2:'#6d7a8c',hem:'turn',end:.86,z:.34}],C9(.1),Z9('#f3e6cc',{sc:'#c99a68',st:'wood'}),
  ['shirt',{c:'#fffaf0',t:'canvas',tuck:0,y0:'v0.25',neck:0,sleeves:'roll',btn:0}],['s9trunk',{hid:(a,y,c)=>Math.abs(a)<1.45&&y<c.y(.93)}],
  ['p2apron',{c:'#d8805e',t:'canvas',g:.4,z:.3,bib:0,y0:'v-0.15',wrap:1.75,st:'#fbe6c4',tie:'back',tc:'#c56c4c',flare:.03,cr:.1,pk:[[.0,'v0.45',.25,.12,{}]]}],['waroll',{farOff:1,c:'#e05a4c',t:'felt',r:.036,off:.03,dy:.03,dip:.05,knot:1,a:.12}]],
 fore:{},hand:Ha,tail:null,
 own(c,h){if(h||!WHI)return;{const b=M9('#c98a54','felt',{g:.2,s:.2});wBone=c.T;for(const s of WS)for(const v of [1.85,1.45])wkBall([0,0,0],[.021,.021,.012],b,{nu:12,nv:6,m:c.S.on(s*.26,c.y(v),.022)})}
  const M=c.S.on(.06,c.y(.66),.072).multiply(wkX([0,0,0],[-.06,0,-.38])),m=M9('#e0a45c','felt',{g:.3,c2:'#f8dfae'});wBone=c.C(.93);wkTube([[0,-.09,0],[0,.03,.004],[0,.17,0]],[[.042,.036],[.05,.042],[.03,.026]],m,{nu:16,nv:6,mv:3,m:M,up:[0,0,1],c1:1,c0:1});for(const y of [.03,.08,.125])wkTube([[-.03,y-.014,.027],[0,y,.041],[.03,y+.014,.027]],[[.004,.004],[.011,.006],[.004,.004]],M9('#fbeac4','felt',{g:.2}),{nu:9,nv:4,m:M,up:[0,0,1]})},
 holdFar:1,hold:c=>{const M=T9(c,-1,[0,-.0,.012],[.1,0,.2]),g=c.grip(-1),m=M9('#d3a26a','wood',{c2:'#b9864e',z:.3,s:.05,g:.5}),X=1.5-g[1];wkTube([[0,.02-g[1],0],[0,X-.42,0]],.021,m,{nu:WHI?10:5,nv:2,mv:1,m:M,c0:1});wkGrid(WHI?12:6,WHI?12:3,(u,v)=>{const a=u*sT,w=.15*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(v*1.96-.98),v<.5?2.4:5)));WV[0]=wPw(Math.sin(a),.8)*Math.max(.018,w);WV[2]=wPw(Math.cos(a),.8)*.017;WV[1]=X-.46+v*.46},m,{w:1,m:M,rot:0,c:[0,X-.2,0]})},
 P:{ch:[-.04,.04,0],hd:[.04,-.04,.08],w:'L',R:{at:[.5,'v1.3',.2],f:[-.35,.1,.95],n:[-.9,0,-.4],p:[.9,-.6,-.1],lv:'up'},L:{on:'hip',v:.95,off:.05},feet:[[-.11,0,-.05],[.12,0,.15]]}});
// ---- Chip: the arcade. Wired, generous with tickets, has never beaten BOB ----
FOLKB.chip=L9('dchipmunk',{act:waWave,qf:.15,build:'ssm',h:1.55,headH:.75,fur:'#c8955f',light:'#fff2d8',dk:'#7d543a',earIn:'#f3bd96',nose:'#3a2830',paw:'#b9824e',iris:'#4fb0a6',eyeRest:'open',browC:'#5a3722',F:{mmap:{smile:'grin'}},
 wear:[['pants',{side:0,c:'#6f9ac6',t:'denim',hem:'turn',tc:'#bdd3ea',end:.86,z:.34}],C9(.4),Z9('#e2584c',{sc:'#fbf4e6',lace:'#fff8ea',bow:0,cuff:['#fbf0dc','rib']}),
  ['front',{c:'#f5c64c',t:'felt'}],['hoodie',{get c(){return WHI?'#8c70c8':'#987fcd'},zip:1,open:.42,len:.3,pouch:0,hood:{cord:'#fbeed2'},rib:'#6d55a8'}]],
 hand:Ha,tail:['waplume',{}],
 own(c,h){if(h)return;{const S=c.S,y=c.B.neck[0]-.135,d=M9('#49b3aa','felt',{g:.2,s:.25}),q=M9('#5d4f80','felt',{g:.2});wBone=c.T;for(const s of WS){const M=S.on(s*.62,y,.06).multiply(wkX([0,0,0],[-.25,s*.1,0]));wkBall([0,0,0],[.062,.07,.036],d,{nu:WHI?20:5,nv:WHI?9:3,box:WHI?.92:1,m:M});if(WHI)wkBall([0,0,.03],[.033,.038,.014],q,{nu:16,nv:5,m:M})}}
  // prize tickets out of the pocket
  if(WHI){const m=M9('#ef8a70','felt',{c2:'#fff0d8',g:.2});let p=c.S.P(-.72,c.y(.62),.07);wBone=c.C(.93);for(let i=0;i<4;i++){const a=i%2?-.35:.3,e=[p[0]+Math.sin(a)*.05,p[1]-.066,p[2]+(i%2?-.012:.016)],P0=p;wkGrid(2,3,(u,v,ii,j)=>{const w=[.024,.032,.032,.024][j],t=[0,.12,.88,1][j];WV[0]=wL(P0[0],e[0],t)+(u-.5)*2*w*Math.cos(a);WV[1]=wL(P0[1],e[1],t)+(u-.5)*2*w*Math.sin(a);WV[2]=wL(P0[2],e[2],t);WV[3]=ii===1?.9:.1},m,{c:[P0[0],P0[1],P0[2]-.3]});p=e}}},
 holdFar:1,hold:c=>{const M=T9(c,1,[0,.12,.03],[1.45,0,-.1]);wkLathe(!WHI?[[0,-.013],[.076,0],[0,.012]]:[[0,-.013,.8],[.07,-.013,.85],[.078,0],[.07,.013],[.058,.009,.85],[.055,.011],[0,.012]],M9('#f3bd45','felt',{g:.1,s:.6}),{nu:WHI?40:7,m:M});if(WHI)w1Badge(M.clone().multiply(wkX([0,.0125,0],[-1.571,0,0])),'star',.04,M9('#d98f2e','felt',{g:.2}))},
 P:{ch:[-.04,-.05,.02],hd:[-.03,.05,-.1],w:'L',L:{at:[.36,'v2.2',.3],f:[-.1,.9,.35],n:[-.3,-.1,.95],p:[.8,-.8,-.1],lv:'up'},R:{on:'pocket',v:.6,a:1.2,off:.05,p:[.95,-.1,-.4]},feet:[[-.11,0,-.1],[.14,.04,.2]]}});
