// p-zz.js  the ten people of the study, plush. Q takes the old look (colours, clothes, props) and changes what is different
const zNO={B:undefined,res:undefined,hs:undefined,headH:undefined,sc:undefined,top:undefined,h:undefined,nl:undefined,nk:undefined,girth:undefined,belly:undefined,shW:undefined,ar:undefined,lr:undefined,qn:undefined,cap:undefined,F:undefined,fore:undefined,shin:undefined,feet:undefined,feetO:undefined,hands:undefined,umbX:undefined,hd:undefined};
const Q=(id,o)=>{const F=FOLKB[id];FOLKB[id]=Object.assign({},F,zNO,{cap:6950,qf:.17,build:'pl',lash:0,whisk:0,fg:.45,eyeRest:'open'},o)};
WHAT.zq=(c,h,o)=>{const q=WQN;WQN*=WHI?o.q||1.5:1;WHAT[o.as](c,h,o);WQN=q};   // a hat with more points: heads are big now
const mit=o=>Object.assign({kind:'mit'},o),W=(id,n)=>{const w=FOLKB[id].wear.find(w=>w[0]===n||w[0]==='q1q'&&w[1].as===n||n==='apron'&&w[0]==='q1apron');return w?w[1]:{}},w0=(id,n,o)=>[n,Object.assign({},W(id,n),{as:undefined,q:undefined,qf:undefined,fo:undefined},o)];
// the old shoes go, the soft ones come; trousers end above them
const zsh=(o,W,e)=>[['zshoe',o]].concat(W.filter(w=>w[0]!=='shoes'&&w[1].as!=='shoes').map(w=>w[0]==='pants'||w[1].as==='pants'?['pants',Object.assign({},w[1],{as:undefined,q:undefined,qf:undefined,fo:undefined,end:e||.8})]:w));
const old={};for(const k of ['wendell','juniper','gus','rosalind','mabel','sol','willa','odalie','clem','guy'])old[k]=FOLKB[k].own;
// own(c,h): the head part is new, the part on the clothes is the old one
const ow=(id,f)=>(c,h)=>{if(h)f(c,h);else if(old[id])old[id](c,h)},brass=()=>wkMat('#d6a24a','felt',{g:.15,s:.8});
// white frill at the neck with a pearl
const zFrill=c=>{const M=c.S.on(0,c.B.neck[0]-.06,.045),m=wkMat('#fbf5e8','felt',{g:.4,s:-.4});wBone=c.T;for(const [y,w,h,z] of WHI?[[-.115,.085,.11,.006],[-.05,.075,.09,.024]]:[[-.08,.09,.15,.02]])wkGrid(WHI?12:4,2,(u,v)=>{const x=u*2-1;WV[0]=x*w*(.5+.5*v);WV[1]=y+h*.5-v*h+.012*Math.cos(x*9)*v;WV[2]=z+.014*Math.cos(x*9)*(.3+v)+.006;WV[4]=.78+.22*v},m,{m:M,c:[0,0,-.1]});if(WHI)wkBall([0,.012,.04],.02,wkMat('#fdf8f0','felt',{s:1,g:.05}),{nu:13,nv:9,m:M})};
// ---------- Wendell ----------
Q('wendell',{fur:'#aaa3b6',light:'#fbf4e8',mk:'#5d5068',dk:'#8d869c',earIn:'#6d5e74',iris:'#c08434',paw:'#685c72',hand:mit({}),
 wear:[w0('wendell','pants',{end:.93,hem:'hem'}),w0('wendell','shoes',{}),w0('wendell','front',{}),w0('wendell','collar',{}),w0('wendell','tie',{}),w0('wendell','cardigan',{y0:'v-0.15',vee:'v1.5',c:'#dca544',kg:.62})],
 own:ow('wendell',(c,h)=>zSpecs(h,c,brass(),{x:.106,y:-.026,r:.066,t:.0052,d:.026,pitch:.04,lat:3})),tail:['zt',{ring:15,p:[[0,.03,-.1],[-.08,-.03,.07],[-.27,-.06,.13],[-.45,.05,.13],[-.52,.24,.08]],r:[.07,.105,.13,.13,.075]}],
 P:{ch:[.04,.05,.02],hd:[.03,.06,.08],w:'R',sway:.02,R:{at:[-.05,'v1.62',.39],f:[-.8,.1,.55],n:[-.2,.6,-.55]},L:{at:[.06,'v1.8',.385],f:[-.7,.1,.6],n:[-.4,.2,-.8],lv:'up',keep:1},feet:[[-.12,0,-.12],[.135,.03,.02]]}});
