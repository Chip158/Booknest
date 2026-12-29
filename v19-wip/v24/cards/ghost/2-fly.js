 // ---- the flight. Mocha holds him by the hem, the wind goes to where a window is lit. One thumb: push = faster, sideways = round, pull = down. It starts softly, it goes a little too far, and there is no wall anywhere
 Object.assign(F,{x:0,y:0,z:0,h:0,vx:0,vy:0,vz:0,cy:0,t:0,id:0,jx:0,jy:0,yr:0,rl:0,sp:0,cx:0,cz:0,ey:0,D:6,el:.2,fv:60,up:1.6,wh:0,in:'',said:{},did:{},lt:0});
 const TOPS={fogwell:24,library:14.6,townhall:11.2,home:10.5},topOf=p=>TOPS[p.id]||p.h+(p.up||0)*.5+.2,DOORP=()=>{if(!F.BL)F.BL=PLACES.filter(p=>p.inner&&p.w&&!/^(fogwell|cinema)$/.test(p.id));return F.BL},SOLIDP=()=>{if(!F.BS)F.BS=PLACES.filter(p=>p.w&&p.d&&p.h>3&&!/^(plaza|lot|wheel|needle|dock)$/.test(p.kind||''));return F.BS},
  topFind=()=>{for(const p of SOLIDP())if(!TOPS[p.id]){let y=p.h;for(const [a,b] of [[.05,.05],[.27,.05],[-.27,.05],[.05,.3],[.05,-.3]]){const q=toWorld(p,a*p.w,b*p.d);y=Math.max(y,F.roofY(q.x,q.z,p))}TOPS[p.id]=Math.min(y,p.h+4.4)+.15;return}};
 const local=(p,x,z)=>{const c=Math.cos(p.ry),s=Math.sin(p.ry),dx=x-p.x,dz=z-p.z;return[dx*c-dz*s,dx*s+dz*c]},isIn=(p,x,z,m)=>{const q=local(p,x,z);return Math.abs(q[0])<p.w/2+m&&Math.abs(q[1])<p.d/2+m};
 const placeAt=(x,z,m,L)=>{for(const p of L||DOORP())if(isIn(p,x,z,m||0))return p;return null};
 // through the wall: the street goes, the room is there. No door, no dark
 const swap=(pid)=>{inStart(pid,'you',null,pid?'in':'out',{fade:false,keep:1});IN.k=0;IN.ph='idle';IN.lock=0;INX.fade.style.display='none';INX.fo=-1;INX.post=0;TR(()=>CHARLOD.tick());if(IN.on)for(const L of labels){L.on=false;L.el.style.opacity='0'}F.gz=1;F.cs=0;F.cut=null;F.in=IN.on?IN.pid:'';F.it=0};
 const gauze=()=>{let e=F.gel;if(!e){e=F.gel=document.createElement('div');e.id='shtG';document.body.appendChild(e)}return e};
 const enter=p=>{const q=local(p,F.x,F.z);{const m=.5,a=cl(q[0],-p.w/2+m,p.w/2-m),b=cl(q[1],-p.d/2+m,p.d/2-m),w=toWorld(p,a,b);YOU.x=w.x;YOU.z=w.z}swap(p.id);TR(()=>F.onIn&&F.onIn(p))},leave=()=>{const p=byId[F.in];if(!p)return;YOU.x=F.x;YOU.z=F.z;swap(null);F.y=topOf(p)+.9;F.vy=3.2;F.ey=F.y;F.vx=F.vz=0;F.out=p;TR(()=>F.onOut&&F.onOut(p))};
 const thumb=()=>{const a=F.test||[F.jx,F.jy],m=Math.hypot(a[0],a[1]),k=m<.1?0:Math.min(1,(m-.1)/.8)/m;return[a[0]*k,a[1]*k]};
 const ground=(x,z)=>TR(()=>navFloor(x,z),'floor')||0;
 // how high one has to be to pass over what stands there: roofs, and the tall trees
 const over=(x,z,skip,nt)=>{let y=0;for(const p of SOLIDP())if(p!==skip&&isIn(p,x,z,1.3))y=Math.max(y,topOf(p)+1.5);if(!nt)for(const t of trees)if(!t.off&&Math.abs(t.x-x)<2.4&&Math.abs(t.z-z)<2.4)y=Math.max(y,6.4*Math.min(1.25,t.s||t.s0||1)+1.2);return y};
 // a house is entered from its street: first to a place before its lit front, then straight through the wall
 const AIM=[0,0,0],aim=N=>{const p=N.p;if(!p){AIM[0]=N.x;AIM[1]=N.z;AIM[2]=0;return AIM}const q=local(p,F.x,F.z),f=q[1]-p.d/2;/* who comes from behind sinks in through the roof: a ghost may do that */if(N.rf==null)N.rf=f<4||f<9&&Math.abs(q[0])>9?1:0;if(N.rf){AIM[0]=p.x;AIM[1]=p.z;AIM[2]=0;return AIM}/* too high over its front already: then from above */if(N.ok&&f<-.5){N.rf=1;return aim(N)}const ok=f>-1&&Math.abs(q[0])<2.4+Math.max(0,f)*.42;AIM[2]=ok?1:0;if(ok&&f<7)N.ok=1;const w=ok?toWorld(p,q[0]*.5,p.d/2-2.5):toWorld(p,cl(q[0]*.35,-3,3),p.d/2+(N.fr||9));AIM[0]=w.x;AIM[1]=w.z;return AIM};
 // one step. The body is a kite with a wish: it never starts at once and it never stops at once
 const step=dt=>{F.t+=dt;F.it=(F.it||0)+dt;let [jx,jy]=thumb();if(F.lock)jx=jy=0;const m=Math.hypot(jx,jy);F.id=m<.05?F.id+dt:0;F.wh=m<.05?0:F.wh+dt;
  if(F.hide)return;if(F.in){/* in a room he hangs where one sees best; his thumb only leans him */const G=F.stand&&F.stand(dt,jx,jy);if(!G){F.vx*=.9;F.vz*=.9}F.sp=Math.hypot(F.vx,F.vz);if(!isFinite(F.x+F.y+F.z))F.end('nan');return}
  if(F.nx&&F.nx.hold&&F.ph==='air')return;const air=F.ph==='air';if(!air&&!F.up_){F.vx*=.9;F.vz*=.9;return}const N=air?F.nx:null,go=N?aim(N):null,s=Math.sin(F.cy),c=Math.cos(F.cy);let gx=0,gz=0,gd=0,da=0;if(go){gx=go[0]-F.x;gz=go[1]-F.z;gd=Math.hypot(gx,gz)||1;gx/=gd;gz/=gd;da=nm(Math.atan2(gx,gz)-F.cy)}
  const th=Math.max(0,-jy),bk=Math.max(0,jy),V=cl(gd/(go&&go[2]?1.9:3),6,11.5),late=N?sm(6.5,11,F.lg):0,fr=N?mix(.3,1,sm(5,20,gd))*(1-.75*late):1;/* near the place, and when it takes long, the wind knows better than the thumb *//* turned away for long: the wind brings him round, softly at first */F.aw=cl((F.aw||0)+(Math.abs(da)>1.1?dt:-dt*2),0,6);const kW=N?(1-.8*Math.abs(jx)*fr)*1.15+F.aw*.28+late*1.1:0;
  F.yr+=((-jx*fr*1.25*(bk>.5?.5:1)+cl(da,-1.25,1.25)*kW)-F.yr)*Math.min(1,dt*2.7);F.cy=nm(F.cy+F.yr*dt);
  const wd=N?(m<.05?.46*sm(.2,1.6,F.id):.30+.12*F.aw/6)*(1-.75*bk*fr)+late*.42+(1-sm(5,16,gd))*.25:0,al=N?Math.max(.3,Math.cos(da)):1,tx=(s*th*al*.74*(1-.45*late)-c*jx*fr*.42)*V+gx*V*wd-s*bk*fr*1.2,tz=(c*th*al*.74*(1-.45*late)+s*jx*fr*.42)*V+gz*V*wd-c*bk*fr*1.2,up=tx*tx+tz*tz>F.vx*F.vx+F.vz*F.vz,rn=N&&N.rf&&isIn(N.p,F.x,F.z,2.5),k=go&&(go[2]||rn)?2.8:up?1.55:.95;F.vx+=(tx-F.vx)*Math.min(1,dt*k);F.vz+=(tz-F.vz)*Math.min(1,dt*k);
  F.sp=Math.hypot(F.vx,F.vz);F.x+=F.vx*dt;F.z+=F.vz*dt;{const R=Math.hypot((F.x-0)/118,(F.z-5)/108);if(R>1){F.x-=F.x*(R-1)*.5;F.z-=(F.z-5)*(R-1)*.5}}
  if(F.sp>.8)F.h=nm(F.h+nm(Math.atan2(F.vx,F.vz)-F.h)*Math.min(1,dt*3.6));
  // the height: a good hand over the roofs, down to the wall he goes through
  const g=ground(F.x,F.z),n=1/(F.sp||1),ux=F.vx*n,uz=F.vz*n;let yt=g+(F.cr||8.2)+(F.id>1.2?1.6:0);if(F.capY)yt=Math.min(yt,F.capY);const sk=N&&go[2]?N.p:null;let ob=0;for(const d of [0,3,6,9.5,13,17])if(!N||N.k!=='boo'||d<gd+1)ob=Math.max(ob,over(F.x+ux*d,F.z+uz*d,sk,sk)-Math.max(0,d-9)*.12);if(N&&N.y!=null){const q=cl((gd-3)/16,0,1);yt=mix(N.y,yt,q)}if(go&&go[2]&&N.p){const q=cl((local(N.p,F.x,F.z)[1]-N.p.d/2-3)/12,0,1);yt=mix(IN9(N.p)+1.0,yt,q*q*(3-2*q))}if(rn&&isIn(N.p,F.x,F.z,-.4)){ob=0;yt=topOf(N.p)-5}yt=Math.max(yt,ob);if(bk>.2&&!ob)yt=mix(yt,g+1.4,bk);
  const vt=cl((yt-F.y)*(sk?2.4:1.7),sk?-9:-6.2,air?F.y<ob-.6?8.5:5.4:2.9*sm(0,1.1,F.up_));F.vy+=(vt-F.vy)*Math.min(1,dt*(ob>F.y?5:2.4));F.y+=F.vy*dt;if(F.y<g+.32){F.y=g+.32;F.vy=Math.max(0,F.vy)}
  const p=N&&N.p;if(p&&(go[2]||N.rf)&&isIn(p,F.x,F.z,-.35)&&F.y<topOf(p)-(N.rf?.05:.4))enter(p);
  if(!isFinite(F.x+F.y+F.z))F.end('nan')},IN9=p=>p.fy||0;
 // ---- the lens: behind him on a long soft thread, high enough that roofs, wires and lamps lie below. The world leans a little when he turns
 const AT=new V3(),CP=new V3(),SOL=()=>{try{return OTR.F.solid}catch(e){return null}};
 const lens=dt=>{const o=camera,land=innerWidth>innerHeight,hi=sm(2,8,F.y),q=F.shot;
  if(F.in&&F.stage&&!q){F.stage(dt);return}
  let D=mix(9.6,12.6,hi),el=mix(.20,.46,hi),up=mix(1.5,1.15,hi),fv=58+cl(F.sp-4,0,8)*1.05;if(land)fv*=.72;if(q){D=q.D==null?D:q.D;el=q.el==null?el:q.el;up=q.up==null?up:q.up;fv=q.fv||fv}
  const s1=F.cs?Math.min(1,dt*(q?2.6:1.8)):1;F.D+=(D-F.D)*s1;F.el+=(el-F.el)*s1;F.up+=(up-F.up)*s1;F.fv+=(fv-F.fv)*s1;
  const fx=F.cs?Math.min(1,dt*4.6):1,fy=F.cs?Math.min(1,dt*3.1):1;F.cx+=(F.x-F.cx)*fx;F.cz+=(F.z-F.cz)*fx;F.ey+=(F.y-F.ey)*fy;if(F.y-F.ey>1.6)F.ey=F.y-1.6;if(F.ey-F.y>1.8)F.ey=F.y+1.8;
  if(q&&q.yaw!=null)F.cy=nm(F.cy+nm(q.yaw-F.cy)*(F.cs?Math.min(1,dt*(q.k||2)):1));
  F.shx=(F.shx||0)+((q||F.hide||F.ph!=='air'?0:.95+.25*hi)-(F.shx||0))*Math.min(1,dt*1.6);const fr=q||F.ph!=='air'?0:hi*2.1/* he flies in the lower half: the town is above him in the picture */;F.frw=F.cs?(F.frw||0)+(fr-(F.frw||0))*Math.min(1,dt*1.8):fr;
  const y=F.cy+Math.sin(F.t*.37)*.025,e=F.el+Math.sin(F.t*.29)*.012,ce=Math.cos(e),ax=F.cx-Math.cos(y)*F.shx,ay=F.ey+F.up,az=F.cz+Math.sin(y)*F.shx;CP.set(ax-Math.sin(y)*ce*F.D,ay+Math.sin(e)*F.D,az-Math.cos(y)*ce*F.D);
  // a roof under the lens or between it and him: the lens climbs, it never goes in
  {let li=0;if(!F.nosol)for(let i=3;i<=12;i++){const t=i/12,x=ax+(CP.x-ax)*t,z=az+(CP.z-az)*t,p=placeAt(x,z,.7,SOLIDP());if(p){const h=topOf(p)+.8,yy=ay+(CP.y-ay)*t;if(yy<h)li=Math.max(li,(h-yy)/t)}}li=cl(li,0,9);F.li=F.cs?(F.li||0)+(li-(F.li||0))*Math.min(1,dt*(li>(F.li||0)?7:1.5)):li;CP.y+=F.li}
  if(!F.nosol&&F.li<.5){const S=SOL();let kk=1;if(S)for(let i=3;i<=14;i++){const t=i/14*1.05;if(S(ax+(CP.x-ax)*t,ay+(CP.y-ay)*t,az+(CP.z-az)*t)){kk=Math.max(.55,(i-1.4)/14);break}}F.kk=F.kk==null?1:F.kk+(kk-F.kk)*Math.min(1,dt*(kk<F.kk?7:1.3));if(F.kk<.995){CP.x=ax+(CP.x-ax)*F.kk;CP.z=az+(CP.z-az)*F.kk;CP.y=ay+(CP.y-ay)*F.kk+(1-F.kk)*3.2}}
  CP.y=Math.max(CP.y,ground(CP.x,CP.z)+.5);o.position.copy(CP);AT.set(ax+Math.sin(y)*.9,ay+F.frw,az+Math.cos(y)*.9);o.up.set(0,1,0);o.lookAt(AT);F.rl+=(-F.yr*.075-F.rl)*Math.min(1,dt*2.2);o.rotateZ(F.rl+Math.sin(F.t*.5)*.008);if(F.shk>0){F.shk-=dt;const k=F.shk*.35;o.position.x+=Math.sin(F.t*91)*k*.4;o.position.y+=Math.cos(F.t*77)*k}
  F.cs=1;o.fov=F.fv;lensEnd()},lensEnd=()=>{const o=camera;o.updateProjectionMatrix();o.updateMatrixWorld();camS.yaw=nm(F.cy+PI);camS.tx=F.x;camS.ty=F.y+1;camS.tz=F.z;skyDome.position.copy(o.position)};
 F.over=over;F.topFind=topFind;F.lens=lens;F.step=step;F.enter=enter;F.leave=leave;F.placeAt=placeAt;
