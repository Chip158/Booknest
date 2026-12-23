// p-2.js  townsfolk group 2: Hank, Dale, Birch, Chip, Rowan, Otis, Pippin, Kip, Monty, Wren. One look table each; their own small things are built at the top of the file.
// Three beavers, told apart from afar and near: Hank = green eyeshade, bow tie, striped apron, grizzled muzzle; Dale = dark coat, yellow helmet, orange vest, spirit level; Birch = honey coat, lashes, orange helmet the wrong way round, lime vest, bare legs, blueprints on her back.
const P2=(sp,o)=>Object.assign({},WSP[sp].pal,{sp},o),p2M=(...a)=>w1Mt(...a);
// a frame on the clothes at angle a, height y (number or 'v1.2'), d above the cloth. Sets the joint too
const p2At=(c,a,y,d)=>w1At(c,{a,y},d);
// thickness of a sleeve at T (ease and fit like the shirt that is worn)
const p2Arm=(c,T,ease,end,fit)=>{const e=end||.95,r=w1Arm(c,ease==null?.012:ease,e,fit);return wkCR(r,Math.min(1,T/e),[0,0])};
// angle on the body for x units to the side at height y
const p2X=(c,x,y)=>c.S.ax(x,y);
// a stroke of colour lying flat on the clothes (flour, berry juice, lubricant): blob with n bumps
function p2Spot(M,r,m,k,sd){if(!WHI)return;const n=r>.02?15:9;wkGrid(n,1,(u,v)=>{const a=u*6.2832,q=r*(1+(k==null?.22:k)*(.6*Math.sin(a*3+(sd||0))+.4*Math.sin(a*5+(sd||0)*3)))*(1-v);WV[0]=Math.sin(a)*q*1.15;WV[1]=Math.cos(a)*q;WV[2]=.003},m,{w:1,m:M,c:[0,0,-.1],decal:1})}
// ---- a bib apron that lies on whatever is worn under it. c,t,c2,z cloth, rot 1 = stripes run down · y0,wy,top levels · wrap how far round · bw,bt half width of the bib at the waist and at the top (units) · strap [colour,cloth], cross 1 = straps cross behind, else a loop round the neck
//      bib 0 = only round the waist, over = colour of the turned-down top · tie 'front'|'back', tc tt its colour and cloth · st thread · flare, th, amp folds · pk [[x,level,w,h,{options of w1Pock}],...]
WG.p2apron=(c,o)=>{const S=c.S,k=w1K(c),y0=c.v(o.y0==null?'v-0.6':o.y0),wy=c.v(o.wy==null?'v1.02':o.wy),yt=c.v(o.top==null?'v2.1':o.top),m=w1Mt(o.c,o.t||'canvas',{c2:o.c2,z:o.z,g:o.g||.9,s:o.s==null?-.12:o.s}),th=o.th||.013,b0=c.x.of||.02,sp=o.wrap||1.85,st=o.st&&w1Th(m.c,o.st),fl=o.flare==null?.05:o.flare,A=o.amp==null?.012:o.amp,yN=c.B.neck[0]-.012;
  const base=(a,y)=>Math.max(w1Of(b0,a<0?a+W1TP:a,y),y<wy+.07?.0205:0)+.005,fo=(a,y)=>{const h=wCl((wy-y)/Math.max(.1,wy-y0),0,1);return fl*h+A*h*Math.sin(a*4.3+.7)-.007*wGs(y-wy,.03)},of=(a,y)=>base(a,y)+th+fo(a,y);
  wBone=c.C(.93);wkPanel(o.nu||20,9,(a,b,f)=>{const q=(a-.5)*2,r=1-(o.cr||.2)*Math.pow(Math.abs(q),8)*(1-b)*(1-b),A_=q*sp*r,y=wL(y0,wy,b)+(1-r)*.16*(1-b);S.pt(A_,y,f+base(A_,y)+fo(A_,y));WV[4]=(.86+.14*b)*(1+wCl(A*9*Math.sin(A_*4.3+.7)*(1-b),-.14,.05))*wkAO(c,A_,y)},0,th,m,{mu:6,mv:2,rot:o.rot});
  const bw=o.bw||.17*k,bt=o.bt||.115*k,X=(x,y)=>S.ax(wCl(x,-S.at(y)[0]*.97,S.at(y)[0]*.97),y);wBone=c.T;if(o.bib!==0)wkPanel(9,8,(a,b,f)=>{const y=wL(wy-.01,yt,b),x=(a-.5)*2*(bw+(bt-bw)*Math.pow(b,.7));S.pt(X(x,y),y-.012*Math.pow(Math.abs(a-.5)*2,2)*b,f+base(X(x,y),y));WV[4]=wkAO(c,0,y)},0,th,m,{mu:4,mv:2,rot:o.rot});
  // hems: a row of stitches or a binding
  if(o.over&&WHI){wBone=c.T;const om=w1Mt(o.over,o.t||'canvas',{g:.7});wkPanel(o.nu||20,3,(a,b,f)=>{const q=(a-.5)*2*sp*.985,y=wL(wy-.07*k,wy+.01,b);S.pt(q,y,f+base(q,y)+fo(q,y)+th+.003*(1-b))},0,.009,om,{mu:6})}
  if(st&&WHI){wBone=c.C(.93);w1Sti(c,Array.from({length:9},(_,i)=>[(i/8*2-1)*sp*.84,y0+.032]),(a,y)=>of(a,y)+.001,st,24);wBone=c.T;if(o.bib!==0)w1Sti(c,[[X(-bt*.86,yt-.022),yt-.022],[0,yt-.02],[X(bt*.86,yt-.022),yt-.022]],(a,y)=>base(a,y)+th+.001,st,7)}
  // the tie: once round, the bow in front or behind
  const tm=o.tie===undefined||typeof o.tie==='string'?w1Mt(o.tc||wkMul(m.c,.86),o.tt||'canvas',{g:.6}):null,tz=(a,y)=>Math.abs(a>W1PI?a-W1TP:a)<sp*1.02?of(a>W1PI?a-W1TP:a,y)+(o.over?.014:.007):base(a,y)-.001;wBone=c.T;if(WHI)w1Str(c,w1Belt(wy+.004,10),.026*k,.006,tz,tm,{n:28,rot:1});if(WHI){const f=o.tie==='front',a=f?.42:W1PI;gBow(S.on(a,wy,tz(a,wy)+.012),(f?.72:.9)*k,tm,{tail:1.15})}
  // straps
  if(o.bib!==0&&WHI){const sm=o.strap?w1Mt(o.strap,'leather',{s:.12,g:1.1}):tm,sw=o.sw||.03*k;for(const s of WS){const e=X(s*(bt-.018*k),yt-.03),z=(a,y)=>base(a,y)+(Math.abs(a)<Math.abs(e)*1.2&&y<yt?th:.0)+.004;let L=[[e,yt-.035],[e*1.02,yt+.02],[wL(e,s*1.0,.6),wL(yt,yN-.05,.7)],[s*1.35,yN-.028]];L=o.cross?L.concat([[s*2.0,yN-.03],[s*2.62,yN-.11],[s*3.0,wL(wy,yN,.55)],[s*3.3,wL(wy,yN,.24)],[s*3.5,wy]]):L.concat([[s*2.1,yN-.008],[s*W1PI,yN+.004]]);w1Str(c,L,sw,.007,z,sm,{n:o.cross?22:14,rot:1});if(WHI&&o.brass!==0)w1But(c,e,yt-.034,(a,y)=>base(a,y)+th+.008,'dome',.0115*Math.sqrt(k),c.m.brass)}}
  // from here on things lie on the apron where there is one
  const ins=(a,y)=>{a=a>W1PI?a-W1TP:a;if(y<=wy)return Math.abs(a)<sp;if(o.bib===0)return false;const b=(y-wy)/(yt-wy);return b<1&&Math.abs(S.at(y)[0]*Math.sin(a))<bw+(bt-bw)*Math.pow(b,.7)&&Math.cos(a)>0};c.x.apr={of,base,th,wy,y0,yt};c.x.of=(a,y)=>ins(a,y)?of(a>W1PI?a-W1TP:a,y):base(a,y)-.005;
  for(const p of o.pk||[]){const y=c.v(p[1]),q=p[4]||{},a=X(p[0]*k,y);wBone=y<c.B.waist?c.C(.93):c.T;w1Pock(c,a,y,p[2]*k,p[3]*k,of,q.c?w1Mt(q.c,o.t||'canvas',{g:1}):m,Object.assign({st:o.st,round:.22,puff:.007},q))}wBone=c.T};
