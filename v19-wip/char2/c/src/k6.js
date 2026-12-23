// ---------- 9. people: each is a look table. sp species, B joints, rows body profile, hs head scale, colours, wear = [[garment, options], ...], own(c,h) = personal things and trims, F = face, P = the way they stand ----------
const FOLKB={
 wendell:{sc:1.1,sp:'raccoon',hs:1.3,top:1.86,fur:'#8d8a90',light:'#f1e9db',mk:'#37313a',earIn:'#d9cfc6',nose:'#2b2429',paw:'#57505a',dk:'#6f6a74',
  B:{hip:[.094,.68],knee:.36,waist:.84,sh:[.192,1.2,.0],el:[.246,.945,-.03],wr:[.25,.735,.05],neck:[1.255,.03],hc:.225,hz:.035,tail:[.68,-.16,.62,-.36]},
  rows:[[.42,.17,.13,.12],[.58,.19,.155,.14],[.7,.205,.182,.15],[.83,.21,.195,.145],[.97,.198,.172,.14],[1.09,.18,.132,.135],[1.175,.16,.095,.125,.004],[1.225,.112,.072,.095,.014],[1.258,.078,.066,.072,.024],[1.3,.07,.062,.066,.03]],
  wear:[['trousers',{c:'#6b4b34',t:'cord',r:[[.08,.12],[.104,.14],[.1,.115],[.086,.092],[.078,.084],[.076,.084]],cuff:'#7a573d',cuffT:'cord',fold:1.2}],
   ['front',{c:'#f3ead8',t:'plaid',c2:'#d3dbd0',z:.12,y0:.78}],['collar',{c:'#f6eedd',c2:'#d3dbd0',gap:.16,edge:.05,pt:.05,stand:.03,off:.008}],
   ['cardigan',{c:'#d39b36',y0:.545,vee:.9,wide:.6,band:.052,shawl:.75,r:[[.07,.085],[.088,.1],[.09,.098],[.08,.088],[.075,.08],[.074,.076],[.066,.068]],btn:'#5e3823',elbow:'#7a4a2c',by:[.1,.42,.74]}]],
  shoes:{m:['#8e3b34','plaid','#2f3a4a',.1],s:['#6b4a33','felt'],o:{L:.285,W:.066,H:.105,sole:.02,turn:14},lining:'#efe3cd'},hand:{kind:'paw',k:1,curl:.4},
  tail:['ringed',{k:1.12}],whisk:.13,iris:'#b9772a',eyeRest:'kind',browC:'#ffffff',full:1,
  own(c,h){const S=c.S;if(h){wkSpecs(h,c.m.brass,{x:.094,y:.002,z:.262,r:.055,t:.0052,yaw:.28,pitch:.12,ty:10,wx:1.02});return}
   wkCord(c,wkMat('#4a6b58','felt',{g:.3,s:.3}));WPR.cap(c,{a:.62,y:1.045,c:'#b8392e',off:.043,star:1});WPR.cap(c,{a:.78,y:.985,c:'#3f7f8c',off:.043,r:.02});WPR.cap(c,{a:.5,y:.975,c:'#d9b04a',d:'#7a3a2c',off:.043,r:.019});
   WPR.tomato(c,{a:.72,y:.762,off:.066});if(WHI){wBone=c.T;const t=wkMat('#4a6b4f','rib',{g:1,z:.1});gStrip(c,[[0,1.205],[0,1.12],[0,.98],[0,.88]],v=>.034+.02*v,.012,.024,t,{n:8});wkBall(S.P(0,1.205,.026),[.022,.02,.016],t,{nu:8,nv:6})}},
  hold:c=>WPR.mug(c,{s:1,c:'#ece0c8',c2:'#4f7f8c'}),
  P:{ch:[.11,0,0],hd:[.0,.1,.03],R:{on:'belly',v:1.05,a:.5,off:.05},L:{at:[.075,1.0,.335],lv:'up',keep:1}}},
 juniper:{sc:1.05,sp:'otter',hs:1.28,top:1.86,fur:'#8a5535',light:'#f1dcbd',dk:'#6b3e27',earIn:'#d9a98a',nose:'#2f2220',paw:'#7a4a2f',
  B:{hip:[.09,.66],knee:.36,waist:.86,sh:[.176,1.2,0],el:[.224,.945,-.015],wr:[.236,.75,.05],neck:[1.262,.008],hc:.215,hz:.02,tail:[.66,-.15,.36,-.3]},
  rows:[[.42,.15,.118,.12],[.58,.172,.125,.148],[.69,.182,.13,.152],[.84,.152,.118,.116],[.97,.158,.125,.116],[1.09,.17,.124,.118],[1.17,.156,.1,.108],[1.215,.112,.08,.09],[1.255,.084,.074,.078,.003],[1.3,.08,.072,.076,.006]],
  wear:[['trousers',{c:'#4b6a94',t:'denim',st:'#dfa65e',r:[[.074,.1],[.094,.128],[.088,.1],[.074,.078],[.068,.072],[.066,.07]],cuff:'#8aa3c0',cuffT:'denim',end:.93,y1:.88}],
   ['top',{c:'#f3e8d2',t:'breton',c2:'#b5563c',z:.34,y0:.8,off:.012,neck:'#f3e8d2',r:[[.062,.078],[.078,.086],[.08,.084],[.07,.074],[.066,.07]],end:.62,rib:'#f3e8d2',cuff:1,cuffW:.05,hem:0}],
   ['apron',{c:'#2f6a58',t:'canvas',y0:.34,waist:.86,top:1.1,bibW:.72,wrap:2.2,off:.024,flare:.1,strap:'#8a5632',thread:'#e8c98f',pockets:[[-.62,.66,.115,.105],[.62,.66,.115,.105]],bow:.9}]],
  shoes:{m:['#a8683c','leather'],s:['#c99a62','hair'],o:{L:.275,W:.06,H:.105,sole:.036,heel:1,turn:12},strap:'#7a4a2c'},hand:{kind:'paw',k:.95,curl:.3},fore:{r:[[.056,.058],[.055,.056],[.05,.05]]},
  tail:['taper',{}],whisk:.15,iris:'#7f9a3a',hat:['headscarf',{c:'#c65a38',c2:'#f6e8cc',lon:14}],
  own(c,h){if(h){WPR.pencil(c,h,{lon:-74,lat:22,r:[.15,.25,0],len:.17});return}WPR.towel(c,{s:1,y0:.93,y1:.98,w:.105,off:.042,c:'#f6f0e2',c2:'#4f7f96',z:.62});WPR.patch(c,{kind:'cup',a:0,y:1.0,off:.038,k:.052,c:'#f1e2c4',st:'#b5563c',ce:[0,0]});
   if(WHI){WPR.pencilIn=null;wBone=c.C(.93);const M=c.S.on(-.62,.71,c.apOff(.71)+.004);wkBox([-.012,.028,.004],[.05,.06,.012],c.m.paper,{m:M,r:[0,0,.12]});wkTube([[.024,-.02,.006],[.03,.06,.006]],[.006,.006],wkMat('#f2efe6','felt',{g:.2}),{nu:6,nv:2,m:M,c1:1})}},
  P:{ch:[0,-.05,-.03],hd:[.0,.12,-.05],al:[.43,.18,-.49],el:[-.89,.07,.87],hl:[.2,0,.4],ar:[.02,0,.06],er:[-.32,0,-.05],hip:.05,lz:[-.02,.08]}},
 gus:{sc:1.08,sp:'bear',hs:1.3,top:2.12,fur:'#6b452c',light:'#c99a6c',dk:'#4e301f',earIn:'#b58a64',nose:'#241a18',paw:'#5a3823',
  B:{hip:[.13,.72],knee:.38,waist:.94,sh:[.3,1.37,-.01],el:[.385,1.05,-.02],wr:[.4,.785,.05],neck:[1.445,.035],hc:.235,hz:.045,tail:[.8,-.2,.8,-.3]},
  rows:[[.44,.25,.2,.18],[.6,.275,.24,.2],[.76,.297,.282,.208],[.92,.305,.292,.205],[1.08,.303,.26,.205],[1.22,.292,.215,.205],[1.33,.255,.16,.19],[1.4,.182,.12,.15],[1.445,.135,.105,.12,.014],[1.5,.125,.1,.112,.02]],
  wear:[['trousers',{c:'#4a4238',t:'canvas',r:[[.12,.16],[.158,.2],[.145,.165],[.125,.13],[.118,.122],[.115,.12]],end:.8}],
   ['top',{c:'#b43a2c',t:'plaid',c2:'#33272b',z:.4,g:1,y0:.6,off:.016,fl:.03,r:[[.1,.125],[.13,.148],[.13,.142],[.117,.125],[.11,.117]],end:.66,rib:'#efe3cb',hem:0}],
   ['collar',{c:'#b43a2c',t:'plaid',c2:'#33272b',z:.4,gap:.3,edge:.062,pt:.06,stand:.03,off:.018,th:.015,open:.08}],
   ['apron',{c:'#eee3cc',t:'canvas',y0:.36,waist:.9,top:1.24,bibW:.68,wrap:2.0,off:.032,flare:.08,strap:'#6e4428',thread:'#c98a4a',s:.05,pockets:[[0,.74,.26,.12]],bow:1.05}]],
  shoes:{m:['#5d6b3f','leather'],s:['#2f2b28','felt'],o:{L:.35,W:.09,H:.135,sole:.034,turn:12,shaft:[.36,.118],tw:.05},top:'#c9a05a',gl:.4},hand:{kind:'paw',k:1.42,curl:.35},fore:{r:[[.096,.1],[.093,.096],[.08,.082]],cuff:['#b43a2c','plaid','#33272b',.4]},
  tail:['nub',{}],iris:'#c08436',full:1,hat:['beanie',{c:'#33475f',w:.236,d:.98,y:.106,z:-.04,pitch:-.24,patch:'#a9683a'}],eyeRest:'open',
  own(c,h){if(h){WPR.pencil(c,h,{lon:72,lat:20,r:[.1,-.2,0],len:.15,c:'#c4452f'});return}WPR.patch(c,{kind:'fish',a:.0,y:1.075,off:.047,k:.088,c:'#e08a6a',c2:'#f6d9bd',mk:(x,y)=>y<-.06?1:0,st:'#fff2dc',eye:[.62,.08]});WPR.towel(c,{s:-1,y0:1.12,y1:1.12,w:.16,off:.052,c:'#e9e4d6',c2:'#4f7f8c'})},
  P:{ch:[-.03,.04,0],hd:[.03,.08,.02],al:[-.16,.0,-.14],el:[-.69,.02,.72],ar:[.02,0,.1],er:[-.28,0,-.1],hip:0,lz:[-.03,.04]}},
 rosalind:{sc:1.03,sp:'rabbit',hs:1.27,top:1.93,flop:1,fur:'#cfc0b4',light:'#fbf5ec',dk:'#ab988c',earIn:'#edb9b0',fg:.55,nose:'#d98b8b',paw:'#c4b4a8',
  B:{hip:[.08,.82],knee:.45,waist:1.02,sh:[.162,1.32,0],el:[.2,1.06,-.01],wr:[.212,.85,.06],neck:[1.378,.008],hc:.22,hz:.018,tail:[.8,-.2,.8,-.3]},
  rows:[[.5,.15,.112,.118],[.72,.165,.118,.132],[.85,.166,.118,.136],[1.0,.122,.097,.097],[1.1,.138,.112,.1],[1.21,.15,.114,.104],[1.285,.145,.09,.098],[1.33,.1,.07,.08],[1.37,.062,.056,.06,.002],[1.41,.056,.052,.054,.006]],
  wear:[['stockings',{c:'#7b5a62',t:'rib',r:[[.07,.09],[.08,.105],[.075,.085],[.06,.064],[.054,.058],[.048,.052]]}],
   ['skirt',{c:'#7a4450',t:'plaid',c2:'#2f3f55',z:.3,y0:.44,y1:1.0,n:18,flare:.12,belt:'#6b4228'}],
   ['top',{c:'#fbf3e4',t:'canvas',y0:.98,off:.008,g:.28,under:1,r:[[.055,.07],[.07,.078],[.072,.076],[.064,.066],[.058,.06],[.056,.058],[.05,.052]],hem:0}],
   ['vest',{c:'#58789c',y0:.965,t:'cable'}],['collar',{c:'#fff8ea',gap:.1,edge:.058,pt:.012,stand:.02,off:.03,th:.01,thread:'#c98a8a'}]],
  shoes:{m:['#7a4a30','leather'],s:['#4a2f20','felt'],o:{L:.255,W:.05,H:.1,sole:.03,heel:1,turn:9,lace:'#efe0c2'}},hand:{kind:'paw',k:.88,curl:.35},
  tail:['puff',{}],whisk:.12,iris:'#6a86c8',browT:0,
  own(c,h){if(h){wkSpecs(h,wkMat('#8a4f2c','leather',{g:.8,s:.6}),{x:.094,y:.012,z:.226,r:.057,t:.0072,yaw:.3,pitch:.04,ty:12,sq:.86,cat:1});return}
   wkCord(c,wkMat('#c9964a','felt',{g:.3,s:.6}));WPR.keys(c,{a:-.85,y:.985,off:.032});const M=c.S.on(0,1.335,.042);wBone=c.T;gBow(M,.62,wkMat('#8f2f3c','felt',{g:.8}),{tail:1.1});
   WPR.book(c,{s:1,c:'#2f5a52',r:[.0,0,0]})},
  P:{ch:[-.02,.06,0],hd:[.04,-.08,-.03],al:[.14,.3,-.05],el:[-.5,0,-.02],ar:[-.15,-.1,.0],er:[-1.62,-.1,-.66],hip:-.03,lz:[.03,-.01],ears:.0}},
 sol:{sc:1.12,sp:'frog',hs:1.32,top:1.76,fur:'#79b356',light:'#f0f0c4',dk:'#4c8a45',nose:'#3f6a3a',paw:'#79b356',
  B:{hip:[.084,.72],knee:.4,waist:.88,sh:[.152,1.15,0],el:[.222,.85,-.02],wr:[.24,.585,.05],neck:[1.202,.008],hc:.185,hz:.03,tail:[.7,-.15,.7,-.2]},
  rows:[[.46,.16,.13,.12],[.62,.182,.155,.13],[.75,.19,.172,.13],[.89,.172,.155,.116],[1.0,.15,.12,.106],[1.1,.136,.094,.1],[1.155,.102,.072,.086],[1.192,.066,.056,.06],[1.24,.056,.05,.053]],
  wear:[['trousers',{c:'#c99a45',t:'splat',c2:'#4f93a0',z:.6,g:.4,r:[[.08,.11],[.1,.13],[.094,.105],[.083,.088],[.078,.082]],end:.72,cuff:'#d9b468',cuffT:'canvas',cuffW:.05}],
   ['top',{c:'#f4ead4',t:'breton',c2:'#2f4463',z:.3,y0:.62,off:.01,neck:'#f4ead4',r:[[.05,.06],[.064,.07],[.066,.07],[.058,.06],[.055,.057]],end:.6,rib:'#f4ead4',cuff:1,hem:0}],
   ['bibs',{c:'#c99a45',t:'splat',c2:'#d9603a',z:.6,y0:.62,y1:.88,top:1.04}],['kerchief',{c:'#2f7f86',c2:'#f3e3bd',a:.25,k:.92}]],
  feet:'frog',hand:{kind:'frog',k:1.05,curl:.22},fore:{r:[[.036,.038],[.033,.034],[.03,.031]]},shin:{r:[[.04,.042],[.036,.038],[.034,.036]]},
  iris:'#e0a324',hat:['beret',{c:'#c23d35',p:[.03,.128,-.06],r:[-.24,0,-.2],band:0}],
  own(c,h){if(h){return}WPR.brushes(c,{a:-.05,y:1.0,off:.036,cols:['#3f8f9c','#d9603a','#e9b93e']});WPR.brush(c,{s:-1,c:'#4f93c0',r:[1.25,0,-.1]})},
  P:{ch:[-.02,-.08,.04],hd:[-.03,.14,.07],al:[-.3,.0,-.2],el:[-1.5,.2,.0],hl:[0,0,0],ar:[.06,0,.1],er:[-.3,0,-.1],hip:-.05,lz:[.06,-.03]}},
 guy:{sp:'human',hd:[60,38],hs:1.12,top:2.1,mat:'you',fur:'#eebc98',skin:'#eebc98',light:'#f7d3b8',paw:'#eebc98',pk:'#e08468',
  B:{hip:[.09,.84],knee:.45,waist:1.0,sh:[.228,1.378,-.008],el:[.262,1.09,-.018],wr:[.268,.845,.03],neck:[1.458,.0],hc:.3,hz:.022,tail:[.8,-.15,.7,-.2]},
  rows:[[.55,.16,.11,.115,0,.9],[.72,.166,.112,.13,-.004,.9],[.84,.17,.112,.136,-.004,.92],[.98,.156,.106,.112,0,.94],[1.12,.182,.124,.12,0,.9],[1.26,.206,.132,.128,-.002,.86],[1.345,.194,.108,.118,-.008,.86],[1.4,.136,.082,.098,-.008,.92],[1.44,.082,.07,.078,-.004,1],[1.48,.066,.062,.066,0,1]],
  wear:[['trousers',{c:'#b99a70',t:'canvas',st:'#8a6a48',r:[[.076,.104],[.086,.122],[.085,.105],[.074,.082],[.068,.074],[.066,.073]],cuff:'#cdb18a',cuffW:.055,end:.925,nu:18}],
   ['top',{c:'#f3e7d0',t:'canvas',g:.4,under:1,y0:.93,off:.012,ng:.38,neck:'#ecdfc6',hem:0}],['belt',{c:'#6b4228',y:.955,off:.02}],
   ['jacket',{c:'#4f76a8',y0:.845,collar:'#a8754a',collarT:'cord',thread:'#e3ab62',r:[[.066,.084],[.084,.095],[.083,.09],[.073,.08],[.068,.073],[.064,.067],[.058,.06]]}]],
  shoes:{m:['#a3683c','leather'],s:['#5a3b28','felt'],o:{L:.31,W:.06,H:.135,sole:.034,heel:1,turn:10,lace:'#d8b582',nl:3},welt:'#e8cfa0',toe:1},hand:{kind:'human',k:1.06,curl:.4},hands:[{fist:1},null],stub:.2,
  iris:'#7e5130',full:1,hairC:'#5c3a28',hair2:'#9a6640',browC:'#4a2d20',
  own(c,h){if(h){const L=c.L,m=wkMat(L.hairC,'hair',{c2:L.hair2,g:.85,s:-.25,z:.22});wBone=c.J(2);
     const line=lo=>{const a=Math.abs(lo);return a<34?44-a*.12:a<56?40-(a-34)*.42:a<70?31-(a-56)*2.4:a<80?-3+(a-70)*.5:a<108?2+(a-80)*.04:3.1-(a-108)*.32},bp=(x,w)=>Math.exp(-(x*x)/(w*w));
     // short at the sides and the nape, long and lifted on top, all of it swept to one side
     wkHair(h,m,{crown:[158,66],n:21,line,swirl:30,amp:.02,tip:12,jit:14,vol:(lo,t)=>{const f=Math.max(0,Math.cos(lo*WD)),b=Math.max(0,-Math.cos(lo*WD)),q=Math.sin(Math.min(1,t*1.1)*3.0);return .008+.016*q+.062*f*f*bp(t-.58,.3)+.016*b*q},sw:lo=>.55+.45*Math.cos(lo*WD)});
     wkHairLocks(h,m,[[70,56,.03,-22,46,.086,.034,.017,.018],[52,46,.016,-32,37,.048,.026,.015,.02],[42,69,.05,-58,51,.066,.032,.019,.018],[82,68,.032,-44,67,.058,.03,.017,.01],[33,45,.01,-15,29.5,.022,.021,.013,.018],[6,59,.05,-68,37,.034,.03,.016,.014],[-18,63,.054,-86,45,.03,.026,.015,.012],[128,65,.024,77,53,.02,.027,.013,.005]]);return}
   if(c.L.pack!==0)WPR.pack(c,{lantern:1,c:'#8f7148',lid:'#6e4a2e'});WPR.sunflower(c,{a:-.62,y:1.3,off:.04});if(WHI){const s=1,A=c.arm(s);wBone=c.A(s);wkCuff(A,.995,[.036,.037],.018,.006,wkMat('#5e3823','leather'),{nu:12});const p=wkFr(A,.995,[0,0,1]);wkBall([p[0]+s*.042,p[1],p[2]],[.008,.017,.017],c.m.brass,{nu:10,nv:6});wBone=c.A(-1);wkCuff(c.arm(-1),.992,[.034,.035],.012,.005,wkMat('#c4452f','stitch',{c2:'#f2e6cf',z:.06}),{nu:12,rot:1})}},
  P:{ch:[-.03,.05,.02],hd:[.0,-.1,.05],al:[.34,-.3,-.1],el:[-2.08,.03,.5],hl:[-.1,.1,.05],ar:[.05,0,.05],er:[-.26,0,-.04],hip:.062,lz:[-.02,.09]}}};
