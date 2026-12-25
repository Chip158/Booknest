p='sound.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
one("ready:null,up:4.5,n:0}","ready:null,up:3,n:0,sw:{}}")
one("the whole is 4.5 dB louder","the whole is 3 dB louder")
one("d>30||d<.6)return;const g=k/(1+d*d/64)*Math.min(1,(30-d)/8)","d>24||d<.6)return;const g=k/(1+d*d/49)*Math.min(1,(24-d)/8)")
one("{const f=audBeds;audBeds=function(){","""// nothing is there all the time: every layer comes, stays a while, goes and is missed for a moment. [seconds it stays, seconds it is away, what is left of it then]
const SW={walla:[15,32,8,18,.07],rain:[20,42,10,18,.25],wave:[26,50,10,20,.12],pond:[18,34,14,30,0],air:[7,15,20,45,0]};
const swell=(k,first)=>{const t=A.c.currentTime,w=SW[k],q=X.sw[k]||(X.sw[k]={on:first?1:0,e:t+(first?w[0]+R()*(w[1]-w[0]):R()*w[3]),v:first?1:w[4],t});if(t>q.e){q.on^=1;q.e=t+(q.on?w[0]+R()*(w[1]-w[0]):w[2]+R()*(w[3]-w[2]))}const g=q.on?1:w[4],d=t-q.t;q.t=t;q.v+=(g-q.v)*(1-Math.exp(-d/(q.on?2.4:3.2)));return q.v};
{const f=audBeds;audBeds=function(){""")
one("lay('pond','pond',!ins","const fly=(()=>{try{return typeof OTR==='object'&&OTR.F&&OTR.F.on?Math.max(0,OTR.F.y-1.2):0}catch(e){return 0}})(),up=1-sm(2,12,fly);/* from the yellow plane one hears wind, not people */\n  lay('pond','pond',!ins")
one("z==='park'?.27*pd:0,{});","z==='park'?.27*pd*swell('pond',1)*up:0,{});")
one("*pd,{lp:ins?1500:1500+2600*Math.min(1,w/4)","*pd*swell('walla',1)*up,{lp:ins?1500:1500+2600*Math.min(1,w/4)")
one("lay('wave','wave',sea*.42*pd,","lay('wave','wave',sea*.42*pd*swell('wave',1)*(1-.8*sm(3,18,fly)),")
one("lay('rain','rain',rn*(ins?.10:cov?.36:.60)*(.6+.4*pd),","const sr=swell('rain',1);lay('rain','rain',rn*(ins?.10:cov?.36:.60)*(.6+.4*pd)*sr,")
one("lay('roof','roof',rn*(ins?.42:cov?.5:0),","lay('roof','roof',rn*(ins?.42:cov?.5:0)*sr,")
one("// air: always a little, more with wind, in the park and at night when all is still","// air: a gust now and then, longer ones with wind; nothing between them. In the plane it stays")
one("*(snow?1.3:1))*pd,{lp:snow?1100:2600});","*(snow?1.3:1))*pd*Math.max(swell('air'),.55*sm(1,8,fly))*(1+.5*sm(1,8,fly)),{lp:snow?1100:2600,k:1.4});")
open(p,'w',encoding='utf8').write(s)