// beavers whose ears are under a helmet: the same head without them
WSP.beaverhat=Object.assign({},WSP.beaver,{ears(){}});
// the fur of the arms when it is darker than the head (badger): goes first in wear, own() puts the old one back
WG.p2arms=(c,o)=>{c.p2f=c.m.fur;c.m.fur=wkMat(o.c,'fur',{c2:o.c2||wkMul(o.c,.7),s:-.5,g:.9})};
// an arm seen from afar: one tube, sleeve colour down to `end`, coat below
function p2FarArm(c,s,m,end,ease){const A=c.arm(s),T=[.02,.31,end-.006,end+.006,end>.62?.8:.68,1],fc=c.m.fur.c;wBone=c.A(s);wkGrid(4,5,(u,v,i,j)=>{const q=[0,0,0],t=T[j];wkCR(A,t,q);const r=c.armR(t,j>2?-.001:ease||.018),a=u*6.2832;WV[0]=q[0]+Math.sin(a)*r[0];WV[1]=q[1];WV[2]=q[2]+Math.cos(a)*r[1];if(j>2){WV[5]=fc[0];WV[6]=fc[1];WV[7]=fc[2];WV[3]=0}},m,{w:1,c:A[3]})}
// a thin jumper under a vest or an apron with a high bib: from afar only its sleeves are drawn (body 1 = the body too)
WG.p2under=(c,o)=>{if(WHI){WG.jumper(c,o);return}const m=w1Mt(o.c,o.t||'knit',{c2:o.c2,z:o.z,s:-.45,g:1.05}),sl=o.sleeves||'long';if(o.body)gShell(c,c.B.waist-.02,c.B.neck[0]-.012,.012,m,{nv:3});for(const s of WS)if(sl==='long')w1Slv(c,s,m,{end:.955,ease:.021,cuff:0,seam:0});else p2FarArm(c,s,m,sl==='roll'?.66:.52,sl==='roll'?.03:.026);w1Out(c,()=>.012,.012)};
// What only the near mesh needs is written as `get x(){return WHI?..:..}` in the tables: it is asked while the mesh is drawn (WHI 1 near, 0 far).
// shorts with bare legs and socks: from afar one tube a leg, its lower part in the colour of the sock
WG.p2shorts=(c,o)=>{if(WHI){WG.shorts(c,o);return}WG.trousers(c,{c:o.c,t:o.t,r:w1Leg(c,1.08).slice(0,3),end:o.end,y1:c.B.waist+.02});const K=o.sock,m=Object.assign({},c.m.fur),sc=w1Mt(K.c2?wkBl(K.c,K.c2,K.t==='breton'?.35:.1):K.c,'felt').c,fc=m.c;for(const s of WS){const A=c.leg(s),T=[o.end-.05,K.top-.01,K.top+.01,1];wBone=c.Lg(s);wkGrid(5,3,(u,v,i,j)=>{const q=[0,0,0],t=T[j];wkCR(A,t,q);const r=c.legR(t,j>1?.012:.002),a=u*6.2832;WV[0]=q[0]+Math.sin(a)*r[0];WV[1]=q[1];WV[2]=q[2]+Math.cos(a)*r[1];const k=j>1?sc:fc;WV[5]=k[0];WV[6]=k[1];WV[7]=k[2]},m,{w:1,c:A[3]})}};
WG.p2legs=(c,o)=>{if(WHI)WG.legs(c,o);else{const K=o.sock;for(const s of WS){const A=c.leg(s),T=[.34,K.top-.01,K.top+.01,1],m=c.m.fur,sc=wkHex(K.c);wBone=c.Lg(s);wkGrid(5,3,(u,v,i,j)=>{const q=[0,0,0],t=T[j];wkCR(A,t,q);const r=c.legR(t,j>1?.012:.002),a=u*6.2832;WV[0]=q[0]+Math.sin(a)*r[0];WV[1]=q[1];WV[2]=q[2]+Math.cos(a)*r[1];if(j>1){WV[5]=sc[0];WV[6]=sc[1];WV[7]=sc[2]}},m,{w:1,c:A[3]})}}};
// a short skirt under a long cardigan: from afar a plain cone
WG.p2gown=(c,o)=>{if(WHI){WG.gown(c,o);return}const y0=c.y(o.len),y1=c.y(.7),m=w1Mt(o.c,'canvas',{g:.8});wBone=c.C(.93);wkGrid(8,1,(u,v)=>{const a=u*6.2832-3.1416;c.S.pt(a,wL(y0,y1,v),.03+(o.flare||.1)*(1-v))},m,{w:1,c:[0,y0,0]})};
// a long scarf: from afar a ring and two flat ends
WG.p2scarf=(c,o)=>{if(WHI){WG.scarf(c,o);return}const m=w1Mt(o.c,'knit'),S=c.S,yN=c.B.neck[0],k=Math.pow(w1K(c),.7);wBone=c.T;wkGrid(8,2,(u,v)=>{const a=u*6.2832;S.pt(a,yN-.03-.03*Math.max(0,Math.cos(a)),v===.5?.075*k:.02);WV[1]+=(v-.5)*.13*k},m,{w:1,c:null});for(const [a,q] of [[.32,1],[W1PI-.45,.9]]){const y1=yN-.06-o.len*q*k;wBone=c.C(.93);wkGrid(1,3,(u,v,i,j)=>{const y=wL(y1,yN-.05,[0,.18,.2,1][j]);S.pt(a+(u-.5)*.095*k/S.da(a,Math.max(y,S.y0+.02)),y,c.x.out+.02);if(j<2)wkMix(5,wkHex(o.bands),.75)},m,{c:[0,yN-.4,0]})}};
// a short tail that nobody sees from afar
WTL.p2near=(c,o)=>{if(WHI)WTL[o.of](c,o)};
// hats seen from afar: one lathe of seven sides that sits where the real hat sits. rows [times the head's radius, height, colour, how much further out in front]
{const far=(c,h,o,d,top,rows,m)=>{const H=w1Hat(c,h,o,d);H.fit(top);w1Ears(c,h,H,o.tuck);wkGrid(7,rows.length-1,(u,v,i,j)=>{const a=(u+.5/7)*W1TP,q=rows[j],s=o.back?-1:1,r=H.R(a)*q[0]+(q[3]||0)*Math.pow(Math.max(0,Math.cos(a)*s),1.5);WV[0]=Math.sin(a)*r;WV[1]=q[1]>0?q[1]*H.ky:q[1];WV[2]=Math.cos(a)*r;if(q[2])wkMix(5,wkHex(q[2]),1)},m,{w:1,m:H.M,c:[0,.05,0]});return H};
WHAT.p2hard=(c,h,o)=>{if(WHI){WHAT.hardhat(c,h,o);return}const H=far(c,h,o,{y:.105,pitch:-.12,ease:.012},.16,[[1.13,-.004,null,.07],[1.01,.03],[.96,.095],[.62,.152],[0,.171]],w1Mt(o.c,'felt',{s:.34,g:.25}));if(o.ears)for(const s of WS)wkBall(w1HatOn(H,s*1.57,-.07,.018).elements.slice(12,15),[.022,.045,.03],w1Mt(o.ears,'felt',{s:.3}),{nu:4,nv:3})};
WHAT.p2cyc=(c,h,o)=>{if(WHI){WHAT.cycling(c,h,o);return}far(c,h,o,{y:.1,pitch:-.12},.12,[[1.01,-.01,o.c2],[1.03,.012,null,.03],[1.0,.06,null,.03],[.62,.108],[0,.12]],w1Mt(o.c,'canvas',{g:.5}))};
WHAT.p2cap=(c,h,o)=>{if(WHI){WHAT.cap(c,h,o);return}const H=far(c,h,o,{y:.118,pitch:-.1},.086,[[1.01,-.01],[1.01,.045],[1.22,.072],[1.1,.09],[0,.086]],w1Mt(o.c,'felt',{g:.9}));w1Peak(H,w1Mt('#2b2430','leather',{s:.6}),{L:.098,curve:.03,down:.05,w:.95,y:0})}}
// ---- small things ----
// the wooden box a small keeper stands on behind his counter; j = its joint. It lies below his feet and only shows while he is lifted by L.step
function p2Box(c,j){const H=c.L.step,w=p2M('#a8794a','wood',{c2:'#7d5630',z:.22,s:.02,g:1.2});wBone=c.J(j);wkBox([0,-H*.5,.03],[.58,H,.4],w,{});if(WHI)for(const y of [.36,.7])wkGrid(4,1,(u,v,i)=>{const x=[-.293,-.293,.293,.293,.293][i],z=[-.17,.233,.233,-.17,-.17][i];WV[0]=x*1.003;WV[1]=-H*(y+v*.05);WV[2]=z;WV[4]=.55},w,{c:[0,-H*.5,.03]})}
// an apple with a stalk and a leaf, r = radius, M its frame
function p2Apple(M,r,col,c){wkBall([0,0,0],[r,r*.93,r],p2M(col||'#c2402f','felt',{g:.35,s:.55,c2:'#e2a24a'}),{nu:13,nv:9,m:M,f:(u,v)=>{const y=WV[1]/r,q=Math.hypot(WV[0],WV[2])/r;WV[1]-=r*(.3*wGs(q,.28)*(y>0?1:-.6));const k=1+.03*Math.cos(u*31.4)*(y<0?1:.3);WV[0]*=k*(1+.07*y);WV[2]*=k*(1+.07*y);WV[3]=.5*wkSm(.2,.9,y)*(.5+.5*Math.sin(u*12+1))}});if(!WHI)return;wkTube([[0,r*.5,0],[r*.06,r*.95,0],[r*.2,r*1.25,0]],[r*.07,r*.06,r*.08],c.m.lead,{nu:5,nv:3,m:M});wkTube([[r*.1,r*.9,0],[r*.45,r*1.15,r*.1],[r*.85,r*1.05,r*.1]],[[r*.05,r*.02],[r*.22,r*.03],[r*.02,r*.01]],c.m.leaf,{nu:6,nv:4,m:M,up:[0,1,0]})}
// a flat carpenter's pencil. M: grows along +y
function p2Flat(M,l,col,c){if(!WHI)return;wkBox([0,0,0],[.022,l,.011],p2M(col,'felt',{g:.3,s:.25}),{m:M});wkBox([0,l*.5+.012,0],[.018,.024,.009],c.m.wood,{m:M,t:.35});wkBox([0,l*.5+.026,0],[.006,.01,.004],c.m.dark,{m:M})}
// a neckerchief knotted over a jacket: a soft roll and two short ends; off = how far the clothes stand out at the neck
function p2Kerch(c,o){const S=c.S,m=p2M(o.c,o.t||'plaid',{c2:o.c2,z:o.z||.11,g:.9}),yN=c.B.neck[0]-.012,k=o.k||1,of=o.off||.04;wBone=c.T;wkGrid(wkSeg(26,8),WHI?5:3,(u,v)=>{const a=u*6.2832,b=v*6.2832,f=Math.max(0,Math.cos(a)),R=.026*k*(1+.12*Math.sin(a*5+b*2)+.3*f*f);S.pt(a,yN-.016-.035*f*f,of*.7);WV[0]+=Math.sin(a)*R*Math.cos(b)*.9;WV[2]+=Math.cos(a)*R*Math.cos(b)*.9;WV[1]+=R*Math.sin(b)*1.15+.012;WV[4]=.82+.18*Math.sin(b)},m,{w:1,c:null});
  const M=S.on(o.a||0,yN-.068,of*.8+.02*k);if(!WHI){wkGrid(2,1,(u,v)=>{WV[0]=(u-.5)*(.05+.07*(1-v))*k;WV[1]=-.1*k*(1-v)+.02;WV[2]=.012},m,{m:M,c:[0,0,-.1]});return}wkBall([0,.012,.004],[.021*k,.02*k,.017*k],m,{nu:9,nv:6,m:M});for(const s of WS)wkTube([[0,.006,.004],[s*.024*k,-.028*k,.013],[s*.046*k,-.08*k*(s>0?1.15:.9),.004]],[[.013*k,.007],[.026*k,.007],[.034*k,.004]],m,{nu:7,nv:4,m:M,c1:2})}