// garments that are small variations
WG.stockings=(c,o)=>{const m=wkMat(o.c,o.t||'rib',{g:.8,z:.1});gSeat(c,c.B.waist,m);for(const s of WS)gLeg(c,s,o.r,m,{end:.99,fold:.2})};
WG.vest=(c,o)=>{const tw=wkDef(c,'top',(c.L.wear.find(w=>w[0]==='top')||[0,{}])[1]).r;const S=c.S,m=wkMat(o.c,o.t||'cable',{g:1.1,s:-.45,z:o.z||.34}),r=wkMat(wkMul(o.c,.92),'rib',{s:-.4,z:.13}),yN=c.B.neck[0]-.012,yv=o.vee||yN-.16;wBone=c.T;const op=y=>y<yv?.0:.02+.6*Math.pow((y-yv)/(yN-yv),.75);gOpen(c,o.y0,yN,op,.016,.014,m,{nv:12});gStrip(c,[[-3.1416,o.y0+.026],[-1.57,o.y0+.026],[0,o.y0+.026],[1.57,o.y0+.026],[3.1416,o.y0+.026]],.055,.014,.026,r,{n:28});
  const P=[[0,yv-.004]];for(let i=1;i<=6;i++){const y=wL(yv,yN-.02,i/6);P.push([op(y)+.0,y])}P.push([1.5,yN-.006],[2.4,yN],[3.1416,yN]);gStrip(c,P.concat(P.slice(0,-1).reverse().map(q=>[6.2832-q[0],q[1]])),.026,.013,.024,r,{n:36});if(WHI)for(const s of WS)wkCuff(c.arm(s),.2,[tw[1][0]+.004,tw[1][1]+.006],.028,.006,r,{nu:16,bone:c.A(s)})};
