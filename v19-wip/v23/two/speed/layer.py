#!/usr/bin/env python3
# V23 SPEED, the half that comes after all cards: python3 -I layer.py IN OUT
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]);s=s.replace(a,b)
def cut(a,z,b):
    """everything from a up to and with z (the first z after a) becomes b"""
    global s
    assert s.count(a)==1,(s.count(a),a[:100]);i=s.index(a);j=s.index(z,i)+len(z);s=s[:i]+b+s[j:]
def may(a,b):
    global s
    if s.count(a)==1: s=s.replace(a,b)
    else: print('speed: not found, left as it is:',a[:80])
# --- the late builders stand in one row
one("st=()=>{if(WALT.w&&BOOT.hold&&BOOT.hold()){setTimeout(st,150);return}const t0=","st=()=>{const t0=")
one("WALT.ms+=performance.now()-t0;if(!r.done)setTimeout(st,12)};st()});","WALT.ms+=performance.now()-t0;if(!r.done)lateGo('walls',st)};lateGo('walls',st)});")
one("if(BOOT.el&&MK.bt<12)st();else{MK.bt=0;setTimeout(st,BOOT.el?2:14)}}","if(BOOT.el&&MK.bt<12)st();else{MK.bt=0;if(BOOT.el)setTimeout(st,2);else lateGo('market',st)}}")
one("if(!r.done)setTimeout(st,GUM.near?4:16)};st()};","if(!r.done)lateGo('gum',st)};st()};")
one("INPX.ms+=performance.now()-t0;if(!r.done)setTimeout(st,16)};setTimeout(st,350)});","INPX.ms+=performance.now()-t0;if(!r.done)lateGo('inpx',st)};lateGo('inpx',st,350)});")
one("performance.now()-t0<4);if(!r.done)setTimeout(st,16)};setTimeout(st,900)});","performance.now()-t0<4);if(!r.done)lateGo('hall',st)};lateGo('hall',st,900)});")
one("if(inLateG.g.next().done)inLateG=null}setTimeout(st,12)};setTimeout(st,60)});","if(inLateG.g.next().done)inLateG=null}lateGo('rooms',st)};lateGo('rooms',st,60)});")
# the shop fronts: FRO.st(1) = one step now (behind the opening picture)
one(" const st=()=>{if(BOOT.hold&&BOOT.hold()){setTimeout(st,150);return}const t0=performance.now(),v=T.version;do{"," const st=FRO.st=u=>{const t0=performance.now(),v=T.version;do{")
one("while(performance.now()-t0<(BOOT.el?8:FRO.ms?FRO.ms():5));","while(performance.now()-t0<(BOOT.el?8:3.5));")
one("if(FRO.L.length)setTimeout(st,BOOT.el?2:IN.on?4:8);else{","if(FRO.L.length){if(u!==1)lateGo('fronts',st)}else{")
one("FRO.lt.done=1;try{shcDirty('fronts')}catch(e){}}};st()});","FRO.lt.done=1;try{shcDirty('fronts')}catch(e){}}};lateGo('fronts',st)});")
one("LM.ms2=()=>IN.on?Math.max(3,Math.min(9,fm()*.13)):Math.max(2,Math.min(6,fm()*.08));","")
one("FRO.ms=()=>IN.on?Math.max(6,Math.min(14,fm()*.2)):Math.max(3,Math.min(9,fm()*.12));","")
one("const fm=()=>{const v=GOV.p95;return GOV.fr>70&&v>0&&v<400?v:20};","")
# landmarks: finished pieces go into the town mesh by mesh; LM.st(1) = one step now
cut("BOOT.late(()=>{let q,it,bt,g,ny=0;const m=new THREE.Matrix4(),run=()=>{if(BOOT.hold","setTimeout(run,BOOT.el?12:IN.on?4:8)};setTimeout(run,40)});",
"""BOOT.late(()=>{let q,it,bt,g,fin,ny=0;const m=new THREE.Matrix4(),put=function*(){for(const o of bt.steps(q[5]||PBM,{vc:true,wal:true},g)){if(o){yield;LM.pack(o.geometry);o.userData.keep=1;o.onBeforeRender=LM.nop}yield}g.name='lm-'+q[0];g.traverse(o=>{if(o.isMesh&&o.material===PBM.vc&&PBM.vcS)o.material=PBM.vcS});(q[2]||scene).add(g);LM.parts[q[0]]=g;yield;if(q[3])q[3](g);try{shcDirty('landmarks')}catch(e){}},
 run=LM.st=u=>{const t0=performance.now();let n='';try{if(!q){if(LM.next)LM.next();if(u===1&&LM.sn===0)return false;q=LM.Q.shift();if(!q){LM.built=1;try{shcDirty('landmarks')}catch(e){}return false}g=new THREE.Group();bt=Batcher(q[4]||36);it=fin=null;ny=0}n=q[0];
  if(!fin){K.job='landmarks';K.into(bt);let dn=1;try{if(it)K.M.copy(m);else{K.at(null);const r=q[1]();if(r&&r.next)it=r}if(it)do{dn=it.next().done;K.seed(ny+++n.length*131)}while(!dn&&performance.now()-t0<3);m.copy(K.M)}finally{K.into(null)}if(dn)fin=put()}
  if(fin){let r;do r=fin.next();while(!r.done&&performance.now()-t0<3);if(r.done)q=null}}catch(e){console.warn('LM late '+n,e);LM.err=(LM.err||[]).concat(n+': '+e.message);q=null}
 const d=performance.now()-t0;LM.lt+=d;LM.ld=LM.ld||{};LM.ld[n]=Math.max(LM.ld[n]||0,Math.round(d*10)/10);if(u!==1)lateGo('land',run);return true};lateGo('land',run)});""")