// =============================== HANK, beaver, Puget Pantry. Fifties, steady, wood puns; builds benches after closing time and is afraid of heights ===============================
FOLKB.hank=P2('beaver',{build:'stout',qn:.535,qf:.17,h:1.95,belly:.03,girth:1.02,fur:'#835636',light:'#ecdcc2',dk:'#50331f',iris:'#7a5a34',eyeRest:'kind',full:1,browC:'#d9c6a6',
  wear:[['pants',{c:'#5b4330',t:'cord',hem:'turn',tc:'#6d5239',side:0,get waist(){return WHI}}],['shoes',{k:'clog',c:'#94613a',sock:'#e6d6b8',o:{stud:0}}],
   ['shirt',{c:'#94a37d',t:'canvas',get neck(){return WHI?'point':0},btn:'#efe3cb',st:'#dfe3c8',sleeves:'roll',n:3,garter:'#7a3a2c'}],
   ['p2apron',{c:'#eee0c6',t:'breton',c2:'#a8503c',z:.27,g:1,rot:1,y0:'v-0.62',top:'v2.12',bw:.165,bt:.125,strap:'#6e4428',cross:1,tie:'front',tc:'#a8503c',pk:[[-.115,'v0.36',.15,.13,{puff:.012}],[.03,'v1.72',.11,.085,{puff:.004}]]}],
   ['bowtie',{c:'#2f5f4a',t:'dots',c2:'#f0e4c8',k:1.12,farOff:1}]],
  hand:{kind:'paw',curl:.35},tail:['flat',{side:-1}],hat:['eyeshade',{c:'#3f8a5a',bc:'#6b4a33',L:.15,y:.088,pitch:-.19}],
  own(c,h){if(h){if(WHI){wBone=c.J(2);p2Flat(wkX(h.pt(-76,26,.02),[1.35,.1,.25]),.15,'#b5392d',c)}return}
    const k=w1K(c),y=c.y(.36);if(WHI)p2Apple(p2At(c,p2X(c,-.115*k,y),y+.083*k,.012),.045*k,'#b8402c',c);
    // the price stamp in the breast pocket
    if(WHI){const y2=c.y(1.72),M=p2At(c,p2X(c,.05*k,y2),y2+.045*k,.012);wkLathe([[0,-.03,.7],[.011,-.03],[.0095,.0],[.014,.02],[.017,.032],[.011,.046],[0,.05]],p2M('#b9793f','wood',{s:.35,z:.1}),{nu:9,m:M});p2Flat(p2At(c,p2X(c,.012*k,y2),y2+.045*k,.012).multiply(wkX([0,0,0],[0,0,.12])),.09,'#d9a441',c)}},
  hold:c=>{wBone=c.J(WJ.prop[1]);p2Apple(c.pr(1).multiply(wkX([-.012,.035,.03])),.05,'#8fa04a',c)},
  P:{w:'R',tl:[0,-.3,0],ch:[-.02,.05,0],hd:[.02,.08,.03],R:{on:'hip',v:.86},L:{at:[.16,'v1.35',.37],f:[-.55,.15,.8],n:[-.35,.9,.1],lv:'up'}}});

// =============================== DALE, beaver, builder. Forties, careful: measures twice, then once more ===============================
FOLKB.dale=P2('beaverhat',{build:'stout',qn:.499,h:2.02,shW:1.07,girth:1.03,fur:'#694a38',light:'#d2b088',dk:'#432d21',paw:'#33221a',iris:'#7a5a34',eyeRest:'calm',full:1,browC:'#2e1d15',clay:[[[0,-.15,.05],[.13,.06,.1],{k:.06}]],
  wear:[['pants',{c:'#8a7752',t:'canvas',hem:'turn',tc:'#9a8760',side:0,end:.895,knee:[[-1,'#6b5a3c','canvas',null,null,0],[1,'#6b5a3c','canvas',null,null,0]]}],['shoes',{k:'work',c:'#8a5a30',lace:0,get o(){return WHI?null:{sh:0}}}],
   ['p2under',{c:'#a9a9a4',t:'moss',z:.13,neck:'crew',under:1,rib:'#96968f',nu:20}],['waistcoat',{c:'#d06a30',t:'canvas',bands:['#f3e9c4'],zip:1,s:.03,back:'#c4622c',pock:0}],['p2tools',{c:'#7a4e2c',farOff:1}]],
  hand:{kind:'paw',curl:.35},hands:[{hold:1},{hold:1}],tail:['flat',{side:-1,c:'#43352f',c2:'#6e5b50'}],hat:['p2hard',{c:'#e6b23a',ears:'#c4452f',stick:[[.62,.06,'leaf','#5f8f5a',.022],[-.55,.075,'star','#c4452f',.022]]}],
  own(c,h){if(!h)p2Smile(c)},
  hold:c=>p2Level(c,1),holdFar:1,   // both hands hold it; it belongs to the left one, which does the town's work: then it is put away
  P:{w:0,feet:[[-.17,.02,.24],[.17,.02,.24]],ch:[.02,0,0],hd:[.05,-.05,0],R:{at:[.2,'v0.98',.38],f:[-.5,-.1,.85],n:[-.2,.95,.2]},L:{at:[.2,'v0.98',.38],f:[-.5,-.1,.85],n:[-.2,.95,.2],lv:'up'}}});
