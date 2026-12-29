# lead, Dec 29: he smiled while his friend told him that the dog had died, and said "let me see." meanwhile
import re
F='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/mind/mind.js';s=open(F).read();open(F+'.before-lead','w').write(s)
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
r("sad:{m:'wistful'}","sad:{m:'wistful',sd:1}")
r("const f=A.ft>0&&FC[A.face]||A.th>.3&&FC.calm,m=f&&MOODS[f.m]?f.m:''","smile.position.y-=A.my||0;A.my=0;const f=A.ft>0&&FC[A.face]||A.th>.3&&(M.tS?FC.sad:FC.calm),m=f&&MOODS[f.m]?f.m:''")
r("if(A.th>.45){const c=Math.floor(A.th/2.3)%2","if(A.th>.45&&!M.tS){const c=Math.floor(A.th/2.3)%2")
r("const f=A.ft>0&&FC[A.face];if(A.ft>0)A.ft-=dt;let ry=0,rx=0,rz=0,dy=0,sc=1;","const fs=M.tS&&A.th>.3,f=A.ft>0&&FC[A.face]||fs&&FC.sad;if(A.ft>0)A.ft-=dt;let ry=0,rx=0,rz=0,dy=0,sc=1;")
r("if(f){const e=Math.min(1,A.ft*3);","if(f){const e=fs?Math.min(1,(A.th-.3)*3):Math.min(1,A.ft*3);/* something sad: the mouth turns down a little, the lids sink, he bows his head */if(f.sd){smile.scale.set(1-.16*e,.5-1.02*e,1);A.my=-.05*e;smile.position.y+=A.my;for(const q of eyes)q.scale.y*=1-.12*e;rx+=.09*e}")
r("if(A.th>0){A.th+=dt;const h=A.th;/* what somebody looks like who thinks */","if(A.th>0&&M.tS)A.th+=dt;else if(A.th>0){A.th+=dt;const h=A.th;/* what somebody looks like who thinks */")
r("if(A.th>0){if(A.th>1.5&&M.hm<1)","if(A.th>0&&M.tS){/* no hm and no joke while he looks for words for something sad */if(A.th>9&&M.hm<2){M.hm=2;SP.on=0;raw('i am here. i only think slowly.');bubbleT=5}}else if(A.th>0){if(A.th>1.5&&M.hm<1)")
r("think=()=>{A.th=.001;A.ft=0;M.hm=0;tr(","think=()=>{A.th=.001;A.ft=0;M.hm=0;{const q=M.th[M.th.length-1];M.tS=q&&!q[0]&&sadIn(String(q[1]))?1:0}tr(")
r("youSay(t);tr(()=>youExpr('happy',2.4))","youSay(t);tr(()=>youExpr(sadIn(t)?'worried':'happy',2.4))",2)
open(F,'w').write(s);print('ok')