// ---------- Juniper ----------
Q('juniper',{F:{human:0},qf:.1,fur:'#c98f64',light:'#fff3de',dk:'#ad7650',iris:'#7f9434',paw:'#b37b54',hand:mit({}),fore:{},tail:['zt',{p:[[0,.02,-.09],[-.09,-.06,.06],[-.26,-.15,.13],[-.44,-.15,.14],[-.6,-.05,.1]],r:[.1,.115,.105,.085,.045]}],wear:FOLKB.juniper.wear.map(w=>w[0]==='apron'?['apron',Object.assign({},w[1],{flare:.12,y0:'v-0.4'})]:w[1].as==='pants'?['pants',Object.assign({},w[1],{as:undefined,q:undefined,qf:undefined,fo:undefined,hem:'hem'})]:w),
 P:{ch:[-.02,-.05,-.03],hd:[-.02,.1,-.08],w:'R',sway:.035,R:{on:'hip'},L:{at:[.24,'v1.95',.33],f:[-.15,.12,.97],n:[-.12,.98,-.05],p:[.7,-.8,-.35],lv:'up'},feet:[[-.12,0,-.1],[.14,.05,.1]]}});
// ---------- Gus ----------
Q('gus',{build:'plb',fur:'#b1825e',light:'#f8e0ba',dk:'#966a48',paw:'#9b6e4e',iris:'#a8702c',full:1,hat:['q1toque',{c:wkMat('#48668a','rib',{z:.17,g:.85,s:-.45}),patch:'#c07c48',tuck:0}],hand:mit({}),wear:FOLKB.gus.wear.map(w=>w[1].as==='shirt'?['q1q',Object.assign({},w[1],{neck:'round',c:'#c2493a'})]:w[0]==='q1apron'?['q1apron',Object.assign({},w[1],{flare:.1,wrap:1.9,y0:'v-0.3'})]:w),
 P:{ch:[-.03,.05,.03],hd:[.02,.04,-.07],w:'L',sway:.04,R:{at:[.6,'v1.0',.25],f:[-.2,.1,.95],n:[-.9,.1,-.3],p:[.9,-.6,-.4],lv:'hang',yw:-.95},L:{on:'belly',a:.45,v:1.2,off:.07},feet:[[-.2,.03,-.05],[.2,0,.05]]}});
// ---------- Rosalind ----------
Q('rosalind',{build:'pls',fur:'#eee3d8',light:'#fffcf6',dk:'#d2c2b4',earIn:'#f6bcba',paw:'#dccdc0',nose:'#e08a92',iris:'#46609a',F:{human:0},hand:mit({line:wkMat('#a98f84','felt')}),wear:FOLKB.rosalind.wear.map(w=>w[0]==='skirt'?['gown',{c:'#ad6470',t:'plaid',c2:'#5d7594',z:.26,len:-.6,flare:.13,n:9,dp:.02}]:w),own:ow('rosalind',(c,h)=>zSpecs(h,c,wkMat('#9a5a34','leather',{g:.5,s:.5}),{x:.112,y:-.014,r:.074,t:.0078,lat:8})),
 P:{ch:[-.02,.05,.02],hd:[.04,-.06,-.08],w:'L',sway:.025,L:{at:[.06,'v1.75',.33],f:[-.7,.35,.4],lv:'up'},R:{at:[.02,'v1.5',.33],f:[-.8,.2,.4],n:[-.2,.5,-.8]},feet:[[-.11,0,-.16],[.11,.01,-.16]]}});