one("    build(mats,shadow=true,parent=scene){const out=[];B.forEach(b=>{if(b.L){light(b);b.lt=1}const g=new THREE.BufferGeometry();","    build(mats,shadow,parent){const out=[];for(const m of this.steps(mats,shadow,parent))if(m)out.push(m);return out},\n    *steps(mats,shadow=true,parent=scene){for(const b of [...B.values()]){if(b.L){light(b);b.lt=1;yield}const g=new THREE.BufferGeometry();")
one("g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));if(b.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setIndex(b.i);g.computeBoundingSphere();\n","yield;g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));if(b.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setIndex(b.i);yield;g.computeBoundingSphere();\n")
one("m.userData.batch=b.key;m.userData.cell=b.cell;parent.add(m);out.push(m)});B.clear();return out}}}","m.userData.batch=b.key;m.userData.cell=b.cell;parent.add(m);yield m}B.clear()}}}")
# which landmark is next: the nearest to him; LM.seen (the opening) asks for the largest in the picture, LM.sn = 0: none of them left
one("LM.next=()=>{try{const L=LM.Q;if(L.length<2)return;who();let b=0,m=1e9;","LM.next=()=>{try{const L=LM.Q,Y=LM.seen;LM.sn=LM.dn=0;if(!L.length)return;who();let b=0,m=1e9;")
one("if(!w)continue;const d=Math.hypot(at[0]-w[1],Math.max(0,Math.abs(at[1]-w[2])-(w[4]||0)))-w[3];if(d<m-.01){m=d;b=i}}","if(!w||Y&&w[3]<0)continue;let d=Math.hypot(at[0]-w[1],Math.max(0,Math.abs(at[1]-w[2])-(w[4]||0)))-w[3];if(Y){d=Y(L[i][0],w);if(!d)continue}if(d<m-.01){m=d;b=i}}LM.sn=m<1e9?1:0;LM.dn=m<1e9?m+20:120;")
one("[/^arcade/,-90,-25,0]]","[/^arcade/,-90,-25,0],[/^otter/,-82,63,0],[/^ppatch/,-34,76,0],[/^lkshore/,96,44,0]]")
# the start (V22 FIX SPEED) is written anew in start.js
cut("BOOT.late(()=>{let F;try{F=FSTA}catch(e){return}if(typeof F!=='object'||!pfBakeG)return;","else F.done=1};setTimeout(run,200)}})","")
one("const P0=pfBoot,khr=()=>!!renderer.getContext().getExtension('KHR_parallel_shader_compile');","")
one("const need=()=>{if(IN.on)return IN.ph!=='idle';near();return ","const need=()=>{if(IN.on)return IN.ph!=='idle';if(lateGo.op)return false;near();return ")
one("try{L.shift()()}catch(e){L.length=0;krE(e,'caboose')}setTimeout(go,40)};go()});","try{L.shift()()}catch(e){L.length=0;krE(e,'caboose')}lateGo('caboose',go)};go()});")
one("try{L.shift()()}catch(e){console.warn('lazy picture',e)}setTimeout(go,BOOT.el?4:30)};go()});","try{L.shift()()}catch(e){console.warn('lazy picture',e)}lateGo('lazy',go)};go()});")
one("b=camS.mode==='walk'?40:7;try{do L.shift()();while(L.length&&performance.now()-t<b)}catch(e){console.warn('cloths',e)}setTimeout(go,12)};go()});","b=4;try{do L.shift()();while(L.length&&performance.now()-t<b)}catch(e){console.warn('cloths',e)}lateGo('cloths',go)};go()});")
# the sun's square moved in steps of 4 units: running down a street the whole still town was drawn into it again for every one of them (105 to 120 draws). Steps of 8: half as often. Its edge stays more than 45 units ahead of him
one("if(!C.ok||Math.abs(p.x-C.cx)>2.6||Math.abs(p.z-C.cz)>2.6){C.cx=Math.round(p.x/4)*4;C.cz=Math.round(p.z/4)*4;","if(!C.ok||Math.abs(p.x-C.cx)>5||Math.abs(p.z-C.cz)>5){C.cx=Math.round(p.x/8)*8;C.cz=Math.round(p.z/8)*8;")
one("if(Math.abs(ox)<4&&Math.abs(oz)<4){","if(Math.abs(ox)<8&&Math.abs(oz)<8){")
# settings, "How is your phone doing": four more rows in plain words
one("q.push(['Pictures, standing',fs?`${fs} a second`:'not measured yet']);","q.push(['Pictures, standing',fs?`${fs} a second`:'not measured yet']);for(const r of lateGo.facts())q.push(r);")
one("const small=['v22',","const small=['v23',")
# the waves (a picture of 256 points, 40 ms of sums) in pieces of a few milliseconds
one("function pxWaterTex(N=256){","function*pxWaterTex(N=256){")
one("  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,w=n(u*4,v*4,4),q=","  for(let y=0;y<N;y++){if((y&15)===15)yield;for(let x=0;x<N;x++){const u=x/N,v=y/N,w=n(u*4,v*4,4),q=")
one(".15*q(32,32,32,70);h[y*N+x]=s}\n",".15*q(32,32,32,70);h[y*N+x]=s}}\n")
one("  const M=N-40;for(let y=0;y<N;y++)for(let x=0;x<N;x++){","  const M=N-40;for(let y=0;y<N;y++){if((y&31)===31)yield;for(let x=0;x<N;x++){")
one("D[o+3]=clamp((f((x*3)%N,(y*3)%N)-.5)*2.6*127+127.5,0,255)}\n","D[o+3]=clamp((f((x*3)%N,(y*3)%N)-.5)*2.6*127+127.5,0,255)}}\n")
one("(pxLazy.L=pxLazy.L||[]).push(()=>{if(!use(t))return;const q=f();","let j;const L=pxLazy.L=pxLazy.L||[],st=()=>{if(!j&&!use(t))return;let q=j||f();if(q&&q.next){j=q;const r=q.next();if(!r.done){L.unshift(st);return}q=r.value}")
one("t[k]=q[k];t.needsUpdate=true});return t}function pxLake","t[k]=q[k];t.needsUpdate=true};L.push(st);return t}function pxLake")
# card lamp: what the first view needs is built before the first picture is drawn (start.js, first): the fog waits for nothing more
may("let more=performance.now()-t0<2600&&FRO.L.some(q=>seen(q[0]));","let more=!lateGo.op&&performance.now()-t0<2600&&FRO.L.some(q=>seen(q[0]));")
may("(IN.on||++n<4))return;","(IN.on||++n<(lateGo.op?2:4)))return;")
# card look: frost
may("if(BOOT.hold&&BOOT.hold()){setTimeout(run,150);return}const t0=performance.now();let d;do d=it.next().done;while(!d&&performance.now()-t0<3);if(!d)setTimeout(run,BOOT.el?12:6)}catch(e){E('frost',e)}};setTimeout(run,60)});","const t0=performance.now();let d;do d=it.next().done;while(!d&&performance.now()-t0<3);if(!d)lateGo('frost',run)}catch(e){E('frost',e)}};lateGo('frost',run)});")
x="BOOT.done();// V20 speed: all is built, the clock may run"
one(x,open(H+'/start.js',encoding='utf8').read().rstrip('\n')+'\n'+x)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 speed layer ok')
