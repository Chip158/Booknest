// ==== V23 CARD LOOK ====
// October and November stay as he knows and likes them (LKX.fall=0): no grass, no moving light, no new clouds, only the street trees. Set before the start with ?fall=1 to see the other one
{const LK=window.LKX={err:null,on:1,g:1,sun:1,fall:LKFALL,frost:null,down:[],dn:0,gk:1,leaf:0},SK=SEASON_KEY,OLD=SK==='fall'&&!LKFALL,T3=THREE,U=LKU,E=(w,e)=>{LK.err=LK.err||w+':'+(e&&e.message||e)};
// ---- C the sun's picture: soft clouds in red, round spots of light in green (both without a seam), and the map of the round crowns
// (painted by hand into plain numbers, a few milliseconds at a time: a canvas took fifty in one piece)
LK.pic=function*(){const N=256,r=seeded(9731),lay=function*(n,a,b,k0,k1,sx){const o=new Float32Array(N*N);for(let i=0;i<n;i++){const x=r()*N,y=r()*N,R=a+r()*(b-a),v=k0+r()*(k1-k0),h=sx?.55+r()*.45:1,an=r()*3.14,ca=Math.cos(an),sa=Math.sin(an),c=Math.ceil(R);for(let dy=-c;dy<=c;dy++)for(let dx=-c;dx<=c;dx++){const u=dx*ca+dy*sa,w=(dy*ca-dx*sa)/h,q=Math.sqrt(u*u+w*w)/R;if(q>=1)continue;o[((Math.floor(y)+dy+N*4)%N)*N+(Math.floor(x)+dx+N*4)%N]+=v*(sx?q<.62?1-.1*q/.62:.9*(1-q)/.38:q<.5?1-q:1-q)}if(i%(sx?60:4)===0)yield}return o},A=yield*lay(46,26,70,.10,.30,0),B=yield*lay(230,4,11,.25,.85,1),D=new Uint8Array(N*N*4);let a0=9,a1=0;for(let i=0;i<N*N;i++){const q=A[i]=Math.min(1,A[i]);if(q<a0)a0=q;if(q>a1)a1=q}for(let i=0;i<N*N;i++){D[i*4]=(A[i]-a0)/(a1-a0)*255;D[i*4+1]=Math.min(1,B[i])*255;D[i*4+3]=255}yield;
 const t=new T3.DataTexture(D,N,N,T3.RGBAFormat);t.wrapS=t.wrapT=T3.RepeatWrapping;t.minFilter=T3.LinearMipmapLinearFilter;t.magFilter=T3.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;U.lkN.value=t;U.lkO2.value.set(.34,.16,0,0);
 if(!SEASON.bare){const M=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const o=U.lkO.value;for(const q of trees){if(!q.maple)continue;const x=(q.x-o.x)*o.z*w,y=(q.z-o.y)*o.w*h,R=3.5*q.s;g.save();g.translate(x,y);g.scale(o.z*w,o.w*h);const k=g.createRadialGradient(0,0,0,0,0,R);k.addColorStop(0,'#fff');k.addColorStop(.72,'#eee');k.addColorStop(1,'#000');g.globalCompositeOperation='lighten';g.fillStyle=k;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore()}});M.flipY=false;M.generateMipmaps=false;M.minFilter=T3.LinearFilter;M.needsUpdate=true;U.lkC.value=M;LK.map=1}};
// what may come a second after the town stands does not hold it up: these run when everything is built, two or three milliseconds a picture
LK.q=[];{let job=null;V21.tick.push(dt=>{if(!LM.built||!job&&!LK.q.length)return;const t0=performance.now(),mx=clamp(dt*60,1.5,8);try{do{if(!job)job=LK.q.shift()();if(job.next().done){job=null;if(!LK.q.length)break}}while(performance.now()-t0<mx)}catch(e){job=null;E('later',e)}LK.qx=Math.max(LK.qx||0,performance.now()-t0)})}
if(!OLD)LK.q.push(function*(){yield*LK.pic();LK.pms=1});
const Kc=s=>new T3.Color(s),sh=Kc('#AEB6F0'),warm=Kc(SK==='summer'?'#FFF3D2':'#FFEFD0'),day=SK==='winter'?0:1;
STYLE.skyHooks.push(()=>{try{const p=sun.position,o=WEATHER.over,ro=IN.on||RSV.on,d=(1-nightAmt)*(ro?0:1)*(1-clamp((o-.45)/.25,0,1)),lo=Math.max(LUM.gold||0,LUM.morn||0);U.lkS.value.set(0,0,0,0);if(!LK.sun||!LK.pms||d<.02)return;
 // the green half of the year: the sun stands lower at noon than it did, so every tree, post and roof lays a shape on the ground all day; more sun, bluer shade
 if(day){const k=d*(1-lo);p.y=lerp(p.y,Math.min(p.y,62),k);sun.intensity*=1+.34*k;sun.color.lerp(warm,.5*k);hemi.intensity*=1-.16*k;hemi.color.lerp(sh,.34*k)}
 const y=Math.max(8,p.y);U.lkS.value.set((p.x-sun.target.position.x)/y,(p.z-sun.target.position.z)/y,.50*d*(1-.35*lo),LK.map?d*.96:0);U.lkT.value.set(-T*.0042,-T*.0016,Math.sin(T*.55)*.012+Math.sin(T*.23)*.014,T)}catch(e){LK.err=LK.err||'sun:'+e.message}});
//@TREE@
//@WINTER@
//@GRASS@
//@SHORE@
// the leaning trees at the lookout stand in no list of trees: when the lens comes into a crown, or a crown comes between it and him, the whole tree turns to air like the others: crown, trunk and the steps on it (a bare trunk with stumps stood there)
LK.q.push(function*(){for(const [x,y,z,s,bx,by,bz] of LM.mad||[]){const want=(X,Y,Z)=>{const c=camera.position;if(Math.abs(c.y-y)>5*s)return false;const dx=X-c.x,dz=Z-c.z,k=clamp(((x-c.x)*dx+(z-c.z)*dz)/(dx*dx+dz*dz||1),0,1);const l=Math.hypot(x-c.x-dx*k,z-c.z-dz*k);/* close to the lens it is a black lump in the corner of the picture, also beside him */return l<2.4*s||l<4*s&&k>.05&&k<.9&&Math.hypot(x-c.x,z-c.z)<10};flPeel({id:'lens:mad',x,z,hw:2.9*s,hd:2.9*s,y0:y-1.1*s,y1:y+2.6*s,op:.1,want});flPeel({id:'lens:mad',x:(x+bx)/2,z:(z+bz)/2,hw:Math.abs(x-bx)/2+1.5*s,hd:Math.abs(z-bz)/2+1.5*s,red:by+.1,y0:by-1.5,y1:y-1.1*s,op:.1,want});yield}});
//@FINE@
//@DOWN@
}
// ==== V23 CARD LOOK END ====