// ---------- the guy ----------
// a mop of plush: short at the sides, on top eight uneven locks brushed over to one side, and four of them will not lie down
const zHairGuy=(c,h)=>{const L=c.L,m=wkMat(L.hairC,'fur',{c2:L.hair2,g:.55,s:-.35,z:.3}),K=(P,w,th,o)=>zLock(h,m,P,w,th,o);wBone=c.J(2);
 zCap(h,m,{crown:[180,74],n:11,nu:36,nv:15,amp:.008,line:lo=>{const a=Math.abs(lo);return a<40?40:a<60?wL(40,22,(a-40)/20):a<80?wL(22,-4,(a-60)/20):a<92?-4:a<104?wL(-4,6,(a-92)/12):wL(6,-31,Math.min(1,(a-104)/40))},vol:(lo,t)=>.022+.018*Math.sin(t*2.4)*Math.max(0,Math.cos(lo*WD))});
 // the back: two uneven rows, their tips stand off the neck
 for(const [lo,la,e,o] of [[-142,34,-27,.03],[-166,40,-20,.045],[164,34,-29,.032],[134,38,-18,.05]])K([[lo*.99,la+18,.012],[lo,la,.04],[lo,(la+e)*.5,.042],[lo+4,e,o]],[.05,.066,.058,.02],.03,{nu:5,nv:5});
 K([[-128,64,.016],[-120,48,.05],[-114,30,.052],[-106,14,.07]],[.05,.066,.052,.02],.032,{nv:5});K([[150,66,.016],[134,50,.052],[122,34,.056],[113,20,.08]],[.05,.066,.05,.02],.032,{nv:5});K([[176,70,.016],[178,54,.054],[-176,36,.06],[-168,20,.062]],[.055,.075,.06,.022],.035,{nv:5});
 // temples
 K([[-62,44,.012],[-72,30,.04],[-80,12,.032],[-84,-3,.018]],[.045,.052,.04,.016],.024,{nv:5});K([[66,46,.012],[76,30,.042],[82,14,.036],[80,0,.026]],[.045,.052,.04,.016],.024,{nv:5});
 // the fringe goes over to his right
 K([[56,46,.008],[42,43,.044],[31,34,.054],[25,23,.03]],[.04,.05,.044,.018],.03,{nv:5});
 K([[54,56,.012],[36,56,.055],[14,47,.075],[-6,34,.06],[-14,22,.034]],[.05,.07,.07,.05,.018],.036,{far:1,nv:8});
 K([[62,64,.012],[44,70,.06],[4,66,.09],[-32,50,.082],[-52,36,.07],[-63,25,.075]],[.055,.08,.086,.07,.048,.018],.042,{far:1,nv:8});
 // on top: pushed up, the tips stick out
 K([[112,66,.02],[80,82,.066],[-30,82,.092],[-66,66,.096],[-80,54,.125]],[.055,.08,.08,.056,.02],.042,{far:1,nv:8});
 K([[88,58,.014],[78,66,.056],[62,72,.08],[42,75,.12]],[.045,.062,.052,.02],.032,{nv:5});
 K([[176,66,.012],[168,80,.06],[130,88,.1],[70,86,.15]],[.05,.064,.054,.02],.034,{nv:5});
 K([[-150,64,.012],[-140,76,.055],[-124,84,.085],[-104,82,.13]],[.045,.058,.046,.02],.03,{nv:5})};
// the wardrobe (guyLook, 19 numbers) keeps its table; this door gives every look the plush body, head, hair, mittens and shoes
const zHx=a=>'#'+wkHex(a).map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join(''),zLm=a=>{const c=wkHex(a);return c[0]*.3+c[1]*.59+c[2]*.11},zUp=(a,k)=>zHx(wkMul(a,1+k*Math.pow(1-zLm(a),2)));
const ZGS={boot:c=>[{c,sc:'#5a3e2a',top:.285,cuff:[zUp(c,.5),'felt'],lace:'#fbf0dc',ease:.012},.7],rain:c=>[{c,s:.16,g:.3,sc:'#47413a',sl:.045,top:.34,roll:zUp(c,.8),seam:0,ease:.012},.62],hightop:c=>[{c,sc:'#fbf4e6',top:.24,cuff:['#fbf0dc','rib'],lace:'#fff8ea',ease:.012},.76],chelsea:c=>[{c,sc:'#3f3230',top:.24,seam:0,ease:.012},.76],sneaker:c=>[{c,sc:'#fbf4e6',cuff:['#fbf0dc','rib'],lace:'#fff8ea'},.84],oxford:c=>[{c,sc:'#3f3230',cuff:['#c9b79a','rib'],lace:'#3f3230'},.86],brogue:c=>[{c,sc:'#5a4030',cuff:['#c9b79a','rib'],lace:'#e8d6b0'},.86],loafer:c=>[{c,sc:'#5a4030',cuff:['#c9b79a','rib']},.86]};
wkPlushGuy=(L,A,o)=>{const own0=L.own,sh=(L.wear.find(w=>w[0]==='shoes')||[0,{}])[1],[zs,end]=(ZGS[sh.k]||ZGS.boot)(zUp(sh.c||'#a3683c',.45)),sk=zHx(wkBl(L.skin,'#ffeedd',.62*Math.pow(zLm(L.skin),1.2))),mt=L.hand&&L.hand.kind==='mitt';
 const wear=[['zshoe',zs]].concat(L.wear.filter(w=>w[0]!=='shoes').map(w=>w[0]==='denim'?['denim',Object.assign({},w[1],{off:.027,c:zUp(w[1].c,.35)})]:w[0]==='pants'?['pants',Object.assign({},w[1],{side:0,bpk:0,end,c:zUp(w[1].c,.3)})]:w[0]==='overalls'?['zdung',{c:zUp(w[1].c,.3),end:Math.min(end,.8),st:'#f0c884'}]:w));
 return Object.assign({},L,zNO,{cap:6950,qf:.12,sp:'plman',build:'plg',hd:[24,16],lash:0,whisk:0,eyeRest:'open',full:1,blush:0,F:{human:0},bl:.3,fur:sk,skin:sk,paw:sk,light:zHx(wkBl(sk,'#ffffff',.3)),iris:zUp(L.iris,.7),browC:zUp(L.browC,.6),hairC:zUp(L.hairC,1.15),hair2:zUp(L.hair2,.75),
  hand:{kind:'mit',line:wkMat(zHx(wkMul(sk,.82)),'felt'),glove:mt?L.hand.c:undefined},wear,hat:L.hat?['zq',Object.assign({},L.hat[1],{as:L.hat[0]})]:null,
  own(c,h){if(!h)return own0.call(this,c,h);const b=wn;zHairGuy(c,h);if(L.hat)wkTuck(c,h,b)},
  P:Object.assign({},L.P,{ch:[-.02,.05,.03],hd:[0,-.05,-.06],sway:.045,R:L.P.R.on==='strap'?{on:'strap',v:2.2,a:.8}:L.P.R,ar:[.05,0,.12],er:[-.3,0,-.04],feet:[[-.15,.05,.12],[.1,0,0]]})})};
