p='src/body.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:110]))
    s=s.replace(a,b)
# a stretch with the hands in the small of the back; both arms in the air read as shouting (from behind, at the rail)
one("""  stretch:{d:2.8,a:2,f(o,t,e,l){const u=sm(.1,1,t)*(1-sm(2,2.35,t));o.cp-=.16*u;o.hp-=.2*u;o.dip-=.02*u;o.br+=u;o.A[0]=['up',u,0];o.A[1]=['up',u*.97,0];o.cr+=.07*Math.sin(t*2.2)*u;if(u>.55){o.eye='closed';o.mo='o'}if(t>2.25){o.dip+=.05*env(t-2.25,.55,.12,.4);o.cp+=.07*env(t-2.25,.55,.12,.4)}}},""",
"""  stretch:{d:2.8,a:2,f(o,t,e,l){const u=sm(.1,.9,t)*(1-sm(1.9,2.4,t));o.cp-=.17*u;o.hp-=.16*u;o.dip-=.012*u;o.br+=u;o.A[0]=['small_',u,0];o.A[1]=['small_',u*.97,0];o.cr+=.05*Math.sin(t*2.2)*u;if(u>.55){o.eye='closed';o.mo='o'}if(t>2.3){o.dip+=.03*env(t-2.3,.5,.12,.3);o.cp+=.05*env(t-2.3,.5,.12,.3)}}},""")
one("""  knee:(q,s,t,k)=>""","""  small_:(q,s,t,k)=>{const y=q.B.hip[1]+(q.B.waist-q.B.hip[1])*.55,R=q.c.S.at(y);return{T:[s*(R[0]*.72+.03),y,R[3]-R[2]*.72-.05-(q.L.thick||0)],p:[s*1,.05,-.55],f:[-s*.75,-.45,-.25],n:[-s*.25,0,1]}},
  chin:(q,s,t,k)=>{const H=q.c.hd,r=q.L.hs||1;return{T:[H[0]+s*.07*r,H[1]-.31*r,H[2]+.3*r],p:[s*.75,-1,.05],f:[-s*.3,.95,-.05],n:[-s*.25,.15,-1]}},
  halt:(q,s,t,k)=>({T:at(q,s,.06+.1*k,-.3,.5),p:[s*.7,-.9,-.2],f:[s*.08,1,.18],n:[-s*.12,.05,1]}),
  warm:(q,s,t,k)=>({T:at(q,s,-.24+.03*Math.sin(t*1.3+s),-.34+.03*Math.sin(t*.9+s*.6)+.12*k,.6),p:[s*.85,-.75,-.2],f:[-s*.05,.62,.75],n:[-s*.12,-.62,.75]}),
  touch:(q,s,t,k)=>q.ual.tp.at(q,s,t),
  knee:(q,s,t,k)=>""")
