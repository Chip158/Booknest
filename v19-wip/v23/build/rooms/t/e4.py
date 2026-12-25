p='1-light.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("ambN:.30,lamp:.50,map:1.45,who:[1.42,1.30,1.16]}}","ambN:.27,lamp:.52,map:1.6,who:[1.50,1.36,1.18]}}")
one("U.tlE.value.set(1+(W[0]-1)*na,1+(W[1]-1)*na,1+(W[2]-1)*na);R.e=e}","U.tlE.value.set(1+(W[0]-1)*na,1+(W[1]-1)*na,1+(W[2]-1)*na);R.e=e;\n   // cool darks, warm lights: the street has this after dark, the rooms did not\n   const Q=LUM.P,k=na*S.k;if(k>.01){Q.lmA.value.set(1-.15*k,1-.05*k,1+.26*k);Q.lmH.value.set(1+.05*k,1,1-.05*k);Q.lmC.value.set(.14*k,.04,.40)}}")
one(" FXM.nb=1;",r''' // the night behind the glass (all windows of all rooms show the same small picture): deep blue instead of black, the last red of the sun in the first hour, a lamp on the corner, two strings of bulbs over the street, their light on the snow
 {const f=rmWinDraw;rmWinDraw=function(now){f.apply(this,arguments);E(()=>{const na=nightAmt;if(!R.on||na<.25)return;const g=RMW.cv.getContext('2d'),W=RMW.W,H=RMW.H,po=wdX.po==null?1:wdX.po,k=cl((na-.25)/.5,0,1),bh=cl(1-(hourAt(Date.now())-SUN.set-.5)/1.6,0,1),wk=WEATHER.kind,sn=wk==='snow'||SEASON.snowy,t=now/1000;
   g.globalCompositeOperation='lighter';let q=g.createLinearGradient(0,0,0,H*.72);q.addColorStop(0,`rgba(26,44,120,${.55*k})`);q.addColorStop(.6,`rgba(62,92,196,${.62*k})`);q.addColorStop(1,`rgba(${96+90*bh|0},${112},${190-20*bh|0},${.70*k})`);g.fillStyle=q;g.fillRect(0,0,W,H*.72);
   if(sn){q=g.createLinearGradient(0,H*.62,0,H);q.addColorStop(0,`rgba(50,70,150,${.25*k})`);q.addColorStop(1,`rgba(70,96,190,${.42*k})`);g.fillStyle=q;g.fillRect(0,H*.62,W,H*.38)}
   const glow=(x,y,r,c,a)=>{const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.35,`rgba(${c},${a*.35})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)};
   if(po>.03){glow(101,118,46,'255,170,84',.62*k*po);glow(101,178,40,'255,176,96',.34*k*po);for(const [y0,sg,n,ph] of [[92,15,9,0],[106,11,8,2]])for(let i=0;i<=n;i++){const u=i/n,x=u*W,y=y0+sg*Math.sin(u*Math.PI)+(ph?-6*u:4*u),c=['255,190,96','255,120,84','255,214,130','120,200,190'][(i*3+ph)%4];glow(x,y,7.5,c,.55*k*po*(.82+.18*Math.sin(t*1.3+i*2.1+ph)))}}
   g.globalCompositeOperation='source-over';g.strokeStyle='rgba(16,18,34,.8)';g.lineWidth=.8;for(const [y0,sg,ph] of [[92,15,0],[106,11,2]]){g.beginPath();for(let i=0;i<=16;i++){const u=i/16,y=y0+sg*Math.sin(u*Math.PI)+(ph?-6*u:4*u)-1.6;i?g.lineTo(u*W,y):g.moveTo(u*W,y)}g.stroke()}
   g.fillStyle='#1A1826';g.fillRect(100,120,2,56);g.fillRect(97.5,117.5,7,2);g.fillStyle=po>.03?'#FFE9B8':'#3A3C50';g.beginPath();g.arc(101,113,3.6,0,7);g.fill();
   if(po>.03)for(const [y0,sg,n,ph] of [[92,15,9,0],[106,11,8,2]])for(let i=0;i<=n;i++){const u=i/n;g.fillStyle=['#FFE2A8','#FFB09A','#FFF0C8','#C8F0E4'][(i*3+ph)%4];g.beginPath();g.arc(u*W,y0+sg*Math.sin(u*Math.PI)+(ph?-6*u:4*u),1.5,0,7);g.fill()}
   if(wk==='snow'){g.fillStyle='rgba(236,242,255,.92)';for(const f of RMWS.sn){const y=(f[1]+t*16*f[2])%(H+6)-3,x=(f[0]+Math.sin(t*.8+f[3])*6+W)%W;g.beginPath();g.arc(x,y,f[4],0,7);g.fill()}}RMW.tex.needsUpdate=true})}}
 FXM.nb=1;''')
# his own lamps and hanging lamps get a halo
one("for(const [x,y,z,r,co,k,t,f] of L.slice(0,NH))R.H.push([x*c-z*s,y,x*s+z*c,r,new THREE.Color(co),k,t,f])};","const put=(x,y,z,r,co,k,t,f)=>{if(R.H.length<NH)R.H.push([x*c-z*s,y,x*s+z*c,r,co.isColor?co:new THREE.Color(co),k,t,f])};for(const l of ML)if(l.own)put(l.x,IN.fy+(l.y>1.5?1.62:l.y),l.z,1.05,'#FFB766',.42);for(const q of L)put(...q)};")
one("R.lamps(p);for(const d of R.D)","R.po=wdX.po==null?1:wdX.po;R.lamps(p);for(const d of R.D)")
open(p,'w',encoding='utf8').write(s)
p='2-rooms.js';s=open(p,encoding='utf8').read()
one("return{lp:[[-2,2.0,-2.7,'#FF8F42',.24,1.7,1],[1.75,2.4,-2.5,'#FFC67E',.40,.9],[-4.4,2.8,-2.6,'#FFD08A',.45,.7]]}};","const fair=[];for(let i=0;i<9;i++){const t=i/8;fair.push([-6.4+3.2*t,2.62-Math.sin(t*PI)*.10,-4.2,.15,'#FFB95E',.30,1],[.2+5.6*t,2.62-Math.sin(t*PI)*.10,-4.2,.15,'#FFB95E',.30,1])}\n  return{lp:[[-2,1.7,-2.3,'#FF8F42',.20,1.5],[1.9,2.2,-2.6,'#FFC67E',.42,.9]],ml:[[-2,1,-3.4,6.4,1.0,'#FF9444',{f:1}],[1.92,1.3,-2.9,4.0,.82,'#FFC98A',{o:1}],[-4.8,1.6,-2.4,3.6,.42,'#FFD9A0',{o:1}],[5.2,1.6,1.5,4.2,.40,'#FFC98A',{o:1}]],hl:[[-2,.85,-3.7,2.3,'#FF7A2C',.26,1,1],[1.92,1.22,-3.05,.95,'#FFB766',.36]]}};")
open(p,'w',encoding='utf8').write(s)
