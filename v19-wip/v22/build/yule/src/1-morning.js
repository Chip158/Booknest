// ---- YULE 1: Christmas in his cabin. A fir from Dec 20 to Jan 6, two stockings, a wreath; on Christmas morning a fire, presents, and Mocha at the door with something long and thin.
// Law 1: nothing in here writes to Mocha. He gets one more offer in his own list (holCands), the visit itself is the old one (vyAct, VY); we only answer what he sees and says.
{const f=WX.forDate;WX.forDate=d=>ylWx(f(d))}{const f=WX.line;WX.line=function(t=Date.now()){ylWx(wxDay(dkey(t)));return f.apply(this,arguments)}}
// S.xm = {y: the winter it is about (the year of its December), o: bits, u: he owns the big red umbrella}. Small, optional, mended on load, joined when two phones meet
const YLB={u:1,sq:2,fl:4,here:8,door:16,fire:32,woke:64,asked:128,mug:256,alone:512,down:1024,late:2048};
function xmFix(s){s=s||S;if(!s||typeof s!=='object')return s;const q=s.xm&&typeof s.xm==='object'&&!Array.isArray(s.xm)?s.xm:{},I=(v,b)=>{v=Math.floor(+v);return v>0&&isFinite(v)?Math.min(b,v):0};s.xm={y:I(q.y,9999),o:I(q.o,65535),u:q.u?1:0};return s}
xmFix(S);const XM=()=>S.xm&&typeof S.xm.o==='number'?S.xm:xmFix(S).xm;
{const u=svUnion;svUnion=function(a,b){const r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&b.xm){xmFix(a);const x=a.xm,y=xmFix({xm:b.xm}).xm,k=(x.o|y.o)&(YLB.fire|YLB.mug);if(y.y>x.y){x.y=y.y;x.o=y.o}else if(y.y===x.y)x.o|=y.o;x.o|=k;x.u=x.u||y.u?1:0}}catch(e){}return r}}
const YLX={g:null,m:{},s:null,li:0,err:0,tick1:0,wake:0,tree:null,lsp:null,ms:0};
const ylErr=e=>{if(YLX.err++<6)console.error('YULE',e)};
const ylHas=b=>!!(XM().o&b),ylSet=b=>{XM().o|=b;try{save()}catch(e){}};
const ylMD=t=>{const d=new Date(t);return(d.getMonth()+1)*100+d.getDate()},ylYear=t=>{const d=new Date(t);return d.getMonth()===0?d.getFullYear()-1:d.getFullYear()};
const ylOn=(t=Date.now())=>{const m=ylMD(t);return m>=1220||m<=106};// the fir stands in his cabin
// the morning on which presents lie there: Christmas, or the second morning of a game that began later than that
function ylMorn(t=Date.now()){const y=ylYear(t),b=new Date(+S.born||0),x=+new Date(y,11,25,5),n=+new Date(b.getFullYear(),b.getMonth(),b.getDate()+1,5);return Math.max(x,n)}
const ylAfter=(t=Date.now())=>ylOn(t)&&t>=ylMorn(t);
function ylYearTick(t){if(!ylOn(t))return;const x=XM(),y=ylYear(t);if(x.y!==y){x.y=y;x.o&=YLB.fire|YLB.mug;save()}}
// what still waits. The long one is Mocha's: it is there once he has brought it, or from one o'clock on (then he put it there while nobody looked)
function ylLeft(t=Date.now()){if(!ylAfter(t))return[];const L=[];if(!XM().u&&ylHas(YLB.here))L.push('u');if(!ylHas(YLB.sq))L.push('sq');if(!ylHas(YLB.fl))L.push('fl');if(!ylHas(YLB.mug))L.push('mug');return L}
const ylBrings=(t=Date.now())=>{if(!ylAfter(t)||XM().u||ylHas(YLB.here))return false;const d=t-ylMorn(t);return d>=2.5*36e5&&d<8*36e5};
const ylMe=()=>(S.you&&S.you.name)||'you';
const ylL=(lx,lz)=>toWorld(byId.cabin,lx,lz);
// ---------- the shapes (his cabin's own frame: door at +z, hearth at the back) ----------
// a town shape (the fir skirts) as part of a small thing
function ylGeo(g,c,x,y,z,sx,sy,sz,ry,o){const p=g.attributes.position,n=g.attributes.normal,q=g.attributes.color,P=[],N=[],C=[],k=K.col(c),cs=Math.cos(ry||0),sn=Math.sin(ry||0);for(let i=0;i<p.count;i++){const X=p.getX(i)*sx,Y=p.getY(i)*sy,Z=p.getZ(i)*sz,a=n.getX(i)/sx,b=n.getY(i)/sy,d=n.getZ(i)/sz,l=Math.hypot(a,b,d)||1,m=q?q.getX(i):1;P.push(x+X*cs+Z*sn,y+Y,z-X*sn+Z*cs);N.push((a*cs+d*sn)/l,b/l,(d*cs-a*sn)/l);C.push(k[0]*m,k[1]*m,k[2]*m)}K.put('vc',P,N,C,null,Array.from(g.index.array),null)}
const YLC={red:'#c4473a',cream:'#F4E6CC',gold:'#D9A84A',green:'#3E6B4C',bulb:['#FFD9A0','#FFC46E','#FF9A78','#FFE6B8','#9FD8C0']};
const ylBow=(x,y,z,s,c,ry=0,rz=0)=>K.sub(x,y,z,ry,0,rz,()=>{for(const e of [-1,1]){K.sph(c,e*s*.52,s*.1,0,s*.42,{sx:1,sy:.62,n:7,m:4});K.tube(c,[[e*s*.1,0,.01],[e*s*.34,-s*.45,.03],[e*s*.3,-s*.9,0]],s*.1,4)}K.sph(c,0,s*.06,0,s*.2,{n:7,m:4})});
// the fir: eight skirts of the town's own tree, darker below, a string of real lamps (they are always on), wooden stars and balls, popcorn on a thread, a star
function ylTree(){K.job='homes';return K.part(()=>{const R=seeded(2412),fg=firTierG(9),T=[];K.cyl('#5A3A26',0,.2,0,.085,.4,{n:7});K.cyl('#7A4E33',0,.09,0,.24,.2,{n:9,r2:.20});K.cyl('#C9A06A',0,.145,0,.245,.03,{n:9});
 const RS=[1.12,1.02,.88,.74,.60,.45,.30],H0=.26;for(let k=0;k<7;k++){const r=RS[k],y=H0+k*.275,h=.62-k*.025;T.push([r,y,h]);ylGeo(fg,['#2F5A41','#33624A','#386A4C','#3D7050','#437656','#4A7D5C','#528564'][k],0,y,0,r,h,r,k*1.27)}
 const top=T[6][1]+T[6][2],rad=y=>{let m=0;for(const [r,y0,h] of T){const u=(y-y0)/h;if(u>=-.06&&u<=1)m=Math.max(m,r*(u<.33?1-.6*Math.max(0,u):.8*(1-(u-.33)/.67)))}return m};
 // lamps on a thread, five times round
 const W=[];for(let i=0;i<=120;i++){const u=i/120,y=.36+u*(top-.62),a=u*6.283*5.2+.6,r=rad(y)*.93+.03;W.push([Math.cos(a)*r,y-.02*Math.sin(i*1.9),Math.sin(a)*r])}for(let i=0;i<120;i+=2)K.tube('#26382E',[W[i],W[i+1],W[i+2]],.008,3);
 for(let i=1;i<120;i+=2){const p=W[i],c=YLC.bulb[(i>>1)%5];K.glow('on',1.05,()=>K.sph(c,p[0]*1.03,p[1]-.03,p[2]*1.03,.034,{sy:1.25,n:6,m:4}))}
 const B=[YLC.red,YLC.gold,'#F2EADA','#5F86A6','#B4583E'];for(let i=0;i<30;i++){const y=.42+(i/30)*(top-.95),a=i*2.399+.4,r=rad(y)*.98+.02,x=Math.cos(a)*r,z=Math.sin(a)*r,c=B[i%5];if(i%7===3){K.sub(x,y-.1,z,Math.PI/2-a,0,.2,()=>K.plate(YLC.gold,0,0,0,Array.from({length:10},(_,j)=>{const b=Math.PI/2+j*Math.PI/5,q=j%2?.036:.085;return[Math.cos(b)*q,Math.sin(b)*q]}),.03,{}))}else if(i%7===5){/* a very small ghost, somebody made it from a napkin */K.sph('#FFFFFF',x,y-.09,z,.055,{n:7,m:4,sy:1.15});K.cyl('#FFFFFF',x,y-.14,z,.055,.08,{r2:.05,n:7});for(const e of [-1,1])K.sph('#2A2630',x+Math.cos(a)*.05-Math.sin(a)*e*.022,y-.085,z+Math.sin(a)*.05+Math.cos(a)*e*.022,.0095,{n:5,m:3})}else{K.sph(c,x,y-.1,z,.066+.012*(i%3),{n:8,m:5});K.cyl(YLC.gold,x,y-.025,z,.016,.03,{n:5})}}
 K.glow('on',1.15,()=>{const P=Array.from({length:10},(_,j)=>{const b=Math.PI/2+j*Math.PI/5,q=j%2?.085:.205;return[Math.cos(b)*q,Math.sin(b)*q]});K.plate('#FFDF8E',0,top+.12,0,P,.07,{});K.plate('#FFEDB8',0,top+.12,0,P.map(q=>[q[0]*.62,q[1]*.62]),.10,{})});
 YLX.top=top;
 // a quilt around the foot
 {const n=20,P=[],N=[],C=[],I=[],q=[K.col('#A8433A'),K.col('#E8D9BC')];for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283,o=P.length/3,c=q[i%2];for(const [r,y] of [[.22,.05],[.74+.035*Math.sin(i*2.4),.018]])for(const t of [a,b]){P.push(Math.cos(t)*r,y,Math.sin(t)*r);N.push(0,1,0);C.push(...c)}I.push(o,o+1,o+2,o+1,o+3,o+2)}K.put('vc',P,N,C,null,I,null)}
 },true)}