WG.bibs=(c,o)=>{const S=c.S,m=wkMat(o.c,o.t||'canvas',{c2:o.c2,g:.4,s:-.1,z:o.z}),th=wkMat(o.c,'stitch',{c2:o.thread||'#fff0cc',g:.7,s:0,z:.19}),yN=c.B.neck[0]-.012;wBone=c.T;gShell(c,o.y0,o.y1,.022,m,{nv:5,fo:(a,t)=>.004*Math.sin(a*6)*(1-t)});wkPanel(10,6,(a,b,f)=>{S.pt((a-.5)*2*(.72-.16*b*b),wL(o.y1-.02,o.top,b),f)},.022,.013,m,{});gStitch(c,[[-.52,o.top-.02],[0,o.top-.02],[.52,o.top-.02]],.036,th,.02,8);
  gStrip(c,[[-3.1416,o.y1],[-1.57,o.y1],[0,o.y1],[1.57,o.y1],[3.1416,o.y1]],.034,.008,.032,m,{n:24,rot:1});gPocket(c,0,wL(o.y1,o.top,.5),.12,.09,.036,m,{th:.008,st:th,puff:.005,round:.25});for(const s of WS){gStrip(c,[[s*.5,o.top-.03],[s*.62,yN-.09],[s*1.2,yN-.028],[s*2.0,yN-.04],[s*2.7,wL(o.y1,yN,.55)],[s*2.95,o.y1]],.034,.009,.03,m,{n:20,rot:1});if(WHI){c.btn(s*.5,o.top-.028,.044,.013,c.m.brass);gPocket(c,s*1.0,o.y0+.1,.1,.11,.024,m,{th:.007,st:th,tilt:s*.12,puff:.004})}}};

