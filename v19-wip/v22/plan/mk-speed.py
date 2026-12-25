#!/usr/bin/env python3
# python3 mk.py OUTDIR [part.js ...] : base.html + the small edits + the blocks, then the new people with the test door
import sys,subprocess,os
S='/tmp/claude-0/s/506499491324/scratchpad';H=S+'/v22/audit/speed/'
W=S+'/v22/plan-work/';out=sys.argv[1];parts=sys.argv[2:] or ['speed.js','fst.js','last.js']
s=open(os.environ.get('BASE',S+'/v22/base.html')).read()
def ed(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
# 1. a counter: how many matrices were really worked out (pfUMW's walk)
ed("k[13]=e[13]};\n P.add=function(){","k[13]=e[13];PF.mc++};\n P.add=function(){")
ed("const PF={on:1,","const PF={mc:0,on:1,")
# 2. baked pieces of a place that is out of the picture are not checked
ed("for(let gi=0;gi<PF.L.length;gi++){const g=PF.L[gi];if(g.dead)continue;","for(let gi=0;gi<PF.L.length;gi++){const g=PF.L[gi];if(g.dead)continue;if(g.on&&PF.skip1&&PF.skip1(g))continue;/* V22 speed */")
# 3. the bare shadow drawing of three.js, for the block below
ed("function pfShadow(){const S=PF.sm=renderer.shadowMap,f0=S.render,","function pfShadow(){const S=PF.sm=renderer.shadowMap,f0=PF.f0=S.render,")
# 4. his own shadow goes along sixty times a second when the picture does (it costs a few draws now)
ed("(C.who==='you'||C.who==='wall'||(st&&mv>1)?30:mv>1?15:8)","(C.who==='you'||C.who==='wall'||(st&&mv>1)?(C.who==='you'&&GOV.cap>=60&&!SPD.off.shadow?60:30):mv>1?15:8)")
# 5. the first hint of a new game measured itself at every picture while it was not laid out
ed("if(now-TAMH.rT>1000||!TAMH.r){","if(now-TAMH.rT>1000||TAMH.r===undefined){")
# 6. the start: shaders are handed over during the build and nobody waits for them there; what stands far from the opening place waits until the town is on the screen
ed("function*compG(roots,cam,scn,cs){","const FSTA={log:{},K:[]};\nfunction*compG(roots,cam,scn,cs,kick){")
ed("if(khr){const n0=PR.length;for(let i=0;i<L.length;i+=3){part(i,i+3,1);yield}","if(khr){const n0=PR.length;for(let i=0;i<L.length;i+=3){part(i,i+3,1);yield}for(const p of PR.slice(n0))FSTA.K.push(p);if(kick)return L.length;")
ed("W=PR.slice(n0).map(p=>p.program);while(W.length&&performance.now()-t<5000){","W=[];{const Z=renderer.properties,U=new Set();for(const o of L)for(const m of [].concat(o.material)){const q=m&&Z.get(m).programs;if(q)for(const p of q.values())U.add(p)}for(const p of FSTA.K)if(U.has(p))W.push(p.program);FSTA.K=FSTA.K.filter(p=>!U.has(p))}while(W.length&&performance.now()-t<5000){")
ed("await BOOT.run(compG(),.66)","await BOOT.run(compG(null,null,null,null,1),.66)")
ed("await BOOT.run(compG(),.78)","await BOOT.run(compG(null,null,null,null,1),.78)")
ed("await BOOT.run(compG(tmp))","await BOOT.run(compG(tmp,null,null,null,1))")
ed(" return B})();\nfunction gRun(g)"," // work for the market end of town and for the rooms: at once only if he opens the game there, else when the town is on the screen\n B.calm=f=>B.late(()=>{const R0=B.R.setTimeout,w=()=>{if(B.el&&!(IN.on&&!/^(home|cabin)$/.test(IN.pid||''))&&(IN.on||Math.hypot(camS.tx+34,camS.tz+16)>60))R0.call(W,w,120);else f()};w()});\n return B})();\nfunction gRun(g)")
ed("BOOT.late(GUM.run);","BOOT.calm(GUM.run);")
for a in ("BOOT.late(()=>{const q=INPX.paint(),","BOOT.late(()=>{const q=MHALL.paint(),","BOOT.late(()=>{const B={},st=()=>{const t0=performance.now();let more=true;","BOOT.late(()=>{const st=()=>{const t0=performance.now();while(performance.now()-t0<5){if(!inLateG)"):
    ed(a,a.replace("BOOT.late(","BOOT.calm("))
# 8. a place that has to be baked again (a wreath, a door sign, a new season) used to stop everything for 50 to 300 ms: now it is baked in slices of 3 ms while its pieces are drawn one by one, as before
ed("function pfBake(g){PF.idn=g.idn;","function pfBake(g){return gRun(pfBakeG(g))}\nfunction pfStep(ms){const j=PF.job,t=performance.now();let r;do r=j.it.next();while(!r.done&&performance.now()-t<ms);if(r.done){PF.job=null;if(!r.value){pfSwap(j.g,0);j.g.dead=1}}}\nfunction*pfBakeG(g){PF.idn=g.idn;")
ed(" S.forEach((s,si)=>{const o=s.o,G=s.g,ms=s.a||[o.material]"," for(let si=0;si<S.length;si++){if(si&3);else if(si)yield;const s=S[si],o=s.o,G=s.g,ms=s.a||[o.material]")
ed("if(o.castShadow)b.sh.push([si,0,iv]);nodes.push(o);return}","if(o.castShadow)b.sh.push([si,0,iv]);node(o);continue}")
ed("for(const q of [o,...s.up])if(!NS.has(q)){NS.add(q);nodes.push(q)}});\n B.forEach(b=>{const E=","for(const q of [o,...s.up])if(!NS.has(q)){NS.add(q);node(q)}}\n for(const b of B.values()){yield;const E=")
ed("root.add(m);g.mesh.push(m)});\n","root.add(m);g.mesh.push(m)}\n")
ed("g.A=new Float64Array(nodes.length*10);nodes.forEach((o,i)=>{const p=o.position,q=o.quaternion,s=o.scale;g.A.set([p.x,p.y,p.z,q._x,q._y,q._z,q._w,s.x,s.y,s.z],i*10)});","g.A=Float64Array.from(AT);")
ed("Q=[],qi=new Map(),nodes=[],NS=new Set(),S=g.S=","Q=[],qi=new Map(),nodes=[],AT=[],node=o=>{const p=o.position,q=o.quaternion,s=o.scale;nodes.push(o);AT.push(p.x,p.y,p.z,q._x,q._y,q._z,q._w,s.x,s.y,s.z)},NS=new Set(),S=g.S=")
ed("if(g.dead)continue;if(g.on&&PF.skip1&&PF.skip1(g))continue;/* V22 speed */","if(g.dead||PF.job&&PF.job.g===g)continue;if(g.on&&PF.skip1&&PF.skip1(g))continue;/* V22 speed */")
ed("if(bake&&(now-g.t>1500||busy)){bake=0;","if(bake&&!PF.job&&(now-g.t>1500||busy)){bake=0;")
ed("if(!pfBake(g)){pfSwap(g,0);g.dead=1}}}\n","PF.job={g,it:pfBakeG(g)}}}\n if(PF.job)pfStep(3);\n")
ed("if(!pfBake(g))return null;if(g.gain<1&&!g.idn){for(const m of g.mesh)","if(PF.defer){PF.Q.push(g);return g}if(!pfBake(g))return null;if(g.gain<1&&!g.idn){for(const m of g.mesh)")
ed("const PF={mc:0,on:1,","const PF={mc:0,Q:[],job:null,defer:0,on:1,")
# 8b. a baked place counts how often a piece that throws a shadow was put away or came back (the still shadow map asks)
ed("const s=put(m._S);m.userData.pfs=[s,at-s];","const s=put(m._S);if(m.userData.pfs&&m.userData.pfs[1]!==at-s)PF.sc=(PF.sc||0)+1;m.userData.pfs=[s,at-s];")
# 9. the painted sky (mountains, clouds: a fifth of a second of arithmetic, four fifths on a slow phone) is worked out beside the page, on the phone's second core, while the town is built. No worker allowed here? Then as before
import re
m=re.search(r"\nconst PX_CL=\[.*?\];\n",s);assert m;s=s.replace(m.group(0),"\n",1)
ed("const R=seeded(206);\n","const R=seeded(206);"+m.group(0)+'''const SPW=(()=>{const O={},G={m:pxRidgeTex,c:pxCloudTex};try{const u=URL.createObjectURL(new Blob(['const THREE={DataTexture:function(d,w,h){this.d=d;this.w=w;this.h=h}},clamp='+clamp+',PX_CL='+JSON.stringify(PX_CL)+';'+[seeded,pxNoise,pxRidgeTex,pxCloudTex].join('\\n')+';for(const [k,g] of [["m",pxRidgeTex],["c",pxCloudTex]]){const q=g();let r;do r=q.next();while(!r.done);const t=r.value;postMessage([k,t.d.buffer,t.w,t.h],[t.d.buffer])}'],{type:'text/javascript'})),w=new Worker(u);
  const F={};for(const k in G)O[k]=new Promise(f=>{F[k]=f});w.onmessage=e=>{F[e.data[0]](e.data);if(e.data[0]==='c'){w.terminate();URL.revokeObjectURL(u)}};w.onerror=e=>{for(const k in F)F[k](null);if(e.preventDefault)e.preventDefault()}}catch(e){}
 return{n:0,tex:async(k,p)=>{const r=O[k]?await Promise.race([O[k],new Promise(f=>BOOT.R.setTimeout.call(window,()=>f(null),900))]):null;BOOT.t=performance.now();if(!r)return BOOT.run(G[k](),p);SPW.n++;const t=new THREE.DataTexture(new Uint8Array(r[1]),r[2],r[3],THREE.RGBAFormat);t.wrapS=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t}}})();
''')
ed("U.mT.value=await BOOT.run(pxRidgeTex(),.86);U.cT.value=await BOOT.run(pxCloudTex(),.9);","U.mT.value=await SPW.tex('m',.86);U.cT.value=await SPW.tex('c',.9);")
# 10. the opening picture used to stay up to 6 seconds longer, until every shop front and the whole market stood, even when the game opens in Mocha's living room: now only for what is near the opening place
ed("BOOT.show=()=>{if(BOOT.el&&!(FRO.lt.done&&(!V21.mk||V21.mk.lt.done))){","const need=()=>{if(IN.on&&IN.ph==='idle')return false;const d=(x,z)=>Math.hypot(camS.tx-x,camS.tz-z);return !FRO.lt.done&&PLACES.some(p=>V21.front[p.id]&&d(p.x,p.z)<60)||!!V21.mk&&!V21.mk.lt.done&&d(-34,-16)<60};BOOT.show=()=>{if(BOOT.el&&need()){")
# 7. the opening picture: the last view, behind the bobbing Mocha, before the big script is even read
ed('<div class="bb"><i id="bootB"></i></div></div></div>','<div class="bb"><i id="bootB"></i></div></div></div>'+open(H+'last-head.html').read().strip())
x=''.join(open(H+p).read().rstrip('\n')+'\n' for p in parts)
ed("BOOT.done();// V20 speed: all is built, the clock may run",x+"BOOT.done();// V20 speed: all is built, the clock may run")
for f in ('starts','start'):
    pass
os.makedirs(W+out,exist_ok=True);open(W+out+'/src.html','w').write(s)
r=subprocess.run(['node','swapkit.js','--base',W+out+'/src.html','--out',W+out,'--test','--quiet'],cwd=S+'/b/char2',capture_output=True,text=True);print((r.stdout+r.stderr)[-300:].strip())
if r.returncode==0 and os.environ.get('NOPOST')!='1':print(subprocess.run(['python3',H+'post.py',out],capture_output=True,text=True))
sys.exit(r.returncode)