// stockings: his, and a white one with two eyes
function ylStock(){return K.part(()=>{const S1=(x,z,c,cuff,gh)=>K.sub(x,1.86,z,0,0,gh?-.05:.06,()=>{K.cyl('#8A6A48',0,.05,0,.012,.1,{n:4});K.box(cuff,0,-.04,0,.23,.11,.12,{e:.03,j:0});K.box(c,0,-.23,0,.2,.32,.1,{e:.04,j:0});K.box(c,.075,-.4,0,.33,.15,.1,{e:.05,j:0});K.box(gh?'#C7D3DA':YLC.gold,.2,-.4,0,.085,.13,.105,{e:.035,j:0});if(gh){for(const e of [-1,1])K.sph('#2A2630',e*.042-.005,-.16,.054,.018,{n:6,m:4});for(const e of [-1,1])K.sph('#F2A9B4',e*.075-.005,-.2,.05,.014,{n:5,m:3})}else{K.box(cuff,0,-.2,.045,.2,.03,.02,{e:.005,j:0});K.box(cuff,0,-.28,.045,.2,.03,.02,{e:.005,j:0})}});
 S1(-3.02,-3.8,YLC.red,'#F6EEDF',0);S1(-1.02,-3.8,'#F4F6F8','#A9BECB',1);
 // fir and small lamps along the mantel, a bow in the middle
 const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([-3.55+u*3.1,2.07+.045*Math.sin(i*1.9),-3.93+.03*Math.sin(i*2.7)])}const R=seeded(77);for(let i=0;i<16;i++){const a=P[i],b=P[i+1];for(let j=0;j<5;j++){const t=(j+R())/5,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t,an=R()*6.28,l=.09+R()*.05;K.tube(['#2F5A41','#3A6B4B','#467A58'][(i+j)%3],[[x,y,z],[x+Math.cos(an)*.03+(R()-.5)*.1,y+Math.sin(an)*l*.7,z+Math.abs(Math.cos(an))*l*.8+.02]],.026,3)}if(i%2)K.glow('on',1.05,()=>K.sph(YLC.bulb[i%5],P[i][0],P[i][1]+.03,P[i][2]+.11,.032,{n:6,m:4,sy:1.2}));else if(i%4===2)K.sph(YLC.red,P[i][0],P[i][1],P[i][2]+.1,.04,{n:6,m:4})}
 ylBow(-2,2.05,-3.8,.2,YLC.red);
 // a string of small lamps under the roof, on the back wall and round the corner
 const Q=[];for(let i=0;i<=44;i++){const x=-6.3+i*.29;Q.push([x,3.98-.17*Math.abs(Math.sin(i*Math.PI/5.5)),-4.34])}for(let i=0;i<44;i++){if(Math.abs((Q[i][0]+Q[i+1][0])/2+2)<1.2)continue;K.tube('#3A2A20',[Q[i],Q[i+1]],.009,3);if(i%2)K.glow('on',1.1,()=>K.sph(YLC.bulb[(i>>1)%5],Q[i][0],Q[i][1]-.045,Q[i][2]+.02,.036,{n:6,m:4,sy:1.25}))}},false)}