one("nod:{d:.75,a:0,f(","nod:{d:.75,a:0,say:1,f(")
one("  laugh:{d:1.7,a:0,f(","  laugh:{d:1.7,a:0,say:1,f(")
one("  notice:{d:1.1,a:0,f(","  notice:{d:1.1,a:0,say:1,f(")
one("BDY.HB=HB;BDY.HND=HND;","""// answers: what somebody does while he says it, and how the other one takes it (say:1 = also in the middle of a talk)
Object.assign(HB,{
  ask:{d:1.7,a:1,say:1,f(o,t,e,l){o.A[l]=['open',e*.95,.4*env(t-.3,.8,.2,.4)];o.hr+=(l?1:-1)*.13*e;o.hp-=.04*e;o.cp+=.04*e;o.brow='up'}},
  thanks:{d:1.9,a:1,say:1,f(o,t,e,l){const b=env(t-.35,1.1,.3,.45);o.A[l]=['chest',e,0];o.cp+=.15*b;o.hp+=.17*b;o.dip+=.012*b;o.eye=b>.4?'happy':0;o.mo='grin'}},
  nope:{d:1.6,a:1,say:1,f(o,t,e,l){const k=Math.sin(t*8.6);o.A[l]=['halt',e*.95,.5+.5*k];o.hy+=.2*k*e;o.hr+=(l?-1:1)*.05*e;o.cp-=.03*e;o.brow='worry';o.mo='flat'}},
  joke:{d:1.9,a:2,say:1,f(o,t,e,l){const b=t>1?Math.abs(Math.sin(t*12))*(1-sm(1.4,1.9,t)):0;o.A[0]=['shrug',e,0];o.A[1]=['shrug',e,0];o.sh+=.045*e;o.hr+=.12*e;o.cp-=.03*e;o.dip+=.02*b;o.brow='up';o.mo='grin';if(t>1)o.eye='happy'}},
  kind:{d:1.8,a:1,say:1,f(o,t,e,l){const b=env(t-.5,1,.3,.4);o.A[l]=['chest',e*(1-sm(.75,1.05,t)),0];if(t>.75)o.A[l]=['open',e,.6*b];o.cp+=.06*e;o.hr+=(l?.08:-.08)*e;o.mo='grin';if(t>.9)o.eye='happy'}},
  yes:{d:1.1,a:0,say:1,f(o,t,e,l){o.hp+=.17*Math.max(0,Math.sin(t*11.5))*e;o.dip+=.008*e;o.mo='grin';o.brow='up'}},
  think:{d:1.7,a:1,say:1,f(o,t,e,l){o.A[l]=['chin',e,0];o.hr+=(l?1:-1)*.12*e;o.hy+=(l?.14:-.14)*e;o.hp-=.06*e;o.gy=.65*e;o.brow='up';o.mo='flat'}},
  touched:{d:2.1,a:1,say:1,f(o,t,e,l){const b=env(t-.2,1.6,.4,.5);o.A[l]=['chest',e,0];o.sh+=.03*b;o.hr+=(l?.14:-.14)*b;o.hp-=.03*b;o.cp+=.03*b;o.br+=.6*b;if(t<.45)o.wide=e;if(t<.5)o.brow='up';else o.eye='happy';o.mo='smile'}},
  bow:{d:1.4,a:0,say:1,f(o,t,e,l){const b=env(t,1.3,.4,.5);o.cp+=.16*b;o.hp+=.18*b;o.mo='grin';if(b>.5)o.eye='happy'}}});
BDY.HB=HB;BDY.HND=HND;""")
# whoever carries something in the hand itself (a bag, a cup, a lamp) keeps that hand
one("if(props(q)[i])return 0;return A.o&&","if(props(q)[i])return 0;return A.o&&")
one("function free(q,i){if(BDY.busy&&BDY.busy(q,i))return 0;const m=q.am[i];","function free(q,i){if(BDY.busy&&BDY.busy(q,i))return 0;const m=q.am[i];if(q.R.grip[i].children.length)for(const c of q.R.grip[i].children)if(c.visible)return 0;")
one("return u.al={g,h,","return q.ual=u.al={tp:null,tv:0,tw:rr(1,4),te_:0,g,h,")
# look: the thing he touches
one("  if(al.gk==='p'&&al.gn>0)al.gn=0;\n  if(al.gn>0)return;","  if(al.gk==='p'&&al.gn>0)al.gn=0;\n  if(al.gn>0)return;\n  if(al.tp&&al.tv>.3&&rn()<.72){set('t',al.tp.look(),rr(1.4,3.4));al.gnew=1;return}")
# nobody waves or raises his brows at him in the middle of a scene
one("if(t-al.seen>30&&!al.hb&&!go){","if(t-al.seen>30&&!al.hb&&!go&&!W.sc&&!al.tp){")
# habits: answers go on while the talk is open; no habit with a hand that rests on something
one("if(al.ht>=al.hd||!quiet&&al.hb!=='laugh'&&al.hb!=='nod'){","if(al.ht>=al.hd||!quiet&&!(h.say&&al.md!=='go')){")
one("if(!quiet)return;if((al.hn-=dt)>0)return;al.hn=rr(3.5,11);const L=[","if(!quiet)return;if(al.tp){al.hn=Math.max(al.hn,2.5);return}if((al.hn-=dt)>0)return;al.hn=rr(3.5,11);const L=[")
# the hands on the town: after the words, before the weight
one("  if(u.you){if(go&&st.run)al.ex=","  touch(u,al,dt,t,near&&!hop&&!W.sc&&(idle||seat)&&!(BDY.hush&&BDY.hush(u,g)));\n  if(u.you){if(go&&st.run)al.ex=")
one("const o=al.o=NIL(),z=al.big;if(lie){","const o=al.o=NIL(),z=al.big;al.cd=cd;if(BDY.eco&&cd>10&&!u.you||lie){")
open(p,'w',encoding='utf8').write(s)
