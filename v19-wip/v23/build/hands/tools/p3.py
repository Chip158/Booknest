p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
# ---- the second ball is up: one picture for all of them. He steps to the right, Mocha comes from behind the snow person with the head, his face to us
one("if(m.b.length===2)m.wt=T+.4;if(m.b.length===3)m.go=1.1}","if(m.b.length>1&&h.by==='you')scene(m);if(m.b.length===2)m.wt=T+.25;if(m.b.length===3)m.go=1.1}\n"
"""// ---------- the picture of the three of them. It ends by itself, or as soon as he pushes the stick ----------
function scene(m){if(SNW.ed||SNW.sc||IN.on)return;const D=innerHeight>innerWidth?8.4:6.4,a=faceYaw(m,null,D);m.ry=wrap(a);build(m,1);m.sq=.9;hook(0);SNW.sc={m,a,t:0,q:0};CAM.push('snwm',{prio:1,target:()=>({x:m.x,y:fy(m.x,m.z)+.55+m.H*.22,z:m.z}),dist:D,pitch:.20,yaw:a,range:[3,14],ease:2.5,lock:true});aside(m,a)}
const endSc=()=>{if(!SNW.sc)return;SNW.sc=null;CAM.pop('snwm')};
// he walks the two steps to his place at the right edge himself
function aside(m,a){const c=Math.cos(a),n=Math.sin(a),L=[];for(const [u,f] of [[1.12,-.55],[1.15,.1],[1.05,-1.1],[1.3,.7],[-1.12,-.55],[-1.15,.1]]){const R=m.R+.1,x=m.x+c*(R*Math.sign(u)+u*.62)+n*f,z=m.z-n*(R*Math.sign(u)+u*.62)+c*f;if(free(x,z,.3)&&hy(x-m.x,z-m.z)>m.R+.24){SNW.st={x,z,m,a,t:0,u:Math.sign(u)};SNW.yr=Math.sign(u);return}}SNW.yr=0}
// returns true while he is on his way (round the snow person, never through him)
function stepTick(dt,t){const q=SNW.st;q.t+=dt;const m=q.m,dx=q.x-YOU.x,dz=q.z-YOU.z,l=hy(dx,dz);if(l<.06||q.t>3.4){if(l>.6){YOU.x=q.x;YOU.z=q.z}SNW.st=null;return false}const s=Math.min(l,dt*2.9);let nx=YOU.x+dx/l*s,nz=YOU.z+dz/l*s;const R=m.R+.3,ex=nx-m.x,ez=nz-m.z,e=hy(ex,ez)||.01;if(e<R){nx=m.x+ex/e*R;nz=m.z+ez/e*R;const cr=ex*dz-ez*dx>0?-1:1;nx+=ez/e*s*cr*-.8;nz+=-ex/e*s*cr*-.8}YOU.yaw+=wrap(Math.atan2(nx-YOU.x,nz-YOU.z)-YOU.yaw)*Math.min(1,dt*9);YOU.x=nx;YOU.z=nz;return true}""")
# Mocha: where the snow is good, behind him as seen by the lens, a little to the left
a=s.index("/* a place four steps off where the snow is good */");b=s.index("if(!b){SNW.mo=null;m.wt=T+9;return}o.p=b}}",a)
s=s[:a]+"""/* behind the snow person as the lens sees it, a little to the left: then he comes with his face to us */let b=null;const la=SNW.sc?SNW.sc.a:Math.atan2(camera.position.x-m.x,camera.position.z-m.z);for(const r of [3.7,3.1,4.4]){for(const k of [.82,1.05,.62,1.3,.45,-.82,-1.05,-.62,-1.3,1.6,-1.6]){const a=la+Math.PI+k,x=m.x+Math.sin(a)*r,z=m.z+Math.cos(a)*r;let f=free(x,z,.3)?1:0;for(let i=1;i<4&&f;i++)if(COL.hit(m.x+(x-m.x)*i/4,m.z+(z-m.z)*i/4,.3))f=0;if(f&&hy(x-YOU.x,z-YOU.z)>1.2){b=[x,z];break}}if(b)break}"""+s[b:]
one("if(go(o.p[0],o.p[1],6)<.2||o.t>2.6)","if(go(o.p[0],o.p[1],Math.max(6,o.d0*.55))<.2||o.t>2.6)")
one("SNW.mo={m,ph:'see',t:0,T0:T,bx:G.x,","SNW.mo={m,ph:'see',t:0,T0:T,d0:hy(G.x-m.x,G.z-m.z),bx:G.x,")
one("else if(o.ph==='put'){look=[m.x,m.z];","else if(o.ph==='put'){look=o.t<.75?[m.x,m.z]:[camera.position.x,camera.position.z];")
one("look=[m.x+Math.sin(m.ry)*2.6,m.z+Math.cos(m.ry)*2.6];if(!SNW.ed){o.w=(o.w||0)+dt;if(o.w>5){o.ph='back';o.t=0}}}","""{/* he watches the thumb */const e=SNW.ed;let u=0,f=2.4;if(e){const k=e.pt!=null||T-(e.lt||-9)<1.6;u=k?clamp((e.x/innerWidth-.5)*2.2,-1.1,1.1)+.35:.5;f=k?1.0:2.4;o.dn=(o.dn||0)+((k?clamp(e.y/innerHeight-.5,-.4,.4):0)-(o.dn||0))*Math.min(1,dt*5)}const c=Math.cos(m.ry),n=Math.sin(m.ry);look=[m.x+c*u+n*f,m.z-n*u+c*f]}o.w=(o.w||0)+dt;/* after forty seconds he may go, and when he is done a moment longer for the picture */if(SNW.ed?o.w>40&&!(T-(SNW.ed.lt||0)<3):(o.w2=(o.w2||0)+dt)>5){o.ph='back';o.t=0}}""")
one("if(o.ph==='back'){if(SNW.ed)look=[m.x,m.z];else if(","if(o.ph==='back'){if(")
one("if(o.ph==='roll')body.rotation.x+=.22;","if(o.ph==='roll')body.rotation.x+=.22;if(o.ph==='watch'&&o.dn)body.rotation.x+=o.dn*.34;")
# updateYou: the two steps
one("if(SNW.ed){YOU.moving=0;CTL.jx=CTL.jy=0;visitor.position.set(YOU.x,fy(YOU.x,YOU.z),YOU.z);visitor.rotation.y=YOU.yaw;animateVisitor(t,0);return}","if(SNW.st&&!SNW.ed&&STICK.id!==null&&hy(CTL.jx,CTL.jy)>.1){SNW.st=null;endSc()}if(SNW.ed||SNW.st){const w=SNW.st?stepTick(Math.min(.06,dt||0),t):false;if(!w&&SNW.yw!=null)YOU.yaw+=wrap(SNW.yw-YOU.yaw)*Math.min(1,(dt||0)*6);YOU.moving=w?.6:0;if(SNW.ed)CTL.jx=CTL.jy=0;visitor.position.set(YOU.x,fy(YOU.x,YOU.z),YOU.z);visitor.rotation.y=YOU.yaw;animateVisitor(t,w?.62:0);return}")
# ---- the face
a=s.index(" // he and Mocha step beside him, out of the picture, and watch");b=s.index(" const L=today().filter(",a)
s=s[:a]+""" // he stands at the right edge, Mocha at the left one, and both watch
 if(SNW.st){YOU.x=SNW.st.x;YOU.z=SNW.st.z;SNW.st=null}else if(!SNW.sc){aside(m,a);if(SNW.st&&hy(SNW.st.x-YOU.x,SNW.st.z-YOU.z)>3.4){YOU.x=SNW.st.x;YOU.z=SNW.st.z;SNW.st=null}}if(SNW.sc){SNW.sc=null;CAM.pop('snwm',true)}SNW.yw=a-(SNW.yr<0?-1:1)*.55;
"""+s[b:]
one("function open(m){if(SNW.ed||plBusy())return false;SNW.cur=null;ps.w=0;hook(0);const a=m.d?m.ry:faceYaw(m);","function open(m){if(SNW.ed||plBusy())return false;SNW.cur=null;ps.w=0;hook(0);const a=m.d||SNW.sc?m.ry:faceYaw(m);")
one("const c=Math.cos(a),n=Math.sin(a),sd=(YOU.x-m.x)*c-(YOU.z-m.z)*n>0?-1:1,","const c=Math.cos(a),n=Math.sin(a),sd=SNW.yr<0?1:-1,")
one("p:[m.x+c*(m.R+.92)*sd-n*.5,m.z-n*(m.R+.92)*sd-c*.5]}}}","p:(()=>{for(const [u,f] of [[.62,1.15],[.7,.6],[.55,1.6],[.8,0]]){const x=m.x+c*(m.R*.62+u)*sd-n*f,z=m.z-n*(m.R*.62+u)*sd-c*f;if(!COL.hit(x,z,.3)&&walkable(x,z))return[x,z]}return[m.x+c*(m.R+.9)*sd,m.z-n*(m.R+.9)*sd]})()}}}\n LIT.x=m.x+Math.sin(a)*1.7+Math.cos(a)*.5;LIT.z=m.z+Math.cos(a)*1.7-Math.sin(a)*.5;LIT.on=1;SNW.tk=T-9.5;")
one("function thing(k,home){","// after dark somebody holds a warm light over the work\nconst LIT=LUM.add?LUM.add({x:0,z:-150,r:5.5,c:'#ffcf90',i:.5,k:()=>LIT.on?1:0,pw:0}):{};LIT.on=0;\nfunction thing(k,home){")
one("function down(x,y){const e=SNW.ed;e.x0=e.x=x;","function down(x,y){const e=SNW.ed;e.lt=T;e.x0=e.x=x;")
one("function move(x,y){const e=SNW.ed;e.x=x;","function move(x,y){const e=SNW.ed;e.lt=T;e.x=x;")
one("if(e.n===5&&mocha.visible)try{hhTell(pick(['he is looking at me!','he looks like he knows a secret','can he hear us? hello!']),2.4)}catch(z){}}","tell(t.k)}")
one("e.s=null;if(s.length<5)","e.s=null;if(s.length>=5)tell('draw');if(s.length<5)")
one("const dent=(m,s)=>{","""// what Mocha thinks of it: one line for each thing, at most every twelve seconds
const TELL={coal:['two is good. three is also good','now he can see the snow. it is his favorite'],carrot:['a nose! now he can smell the snow. it smells like snow','i would like a nose. just to try'],stick:['look, he wants a hug','he is waving. i am waving back'],scarf:['now he is warm. do not think about it too long','red is a good color on him'],hat:['good evening, sir','now he is somebody'],leaf:['the last one! you saved it'],btn:['very neat. he has a job now'],cup:['he will not sleep tonight. he never sleeps'],fish:['he smells like Gus','is it a tie? i think it is a tie'],donut:['somebody had a bite. it was not me. i can not'],duck:['they know each other'],pot:['he looks like he owns a café'],specs:['now he can see us. hello!'],holly:['fancy! is it his birthday?'],mitt:['the other one is looking for it'],crown:['your majesty'],can:['very modern'],draw:['is that a smile? i am smiling too','you draw like the frost does','ooh. do me next. no, wait']};
function tell(k){const e=SNW.ed;if(!e||T-(SNW.tk||0)<12||!mocha.visible||!SNW.mo||SNW.mo.ph!=='watch')return;const L=TELL[k];if(!L)return;SNW.tk=T;setTimeout(()=>{try{if(SNW.ed)hhTell(pick(L),3)}catch(z){}},350)}
const dent=(m,s)=>{""")
one("SNW.ed=null;el.classList.remove('rdy');","SNW.ed=null;LIT.on=0;SNW.yw=null;SNW.st=null;el.classList.remove('rdy');")
one("if(IN.on||camS.mode!=='walk')close(1)}","let kr=0;try{kr=KR.on||TK.open||mapOpen}catch(x){}if(IN.on||camS.mode!=='walk'||kr)close(1)}")
# when somebody interrupts, what he has made so far stays without a name, and can be gone on with
# ---- ticks
one("V21.tick.push(dt=>{try{dt=Math.min(.06,dt||0);if(SNW.hop)hopTick(dt);","V21.tick.push(dt=>{try{dt=Math.min(.06,dt||0);lensTick(dt);if(SNW.sc){const q=SNW.sc;q.t+=dt;if(STICK.id!==null&&hy(CTL.jx,CTL.jy)>.1||IN.on||q.t>12||!SNW.mo&&!SNW.hop&&!(q.m.go>0)&&q.t>2.6){endSc();SNW.st=null}}if(SNW.hop)hopTick(dt);")
one("m.go>0&&!SNW.hop&&(m.go-=dt)<=0&&!SNW.ed)open(m)}","m.go>0&&!SNW.hop&&(m.go-=dt)<=0&&!SNW.ed){if(SNW.sc||hy(m.x-YOU.x,m.z-YOU.z)<5)open(m)}}")
one("for(const [x,z] of SNW.seeds||[]){if(free(x,z,.3)&&!SNW.L.some(b=>hy(b.x-x,b.z-z)<3)){tcut=1;const a=1.1;","for(const [x,z,w] of SNW.seeds||[]){if(free(x,z,.3)&&!SNW.L.some(b=>hy(b.x-x,b.z-z)<3)&&!SNW.men.some(m=>hy(m.x-x,m.z-z)<4)){tcut=1;const a=w==null?1.1:w;")
# ---- tags
a=s.index(" {id:'snwscoop',");b=s.index("V21.tick.push(dt=>{SNW.sc_=",a)
s=s[:a]+""" {id:'snwball',ic:'\\u26C4',at:()=>{const b=SNW.nb_;return b?[b.x,b.r*2+.1,b.z]:[YOU.x,1,YOU.z]},near:(x,z)=>{/* only until he has made his first one, and only on a ball that lies there */SNW.nb_=null;if(S.you.snw1||SNW.busy()||SK.on||IN.on||(SNW.n|0)>2||T<(SNW.lock||0)+1)return 0;let b=2.7;for(const q of SNW.L){const d=hy(q.x-x,q.z-z)-q.r;if(d<b){b=d;SNW.nb_=q}}return SNW.nb_?Math.max(.1,b)*.5+.3:0},label:'Roll it',run:()=>{const b=SNW.nb_;if(!b)return;const dx=b.x-YOU.x,dz=b.z-YOU.z,l=hy(dx,dz)||1;try{for(const k of [2.6,1.8,1]){const X=b.x+dx/l*k,Z=b.z+dz/l*k;if(walkable(X,Z)&&!COL.hit(X,Z,.4)){tapGo(X,Z,{});return}}}catch(e){}}},
 {id:'snwscoop',ic:'\\u2744\\uFE0F',at:()=>[YOU.x+Math.sin(YOU.yaw)*.8,fy(YOU.x,YOU.z)+.35,YOU.z+Math.cos(YOU.yaw)*.8],near:(x,z)=>{SNW.sq=0;if(SNW.busy()||SNW.sc||SNW.mo||SK.on||IN.on||SNW.L.length>5||SNW.sc_>14)return 0;
  /* on lawns only, never at a door, never beside somebody */const a=YOU.yaw,lawn=(x,z)=>{try{return floorType(x,z)==='grass'}catch(e){return false}};if(!lawn(x,z)||!lawn(x+Math.sin(a)*.9,z+Math.cos(a)*.9)||!free(x+Math.sin(a)*.66,z+Math.cos(a)*.66,.2))return 0;if(SNW.L.some(b=>hy(b.x-x,b.z-z)<2.2)||SNW.men.some(m=>hy(m.x-x,m.z-z)<(m.fr&&m.b.length<3?1.2:2.6)))return 0;if(DOORS.some(d=>hy(d.wx-x,d.wz-z)<4))return 0;for(const N of TOWN.set){const n=N.n;if(!n.hide&&!n.inP&&hy(n.x-x,n.z-z)<4)return 0}
  /* one for on top: he has a big one lying there, or somebody without a head */const w=SNW.L.some(b=>b.r>.3&&hy(b.x-x,b.z-z)<16)||SNW.men.some(m=>m.fr&&m.b.length<3&&hy(m.x-x,m.z-z)<14);if(w){if(SNW.sc_<1.3)return 0;SNW.sq=2;return 2.4}
  /* else: after two and a half seconds of standing, and once he has walked away from it three times, only once a day */if(SNW.sc_<2.5)return 0;const q=SET.snq||(SET.snq=[0,0]);if(SNW.on_!==1&&(q[0]>=3||SNW.men.filter(m=>!m.nb).length>2)&&q[1]===day())return 0;SNW.sq=1;return 2.4},label:()=>SNW.sq===2?(SNW.men.some(m=>m.fr&&m.b.length===2&&hy(m.x-YOU.x,m.z-YOU.z)<14)?'One more, for the head':'One more, for on top'):'Roll a snowball',run:()=>{const q=SET.snq||(SET.snq=[0,0]);q[0]=0;SNW.on_=0;const a=YOU.yaw,x=YOU.x+Math.sin(a)*.66,z=YOU.z+Math.cos(a)*.66;const b=SNW.cur=mkBall(x,z,.15);b.a=a;b.nw=1;puff(x,.15,z,6,.4);try{sfx('snput',{x,z});youExpr('happy',2)}catch(e){}}});
// did he see it and walk on?
V21.tick.push(()=>{const up=TAG.L.some(t=>t.on&&t.c&&t.c[2]&&t.c[2].id==='snwscoop'&&SNW.sq===1);if(up){if(!SNW.on_){SNW.on_=1;SNW.oT=T}}else if(SNW.on_){const q=SET.snq||(SET.snq=[0,0]);if(!SNW.cur&&T-SNW.oT>1.2){q[0]=Math.min(9,q[0]+1);q[1]=day();try{saveSet()}catch(e){}}SNW.on_=0}});
"""+s[b:]
# ---- town: ten at most
one("if(!IN.on&&T>2&&SNW.nb()>SNW.men.filter(m=>m.nb).length)ng=neigh()}","if(!IN.on&&T>2&&Math.min(SNW.nb(),10-SNW.men.filter(m=>!m.nb).length)>SNW.men.filter(m=>m.nb).length)ng=neigh()}")
one("function*neigh(){const n=SNW.nb();","function*neigh(){const n=Math.min(SNW.nb(),10-SNW.men.filter(m=>!m.nb).length);")
open(p,'w',encoding='utf8').write(s)