// a spirit level: yellow bar with dark ends and two green glasses; s = the hand it belongs to, the bar reaches to the other one
function p2Level(c,s){wBone=c.J(WJ.prop[s<0?0:1]);const g=c.grip(s),M=wkX([g[0]-s*.2,g[1]+.012,g[2]+.03]),d=c.m.dark;wkBox([0,0,0],[.6,.062,.03],p2M('#e2b53c','felt',{s:.35,g:.2}),{m:M});if(WHI)for(const q of WS)wkBox([q*.306,0,0],[.022,.068,.036],d,{m:M});if(!WHI)return;for(const [x,r] of [[0,1.571],[-.19,0]]){wkBox([x,.004,.012],[.075,.042,.012],p2M('#c08a22','felt',{g:.2}),{m:M});wkTube([[x-.028*Math.sin(r),.004-.026*Math.cos(r)*.6,.021],[x+.028*Math.sin(r),.004+.026*Math.cos(r)*.6,.021]],.0105,p2M('#a9d86a','felt',{s:.8,g:.1}),{nu:6,nv:2,m:M,c0:2,c1:2})}}
// a pencil behind the zip and a smiling patch: nothing else, Dale is tidy
function p2Smile(c){if(!WHI)return;const y=c.y(2.02),a=p2X(c,.115*w1K(c),y);w1Badge(p2At(c,a,y,.003),'disc',.026,p2M('#e6b23a','felt',{g:.6}),p2M('#8a5a2c','felt',{g:.5}))}
// a tool belt: two leather bags with a rule and a pencil, a hammer in its loop, a tape behind
WG.p2tools=(c,o)=>{const S=c.S,k=w1K(c),y=c.y(.84),of=(a,q)=>w1Of(c.x.of||.02,a<0?a+W1TP:a,q)+.002,m=p2M(o.c||'#7a4e2c','leather',{s:.14,g:1.05}),e=.012;wBone=c.T;w1Str(c,Array.from({length:9},(_,i)=>[wL(e,W1TP-e,i/8),y]),.05*k,.009,of,m,{n:30,rot:1});wBone=c.C(.93);w1Pch(c,.98,y-.07*k,.12*k,.135*k,of,m,{st:0});w1Pch(c,-.66,y-.055*k,.09*k,.105*k,of,m,{st:0,flap:1});if(!WHI)return;w1Buck(S.on(0,y,of(0,y)+.012),.026*k,.028*k,c.m.brass,{t:.005});
  const T=S.on(.98,y,of(.98,y)+.02);wkBox([-.024*k,.02*k,0],[.022*k,.1*k,.01*k],p2M('#edc95f','pin',{c2:'#5a3a22',z:.06}),{m:T,r:[0,0,.12]});p2Flat(T.clone().multiply(wkX([.012*k,.012*k,.004],[0,0,-.1])),.1*k,'#c4452f',c);
  const H=S.on(-1.3,y,of(-1.3,y)+.028);wkTube([[0,.05*k,0],[0,-.18*k,.004]],[[.008*k,.0095*k],[.0098*k,.0125*k]],c.m.wood,{nu:6,nv:3,m:H,c1:1});wkTube([[-.034*k,.056*k,0],[0,.056*k,0],[.028*k,.056*k,0]],[.0135*k,.0115*k,.014*k],c.m.steel,{nu:7,nv:3,m:H,up:[0,0,1],c0:2,c1:2});wkBall([0,-.004,0],[.034*k,.036*k,.018*k],p2M('#e2a53a','felt',{s:.4,g:.3}),{nu:10,nv:6,box:.7,m:S.on(2.0,y,of(2.0,y)+.02)})};

// =============================== BIRCH, beaver, builder. Thirties, quick; draws the plans and climbs where Dale will not ===============================
FOLKB.birch=P2('beaverhat',{build:'stout',h:1.88,girth:.88,shW:.92,hipsW:1.06,qn:.515,qf:.15,fur:'#b08150',light:'#f3dfb8',dk:'#80552f',paw:'#7a5232',iris:'#5f8a5a',eyeRest:'open',lash:1,browC:'#5a3a22',
  wear:[['p2shorts',{c:'#627d98',t:'denim',end:.47,hem:'hem',st:'#e3b56a',side:0,sock:{c:'#e9dcc0',c2:'#b8583c',t:'breton',z:.13,top:.78}}],['p2under',{c:'#f0e4cc',t:'canvas',under:1,neck:'crew',sleeves:'short',nu:20}],
   ['waistcoat',{c:'#a3b850',t:'canvas',bands:['#f6efcf'],zip:1,s:.03,pock:0,vee:1.45,len:.52}],['p2tied',{c:'#a4503f',t:'plaid',c2:'#ecdcc0',z:.17}],['shoes',{k:'work',c:'#a8683c',lace:'#b8483a',sock:['#e9dcc0','breton','#b8583c',.13],o:{tab:0}}]],
  hand:{kind:'paw',curl:.3},hands:[{fist:1},null],tail:['flat',{side:-1,c:'#6b5546',c2:'#9c8270',k:.94}],hat:['p2hard',{c:'#d2682f',back:1,stick:[[2.55,.07,'star','#f3ead8',.024],[-2.6,.06,'leaf','#a3b850',.022]]}],
  own(c,h){if(h){p2Bun(c,h);return}p2Plans(c)},
  P:{w:'L',tl:[0,-.35,0],ch:[-.03,-.08,0],hd:[-.02,.14,.05],R:{on:'strap',v:2.0,a:.5},L:{on:'hip'}}});
// blueprints in a tube on the back, its strap across the chest
function p2Plans(c){const S=c.S,k=w1K(c),yN=c.B.neck[0]-.012,of=(a,y)=>w1Of(c.x.of||.03,a<0?a+W1TP:a,y)+.004;wBone=c.T;const z=S.at(c.y(1.7)),zb=z[3]-z[2]-.08,A=[[.25*k,c.y(.7),zb+.02],[-.02*k,c.y(1.9),zb-.012],[-.29*k,yN+.33,zb+.03]],tb=p2M('#9a7750','leather',{s:.05,g:.8}),dk=p2M('#4a3526','leather',{s:.15}),L3=(t,p,q)=>[0,1,2].map(i=>wL(p[i],q[i],t)),e=L3(.5,A[1],A[2]);wkTube([A[0],A[1],e],[.05,.05,.05],tb,{nu:14,nv:5,mv:2,c0:WHI?2:0,up:[0,0,1]});
  wkTube([e,A[2]],[.04,.043],p2M('#416f9c','felt',{g:.5,s:-.1}),{nu:13,nv:2,c0:0,c1:2,up:[0,0,1]});if(WHI){wkTube([L3(.6,e,A[2]),L3(1.14,e,A[2])],[.022,.028],p2M('#f1ead6','felt',{g:.3}),{nu:10,nv:2,c0:0,c1:2,up:[0,0,1]});wkCuff([A[0],A[1]],.06,.05,.026,.006,dk,{nu:12,up:[0,0,1]});wkCuff([A[1],e],.93,.05,.03,.006,dk,{nu:12,up:[0,0,1]})}
  const L=w1Diag(c,.9,c.y(.95),-.6,yN-.05,7);if(WHI)w1Str(c,[[2.1,c.y(.8)]].concat(L,[[-1.75,yN-.02],[-2.5,yN-.06]]),.034*k,.008,of,dk,{n:26,rot:1});if(WHI)w1Buck(S.on(L[3][0],L[3][1],of(L[3][0],L[3][1])+.01),.022,.018,c.m.brass,{t:.0036})}
// a checked shirt knotted round the hips: the back hangs like a short skirt, two sleeves in front
WG.p2tied=(c,o)=>{const S=c.S,k=w1K(c),m=w1Mt(o.c,o.t||'plaid',{c2:o.c2,z:o.z,g:1}),y1=c.y(.6),y0=c.y(-.3),o0=(c.x.out||.03)+.006,of=(a,y)=>o0+.035*wCl((y1-y)/(y1-y0),0,1)+.008*Math.sin(a*6)*wCl((y1-y)/(y1-y0),0,1);wBone=c.C(.93);wkPanel(16,5,(a,b,f)=>{const q=wL(1.35,W1TP-1.35,a),y=wL(y0-.03*Math.sin(a*3.14),y1,b);S.pt(q,y,f+of(q,y));WV[4]=.84+.16*b},0,.009,m,{mu:6});w1Str(c,w1Belt(y1,8),.05*k,.014,o0+.002,m,{n:28});if(!WHI)return;const M=S.on(.16,y1-.004,o0+.022);wkBall([0,0,.004],[.03*k,.024*k,.02*k],m,{nu:8,nv:6,m:M});for(const s of WS)wkTube([[0,0,.006],[s*.03*k,-.07*k,.02],[s*.045*k,-.17*k*(s>0?1.12:.95),.006]],[[.018*k,.01],[.027*k,.012],[.03*k,.01]],m,{nu:8,nv:4,m:M,c1:2,up:[0,0,1]})};
// a bun of coat hair at the nape with a pencil through it
function p2Bun(c,h){if(!WHI)return;wBone=c.J(2);const p=h.pt(180,-4,.02),M=wkX(p,[-.2,0,0]);wkBall([0,0,-.02],[.078,.072,.068],p2M(c.L.fur,'hair',{c2:c.L.light,g:.9,s:-.3,z:.16}),{nu:15,nv:WHI?10:14,m:M,f:(u,v)=>{const q=1+.05*Math.sin(u*37+v*7);WV[0]*=q;WV[1]*=q;WV[4]=.8+.2*v}});if(!WHI)return;wkTube([[-.12,.06,-.03],[.1,-.045,-.035]],[.0085,.0085],p2M('#e2a53a','felt',{s:.3,g:.3}),{nu:6,nv:2,m:M});wkTube([[.1,-.045,-.035],[.128,-.058,-.0355]],[.0085,.001],c.m.wood,{nu:6,nv:2,m:M})}

