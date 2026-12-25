# python3 -I edits.py IN OUT : V22 FIX2 LENS. Small exact edits on J/town2.html + one block before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:
        print('NOT',n,a[:110]);sys.exit(1)
    s=s.replace(a,b)
# ---- 1 people fade as whole figures: one number per figure, carried by the last number of his joints (it is always 1 otherwise), instead of a rule per point of the picture that left eyes, noses and shoes hanging in the air
one("dots(sh,'min(smoothstep(v2N+.05,v2N+1.25,pd),max(max(1.-v2C,smoothstep(.5,1.15,abs(gl_FragCoord.x-pP.x)/pP.z)),smoothstep(-.6,-.15,pd-pP.w)))',m===WKIT.WKY?V2Y:null);",
"dots(sh,'max(v2C,smoothstep(v2N+.05,v2N+1.25,pd))',m===WKIT.WKY?V2Y:null,m);sh.fragmentShader=sh.fragmentShader.replace('vk=gK;','vk=gK*vWC.a;');sh.vertexShader=sh.vertexShader.replace('#include <skinbase_vertex>','#include <skinbase_vertex>\\n#ifdef USE_SKINNING\\nfloat fgK=boneMatX[3][3];boneMatX[3][3]=boneMatY[3][3]=boneMatZ[3][3]=boneMatW[3][3]=1.;\\n#endif').replace('vWC=aC;','vWC=aC;\\n#ifdef USE_SKINNING\\nvWC.a=fgK;\\n#endif\\n');")
# the crowd: the same number for each passer-by and what he carries; nobody who is gone is drawn or throws a shadow
one("one=i=>{O.multiplyMatrices(BON[i].matrixWorld,INV[i]);O.toArray(M,i*16)}","one=(i,k)=>{O.multiplyMatrices(BON[i].matrixWorld,INV[i]);O.toArray(M,i*16);if(k<1)M[i*16+15]=k}")
one("for(let i=p.B0;i<p.B1;i++)one(i);for(const t of PX.TH)if(t.vis||t.by&&t.by.vis)for(const i of t.J)one(i);","for(let i=p.B0;i<p.B1;i++)one(i,p.fk);for(const t of PX.TH)if(t.vis||t.by&&t.by.vis)for(const i of t.J)one(i,t.by?t.by.fk:1);")
one("function index(){const L=PX.P.filter(p=>p.on&&p.vis)","function index(){const L=PX.P.filter(p=>p.on&&p.vis&&p.fk!==0)")
one("H=PX.TH.filter(t=>t.vis||t.by&&t.by.vis)","H=PX.TH.filter(t=>(t.vis||t.by&&t.by.vis)&&!(t.by&&t.by.fk===0))")
one("if(k++<7&&p.d<24)","if(k++<7&&p.d<24&&!(p.fk<1))")
one("if((t.kind==='dog'||t.set)&&","if((t.kind==='dog'||t.set)&&!(t.by&&t.by.fk<1)&&")
one("sig+=p.i+':'+l+(k<8&&p.d<24?'s':'')+';'","sig+=p.i+':'+l+(k<8&&p.d<24?'s':'')+(p.fk<1?'f':'')+';'")
one("if(p.on&&p.vis&&!p.fix){add(","if(p.on&&p.vis&&!p.fix&&!(p.fk<.5)){add(")
one("if(!o||!o.visible||r.lvl<0||!CHARLOD.vis(o))continue;o.getWorldPosition(v);if(Math.abs(v.x-camS.tx)>70","if(!o||!o.visible||r.lvl<0||r.fk<.5||!CHARLOD.vis(o))continue;o.getWorldPosition(v);if(Math.abs(v.x-camS.tx)>70")
# ---- 2 melting without smearing: the last picture step knows the marked points from the others, so what melts and what stands behind it stay sharp both, and only their share changes (all 16 points were averaged into one: a face behind somebody who was fading looked wiped)
one("if(mm<.985)c=ms;}","if(mm<.985){vec2 u0=(floor(vUv*res)+.5)*lp;vec4 mB=vec4(0.),mG=vec4(0.);for(int y=-1;y<3;y++)for(int x=-1;x<3;x++){vec2 q=vec2(float(x),float(y));vec4 t=texture2D(tDiffuse,u0+q*lp);float w=exp(-1.6*dot(q,q));if(t.a<.75)mB+=vec4(t.rgb,1.)*w;else mG+=vec4(t.rgb,1.)*w;}c=vec4(mG.a<=0.?mB.rgb/mB.a:mB.a<=0.?mG.rgb/mG.a:mix(mG.rgb/mG.a,mB.rgb/mB.a,clamp((1.-mm)*2.,0.,1.)),mm);}}")
# (and the window in what stands before him is a little tighter, with a clear edge instead of a wide foggy one)
one("min(smoothstep(.46,1.,length(","min(smoothstep(.44,.78,length(")
one("min(smoothstep(.46,1.,pr)","min(smoothstep(.44,.78,pr)")
one("S=w<3.6||window.__camfix.wide?A2:A}","S=window.__lens.hid?window.__camfix.B:w<3.6||window.__camfix.wide?A2:A}")
# in a room: a hanging lamp before a face is gone for that moment (a quarter of it stayed, a foggy head in the record shop)
one("q.tg=THR.ph===2?0:v?1:.25}}","q.tg=THR.ph===2?0:v?1:0}}")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip()
one("BOOT.done();// V20 speed","// ==== V22 FIX2 LENS ==== "+B.replace('\n// ==== V22','\n// ====')+"\n// ==== V22 FIX2 LENS END ====\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s);print('fix2 lens ok')
