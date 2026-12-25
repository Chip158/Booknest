p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("try{if(r&&r.you&&p&&q){","try{if(r&&r.you&&p&&q&&a.born===b.born){")
# ---- the furrow: trodden snow, not a moulding
a=s.index("function trail(x,z,h,r,grass){");b=s.index("\n",s.index("tcut=0;tn++;"))
s=s[:a]+"""const T_C=['#D3D9EC','#F5F7FF','#B9C4E0','#AFBBDA'].map(c=>new THREE.Color(c)),T_G=['#A3AD96','#B3A98F'].map(c=>new THREE.Color(c));let tj=.5;
function trail(x,z,h,r,grass){const R=Math.random,TX=R();if(!tcut){/* a sharp turn starts a new furrow, else it would fold like a fan */const a=Math.atan2(x-lx_,z-lz_);if(hy(x-lx_,z-lz_)<.12)return;if(Math.abs(wrap(a-la_))>.95||hy(x-lx_,z-lz_)>1.4)tcut=1;h=la_+wrap(a-la_)*.6}la_=h;lx_=x;lz_=z;const i=tn%TN_,w=Math.max(.08,r*.70)*(tcut?.35:1),y=fy(x,z)+(white(x,z)?.012:.05),c=Math.cos(h),s=Math.sin(h);tj+=(R()-tj)*.6;
 // the lips are crumbs that fell to the side: every step has its own width and height; the middle is pressed flat, with the marks of the lumps in it
 const lf=.75+R()*.75,rt=.75+R()*.75,wb=(tj-.5)*.10;[[-1.52-R()*.22,.002,0],[-1.14-(lf-1)*.12,(.014+r*.055)*lf,1],[-.80+wb,.010,2],[wb*.5,.006,3],[.80+wb,.010,2],[1.14+(rt-1)*.12,(.014+r*.055)*rt,1],[1.52+R()*.22,.002,0]].forEach(([o,up,k],j)=>{const q=(i*7+j)*3;o*=w;TP[q]=x+c*o;TP[q+1]=y+up;TP[q+2]=z-s*o;C.copy(T_C[k]);C.multiplyScalar(k>1?.955+R()*.09:.985+R()*.03);if(k===3&&grass&&TX<.20)C.lerp(T_G[TX<.1?0:1],.7);TC[q]=C.r;TC[q+1]=C.g;TC[q+2]=C.b;const sl=[-.3,-.1,.62,0,-.62,.1,.3][j]+(R()-.5)*(k===1?.5:k>1?.22:0),fw=(R()-.5)*(k===1?.4:.2),nl=hy(hy(sl,1),fw),na=tg.attributes.normal.array;na[q]=(c*sl+s*fw)/nl;na[q+1]=1/nl;na[q+2]=(-s*sl+c*fw)/nl});
 const ix=tg.index.array,p=(i+TN_-1)%TN_,b=i*36;for(let j=0;j<6;j++){const o=b+j*6;if(tcut){for(let k=0;k<6;k++)ix[o+k]=0;continue}const A=p*7+j,B=A+1,D=i*7+j,E=D+1;ix[o]=A;ix[o+1]=D;ix[o+2]=B;ix[o+3]=B;ix[o+4]=D;ix[o+5]=E}/* the piece that would join the oldest to the newest is taken out */{const o=((i+1)%TN_)*36;for(let k=0;k<36;k++)ix[o+k]=0}
 tcut=0;tn++;tg.attributes.normal.needsUpdate=tg.attributes.position.needsUpdate=tg.attributes.color.needsUpdate=tg.index.needsUpdate=true;TR.visible=true}"""+s[b:]