FOLKB.guy=Object.assign(WPR.guyLook(FOLKB.guy.look,{}),{id:'guy'});
// slim felt legs with a soft knee: a bird, not trousers. r = how thick (Mabel's stockings: .064)
WG.zbird=(c,o)=>{const m=zM(o.c,'fur',{g:.35,s:-.3});for(const s of WS){const A=c.leg(s),r=o.r||.044;wBone=c.Lg(s);wkTube((t,q)=>wkCR(A,.12+.86*t,q),[[r*1.5,r*1.5],[r*1.12,r*1.12],[r*.96,r*.96],[r*1.2,r*1.22],[r*.94,r*.94],[r*.92,r*.92],[r*1.05,r*1.05]],m,{nu:WHI?22:14,nv:WHI?20:10,mv:3})}};
// ---------- Mabel ----------
Q('mabel',{build:'plo',fur:'#c29c78',light:'#fdf4e2',dk:'#a37e5c',mk:'#7a5c46',paw:'#b8906c',iris:'#b87c28',F:{human:0},hand:mit({}),wear:[['zbird',{c:'#e8d3b4',r:.064}]].concat(FOLKB.mabel.wear).map(w=>w[0]==='coat'?['coat',Object.assign({},w[1],{flare:.07,len:.25,c:'#adb694',nc:'#9da583',g:.44,z:.27})]:w[0]==='gown'?['gown',Object.assign({},w[1],{flare:.09,len:-.9})]:w),own:ow('mabel',(c,h)=>zSpecs(h,c,wkMat('#8a5030','leather',{g:.4,s:.5}),{x:.102,y:-.012,r:.084,t:.0066,d:.034,lat:4})),
 P:{ch:[.02,.05,.02],hd:[-.01,.05,.08],w:'L',sway:.015,R:{at:[.0,'v1.5',.42],f:[-.9,.05,.35],n:[-.1,.25,-.95]},L:{at:[.1,'v1.75',.4],f:[-.75,.35,.4],n:[-.2,.1,-.97],lv:'up'},feet:[[-.12,0,-.1],[.12,0,-.1]]}});