const ylWreath=()=>K.part(()=>{const R=seeded(9);for(let i=0;i<34;i++){const a=i/34*6.283,r=.3+R()*.03,x=Math.cos(a)*r,y=Math.sin(a)*r,b=a+1.4+(R()-.5)*.7;for(const q of [b,b+3.4]){K.tube(['#2F5A41','#3A6B4B','#467A58'][i%3],[[x,y,0],[x+Math.cos(q)*.11,y+Math.sin(q)*.11,.05+R()*.05]],.03,3)}if(i%5===2)K.sph(YLC.red,x,y,.09,.035,{n:6,m:4});if(i%5===0)K.glow('on',.9,()=>K.sph(YLC.bulb[i%4],x*.98,y*.98,.1,.026,{n:5,m:4}))}ylBow(0,-.3,.09,.2,YLC.red)},false);
// the umbrella, closed: it leans by the door from then on
const ylBrolly=()=>K.part(()=>{K.lathe('#8A5A36',0,0,0,[[0,0],[.018,.0],[.02,.02],[.02,1.18]],6);K.tube('#8A5A36',[[0,1.16,0],[0,1.27,0],[.045,1.34,0],[.11,1.32,0],[.135,1.25,0]],.024,6);K.lathe(YLC.red,0,0,0,[[.018,.07],[.055,.3],[.085,.6],[.1,.86],[.03,.94]],9);for(let i=0;i<4;i++){const a=i*1.57+.4;K.tube('#A83A30',[[Math.cos(a)*.03,.1,Math.sin(a)*.03],[Math.cos(a+.5)*.088,.55,Math.sin(a+.5)*.088],[Math.cos(a+.9)*.1,.86,Math.sin(a+.9)*.1]],.012,3)}K.cyl(YLC.cream,0,.62,0,.093,.035,{n:9})},true);
// things that move or come and go stay out of the town's packer
const ylLoose=o=>{o.traverse(m=>{if(m.isMesh)m.onBeforeRender=()=>{}});return o};
// ---------- the four presents: body, lid, ribbon (three pieces, so they can come apart) ----------
const YLG={
 u:{w:1.62,h:.27,d:.27,c:YLC.red,lid:.09,rib:YLC.cream,at:[.32,1.18,-.32],
  deco(w,h,d){for(let i=0;i<9;i++)for(const s of [1])K.sph('#F6EAD4',-w*.43+i*w*.108,h*.36+(i%2?.045:-.03),d/2,.017,{n:5,m:3})}},
 sq:{w:.66,h:.52,d:.6,c:'#B98E5E',lid:.15,rib:'#E9DDC2',str:1,at:[1.02,.62,.35],
  deco(w,h,d){/* brown paper and far too many stamps */for(const [x,y,c,r] of [[-.2,.33,'#5F86A6',.1],[-.09,.35,'#C9574A',-.08],[-.2,.19,'#6C8F62',-.12],[.2,.12,'#D9A84A',.2]]){K.box('#F6EEDD',x,y,d/2+.004,.092,.112,.008,{rz:r,e:0,j:0});K.box(c,x,y,d/2+.010,.068,.086,.006,{rz:r,e:0,j:0})}}},
 fl:{w:.86,h:.66,d:.12,c:'#2F6F62',lid:.05,rib:'#F1D9A2',flat:1,at:[-.62,1.02,.25],
  deco(w,h,d){for(let i=0;i<12;i++)K.sph('#CFE3D6',-w*.4+(i%4)*w*.27,-h*.32+Math.floor(i/4)*h*.32+(i%2)*.04,d/2,.013,{n:5,m:3})}},
 mug:{w:.36,h:.34,d:.36,c:'#F3EDE2',lid:.1,rib:YLC.red,at:[1.42,1.12,-.2],
  deco(w,h,d){for(const [x,y] of [[-.1,.1],[.1,.17],[.0,.04]]){K.sph('#9FB4C4',x,y,d/2,.024,{n:6,m:4});K.cyl('#9FB4C4',x,y-.022,d/2,.024,.035,{n:6})}}}};
