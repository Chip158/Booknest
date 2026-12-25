p='1-light.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
# --- who really walks past
one(" R.draw=(S,dt,na)=>{"," // the people on the pavement outside are the real ones (within 12 steps of the glass); their ears tell who. Only when the street has been empty for a while somebody unseen passes\n const KIND=p=>{if(p.rk)return p.rk;let k='';try{const L=p.q&&p.q.L||{};k=[L.sp,L.kind,L.species,L.k,L.base,L.id].filter(v=>typeof v==='string').join(' ').toLowerCase()}catch(e){}const m=/rabbit|hare|bunny|cat|fox|otter|dog|bear/.exec(k);return p.rk=m?(m[0]==='hare'||m[0]==='bunny'?'rabbit':m[0]):EAR[[0,1,2,3,4,6][(p.i||0)%6]]};\n R.real=S=>{const X=window.__PX,o=[];if(S.s!=='f'||!X||!X.P||!X.ready||X.on===0)return null;const c=Math.cos(S.ry),s=Math.sin(S.ry);for(const p of X.P){if(!p.on)continue;const dx=p.x-S.p.x,dz=p.z-S.p.z,u=dx*c-dz*s,d=dx*s+dz*c-S.D/2;if(d<.2||d>12||Math.abs(u)>S.L/2+2.5)continue;const q=p.rv||(p.rv={u,f:0,d:1});const v=u-q.u;if(Math.abs(v)>.004)q.d=v>0?1:-1;q.f+=Math.min(.2,Math.abs(v));q.u=u;q.k=KIND(p);q.s=(p.kid?1.35:1.95)*(1-.02*d);q.umb=!!(p.umb||p.um);o.push(q)}return o};\n R.draw=(S,dt,na)=>{")
one("fig(S,a)}R.P=R.P.filter(","fig(S,a)}{const L=R.real(S);R.rn=L?L.length:-1;if(L){if(L.length)R.nx=Math.max(R.nx,T+22);for(const a of L)fig(S,a)}}R.P=R.P.filter(")
# --- the real tram
i=s.index("  if(!R.tram&&T>R.trT&&S.s==='f')");j=s.index("\n",i)
s=s[:i]+"  let sw=0;R.tram=0;{const X=window.__PX,t=X&&X.TR;if(t&&t.x!=null&&!t.out&&S.s==='f'){const c=Math.cos(S.ry),n=Math.sin(S.ry),dx=t.x-S.p.x,dz=(t.z||0)-S.p.z,u=dx*c-dz*n,d=dx*n+dz*c-S.D/2,l=S.L/2+9;if(d>0&&d<16&&Math.abs(u)<l){R.tram={u,d:1};if(na>.4){sw=Math.pow(1-Math.abs(u)/l,.7)*cl(Math.abs(t.v||0)/1.6,.12,1);sk=lerp(sk,cl(-u/6.5,-1.25,1.25),Math.min(1,sw*1.6))}}}}"+s[j:]
one("R.trT=T+14+Math.random()*30;","")
one("if(T>R.nx){R.nx=T+(h>7&&h<21?3+Math.random()*7:25+Math.random()*40);","if(T>R.nx){R.nx=T+(h>7&&h<21?12+Math.random()*14:40+Math.random()*60);")
# --- a lamp that is off looks off; a lamp that burns has a halo
one("  mt.needsUpdate=true};\n R.back=","  mt.needsUpdate=true;R.shade(p)};\n // the hanging lamps of a closed shop are off but for one; what is off is grey glass\n const offM=RMW.litM.clone();offM.name='rmLitOff';offM.color.setRGB(.34,.36,.46);\n R.shade=p=>{const L=Array.isArray(p.pend)?p.pend:[];for(const q of L){if(!q||!q.o)continue;let l=null,b=2.2;for(const m of ML){const d=Math.hypot(m.wx-q.x,m.wz-q.z);if(d<b){b=d;l=m}}const off=nightAmt>.3&&(!l||l.k<.12);if(q.rlo===off)continue;q.rlo=off;q.o.traverse(o=>{if(!o.isMesh)return;if(off&&o.material===RMW.litM){o.userData.rl0=1;o.material=offM;if(o.userData.m0)o.userData.m0=offM}else if(!off&&o.userData.rl0){o.userData.rl0=0;o.material=RMW.litM;if(o.userData.m0)o.userData.m0=RMW.litM}})}};\n R.back=")
one("R.back=()=>{","R.back=()=>{const n0=R.lp0;if(n0&&Array.isArray(n0.pend))for(const q of n0.pend)if(q&&q.rlo){q.rlo=false;q.o.traverse(o=>{if(o.isMesh&&o.userData.rl0){o.userData.rl0=0;o.material=RMW.litM;if(o.userData.m0)o.userData.m0=RMW.litM}})}R.lp0=null;")
one("R.po=wdX.po==null?1:wdX.po;R.lamps(p);for(const d of R.D)","R.po=wdX.po==null?1:wdX.po;R.lamps(p);R.lp0=p;for(const d of R.D)")
one("for(const l of ML)if(l.own)put(l.x,IN.fy+(l.y>1.5?1.62:l.y),l.z,1.05,'#FFB766',.42);","for(const l of ML)if(l.own)put(l.x,IN.fy+(l.y>1.5?1.62:l.y),l.z,1.05,'#FFB766',.42);else if(!(R.SP[p.id]||{}).ml&&!l.f&&!l.mx&&l.r>4)put(l.x,l.y+.22,l.z,l.r>6?1.35:.85,l.c,.30,0,0,l);")
one("const put=(x,y,z,r,co,k,t,f)=>{if(R.H.length<NH)R.H.push([x*c-z*s,y,x*s+z*c,r,co.isColor?co:new THREE.Color(co),k,t,f])}","const put=(x,y,z,r,co,k,t,f,l)=>{if(R.H.length<NH)R.H.push([x*c-z*s,y,x*s+z*c,r,co.isColor?co:new THREE.Color(co),k,t,f,l])}")
one("*(q[7]?1:R.po)))}","*(q[8]?q[8].k||0:q[7]?1:R.po)))}")
one("if(sp.mx)for(const [x,y,z,r,i,c,o] of sp.mx)lampAt(p,x,y,z,r,i,c,o);","if(sp.mx)for(const [x,y,z,r,i,c,o] of sp.mx)lampAt(p,x,y,z,r,i,c,Object.assign({mx:1},o));")
one("Math.max(R.up,l.o?.9:0,l.last?.62:0)*po;","Math.max(R.up,l.o?.9:0,l.last?.9:0)*po;")
one("po*Math.max(R.up,l.last?.5:l.o?.9:.10);","po*Math.max(R.up,l.last?.8:l.o?.9:.06);")
# a closed, dark shop: a little more of the street's light, and nobody disappears in it
one("F.ambN*(1+.30*R.bh),na):1;","F.ambN*(1+.30*R.bh)*(1+.30*(1-R.up)),na):1;")
one("const W=F.who;U.tlE.value.set(1+(W[0]-1)*na,1+(W[1]-1)*na,1+(W[2]-1)*na);","const W=F.who,wu=1+.20*(1-Math.max(0,R.up));U.tlE.value.set(1+(W[0]*wu-1)*na,1+(W[1]*wu-1)*na,1+(W[2]*wu-1)*na);")
one("str=lerp(str,F.night*(1+F.dusk*bh)*(S.s==='b'?.8:1),na)+sw*.75;","str=lerp(str,F.night*(1+F.dusk*bh)*(1+.35*(1-Math.max(0,R.up)))*(S.s==='b'?.8:1),na)+sw*.75;")
# --- a slow phone: first every fourth, then nothing
one("if(now>R.tk){const d=Math.min(.2,(now-(R.tl||now))/1000);R.tl=now;R.tk=now+70;","if(now>R.tk&&!(R.low>1)){const d=Math.min(.2,(now-(R.tl||now))/1000);R.tl=now;R.tk=now+(R.low?190:70);")
one(" window.__rl=R;"," // (the way down of a slow phone, one list for the whole town)\n R.low=0;try{const L=window.LKX;if(L){(L.down||(L.down=[])).push(n=>{R.low=n==null?Math.min(2,R.low+1):n>=6?2:n>=4?1:0;return R.low})}}catch(e){}\n window.__rl=R;")
open(p,'w',encoding='utf8').write(s)