// =============================== CHIP, chipmunk, Rain City Arcade. Early twenties, wired; has never beaten BOB ===============================
FOLKB.chip=P2('chipmunk',{build:'small',h:1.64,step:.24,hd:[52,32],iris:'#3f8f8a',eyeRest:'open',
  wear:[['pants',{c:'#54708f',t:'denim',hem:'turn',tc:'#9db4cc',st:'#e3b56a',w:1.04,side:0,end:.9}],['shoes',{k:'hightop',c:'#bf4a3c',c2:'#f3ebdb',odd:{c:'#358a85'},get o(){return WHI?{spot:0,lace:3}:{sh:0}}}],['p2tee',{c:'#e2b442'}],['hoodie',{c:'#68509c',s:.42,g:.5,col:'rib',slant:1,rib:'#382a62',open:.24,cs:'#5a438e'}]],
  hand:{kind:'paw',curl:.3},tail:['stripe',{side:1}],xj:[{on:'ch',at:[.14,.5,.18],sw:[.16,.05,.1,2.6,0]},{on:26,at:[.14,.36,.2],sw:[.2,.05,.12,2.6,.8]},{on:'pv',at:[0,0,0],step:1}],
  own(c,h){if(h)return;if(WHI)p2Box(c,28);p2Phones(c);p2Star(c);p2Tickets(c)},
  hold:c=>{wBone=c.J(WJ.prop[0]);const M=c.pr(-1).multiply(wkX([.034,-.072,.012],[0,0,1.571]));wkLathe([[0,-.004,.8],[.036,-.004,.8],[.0385,0,1],[.036,.004,1],[.029,.005,.85],[.027,.0035,1],[0,.004,1.05]],p2M('#e2ab45','felt',{s:.85,g:.2}),{nu:16,m:M});if(WHI)w1Badge(M.clone().multiply(wkX([0,.0045,0],[-1.571,0,0])),'star',.018,p2M('#a8702a','felt',{s:.5}))},
  P:{w:'L',tip:.03,ch:[-.05,.08,0],hd:[-.04,.0,-.05],R:{at:[.23,'v2.15',.25],f:[-.2,.95,.25],n:[-.55,.1,.8],p:[.6,-.85,-.1]},L:{on:'pocket',v:.5}}});
// the front of a plain tee in an open jacket
WG.p2tee=(c,o)=>{if(WHI){if(o.shirt)WG.shirt(c,Object.assign({under:1,sleeves:0},o.shirt));else WG.jumper(c,{c:o.c,t:'felt',under:1,neck:'crew',sleeves:0,nu:20});return}const S=c.S,m=p2M(o.c,'felt');wBone=c.T;wkGrid(2,2,(u,v)=>{const y=wL(c.B.waist-.02,c.B.neck[0]-.01,v);S.pt((u-.5)*1.2,y,.016);WV[4]=wkAO(c,0,y)},m,{c:[0,c.B.waist+.1,0]});w1Out(c,()=>.012,.012)};
// headphones round the neck; from afar two dots
function p2Phones(c){if(WHI){WPR.phones(c,{c:'#2f2b38',d:'#2f9a94',l:'#e9e0d0'});return}for(const s of WS)wkBall(p2At(c,s*.62,c.B.neck[0]-.085,.02).elements.slice(12,15),[.045,.045,.03],p2M('#2f9a94','felt',{s:.4}),{nu:5,nv:3})}
// a felt star sewn on the chest
function p2Star(c){if(!WHI)return;const M=p2At(c,.62,'v1.95',.004);w1Badge(M,'star',.046,p2M('#e2b442','felt',{g:.8}),p2M('#f3e6c8','felt'))}
// a string of prize tickets that hangs out of the left pocket in folds and swings
function p2Tickets(c){const S=c.S,y=c.y(.72),P0=S.P(.8,y,.055),m=p2M(WHI?'#e9896a':'#f2b9a0','felt',{c2:'#fbeed6',g:.3,s:0}),n=7,l=.062;let x=P0[0],q=y+.03,z=P0[2]+.004;for(let i=0;i<n;i++){const a=(i%2?.42:-.34)+(i>4?.16:0),b=i<3?26:27,p=[x,q,z],e=[x+Math.sin(a)*l*.6,q-Math.cos(a)*l,z+(i%2?.016:-.008)];wBone=c.J(b);wkGrid(WHI?2:1,WHI?3:1,(u,v,ii,j)=>{const w=WHI?[.017,.026,.026,.017][j]:.024;if(WHI)v=[0,.1,.9,1][j];WV[0]=wL(p[0],e[0],v)+(u-.5)*2*w*Math.cos(a);WV[1]=wL(p[1],e[1],v)+(u-.5)*2*w*Math.sin(a);WV[2]=wL(p[2],e[2],v)+.003;WV[3]=WHI?ii===1?.95:.05:.35},m,{c:[p[0],p[1],p[2]-.2]});x=e[0];q=e[1];z=e[2]}}

// =============================== ROWAN, red panda, the station. Forties, exact and kind; his watch is never wrong, so the clock tower must be ===============================
FOLKB.rowan=P2('redpanda',{build:'sleek',qn:.52,qf:.17,h:1.92,fur:'#a85430',iris:'#4f7a4a',eyeRest:'open',
  wear:[['pants',{c:'#8a867f',t:'felt',hem:'hem',w:.97,stripe:'#2f4f6f',sw:.13,side:0}],['shoes',{k:'oxford',c:'#2b2224',gl:.7,sock:'#5a5552',o:{lace:0}}],['p2tee',{c:'#f3ead8',shirt:{c:'#f3ead8',cp:.045,n:2}}],['tie',{c:'#8a3a3a',t:'rib'}],
   ['coat',{c:'#35526e',t:'felt',len:-.02,close:'dbl',neck:'notch',bk:'dome',br:.0122,n:3,pipe:'#efe3cb',pock:'flap',back:'belt',cuff:'turn',cc:'#29425a',vee:2.25,flare:.03}]],
  hand:{kind:'gloves',of:'paw',c:'#f0e6d2',t:'felt'},tail:['rings',{side:-1}],hat:['p2cap',{c:'#35526e',pipe:'#efe3cb',badge:['shield','#d3a04c','#8a3a3a'],y:.165,z:-.01,pitch:-.02,tuck:0}],
  own(c,h){if(h)return;p2Flag(c);p2Punch(c)},
  hold:c=>p2Watch(c,-1),
  P:{w:0,feet:[[-.075,0,.42],[.075,0,.42]],ch:[-.03,0,0],hd:[.05,-.1,-.02],R:{at:[.1,'v1.95',.3],f:[-.6,.4,.55],n:[-.1,.45,-.9],lv:'up'},L:{on:'side',v:.7,off:.03,p:[.9,-.1,-.5]}}});