// ---------- Sol ----------
// a floppy felt beret on a frame of its own
WHAT.zberet=(c,h,o)=>{const m=zM(o.c,'felt',{s:-.5,g:.9}),b=zM(wkMul(m.c,.82),'rib',{z:.05,g:.8}),M=wkX(o.p,o.r,o.k||1);wBone=c.J(2);wkGrid(WHI?26:12,WHI?8:4,(u,v)=>{const a=u*ZTP,q=wkCR([[.118,-.03],[.125,-.012],[.182,-.004],[.212,.024],[.196,.058],[.14,.084],[.06,.094],[0,.095]],v,[0,0]),sg=Math.max(0,Math.sin(a+.6));WV[0]=q[0]*Math.sin(a)*(1+.05*sg);WV[2]=q[0]*Math.cos(a);WV[1]=q[1]-.035*sg*wkSm(.1,.5,v)*wkSm(1,.7,v)+.006*Math.sin(a*4)*wkSm(.2,.5,v)*(1-v);WV[4]=.62+.38*wkSm(.02,.4,v)},m,{w:1,m:M,c:[0,.02,0]});if(WHI){wkGrid(22,3,(u,v)=>{const a=u*ZTP,q=[[.112,-.036],[.13,-.034],[.132,-.012],[.12,-.006]][Math.round(v*3)];WV[0]=q[0]*Math.sin(a);WV[1]=q[1];WV[2]=q[0]*Math.cos(a)},b,{w:1,m:M,c:[0,-.02,0]});wkTube([[0,.088,0],[.004,.108,.002],[.014,.122,.004]],[.009,.0075,.0085],m,{nu:9,nv:4,m:M,c1:1})}};
Q('sol',{build:'plf',qf:.14,fur:'#8cc067',light:'#dbe6a2',dk:'#5f9a4e',paw:'#8cc067',iris:'#b98426',hand:mit({}),hands:undefined,fore:{},shin:{t:.64},feet:'zfrog',hat:['zberet',{c:'#c43a30',p:[-.02,.142,-.055],r:[-.22,0,.17],k:.94}],own:ow('sol',(c,h)=>{}),wear:FOLKB.sol.wear.map(w=>w[0]==='overalls'?['zdung',{c:'#d6a54c',t:'splat',c2:'#3f8fa4',z:.44,g:.42,tc:'#ecd293',end:.64}]:w),
 hold(c){// a brush with blue paint, held out to the side, and the palette
  wBone=c.J(WJ.prop[1]);{const M=c.pr(1).multiply(wkX([-.01,.01,.02],[.25,0,-.62]));wkTube([[0,-.12,0],[0,.02,0],[0,.17,0]],[.009,.0135,.012],c.m.wood,{nu:12,nv:5,m:M,c0:1});wkTube([[0,.165,0],[0,.21,0]],[.0165,.0165],c.m.steel,{nu:12,nv:2,m:M});wkTube([[0,.205,0],[0,.25,0],[0,.32,0]],[.0165,.026,.004],zM('#3f8fc4','fur',{g:.6}),{nu:12,nv:8,m:M})}
  wBone=c.J(WJ.prop[0]);const P=c.pr(-1).multiply(wkX([.05,.03,.07],[-1.2,0,-.2])),O=a=>{const q=.155*(1+.08*Math.cos(a*2+.5)-.2*wGs(((a-4.0+9.42)%ZTP)-3.14,.34));return[-Math.sin(a)*q*1.2,Math.cos(a)*q*.9]};wkGrid(WHI?20:7,3,(u,v,i,j)=>{const q=O(u*ZTP),k=[0,1,1.02,0][j];WV[0]=q[0]*k;WV[1]=q[1]*k;WV[2]=[.014,.014,0,0][j];WV[4]=j>1?.75:1},zM('#c9935c','wood',{g:.7,s:.1,z:.3}),{w:1,m:P,c:[0,0,.007]});
  if(WHI)[['#cf4438',-.1,.055,.034],['#efb53a',-.025,.09,.032],['#f6ecd4',.06,.08,.032],['#3f8fc4',.12,.02,.034],['#5a9a4e',.09,-.05,.028]].forEach(([q,x,y,R])=>wkBall([x,y,.014],[R,R*.85,.014],zM(q,'felt',{s:.5,g:.2}),{nu:15,nv:7,m:P}))},
 P:{ch:[-.02,.06,-.02],hd:[-.02,-.02,-.1],w:'L',sway:.025,L:{at:[.4,'v2.1',.3],f:[-.1,.6,.7],n:[-.8,-.1,.35],p:[.75,-.8,-.1],lv:'up'},R:{at:[.16,'v1.35',.36],f:[-.5,.05,.85],n:[-.1,.98,.1],lv:'up'},feet:[[-.14,.05,.3],[.11,0,.15]]}});
