#!/usr/bin/env python3
# bodies knitted in small pieces. Works on a FINISHED page (after swapkit): python3 -I kit.py PAGE.html (changed in place). Belongs into S/b/char2/src when it is taken over
import sys
f=sys.argv[1];s=open(f,encoding='utf8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
# 1. wkDraw becomes a row of steps: a garment, a hand, the head, the ears, a ruff, the face, the hat
one("function wkDraw(L,o){const c=wkCtx(L),SP=WSP[L.sp],B=c.B;","function wkDraw(L,o){const g=wkDrawG(L,o);let r=g.next();while(!r.done)r=g.next();return r.value}\nfunction*wkDrawG(L,o){const c=wkCtx(L),SP=WSP[L.sp],B=c.B;")
one("if(!WG[k]){console.warn('no garment',k);continue}WG[k](c,wkDef(c,k,o))}","if(!WG[k]){console.warn('no garment',k);continue}WG[k](c,wkDef(c,k,o));yield}")
one("if(L.feet){wBone=c.Ft(s);(WFO[L.feet]||wkFrogFoot)(c,s,c.m.fur,L.feetO||{})}}","if(L.feet){wBone=c.Ft(s);(WFO[L.feet]||wkFrogFoot)(c,s,c.m.fur,L.feetO||{})}yield}")
one("if(L.tail)WTL[L.tail[0]](c,L.tail[1]||{});if(L.own)L.own(c,null);if(L.hold&&(WHI||L.holdFar))L.hold(c);","if(L.tail){WTL[L.tail[0]](c,L.tail[1]||{});yield}if(L.own){L.own(c,null);yield}if(L.hold&&(WHI||L.holdFar)){L.hold(c);yield}")
one("paint=(x,y,z)=>SP.paint(c,x,y,z),hd=L.hd||SP.hd||[0,0];const iH=wi;","paint=(x,y,z)=>SP.paint(c,x,y,z),hd=L.hd||SP.hd||[0,0];yield;const iH=wi;")
one("wBone=c.J(2)}SP.ears(h,c);wBone=c.J(2);if(SP.extra)SP.extra(h,c);","wBone=c.J(2)}yield;SP.ears(h,c);wBone=c.J(2);yield;if(SP.extra)SP.extra(h,c);")
one("for(const r of SP.ruffs||[])wkRuff(h,hide,paint,Object.assign({lt:c.lt},r));","for(const r of SP.ruffs||[]){yield;wkRuff(h,hide,paint,Object.assign({lt:c.lt},r))}yield;")
one("  if(L.hat)WHAT[L.hat[0]](c,h,L.hat[1]||{});if(SP.hair)SP.hair(c,h);if(L.own)L.own(c,h);","  yield;if(L.hat){WHAT[L.hat[0]](c,h,L.hat[1]||{});yield}if(SP.hair){SP.hair(c,h);yield}if(L.own)L.own(c,h);")
# 2. wkFill the same way (its own words, with yield* in front of the drawing)
i=s.index("function wkFill(u,hi,o){");j=s.index("\n// look = a name in FOLKB or a look table.",i);F=s[i:j]
G=F.replace("function wkFill(u,hi,o){","function*wkFillG(u,hi,o){");assert G.count("D=wkDraw(L)")==4;G=G.replace("D=wkDraw(L)","D=yield*wkDrawG(L)")
J=r"""
// a body in pieces: between two pieces everything on the work table is put aside, so whoever else builds something meanwhile (an umbrella, his hood) finds it empty. Same numbers, same order: the finished body is the same in every bit.
// WKJ.off=1: the old way (tests). WKJ.ms: how long one picture may work on it
const WKJ={j:null,off:0,ms:4,n:0,drop:0},wkTb=[[wP,3],[wNn,3],[wC,4],[wM,4],[wU,2],[wT,4],[wF,2],[wG,4],[wSi,4],[wSw,4]];
function wkAway(){const n=wn,A=n?wkTb.map(q=>q[0].slice(0,n*q[1])):null,I=wi?wI.slice(0,wi):null,r={n,k:wi,A,I,h:WHI,q:WQK,d:WQN,b:wBone,o:[WO[0],WO[1],WO[2],WO[3]],V:WV.slice(),W:WB.slice()};wn=wi=0;WHI=WQK=1;WQN=.55;wBone=null;WO[0]=WO[1]=WO[2]=0;WO[3]=1;return r}
function wkBack(r){if(r.A)wkTb.forEach((q,i)=>q[0].set(r.A[i]));if(r.I)wI.set(r.I);wn=r.n;wi=r.k;WHI=r.h;WQK=r.q;WQN=r.d;wBone=r.b;for(let i=0;i<4;i++)WO[i]=r.o[i];WV.set(r.V);for(let i=0;i<WB.length;i++)WB[i]=r.W[i]}
function*wkJobG(u,hi,o){const L=u.wk.L,g=wkFillG(u,hi,o);let a=null,t=performance.now();for(;;){if(a){wkBack(a);a=null}const r=g.next();if(r.done)break;if(performance.now()-t<WKJ.ms)continue;a=wkAway();yield;t=performance.now();if(u.wk.L!==L||(hi?u.wk.bn:u.wk.bf)){WKJ.drop++;return false}}if(typeof krTop==='function'&&(u.kr||u.wk.L.kr)){krTop(u);krParts(u,hi)}WKJ.n++;return true}
"""
s=s[:j]+"\n"+G+J+s[j:]
# 3. the queue: one body is begun, and every picture works on it for four milliseconds, nine when he can see that somebody is missing
one("if(!b||bs>=1e8)return null;wkFill(b,bh);return b.wk.id+(bh?' near':' far')}","if(idle!==1&&!WKJ.off&&WKJ.j){const q=WKJ.j;if(q.b!==b&&b&&bs<1e3&&!q.w){/* somebody he can see now goes first */q.g.return();WKJ.j=null}else{WKJ.ms=q.w||q.b===b&&bs<1e3?9:4;if(q.g.next().done)WKJ.j=null;return q.b.wk.id}}if(!b||bs>=1e8)return null;if(idle===1||WKJ.off){wkFill(b,bh);return b.wk.id+(bh?' near':' far')}WKJ.ms=bs<1e3?9:4;/* somebody he is looking at comes sooner */WKJ.j={b,w:bs<1e3?1:0,g:wkJobG(b,bh)};if(WKJ.j.g.next().done)WKJ.j=null;return b.wk.id+(bh?' near':' far')}")
one("return{wkMake,wkPose,","return{WKJ,wkJobG,wkFill:(u,h)=>wkFill(u,h),wkMake,wkPose,")
# 4. the start: before the first picture only the shaders of the first view are handed over (three at a time), the others follow one by one; the view goes to the graphics chip in larger parts
one("if(khr){const n0=PR.length;for(let i=0;i<L.length;i+=3){part(i,i+3,1);yield}","if(khr){const n0=PR.length;for(let i=0,s=BOOT.el?3:1;i<L.length;i+=s){part(i,i+s,1);yield}")
one("yield*pfDraw(Q,pfLights(),14,[","yield*pfDraw(Q,pfLights(),lateGo.op?40:14,[")
# (these unseen drawings only bring shapes, pictures and shaders to the chip: a corner of 24 points is enough, no point of the screen is painted for nothing)
one("try{renderer.setRenderTarget(TIER.rt||rt);PF.r0.call(renderer,scene,camera)}finally{PF.rn=0;sun.castShadow=s0;","const RT=TIER.rt||rt,vp=RT.viewport.clone();RT.viewport.set(0,0,24,24);try{renderer.setRenderTarget(RT);PF.r0.call(renderer,scene,camera)}finally{RT.viewport.copy(vp);PF.rn=0;sun.castShadow=s0;")
# 5. the older start of v22 (written anew in start.js of this card) is taken out
i=s.index("{const old=pfBoot,khr=()=>");j=s.index("// bodies for people nobody sees yet wait until the town is on the screen",i);assert j-i<6000;s=s[:i]+s[j:]
open(f,'w',encoding='utf8').write(s);print('kit in pieces ok')