// a green signal flag rolled round its stick, under the left arm
function p2Flag(c){const k=w1K(c),y=c.y(1.62),x=c.B.sh[0]*.98;wBone=c.T;const A=[[x-.03,y+.07,-.27],[x-.005,y+.01,0],[x+.02,y-.04,.27]];wkTube(A,[[.03*k,.034*k],[.042*k,.044*k],[.03*k,.034*k]],p2M('#56876a','felt',{g:.8,s:-.2}),{nu:12,nv:5,mv:2,c0:2,c1:2,up:[0,1,0]});if(WHI)wkTube([[A[0][0],A[0][1]+.02,A[0][2]-.08],A[1],[A[2][0]+.008,A[2][1]-.02,A[2][2]+.15]],.0115,c.m.wood,{nu:7,nv:3,c0:1,c1:1,up:[0,1,0]});if(WHI)wkCuff(A,.62,[.041*k,.043*k],.018,.004,p2M('#efe3cb','felt'),{nu:12,up:[0,1,0]})}
// the ticket punch: a small pair of steel pliers on a chain from the button to the pocket flap
function p2Punch(c){if(!WHI)return;const S=c.S,of=(a,y)=>w1Of(c.x.of,a<0?a+W1TP:a,y)+.006,y=c.y(.95),P=[],a1=-1.02;wBone=c.C(.93);for(let i=0;i<=6;i++){const t=i/6,a=wL(-.3,a1,t),q=y-.09*Math.sin(t*3.14)-.06*t;S.pt(a,q,of(a,q));P.push([WV[0],WV[1],WV[2]])}wkTube(P,.0044,wkMat('#d3a04c','rib',{z:.03,s:.7}),{nu:4,nv:8,rot:1});const M=S.on(a1,y-.07,of(a1,y)+.012),st=p2M('#b9b6b2','felt',{s:.75,g:.2});wkBox([0,.0,0],[.034,.04,.016],st,{m:M});for(const s of WS)wkTube([[s*.01,-.015,0],[s*.026,-.05,.002],[s*.022,-.1,0]],[[.0075,.007],[.008,.007],[.0085,.007]],s<0?st:p2M('#8a3a3a','felt',{s:.4}),{nu:6,nv:3,m:M,c0:0,c1:1})}
// a pocket watch lying in the hand, lid open; s side
function p2Watch(c,s){wBone=c.J(WJ.prop[s<0?0:1]);const g=c.grip(s),M=wkX([g[0]+.01,g[1]+.05,g[2]+.03],[-.3,0,0]),b=c.m.brass,X=M.clone().multiply(wkX([0,0,0],[1.571,0,0]));wkLathe([[0,-.011,.7],[.035,-.011,.8],[.0425,-.002,1],[.041,.008,1],[.034,.009,.8]],b,{nu:14,m:X});wkLathe([[.0355,.0085,1],[0,.0095,1.05]],p2M('#f8f0dc','felt',{s:.3,g:.05}),{nu:12,m:X});if(!WHI)return;for(const [a,l] of [[.5,.021],[-1.2,.028]])wkGrid(1,1,(u,v)=>{const w=(u-.5)*.0042;WV[0]=Math.sin(a)*l*v+Math.cos(a)*w;WV[1]=Math.cos(a)*l*v-Math.sin(a)*w;WV[2]=.0112},c.m.dark,{m:M,c:[0,0,-.1]});wkBall([0,.05,0],[.008,.01,.006],b,{nu:6,nv:4,m:M});
  wkLathe([[0,0,.8],[.038,0,.9],[.041,.004,1],[0,.01,1]],b,{nu:13,m:M.clone().multiply(wkX([-.052,.012,.004],[1.571,0,1.05]))});wkTube([[0,.055,0],[.045,.03,-.02],[.055,-.06,-.01],[.03,-.17,.0]],.0036,wkMat('#d3a04c','rib',{z:.03,s:.7}),{nu:4,nv:7,m:M,rot:1})}

// =============================== OTIS, badger, Evergreen Furniture. Sixties, gruff, then kind ===============================
FOLKB.otis=P2('badger',{build:'stout',h:1.98,girth:1.07,shW:1.04,fur:'#dbd0be',light:'#e4d9c5',iris:'#6b553f',eyeRest:'calm',full:1,browC:'#efe6d6',nk:1.05,F:{brows:{calm:'stern',open:'stern',half:'stern'},mouth:Object.assign({},WSP.badger.mouth,{tilt:9,dx:.004})},
  wear:[['p2arms',{c:'#4f474a',c2:'#2c2628'}],['pants',{c:'#7a6a52',t:'splat',c2:'#a08d69',z:.24,g:.4,hem:'turn',tc:'#8d7c62',tt:'canvas',side:0,end:.9,knee:[[1,'#5f6f7f','denim',null,null,.1,'#e8d3a0']]}],['shoes',{k:'boot',c:'#5a3b28',lace:0,sm:'#2f2622',get o(){return WHI?null:{sh:0}}}],
   ['p2under',{c:'#54525a',t:'rib',z:.17,neck:'crew',under:1,rib:'#484650',sleeves:'roll',body:1}],
   ['p2apron',{c:'#7a5233',t:'leather',g:1.25,s:.14,y0:'v-0.75',top:'v2.12',bw:.18,bt:.13,strap:'#4f3220',cross:1,tie:'back',tc:'#4f3220',tt:'leather',st:'#e3bd84',th:.016,amp:.008,flare:.055,pk:[[-.09,'v0.42',.135,.13,{}],[.1,'v0.42',.135,.13,{}],[.0,'v1.75',.15,.1,{}]]}]],
  hand:{kind:'paw',curl:.35},tail:['stub',{side:1}],
  own(c,h){if(h){if(WHI){wBone=c.J(2);p2Flat(wkX(h.pt(76,20,.02),[1.35,-.1,-.25]),.15,'#c4452f',c)}return}c.m.fur=c.p2f||c.m.fur;p2Chisels(c);WPR.pendant(c,{k:'lens',l:.29,cord:'#3a2a20'})},
  P:{w:'R',ch:[-.04,0,0],hd:[.06,.08,0],R:{at:[-.13,'v1.62',.3],f:[-1,.25,-.1],n:[.0,-.1,-1],p:[.9,-.4,.1]},L:{at:[-.1,'v1.8',.33],f:[-1,.3,-.15],n:[.0,-.1,-1],p:[.9,-.4,.1]}}});
// chisels, a folding rule in the pockets of the leather apron, shavings, and the plaster on his thumb
function p2Chisels(c){if(!WHI)return;const k=w1K(c),y=c.y(1.75);[[-.045,.0,'#b9793f'],[.0,.012,'#8a4f2c'],[.045,-.004,'#c9964a']].forEach(([x,d,q],i)=>{const M=p2At(c,p2X(c,x*k,y),y+.06*k+d,.014).multiply(wkX([0,0,0],[-.05,0,(1-i)*.06]));wkLathe([[.009,-.03,.8],[.011,0],[.0145,.03],[.013,.05],[.0155,.058],[.012,.066],[0,.068]],p2M(q,'wood',{s:.35,z:.1}),{nu:8,m:M})});const y2=c.y(.42),M=p2At(c,p2X(c,.1*k,y2),y2+.085*k,.012);for(const i of [0,1,2])wkBox([-.018+i*.012,.004*i,-.004*i],[.0085,.11,.02],p2M(i%2?'#e2b84a':'#edc95f','pin',{c2:'#5a3a22',z:.06,s:.1}),{m:M,r:[0,0,.05]});
  const f=p2M('#ecd9ac','felt',{g:.8});for(const [a,v,r,s] of [[-.5,-.3,.013,1],[-.35,-.42,.009,2],[-.8,-.1,.008,3],[.3,-.35,.01,4],[.1,-.5,.012,5]])p2Spot(p2At(c,a,'v'+v,.003),r,f,.5,s)}

// =============================== PIPPIN, hedgehog, Puddle & Crumb. Forties; bakes at half past four, sold out by noon ===============================
FOLKB.pippin=P2('hedgehog',{build:'small',qn:.515,h:1.62,step:.3,xj:[{on:'pv',at:[0,0,0],step:1}],belly:.03,girth:1.06,iris:'#6b4a30',eyeRest:'kind',
  wear:[['pants',{c:'#9aa0a2',t:'glen',c2:'#5a646e',z:.22,hem:'hem',side:0}],['shoes',{k:'clog',c:'#e6dac4',sm:'#8a5a38',sock:'#c9b896',o:{stud:0}}],
   ['coat',{c:'#e9ddc6',t:'canvas',g:.5,len:.35,close:'dbl',dw:.36,neck:'none',n:4,bl:.8,bk:'flat',br:.0122,bc:'#b98352',st:'#d9c3a0',pock:'none',cuff:'roll',sl:{end:.66},flare:.02,back:'none',vee:2.86}],
   ['p2apron',{c:'#bd7b64',t:'canvas',bib:0,y0:'v-0.6',st:'#f6dcc0',over:'#ab6b55',tie:'back',tc:'#ab6b55',flare:.055,pk:[[.03,'v0.05',.23,.12,{}]]}]],
  hand:{kind:'paw',curl:.35},hands:[{hold:1},null],tail:['nub',{}],
  own(c,h){if(h){if(WHI){const q=WSP.hedgehog.nz||[0,-.05,.03,.02],p=h.front(q[0],q[1]);wBone=c.J(2);wkBall([p[0]+q[2]*.3,p[1]+q[3]*.62,p[2]+q[2]*.42],[q[2]*.5,q[3]*.42,q[2]*.38],p2M('#fbf4e4','felt',{g:1.2,s:-.3}),{nu:9,nv:5});p2Spot(wkX([0,0,0]).multiply(wkX(h.front(.075,-.07,.004),[0,.5,0])),.018,p2M('#fbf4e4','felt',{g:1}),.4,2)}return}if(WHI)p2Box(c,26);p2Kerch(c,{c:'#f0e2c8',c2:'#bb5542',z:.13,off:.045,a:.22});p2Flour(c);if(WHI)p2Mitt(c)},
  hold:c=>p2Peel(c,-1),holdFar:1,
  P:{w:'L',ch:[-.05,.04,0],hd:[0,.06,.05],R:{at:[.375,'v1.35',.16],f:[-.35,.1,.95],n:[-.9,0,-.4],lv:'up'},L:{on:'hip',v:.9}}});