// ---- the crowd: six plain people, one per build, four colour sets each; no personal things. FOLKB.crowd[n](k) gives the look table
{const C=(k,...a)=>a[k%a.length],E=(sp,o)=>Object.assign({},(WSP[sp]||{}).pal,{sp,crowd:1},o),felt=(m,s)=>['shoes',{k:s||'boot',c:m}];
FOLKB.crowd=[
 k=>E('cat',{build:'sleek',h:1.92,fur:C(k,'#8c8078','#c79a6a','#6e6a72','#b9ada0'),wear:[['pants',{c:C(k,'#4a4f5c','#5b4636','#59606b','#3f4a42')}],felt('#6b4a33'),['shirt',{c:'#efe4cd'}],['coat',{c:C(k,'#5f7a86','#7a4a3c','#6a6f4a','#54506e')}],['scarf',{c:C(k,'#c98a52','#4f7a6a','#b0584a','#d0a85a')}]],tail:['cat',{side:1}],P:{w:'R',R:{on:'pocket'}}}),
 k=>E('rabbit',{build:'slim',h:1.94,lash:1,fur:C(k,'#c9b8a4','#a98f78','#d9cfc4','#8f8178'),wear:[['stockings',{c:C(k,'#5b4a56','#3f4a5c','#6b5a48','#4c5a4c')}],['dress',{c:C(k,'#a65a5a','#5a7a8c','#7a8a5a','#8a6a94')}],['scarf',{c:C(k,'#e0cda8','#c98a5a','#d9b45a','#e3d3bd')}]],shoes:{m:['#7a4a30','leather'],s:['#4a2f20','felt'],o:{sole:.028}},tail:['puff',{}],P:{w:'L',L:{on:'belly'},R:{on:'belly',v:.6}}}),
 k=>E('bear',{build:'broad',h:2.18,fur:C(k,'#7a5a42','#4e3a30','#a07a58','#66605c'),wear:[['pants',{c:C(k,'#4f5b6e','#5a5242','#3f4650','#6a5444'),t:'denim'}],felt('#4a3628'),['jumper',{c:C(k,'#8a9a6a','#b0644a','#c79a4a','#5f7f94')}]],tail:['nub',{}],P:{w:0,R:{on:'pocket'},L:{on:'pocket'}}}),
 k=>E('beaver',{build:'stout',h:1.84,fur:C(k,'#7a5236','#9a7450','#5e4232','#86684e'),wear:[['pants',{c:C(k,'#5a4a3a','#3f4a5a','#4a4a42','#5e4a54')}],felt('#5e3f2a'),['shirt',{c:'#e9dcc2'}],['waistcoat',{c:C(k,'#54708f','#8a5a44','#5f7f5a','#7a4f62')}]],tail:['flat',{}],hat:['newsboy',{c:C(k,'#6b5a48','#4a5262','#5a5a4a','#6a4a4a')}],P:{w:'L',R:{on:'belly'},hd:[0,.1,0]}}),
 k=>E('hedgehog',{build:'small',h:1.56,wear:[['pants',{c:C(k,'#5b6f8c','#6a5444','#4f5a4a','#5a4f66'),t:'denim'}],felt('#8a5a3c','sneaker'),['hoodie',{c:C(k,'#d08a5a','#5f8f86','#a86a7a','#7a86a8')}]],P:{w:'R',R:{on:'pocket'}}}),
 k=>E('beagle',{build:'dog',h:1.95,wear:[['pants',{c:C(k,'#6a5a48','#46505e','#5a4a3e','#4a5248')}],felt('#6b4a33'),['shirt',{c:C(k,'#efe2c8','#d9c8a8','#e6dccb','#cfc0a4')}],['coat',{c:C(k,'#7a6a4a','#4f6274','#6a4a42','#5a6a54'),t:'canvas'}]],tail:['up',{}],P:{w:'L',L:{on:'hip'}}})]}
