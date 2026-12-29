from pl import P
p=P();r=p.r
# ---- what stands before them opens by itself now (card lens): so a post weighs little, one of the two before the other weighs all
r("const D=c.dist,P=IN.on&&IN.P,mx=(YOU.x+G.x)/2,mz=(YOU.z+G.z)/2,sc=y=>{","const D=c.dist,P=IN.on&&IN.P,mx=(YOU.x+G.x)/2,mz=(YOU.z+G.z)/2,lk=window.LNS&&window.LNS.map&&window.LNS.map.ok?.35:1,sc=y=>{")
r("mz+Math.cos(y)*D*f,.35)>3)v+=1.2;","mz+Math.cos(y)*D*f,.35)>3)v+=1.2*lk;")
r("(mz+Math.cos(y)*D-q.z)*f,.3)>.7)v+=.34;","(mz+Math.cos(y)*D-q.z)*f,.3)>.7)v+=.34*lk;")
r("q[0]+=Math.min(3,+tr(()=>F.hits(q[1]),0)||0)*.8;","q[0]+=Math.min(3,+tr(()=>F.hits(q[1]),0)||0)*.8*lk;")
# after the near look at the thing the lens chooses its side anew
r("M.z=null;CAM.pop('mndz');const c=z.cb;c&&tr(c)}","M.z=null;CAM.pop('mndz');if(M.tk===1)setTimeout(()=>tr(()=>{side(1);fitCam()}),60);const c=z.cb;c&&tr(c)}")
# ---- one way to look at two who talk: straight from the side
r("""const sideNb=()=>{const c=CAM.cur;if(M.tk!==4||!c||c.owner!=='talk'||c.yaw==null||IN.on)return;const p=par(),mx=""","""const sideNb=()=>{const c=CAM.cur;if(M.tk!==4||!c||c.owner!=='talk'||c.yaw==null||IN.on)return;const y=nbYaw(par(),c.dist||5,c.yaw);if(y!=null){c.yaw=y;c.lock=true;if(c.pitch>.2)c.pitch=.16}},
 nbYaw=(p,d0,y0)=>{const mx=""")
r("D=Math.max(4.4,c.dist||5),gy=navFloor(mx,mz);let b=null,bs=99;","D=Math.max(4.4,d0),gy=navFloor(mx,mz);let b=null,bs=99;")
r("let v=Math.abs(o)*1.2+Math.abs(an(y-c.yaw))*.12;","let v=Math.abs(o)*1.2+Math.abs(an(y-y0))*.12;")
r("if(v<bs){bs=v;b=y}}if(b!=null){c.yaw=b;c.lock=true;if(c.pitch>.2)c.pitch=.16}};","if(v<bs){bs=v;b=y}}return b};")
# ---- he who asks him something: both from the side, Mocha between them, already while he asks. A push of the thumb gives the street back
r("""const[t,a]=NQ[id];H.say(s,t,8);""","""{const L=window.LNS;let on=1;const o0=L&&L.nosw;if(L)L.nosw=1;M.nqp=s;CAM.push('mndq',{prio:4,target:()=>({x:(YOU.x+s.x)/2,y:navFloor(s.x,s.z)+1.05,z:(YOU.z+s.z)/2}),dist:4.9,pitch:.12,yaw:nbYaw(s,4.9,camS.yaw),range:[3,9],ease:3.4,lock:true});const off=()=>{if(!on)return;on=0;M.nqp=null;if(L)L.nosw=o0;CAM.pop('mndq')};h.off.push(off);h.each(()=>{if(on&&(STICK.id!==null||YOU.moving>.15||TK.open))off()})}const[t,a]=NQ[id];H.say(s,t,8);""")
r("""{const on=M.tk===4&&hhD()<8&&!IN.on""","""{const on=(M.tk===4||M.gq&&M.nqp)&&hhD()<8&&!IN.on""")
# ---- what he says about a thing: first he goes to it (one or two steps from it), then both are in the picture
r("""q=>{const l=M.lkl&&M.lkl[q.k]||q.l;note('looks at',q.k,l);""","""q=>{if(hy(q.p[0]-G.x,q.p[2]-G.z)>1.75&&!M.lkg){M.lkg={q,t:0};act('calm','still',3);return}M.lkg=null;const l=M.lkl&&M.lkl[q.k]||q.l;note('looks at',q.k,l);""")
r("D=Math.max(3.1,Math.min(9,sp*.98+1.5))","D=Math.max(3.4,Math.min(9,sp*1.9+1.1))")
r("""const zTick=dt=>{""","""const lkGo=dt=>{const g=M.lkg;if(!g)return;const q=g.q;g.t+=dt;if((G.mode==='activity'||G.mode==='idle')&&G.timer<3)G.timer=3;if(M.tk||HH.on||HH.inv||window.HAP&&window.HAP.on||STICK.id!==null||G.mode==='travel'){M.lkg=null;return}const dx=q.p[0]-G.x,dz=q.p[2]-G.z,d=hy(dx,dz)||1;if(d<1.7||g.t>4.5){if(d<3.2)M.lkSay(q);else M.lkg=null;return}const a0=Math.atan2(dx,dz),s=Math.min(d-1.5,2.4*dt*Math.min(1,g.t*2.5));for(const w of [0,.6,-.6,1.15,-1.15]){const x=Math.sin(a0+w)*s,z=Math.cos(a0+w)*s;if(walkable(G.x+x,G.z+z)&&!COL.hit(G.x+x*5,G.z+z*5,.28)){G.x+=x;G.z+=z;mocha.position.x+=x;mocha.position.z+=z;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z;G.yaw+=an(a0-G.yaw)*Math.min(1,dt*6);return}}g.t+=dt*6};
const zTick=dt=>{""")
r("if(M.fly)tr(()=>flyT(dt||.03));","if(M.fly)tr(()=>flyT(dt||.03));if(M.lkg)tr(()=>lkGo(Math.min(.1,dt||.03)));")
# the tag at his wall: whoever has stood there for a moment and has not sat down
r("{const f=tagList;tagList=function(){const O=f.apply(this,arguments);/* he has asked something: only the answer hangs there */","{const f=tagList;tagList=function(){const O=f.apply(this,arguments);if(IN.on&&IN.pid==='cabin'&&O.length>1&&TAG.idle>2.2){const i=O.findIndex(q=>q[2]&&q[2].id==='mndhk');if(i>0&&O[0][0]==='sit')O.unshift(O.splice(i,1)[0])}/* he has asked something: only the answer hangs there */")
p.w()