// the wooden peel he slides loaves in with; stands on the floor beside him
function p2Peel(c,s){wBone=c.J(WJ.prop[s<0?0:1]);const g=c.grip(s),gy=c.y(1.35),H=c.L.h,m=p2M('#c4965f','wood',{c2:'#a07040',z:.22,s:.05,g:1.1}),x=g[0],z=g[2]+.012,Y=y=>g[1]+y-gy;wkTube([[x,Y(.03),z],[x,Y(H*.62),z]],[.0165,.0165],m,{nu:8,nv:2,mv:1,c0:WHI?1:0,c1:0});const y0=H*.6,y1=H*1.06,Q=WHI?[0,.07,.14,.21,.3,.84,.91,.96,.99,1]:[0,.2,.86,1];wkGrid(WHI?12:6,Q.length-1,(u,v,i,j)=>{const a=u*6.2832,q=Q[j],w=q<.3?wL(.017,.125,wkSm(-.02,.3,q)):q>.82?.125*Math.sqrt(Math.max(0,1-Math.pow((q-.82)/.18,2.6))):.125;WV[0]=x+wPw(Math.sin(a),.7)*w;WV[2]=z+wPw(Math.cos(a),.7)*wL(.014,.006,q);WV[1]=Y(wL(y0,y1,q))},m,{w:1,c:null,rot:0});if(WHI){const M=wkX([x,Y(wL(y0,y1,.6)),z+.0125]),f=p2M('#dfc49c','felt',{g:1.3});p2Spot(M.clone().multiply(wkX([.012,.09,0])),.07,f,.22,1);p2Spot(M.clone().multiply(wkX([-.045,-.03,0])),.032,f,.25,2)}}
function p2Flour(c){if(!WHI)return;const f=p2M('#d8b09a','felt',{g:1.2,s:-.3}),b=p2M('#7a2f4a','felt',{g:.6});for(const [a,y,r,s] of [[.7,.3,.036,1],[.95,.12,.016,2],[-.62,-.12,.03,4]])p2Spot(p2At(c,a,'v'+y,.003),r,f,.35,s);for(const [a,y,r] of [[-.36,.3,.017],[-.45,.22,.01],[-.28,.2,.008]])p2Spot(p2At(c,a,'v'+y,.003),r,b,.2,3)}
// an oven mitt that hangs from the apron string
function p2Mitt(c){const M=p2At(c,1.22,'v0.62',.02),m=p2M('#dfc9a0','canvas',{g:1.1,s:-.2});wkTube([[0,.05,0],[0,-.02,.006],[0,-.09,.004],[0,-.13,0]],[[.036,.013],[.044,.017],[.045,.017],[.028,.011]],m,{nu:10,nv:6,m:M,c1:1,up:[0,0,1]});if(!WHI)return;wkTube([[.02,-.02,.004],[.057,-.045,.006],[.062,-.078,.004]],[[.019,.013],[.019,.013],[.013,.009]],m,{nu:7,nv:4,m:M,c1:1,up:[0,0,1]});wkCuff([[0,.056,0],[0,.03,0]],.5,[.038,.015],.026,.004,p2M('#bb5542','felt'),{nu:10,m:M,up:[0,0,1]})}

// =============================== KIP, mountain goat, bikes. Thirties, never sits still for long ===============================
FOLKB.kip=P2('goat',{build:'dog',qn:.535,qf:.15,h:2.1,fur:'#e4d6bd',light:'#f0e5d0',iris:'#8f8a5a',eyeRest:'calm',blush:0,lr:1.12,hoof:'#4a3b35',browC:'#5e4632',full:1,F:{brows:{calm:'stern'}},
  wear:[['p2shorts',{c:'#8f7d58',t:'canvas',cargo:1,end:.47,side:0,bare:{r:[.098,.095,.084,.069,.084,.063,.049].map(x=>[x,x*1.12])},sock:{c:'#efe3cb',c2:'#c98a3a',t:'breton',z:.13,top:.76}}],['shoes',{k:'plim',c:'#43474d',c2:'#cfc5b0',lace:'#e2b53c',sock:0}],
   ['p2jersey',{c:'#5a8262',t:'breton',c2:'#eee0c6',z:.62,neck:'rib',sleeves:'short',rib:'#466a4e',len:.45}],['girdle',{k:'leather',c:'#4a3526',lv:.72,farOff:1}]],
  hand:{kind:'hoof'},hands:[{hold:1},null],tail:['p2near',{of:'goat',side:1}],hat:['p2cyc',{c:'#c8683e',c2:'#f3e6d0'}],
  own(c,h){if(h)return;p2Tube(c);p2Tool(c);p2Back3(c)},
  P:{w:'L',feet:[[-.15,.13,.12],[.1,-.03,.2]],ch:[.02,.07,0],hd:[0,-.05,.03],R:{on:'strap',v:1.85,a:.42},L:{on:'hip'}}});
// his striped jersey; from afar a shell and two arms
WG.p2jersey=(c,o)=>{if(WHI){WG.jumper(c,o);return}const m=w1Mt(o.c,o.t,{c2:o.c2,z:o.z,s:-.45,g:1.05});gShell(c,c.y(o.len),c.B.neck[0]-.004,.026,m,{nv:3});for(const s of WS)p2FarArm(c,s,m,.52,.026);w1Out(c,()=>.03,.03)};
// a spare tube across the chest, tied with a strap
function p2Tube(c){const S=c.S,yN=c.B.neck[0]-.012,of=(a,y)=>w1Of(c.x.of||.03,a,y)+.022,L=[[1.75,yN-.02]].concat(w1Diag(c,.62,yN-.05,-.95,c.y(.95),6),w1Diag(c,-.95,c.y(.92),.6,yN-.06,5,1).map(q=>[q[0]-W1TP,q[1]]));wBone=c.T;const P=L.map(q=>{S.pt(q[0],q[1],of(q[0]<0?q[0]+W1TP:q[0],q[1]));return[WV[0],WV[1],WV[2]]});wkTube(P.concat([P[0]]),[.019,.019],p2M('#35333a','felt',{s:.45,g:.35}),{nu:WHI?7:15,nv:WHI?32:14,mv:5,c0:0,c1:0});if(WHI){const M=S.on(L[3][0],L[3][1],of(L[3][0],L[3][1])-.004);wkCuff([[-.02,.014,0],[.02,-.014,0]],.5,.021,.034,.005,p2M('#c8683e','canvas'),{nu:10,m:M,up:[0,0,1]});const V=S.on(L[5][0]+.05,L[5][1],of(L[5][0],L[5][1])+.012);wkTube([[0,0,0],[.012,.02,.016]],[.0055,.0045],c.m.brass,{nu:5,nv:2,m:V,c1:1})}}
// a folding multitool at the belt, chain grease on the shorts
function p2Tool(c){if(!WHI)return;const M=p2At(c,.95,'v0.62',.012);wkBox([0,0,0],[.05,.085,.022],p2M('#6b4a30','leather',{g:1}),{m:M});for(const i of [0,1,2])wkBox([-.013+i*.013,.052,.0],[.0085,.04-.006*i,.015],i===1?p2M('#c4452f','felt',{s:.5}):c.m.steel,{m:M});for(const [a,y,r,s] of [[-1.02,.24,.017,1],[-1.12,.13,.011,2],[-.93,.14,.008,3]])p2Spot(p2At(c,a,'v'+y,.0),r,p2M('#4a4238','felt',{g:.8}),.4,s)}
// three pockets on the back of the jersey with a pump and a banana
function p2Back3(c){if(!WHI)return;const k=w1K(c),y=c.y(.98),of=c.x.of,m=p2M('#466a4e','rib',{z:.13,s:-.3});wBone=c.T;for(const i of [-1,0,1])w1Pock(c,W1PI+i*.62,y,.1*k,.12*k,of,m,{round:.2});const M=c.S.on(W1PI-.62,y+.07,w1Of(of,W1PI,y)+.016);wkTube([[0,-.03,0],[.0,.09,0]],[.011,.011],c.m.steel,{nu:7,nv:2,m:M,c1:1});const N=c.S.on(W1PI+.62,y+.06,w1Of(of,W1PI,y)+.016);wkTube([[0,-.03,0],[.004,.03,.004],[.02,.08,.004],[.026,.1,.002]],[.014,.0155,.012,.004],p2M('#ecc94b','felt',{s:.2,g:.4}),{nu:7,nv:5,m:N,c1:1})}