function ylGift(id){const G=YLG[id],o=new THREE.Group(),{w,h,d,c,lid}=G,add=(n,f)=>{const g=ylLoose(K.part(f,false));g.name='yl:'+n;o.add(g);return g};K.job='homes';
 if(G.flat){// a flat one stands on its edge, the "lid" is the paper on the front
  o.userData.b=add('body',()=>{K.box(K.dim(c,.8),0,h/2,-d*.2,w,h,d*.6,{e:.015,j:0})});o.userData.l=add('lid',()=>{K.box(c,0,h/2,d*.2,w+.015,h+.015,d*.5,{e:.02,j:0});K.sub(0,h/2,d*.2-d*.25,0,0,0,()=>G.deco(w,h,d))});
  o.userData.r=add('rib',()=>{K.box(G.rib,0,h/2,d*.1,.07,h+.03,d+.03,{e:.004,j:0});K.box(G.rib,0,h/2,d*.1,w+.03,.07,d+.032,{e:.004,j:0});ylBow(0,h/2+.02,d*.62,.17,G.rib)});return o}
 o.userData.b=add('body',()=>{const H=h-lid;K.box(c,0,H/2,0,w,H,d,{e:.012,j:0,no:'u'});K.box(K.dim(c,.35),0,H-.02,0,w-.03,.01,d-.03,{e:0,j:0});G.deco(w,h*.92,d)});
 o.userData.l=add('lid',()=>{K.box(K.dim(c,1.06),0,h-lid/2+.004,0,w+.03,lid,d+.03,{e:.016,j:0})});
 o.userData.r=add('rib',()=>{const t=G.str?.022:.075,q=G.str?1:0;const H=h+.012;K.box(G.rib,0,H/2,0,t,H+.01,d+.045,{e:.004,j:0});if(id!=='u'){K.box(G.rib,0,H/2,0,w+.045,H+.012,t,{e:.004,j:0})}else for(const e of [-1,1])K.box(G.rib,e*w*.33,H/2,0,t*.8,H+.01,d+.045,{e:.004,j:0});
  if(q){/* Wendell did the bow */ylBow(-.04,h+.03,.02,.3,'#C9574A',.35,.22);ylBow(.06,h+.09,0,.2,'#C9574A',-.5,-.35)}else ylBow(0,h+.02,0,id==='u'?.2:.17,G.rib)});return o}
