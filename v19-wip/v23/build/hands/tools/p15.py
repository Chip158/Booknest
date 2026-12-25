p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
# trees: the same rule while he pushes and in our own pictures
one("try{if(mine()&&!IN.on){if(FLX.tt>tt){const m=SNW.ed&&SNW.ed.m||SNW.sc&&SNW.sc.m||SNW.pm,","try{const me=mine(),on=me||ck>.15&&!CAM.cur;if(on&&!IN.on){if(FLX.tt>tt){const m=!me?null:SNW.ed&&SNW.ed.m||SNW.sc&&SNW.sc.m||SNW.pm,")
one("for(const t of trees){if(W.length>5)break;","for(const t of trees){if(W.length>7)break;")
one("if(a<h+(t.maple?1.2:R*.9)&&a>-R&&l<R*.86+Math.max(0,a)*hf)","if(a<h+(me?t.maple?1.2:R*.9:-.6)&&a>-R&&l<(me?R*.86+Math.max(0,a)*hf:R*.8+.5))")
one("for(const P of TWs)if(!P.on||!mine()){","for(const P of TWs)if(!P.on||!on){")
one("const TWs=new Set();","const TWs=new Set();\n// and because they are air, they do not push the lens into his back either\n{const f=flReach;flReach=function(){if(ck<.15||CAM.cur)return f.apply(this,arguments);const n=FLN.tn;FLN.tn=0;try{return f.apply(this,arguments)}finally{FLN.tn=n}}}")
# Mocha hears it from far away
one("function callMo(m){let ok=0;try{ok=moCan()&&hy(G.x-m.x,G.z-m.z)<24}catch(e){}if(!ok)return;","""// he is a ghost: when he is somewhere else in town (awake, and not on a journey) he hears the second ball go up and is there. Afterwards he is back where he was
const moFar=()=>{try{return camS.mode==='walk'&&!G.sleep&&!S.trip&&!HH.on&&!HH.inv&&!HG.ph&&!G.ride&&!G.lift&&!G.lh&&!G.biking&&!IN.lock&&!moS.on&&/^(travel|idle|activity)$/.test(G.mode)&&!(G.act&&(G.act.walk||/^(sleep|ferry|ride|movie|bench|benchjoin|hang|trip|tripback|visitYou)$/.test(G.act.fx||'')))}catch(e){return false}};
function callMo(m){let ok=0,far=0;try{ok=moCan()&&hy(G.x-m.x,G.z-m.z)<24;if(!ok&&moFar()&&(hy(G.x-m.x,G.z-m.z)>=24||!mocha.visible)){ok=1;far=1}}catch(e){}if(!ok)return;const X0=G.x,Z0=G.z;if(far){const la=SNW.sc?SNW.sc.a:Math.atan2(camera.position.x-m.x,camera.position.z-m.z);let b=null;for(const k of [1.25,1.5,1,-1.25,-1.5,.7]){for(const r of [9.5,8,11]){const a=la+Math.PI+k,x=m.x+Math.sin(a)*r,z=m.z+Math.cos(a)*r;if(walkable(x,z)&&!COL.hit(x,z,.3)&&!placeAt(x,z)){b=[x,z];break}}if(b)break}if(!b)return;G.x=b[0];G.z=b[1];mocha.position.x=b[0];mocha.position.z=b[1]}""")
one("d0:hy(G.x-m.x,G.z-m.z),bx:G.x,bz:G.z,","d0:hy(G.x-m.x,G.z-m.z),far,bx:X0,bz:Z0,")
one("try{hhTell(pick(MS.see),2.6);","try{hhTell(pick(far?MS.far:MS.see),2.6);")
one("const MS={see:[","const MS={far:['i heard a hup! he needs a head!','wait for me! i know where the good snow is'],see:[")
one("if(o.b){o.b.x=mocha.position.x;seat(o.b)}SNW.mo=null;G.navFor=null;return}","if(o.b){o.b.x=mocha.position.x;seat(o.b)}home_(o);return}")
one("let nx=x0,nz=z0;const go=","if(!isFinite(o.y0))o.y0=0;let nx=x0,nz=z0;const go=")
one("else if(o.ph==='back'){if(o.md==='activity'){if(!go(o.bx,o.bz,4)||o.t>5){SNW.mo=null;return}}else{SNW.mo=null;G.navFor=null;return}}","else if(o.ph==='back'){if(o.far){/* he floats off to the side, and is where he was before */const la=Math.atan2(camera.position.x-m.x,camera.position.z-m.z)+Math.PI+1.2;go(m.x+Math.sin(la)*13,m.z+Math.cos(la)*13,3.4);const q=project(nx,.8,nz);if(o.t>3.2||(!q.vis||q.x<-40||q.x>innerWidth+40)&&o.t>.6){home_(o);return}}else if(o.md==='activity'){if(!go(o.bx,o.bz,4)||o.t>5){SNW.mo=null;return}}else{SNW.mo=null;G.navFor=null;return}}")
one("function moTick(dt,x0,z0){","const home_=o=>{SNW.mo=null;G.navFor=null;if(o.far){G.x=o.bx;G.z=o.bz;G.vx=G.vz=0;TWD.t=0;mocha.position.x=o.bx;mocha.position.z=o.bz;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z}};\nfunction moTick(dt,x0,z0){")
one("SNW.mo={m,ph:'watch',t:0,T0:T,bx,bz,md,b:null,","SNW.mo={m,ph:'watch',t:0,T0:T,far:SNW.mo?SNW.mo.far:0,bx,bz,md,b:null,")
one("catch(e){SNW.err=e.message;SNW.mo=null;v21Err(e)}return r}}\nfunction roll","catch(e){SNW.err=e.message;try{home_(SNW.mo||{})}catch(x){}SNW.mo=null;v21Err(e)}return r}}\nfunction roll")
# the small old snowmen of the yards give way to the ones people really built
one("SNW.seeds=[[55.1,67.4,2.75]","V21.tick.push(()=>{const o=B41.sm;if(o)o.layers.mask=SNW.men.length?0:1});\nSNW.seeds=[[55.1,67.4,2.75]")
open(p,'w',encoding='utf8').write(s)