// =============================== MONTY, moose, Rain City Cinema. Sixties, theatrical; cries at every ending ===============================
FOLKB.monty=P2('moose',{build:'broad',h:2.4,headH:.62,girth:.9,shW:.95,qn:.49,qf:.15,iris:'#a8743a',eyeRest:'half',full:1,
  wear:[['pants',{c:'#3c3635',t:'felt',hem:'hem',stripe:'#7a3a4a',sw:.2,side:0,end:.94}],['shoes',{k:'spat',sbtn:0,c:'#2a211e',c2:'#e9ddc6',get o(){return WHI?{sh:[.13,1.0]}:{sh:0,spat:0}}}],['p2shirt',{c:'#ddcfb4',sleeves:'full',neck:0,under:1,n:2,wr:.72,cuff:'shirt',cc:'#efe3cb'}],['waistcoat',{c:'#7a3346',t:'felt',lap:1,n:4,pts:1,chain:'#d9b05a',bk:'dome',back:'#5c2a38'}],
   ['p2scarf',{c:'#3f6a6a',t:'knit',bands:'#ecdfc4',len:.86,ends:'one'}]],
  hand:{kind:'hoof',k:1.24},tail:['nub',{}],
  own(c,h){if(h){if(WHI)WPR.specs(c,h,{k:'half',c:'#c9964a',r:.058,y:-.01});p2Popcorn(c,h);p2Stub(c,h);return}if(WHI)WPR.torch(c,{a:1.2,y:'v0.85',c:'#3a3a40'})},
  P:{w:'R',ch:[-.04,.06,0],hd:[-.02,-.08,.03],R:{on:'chest',a:.3,v:1.95,off:.05},L:{at:[.52,'v1.55',.3],f:[.35,.25,.9],n:[-.15,.95,.2]}}});
// the shirt with full sleeves under the waistcoat: from afar only the sleeves
WG.p2shirt=(c,o)=>{if(WHI){WG.shirt(c,o);return}const m=w1Mt(o.cc||o.c,'canvas');for(const s of WS)w1Slv(c,s,m,{end:.95,fit:'full',cuff:0,seam:0,ease:.014});w1Out(c,()=>.012,.012)};
// a paper box of popcorn caught on one tine
function p2Popcorn(c,h){wBone=c.J(2);const M=wkX([.4,.355,-.04],[.05,.35,-.3]),r=p2M('#f4e8d0','breton',{c2:'#b8443a',z:.11,g:1});wkGrid(8,WHI?2:1,(u,v)=>{const a=(u*8+.5)*.7854,q=wL(.05,.068,v),e=Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)));WV[0]=Math.sin(a)/e*q;WV[2]=Math.cos(a)/e*q*.75;WV[1]=wL(-.075,.055,v)},r,{w:1,m:M,c:[0,0,0],rot:1});const p=p2M('#f6e6b4','sherpa',{c2:'#e9c56a',z:.13,s:-.4});for(const [x,y,z,s] of WHI?[[0,.062,0,.05],[-.035,.066,.015,.032],[.036,.064,-.01,.034],[.01,.09,.01,.028]]:[[0,.062,0,.062]])wkBall([x,y,z],s,p,{nu:9,nv:6,m:M})}
function p2Stub(c,h){if(!WHI)return;const M=wkX(h.pt(-70,30,.03),[0,-1.2,.35]);wkBox([0,.03,0],[.04,.085,.004],p2M('#ecd9a8','felt',{g:.3}),{m:M});wkGrid(1,1,(u,v)=>{WV[0]=(u-.5)*.026;WV[1]=.02+v*.03;WV[2]=.0035},p2M('#c4583a','felt',{g:.3}),{m:M,c:[0,0,-.1]})}

// =============================== WREN, Jacob sheep, Drizzle Threads. Forties, calm; wears what grew on her ===============================
FOLKB.wren=P2('sheep',{build:'stout',qn:.49,qf:.15,h:1.9,girth:.98,wool:'#e9dcc5',iris:'#7f8f5a',eyeRest:'kind',belly:.01,
  wear:[['p2legs',{sock:{c:'#c9b58f',t:'cable',z:.2,top:.66}}],['shoes',{k:'clog',c:'#a06c40',sock:0,o:{stud:0}}],['p2gown',{c:'#e6d7b9',t:'canvas',g:.9,len:-.82,st:'#c4a878',flare:.075,wb:0}],['p2bodice',{c:'#e6d7b9',btn:'#8a5a3c'}],['coat',{c:'#74658f',t:'moss',g:1.1,s:-.45,len:-.1,close:'open',open:.3,neck:'shawl',lw:.075,vee:1.2,wide:.5,nc:'#6a5c86',nt:'rib',nz:.12,pock:'patch',pflap:0,cuff:'rib',back:'none',flare:.1}]],
  hand:{kind:'hoof'},tail:['p2near',{of:'wool',side:1}],
  own(c,h){if(h){p2Needles(c,h);return}const y=c.y(.42),k=w1K(c);wBone=c.C(.93);if(WHI)wkBall([0,0,0],[.058,.056,.044],p2M('#cf9c44','knit',{z:.15,s:-.4,g:1.1}),{nu:20,nv:14,m:p2At(c,-c.S.ax(.66*c.S.at(y)[0],y),y+.062*k,-.006)})},
  hold:c=>p2Knit(c),
  P:{w:'L',ch:[.03,0,0],hd:[.05,.07,.06],R:{at:[.1,'v1.35',.36],f:[-.75,.1,.65],n:[-.5,-.5,-.6]},L:{at:[.1,'v1.35',.36],f:[-.75,.1,.65],n:[-.5,-.5,-.6],lv:'up'}}});
// the front of a linen dress in an open cardigan: placket, three buttons, a small round collar (the rest is hidden)
WG.p2bodice=(c,o)=>{const S=c.S,m=w1Mt(o.c,'canvas',{g:.8,s:-.2}),yN=c.B.neck[0]-.012,y0=c.B.waist-.03,of=()=>.026;wBone=c.T;wkPanel(9,WHI?8:2,(a,b,f)=>{const y=wL(y0,yN,b);S.pt((a-.5)*2.3,y,f);WV[4]=wkAO(c,0,y)*(1-.3*wkSm(.3,.5,Math.abs(a-.5)))},.014,.012,m,{mu:4});if(!WHI)return;w1Str(c,[[-.02,y0],[-.02,yN-.03]],.04,.005,of,m,{n:5});for(let i=0;i<3;i++)w1But(c,-.02,wL(yN-.07,y0+.05,i/2),.031,'flat',.0135,w1Mt(o.btn,'felt',{g:.3,s:.4}));gCollar(c,m,{gap:.06,edge:.055,pt:.004,stand:.014,off:.024,th:.009})};
// needles through the wool on the head, stitch markers on the horns
function p2Needles(c,h){if(!WHI)return;wBone=c.J(2);const m=p2M('#d9a86a','wood',{s:.3,z:.1});for(const [a,b,q] of [[[-.17,.21,-.05],[.13,.315,-.02],'#c4583a'],[[.17,.2,-.06],[-.12,.33,-.04],'#3f7f7a']]){wkTube([a,b],[.0075,.0075],m,{nu:5,nv:2});wkBall(b,.017,p2M(q,'felt',{s:.3}),{nu:7,nv:5})}}
// a swatch on two needles and the thread down to the ball in the pocket
function p2Knit(c){wBone=c.J(WJ.prop[1]);const g=c.grip(1),y=g[1]+.02,z=g[2]+.05,w=p2M('#cf9c44','knit',{z:.17,s:-.4,g:1.1}),n=p2M('#d9a86a','wood',{s:.3,z:.1}),cx=g[0]-.1;wkGrid(WHI?6:3,WHI?6:2,(u,v)=>{const q=1-v;WV[0]=cx+(u-.5)*(.16-.02*Math.sin(v*3));WV[1]=y-.03-q*.17;WV[2]=z+.012*Math.sin(u*7+v*3)+.02*q*q},w,{c:[cx,y-.1,z-.3]});if(!WHI)return;for(const s of WS){wkTube([[cx-s*.05,y-.04,z+.004],[cx+s*.15,y+.05,z+.014]],[.0068,.0068],n,{nu:5,nv:2,c0:1});wkBall([cx+s*.155,y+.052,z+.014],.014,p2M('#c4583a','felt',{s:.3}),{nu:6,nv:4})}
  const yb=c.y(.42),B=c.S.P(-c.S.ax(.66*c.S.at(yb)[0],yb),yb+.09,c.x.out+.03),a=[cx-.07,y-.03,z],e=[g[0]-.1+B[0]-.03,g[1]+B[1]-c.y(1.35),g[2]+B[2]-.36];wkTube([a,[wL(a[0],e[0],.3)+.03,wL(a[1],e[1],.75),wL(a[2],e[2],.25)],[wL(a[0],e[0],.75)+.03,e[1]-.02,wL(a[2],e[2],.8)],e],.0044,w,{nu:4,nv:10})}