WFO.zfrog=(c,s,m)=>wkFrogFoot(c,s,m);
// ---------- Willa ----------
// uneven locks all round, one fat plait over her left shoulder
const zHairWilla=(c,h)=>{const L=c.L,m=wkMat(L.hairC,'fur',{c2:L.hair2,g:.55,s:-.35,z:.3}),K=(P,w,th,o)=>zLock(h,m,P,w,th,o);wBone=c.J(2);
 zCap(h,m,{crown:[180,80],n:13,nu:36,nv:15,amp:.01,line:lo=>{const a=Math.abs(lo);return a<46?34:a<66?wL(34,-8,(a-46)/20):a<96?wL(-8,-22,(a-66)/30):-30},vol:(lo,t)=>.016+.012*Math.sin(t*2.6)});
 // fringe: five pieces, no two alike
 for(const [a,b,x,y,w] of [[34,50,46,14,.046],[20,50,27,22,.046],[4,50,8,18,.05],[-14,50,-13,25,.046],[-30,50,-34,19,.05]])K([[a,b,.012],[wL(a,x,.4),wL(b,y,.4),.036],[wL(a,x,.8),wL(b,y,.78),.03],[x,y,.014]],[w*.9,w*1.12,w*.85,.014],.024,{nv:4,nu:6});
 K([[-52,42,.012],[-64,20,.042],[-70,-4,.046],[-66,-30,.05]],[.05,.066,.058,.018],.032,{far:1});K([[52,42,.012],[64,20,.042],[72,-4,.04],[76,-22,.03]],[.05,.064,.054,.02],.03);
 // the back in seven locks that end at different heights and turn out
 for(const [lo,e,o] of [[-94,-42,.075],[-124,-36,.05],[-153,-49,.07],[178,-40,.05],[146,-50,.068],[116,-38,.06]])K([[lo,40,.012],[lo,12,.045],[lo,e*.5,.05],[lo+(lo<0?-5:5),e,o]],[.06,.08,.07,.02],.034,{nu:5,nv:5});
 const rb=wkMat('#f0c04e','felt',{g:.5});{const s=1,a=h.pt(s*84,-22,.01);zBraid([a,[a[0]+s*.045,a[1]-.07,a[2]+.05],[a[0]+s*.05,a[1]-.17,a[2]+.1],[a[0]+s*.03,a[1]-.29,a[2]+.125]],.068,m,rb,4)}};
WHAT.zwitch=(c,h,o)=>{WHAT.witch(c,h,Object.assign({},o,{noband:1,w:.18,y:.085}));const H=c.x.hat;if(H)H.in=t=>Math.max(0,(1-t)*.94-.07);const rb=zM(o.rb,'felt',{g:.6,s:-.2}),T=w1Th(rb.c,o.bst||'#f0d890',.12),m=zM(o.c,'felt',{});if(!H)return;
 // the same outline as the cone of the hat, a little outside it
 const rr=t=>wkCR([[1],[.86],[.62],[.4]],wCl(t*5/3,0,1),[0])[0]*H.r,R=(a,y,d)=>{const t=y/.5,k=wL(H.R(a)/H.r,1,wkSm(0,.2,t));return rr(t)*k+d};
 wkGrid(WHI?26:9,WHI?3:1,(u,v,i,j)=>{const a=u*ZTP,q=(WHI?[[.0,.002],[.006,.0145],[.048,.0145],[.054,.0]]:[[.0,.016],[.054,.012]])[j],r=R(a,q[0],q[1]);WV[0]=Math.sin(a)*r;WV[1]=q[0]*H.ky;WV[2]=Math.cos(a)*r-.0;WV[4]=j===0||j===3?.65:1},rb,{w:1,m:H.M,c:[0,0,0],rot:1});if(!WHI)return;
 const at=(a,y,d)=>{const r=R(a,y,d);return new THREE.Vector3(Math.sin(a)*r,y*H.ky,Math.cos(a)*r).applyMatrix4(H.M).toArray()};for(const y of [.028]){const L=[];for(let i=0;i<=26;i++)L.push(at(i/26*ZTP,y,.0165));w1Line(L,.0085,T,h.O)}
 // a felt leaf twig, a buckle, the mended place
 {const M=w1HatOn(H,-.95,.022,.004),g=zM(o.fern,'felt',{g:.6});for(const [x,y,r,k] of [[-.012,.02,.5,1.1],[.022,.03,-.35,1.25]])wkGrid(8,3,(u,v)=>{const a=u*ZTP,q=1-v,X=Math.sin(a)*.026*q*(1-.3*Math.cos(a)),Y=(Math.cos(a)*.5+.5)*.09*q+.0;WV[0]=(x+X*Math.cos(r)-Y*Math.sin(r))*k;WV[1]=(y-.02+X*Math.sin(r)+Y*Math.cos(r))*k+(1-q)*.03;WV[2]=.014+.012*(1-q)+.02*(WV[1]);WV[4]=.75+.25*(1-q)},g,{w:1,m:M,c:[0,0,-1]})}
 w1Buck(w1HatOn(H,.12,.026,.01),.026,.024,w1Mt(o.buckle,'felt',{s:.6,g:.3}),{t:.0055})};