// what is in them
function ylThing(id,data){K.job='homes';const o=new THREE.Group();
 if(id==='u'){const m=new THREE.Mesh(WKIT.wkUmb(YLC.red),CHIBI_MAT);m.castShadow=false;m.scale.set(.18,1.5,.18);m.position.y=1.05;o.add(m);o.userData.um=m}
 else if(id==='sq'&&data){const g=catMerge([{code:data.code,v:0,x:0,y:0,z:0,ry:0,s:1}]);const b=new THREE.Box3().setFromObject(g),z=b.getSize(new THREE.Vector3()),k=Math.min(1,.95/Math.max(z.x,z.y,z.z));g.scale.setScalar(k);const c=b.getCenter(new THREE.Vector3());g.position.set(-c.x*k,-b.min.y*k,-c.z*k);o.add(g);o.userData.cat=g}
 else if(id==='fl'&&data){const g=framedPainting(data,.62);g.position.y=.46;o.add(g)}
 else if(id==='mug')o.add(ylMug(1));return o}
const ylMug=s=>{const g=K.part(()=>{K.lathe('#F7F3EA',0,0,0,[[0,.0],[.115,0],[.125,.02],[.125,.23],[.118,.25],[.108,.235],[.105,.05],[0,.045]],14);K.tube('#F7F3EA',[[.12,.19,0],[.19,.2,0],[.215,.13,0],[.19,.06,0],[.12,.06,0]],.022,6);K.lathe('#6B4630',0,.2,0,[[0,0],[.107,0]],12);for(const e of [-1,1]){K.sph('#2A2630',e*.04,.145,.12,.016,{n:6,m:4,sy:1.3});K.sph('#F2A9B4',e*.075,.11,.106,.015,{n:5,m:3})}K.tube('#2A2630',[[-.018,.112,.125],[0,.103,.127],[.018,.112,.125]],.006,3)},false);g.scale.setScalar(s);return g};