# ---- the lens while he pushes: it is his own walking lens, only higher and a little further back, so it swings after him and looks down the furrow; trees in the way turn to air as on every walk
a=s.index("let cl=0;const lens=on=>{");b=s.index("\n",a)
s=s[:a]+"""let cl=0,ck=0;const LP_=.40,LD_=1.5;// how much steeper, how much further
const lens=on=>{cl=on?1:0;if(EYE.fl){return}if(!on){CAM.pop('snwp');return}if(CAM.S.some(e=>e.owner==='snwp'))return;CAM.push('snwp',{prio:1,target:()=>{const b=SNW.cur||SNW.hop&&SNW.hop.b,x=b?b.x:YOU.x,z=b?b.z:YOU.z;return{x:YOU.x*.45+x*.55,y:fy(YOU.x,YOU.z)+.75,z:YOU.z*.45+z*.55}},dist:innerWidth<innerHeight?9.4:7.8,pitch:.66,yaw:null,range:[5,18],ease:4.6})};
function lensTick(dt){if(!EYE.fl||!ck&&!cl)return;if(ck&&(camS.dist===EYE.D&&CTL.p===EYE.P)){ck=0;return}/* somebody else has set the lens back */if(CAM.cur||IN.on||camS.mode!=='walk'){if(ck){const b=CAM.base;if(b){b.dist-=ck*LD_;b.pitch-=ck*LP_}CTL.p-=ck*LP_;ck=0}return}
 const q=ck;ck+=(cl-ck)*Math.min(1,dt*(cl?1.7:1.2));if(Math.abs(cl-ck)<.004)ck=cl;camS.dist+=(ck-q)*LD_;CTL.p+=(ck-q)*LP_;if(!ck){camS.dist=EYE.D;CTL.p=EYE.P}}
// trees and firs before the lens of our own pictures (while a face is made, for the print) are not drawn at all
const mine=()=>{const e=CAM.cur;return e&&/^snw/.test(e.owner)?1:0};
{const f=flPeels;flPeels=function(dt){const tt=FLX.tt,r=f.apply(this,arguments);try{if(mine()&&!IN.on){if(FLX.tt>tt){const m=SNW.ed&&SNW.ed.m||SNW.sc&&SNW.sc.m||SNW.pm,c=camera.position,x=m?m.x:YOU.x,z=m?m.z:YOU.z,dx=x-c.x,dz=z-c.z,h=hy(dx,dz)||1,fx=dx/h,fz=dz/h,W=FLX.tw,hf=Math.tan(camera.fov*Math.PI/360)*camera.aspect;for(const t of trees){if(W.length>5)break;if(t.off||W.indexOf(t)>=0)continue;const ax=t.x-c.x,az=t.z-c.z,a=ax*fx+az*fz,l=Math.abs(ax*fz-az*fx),R=(t.maple?3.6:3)*(t.s||1);if(a<h+(t.maple?1.2:R*.9)&&a>-R&&l<R*.86+Math.max(0,a)*hf){W.push(t);eyTree1(t)}}}
 for(const t of FLX.tw){const P=t.flPl;if(!P)continue;P.op=.02;if(P.on){P.k=Math.min(1,P.k+dt*2);if(P.g)P.g.visible=P.k<1;TWs.add(P)}}}for(const P of TWs)if(!P.on||!mine()){if(P.on&&P.g)P.g.visible=true;TWs.delete(P)}}catch(e){SNW.err=e.message}return r}}
const TWs=new Set();"""+s[b:]
one("function hook(on){lens(on&&!SNW.ed);","function hook(on){lens(on&&!SNW.ed&&!SNW.sc);")
# ---- the ball lies a hand's width beside his way, so he and we can see it
one("{b=SNW.cur=q;b.a=Math.atan2(q.x-x0,q.z-z0);b.s=0;","{b=SNW.cur=q;b.a=Math.atan2(q.x-x0,q.z-z0);b.sd=wrap(b.a-h)>0?1:-1;b.o=0;b.s=0;")
a=s.index(" hook(1);{/* no crown of a tree");b=s.index("ps.w=Math.min(1,ps.w+dt*6);",a)
s=s[:a]+" hook(1);"+s[b:]
one("if(b.nw&&mv>.001){/* just scooped up: it goes wherever he goes */b.nw=0;b.a=h;b.x=YOU.x+Math.sin(h)*(b.r+.4);b.z=YOU.z+Math.cos(h)*(b.r+.4);tcut=1}","{const o=(b.sd||(b.sd=1))*(.66-.46*clamp((b.r-.15)/.5,0,1));b.o=(b.o||0)+(o-(b.o||0))*Math.min(1,dt*4)}if(b.nw&&mv>.001){/* just scooped up: it goes wherever he goes */b.nw=0;b.a=h;b.x=YOU.x+Math.sin(h+b.o)*(b.r+.4);b.z=YOU.z+Math.cos(h+b.o)*(b.r+.4);tcut=1}")
one("na=b.a+w,R0=b.r+.40,x=b.x-Math.sin(na)*R0,z=b.z-Math.cos(na)*R0;","na=b.a+w,R0=b.r+.40,x=b.x-Math.sin(na+b.o)*R0,z=b.z-Math.cos(na+b.o)*R0;")
one("YOU.yaw+=wrap(b.a-YOU.yaw)*Math.min(1,dt*12);","YOU.yaw+=wrap(b.a+b.o*.4-YOU.yaw)*Math.min(1,dt*12);")
one("let bx=YOU.x+Math.sin(b.a)*R,bz=YOU.z+Math.cos(b.a)*R;","let bx=YOU.x+Math.sin(b.a+b.o)*R,bz=YOU.z+Math.cos(b.a+b.o)*R;")
one("bx=x0+Math.sin(b.a)*R;bz=z0+Math.cos(b.a)*R;if(!free","bx=x0+Math.sin(b.a+b.o)*R;bz=z0+Math.cos(b.a+b.o)*R;if(!free")
one("YOU.yaw+=wrap(b.a-YOU.yaw)*Math.min(1,dt*10);visitor.rotation.y=YOU.yaw}","YOU.yaw+=wrap(b.a+b.o*.4-YOU.yaw)*Math.min(1,dt*10);visitor.rotation.y=YOU.yaw}")
open(p,'w',encoding='utf8').write(s)