Q('willa',{bare:1,hat:['zwitch',Object.assign({},FOLKB.willa.hat[1],{c:'#473a68',rb:'#8d62a4',fern:'#8fb866',buckle:'#e2b454'})],sp:'plwil',build:'pls',noear:1,fur:'#fad8bd',skin:'#fad8bd',paw:'#fad8bd',pk:'#f09a8a',iris:'#4c9470',browC:'#94502f',hairC:'#b5623a',hair2:'#dc9458',freck:1,hand:mit({line:wkMat('#d09a80','felt')}),hd:[24,17],qf:.13,F:{human:0},wear:FOLKB.willa.wear.map(w=>w[0]==='dress'?['dress',Object.assign({},w[1],{flare:.15,len:-.45})]:w),own:ow('willa',(c,h)=>{const b=wn;zHairWilla(c,h);wkTuck(c,h,b)}),
 P:{ch:[.0,-.04,.02],hd:[-.02,.08,-.08],w:'R',sway:.03,R:{at:[.0,'v1.45',.36],f:[-.75,-.35,.5],n:[-.35,.2,-.9]},L:{at:[.05,'v1.65',.36],f:[-.75,-.2,.5],n:[-.35,.2,-.9],lv:'up'},feet:[[-.105,0,-.16],[.12,.05,-.12]]}});
// ---------- Odalie ----------
Q('odalie',{build:'plh',qf:.12,fur:'#a9bccd',light:'#fbf7ee',mk:'#3c4a70',dk:'#8397ad',paw:'#93aac0',iris:'#c08a34',beak:'#f0b650',hand:mit({}),own(c,h){if(!h)zFrill(c)},wear:[['zbird',{c:'#e2ae52'}]].concat(FOLKB.odalie.wear.filter(w=>w[0]!=='legs').map(w=>w[0]==='coat'?['coat',Object.assign({},w[1],{flare:.09,len:-.2,cut:.12,tail:.05,c:'#73769a',nc:'#53567a',cc:'#53567a',st:'#b4b7d0'})]:w[0]==='sash'?['sash',Object.assign({},w[1],{c:'#8a4a78'})]:w)),
 P:{ch:[-.02,.04,.02],hd:[.03,.12,-.06],w:'R',sway:.025,R:{on:'belly',a:.5,v:1.25,off:.05},L:{at:[.13,'v1.85',.35],f:[-.55,.35,.75],n:[-.75,.35,-.4],lv:'up'},feet:[[-.085,0,-.05],[.11,.03,.12]]}});
