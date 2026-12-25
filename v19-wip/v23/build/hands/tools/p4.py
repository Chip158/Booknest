p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("SNW.sc={m,a,t:0,q:0};","SNW.sc={m,a,t:0,h:STICK.id!==null?1:0};")
one("ease:2.5,lock:true});aside(m,a)}","ease:2.5,lock:true});aside(m,a);SNW.yw=a-(SNW.yr<0?-1:1)*1.05}\n// the thumb is still on the stick from pushing: that does not count, a new push (or a long one) does\nconst out_=()=>{const q=SNW.sc,on=STICK.id!==null&&hy(CTL.jx,CTL.jy)>.1;if(!q)return on;if(!on){if(STICK.id===null)q.h=0;return false}return!q.h||q.t>2.4};")
one("const endSc=()=>{if(!SNW.sc)return;SNW.sc=null;","const endSc=()=>{if(!SNW.sc)return;SNW.sc=null;SNW.yw=null;SNW.st=null;")
one("if(SNW.st&&!SNW.ed&&STICK.id!==null&&hy(CTL.jx,CTL.jy)>.1){SNW.st=null;endSc()}if(SNW.ed||SNW.st){","if((SNW.st||SNW.sc)&&!SNW.ed&&out_()){SNW.st=null;endSc()}if(SNW.ed||SNW.st||SNW.sc){CTL.jx=CTL.jy=0;")
one("if(SNW.ed)CTL.jx=CTL.jy=0;visitor","visitor")
one("if(STICK.id!==null&&hy(CTL.jx,CTL.jy)>.1||IN.on||q.t>12||","if(IN.on||q.t>12||")
# invitations: a line on the Today card, a wish of Mocha, and one word from him
one("SNW.ms=+(performance.now()-t_0).toFixed(1)}catch(e){SNW.err","""try{V22DAY.push({k:'v23:snow',e:'\\u26C4',when:()=>SEASON.snowy&&!S.you.snw1&&townHour()>=8&&townHour()<21,x:()=>'Somebody has begun a snowball beside your cabin and left it there. It is round and it is waiting.',b:'go and look',go:()=>f6Walk(55.4,63.4)},
 {k:'v23:snow2',e:'\\u26C4',when:()=>SEASON.snowy&&SNW.men.some(m=>m.d&&!m.nb&&m.ag>0),x:()=>{const m=SNW.men.filter(m=>m.d&&!m.nb&&m.ag>0).pop();return m.ag===1?`${m.n} stood outside all night. Somebody small was with him.`:m.ag===2?`${m.n} has a bird now. Or the bird has him.`:`Somebody has left ${m.n} a cup of something warm.`},b:'say good morning',go:()=>{const m=SNW.men.filter(m=>m.d&&!m.nb&&m.ag>0).pop();if(m)f6Walk(m.x+Math.sin(m.ry)*2.4,m.z+Math.cos(m.ry)*2.4)}})}catch(e){}
// when he hears you rolling, he may want to come and see. A wish like all the others, nothing more
{const f=holCands;holCands=function(at=Date.now()){const L=f.apply(this,arguments);try{const b=SNW.lb;if(Array.isArray(L)&&b&&T-b.T<240&&Math.abs(at-Date.now())<6e4&&!IN.on){const near=(id)=>{const p=byId[id];return p?hy(p.x-b.x,p.z-b.z):1e9},id=['cabin','park','square','promenade'].filter(k=>byId[k]).sort((a,c)=>near(a)-near(c))[0];L.push({p:id||'park',at:[b.x+2.4,b.z+1.6],doing:'watching you roll a snowball',tags:['people','cozy'],need:{fun:30,social:25},hw:11,lines:['Watched a snowball get bigger and bigger. It is the only thing that grows when you push it.','Somebody I like was rolling a snowball. I floated beside it and gave advice. Good advice, I think.']})}}catch(e){}return L}}
SNW.ms=+(performance.now()-t_0).toFixed(1)}catch(e){SNW.err""")
one("SNW.d+=st;roll(b,st,a);","SNW.d+=st;if(!SNW.lb||T-SNW.lb.T>2)SNW.lb={x:bx,z:bz,T};roll(b,st,a);")
open(p,'w',encoding='utf8').write(s)