// ---------- Clem ----------
// one warm jumper with three felt ribs sewn on, a teal waistcoat over it: that is all he wears
WG.zribs=(c,o)=>{const m=zM(o.c,'felt',{g:.5}),T=w1Th(m.c,o.st||'#c9ae84',.09),of=(a,y)=>c.x.of?c.x.of(a,y):.03;wBone=c.T;const Y=[2.2,1.88,1.56];Y.forEach((v,i)=>{const y=c.y(v),w=.62-.07*i;w1Str(c,[[-w,y-.02],[-w*.55,y+.006],[0,y+.014],[w*.55,y+.006],[w,y-.02]],WHI?.036:.05,.011,(a,q)=>of(a,q)-.002,m,{n:WHI?12:6})});w1Str(c,[[0,c.y(1.42)],[0,c.y(1.8)],[0,c.y(2.3)]],WHI?.03:.045,.012,(a,q)=>of(a,q)-.001,m,{n:6})};
// a knotted headband, its two ends hang at his right ear
WHAT.zband=(c,h,o)=>{const m=zM(o.c,o.t||'canvas',{c2:o.c2,g:.6,s:-.2}),T=w1Th(m.c,o.st||'#fbe6b4',.13),R=(lo,la,d)=>h.pt(lo,la,d),L0=lo=>30+4*Math.cos((lo-20)*WD),n=WHI?34:16;wBone=c.J(2);wkGrid(n,WHI?4:2,(u,v,i,j)=>{const lo=u*360-180,k=WHI?[[-6.8,-.002,.6],[-6,.0095,.95],[0,.014,1],[6,.0095,.95],[6.8,-.002,.6]][j]:[[-7.5,.004,1],[0,.02,1],[7.5,.004,1]][j],p=R(lo,L0(lo)+k[0]*(1-.18*wGs(((lo+68+540)%360)-180,16)),k[1]);WV[0]=p[0];WV[1]=p[1];WV[2]=p[2];WV[4]=k[2]},m,{w:1,c:h.O,rot:1});
 if(WHI)for(const d of [-4.6,4.6]){const L=[];for(let i=0;i<=40;i++){const lo=i*9-180;L.push(R(lo,L0(lo)+d,.0125))}w1Line(L,.0085,T,h.O)}
 const p=R(-68,L0(-68),.018),n2=h.nr(p),e=[p[0]+n2[0]*.01,p[1],p[2]+n2[2]*.01];wkBall(e,[.024,.03,.026],m,{nu:14,nv:9});for(const [dx,dy,dz,l] of [[-.07,.045,-.02,1],[-.105,-.045,-.01,1]])wkTube([e,[e[0]+dx*.5,e[1]+dy*.7+.012,e[2]+dz],[e[0]+dx*l,e[1]+dy,e[2]+dz*2],[e[0]+dx*1.5*l,e[1]+dy*1.5-.03,e[2]+dz*2.4]],[[.01,.007],[.022,.007],[.03,.006],[.026,.004]],m,{nu:WHI?10:7,nv:7,mv:3,up:[n2[0],0,n2[2]+.3],c1:2})};
Q('clem',{build:'plc',bare:1,hat:['zband',{c:'#dc9c48'}],own:ow('clem',()=>{}),fur:'#f8efdd',light:'#fffaf0',dk:'#d8c6a4',nose:'#5a4038',iris:'#8c5242',hand:mit({glove:'#a05a50',line:wkMat('#a08c70','felt')}),
 wear:[['pants',{c:'#54546c',t:'denim',w:.98,hem:'hem',end:.7,st:'#a9a8c0',side:0}],['top',{c:'#75687c',t:'rib',z:.16,y0:'v0.55',off:.014,neck:'#665a6c',end:.97,rib:'#665a6c',cuff:1,cuffW:.05}],['zribs',{c:'#fdf4e2'}],['r4vest',{c:'#56a39e',len:.78,open:.7}]],
 P:{ch:[-.02,.06,.03],hd:[.04,.1,-.09],w:'R',sway:.03,R:{at:[-.02,'v0.98',.41],f:[-.75,-.2,.35],n:[-.2,.1,-1],p:[.85,-.4,-.35],keep:1},L:{at:[.25,'v1.42',.3],f:[-.2,.9,.12],n:[-.35,.0,.95],p:[.8,-.75,-.15],keep:1},feet:[[-.11,0,-.04],[.14,.05,.18]]}});

// ---------- shoes for everybody ----------
{const S={wendell:[{c:'#b0564c',t:'plaid',c2:'#41507a',z:.12,sc:'#7a5640',cuff:['#fbf0dc','sherpa'],seam:0,ease:.03,cy:.8},.8],juniper:[{c:'#cc8a56',sc:'#e2bc84',st:'wood',sl:.046,seam:'#fbecd0',cy:.84},.77],gus:[{c:'#7f9a54',s:.16,g:.3,sc:'#47413a',sl:.05,top:.4,roll:'#a9bb72',seam:0,ease:.012},.42],
 rosalind:[{c:'#9a6242',sc:'#5a3a28',cuff:['#fbf2e4','rib'],lace:'#f8ead0',cy:.86}],mabel:[{c:'#c07a68',sc:'#8a5648',cuff:['#fbf0dc','sherpa']}],willa:[{c:'#b07a50',sc:'#5e402e',top:.245,cuff:['#d8aa78','felt'],lace:'#f0c858',ease:.018}],odalie:[{c:'#5c4a66',sc:'#3a3040',s:.1,cuff:['#8a4a78','felt'],lace:'#ecc868'}],
 clem:[{c:'#b88250',sc:'#5a4030',top:.25,cuff:['#ecc868','felt'],lace:'#e0644a',ease:.022},.66]};
 for(const k in S)FOLKB[k].wear=zsh(S[k][0],FOLKB[k].wear,S[k][1])}
