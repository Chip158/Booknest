p='3-more.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
i=s.index(" // the hooks of the rooms rest up there");j=s.index("\n",s.index("pxFog=out(pxFog)}"))
s=s[:i]+r''' // the hooks of the rooms rest up there, the hooks of the street (sky, sun, haze, colours of the night) work as if he stood outside
 const H=STYLE.skyHooks,out=f=>function(){if(!RF.on)return f.apply(this,arguments);const a=IN.on;IN.on=0;try{return f.apply(this,arguments)}finally{IN.on=a}},i=H.indexOf(rsSky),j=H.indexOf(polRoomSky),mine=RF.n0=X.h0==null?H.length:X.h0;
 for(let k=0;k<mine;k++){const f=H[k];if(k===i)H[k]=function(){E(RF.go);if(RF.on)return;return f.apply(this,arguments)};else if(k===j)H[k]=function(){if(RF.on){POLR.lit.k=0;return}return f.apply(this,arguments)};else H[k]=out(f)}
 pxLight=out(pxLight);pxPort=out(pxPort);pxFog=out(pxFog);
 // after dark the strings of bulbs light the deck (the small picture of light of the rooms, up here with the town's strength)
 H.push(()=>E(()=>{if(!RF.on)return;const p=byId.fogwell,na=nightAmt,U=LUM.U,now=performance.now();if(RF.lit!==FGW.F){RF.lit=FGW.F;R.po=wdX.po==null?1:wdX.po;R.lamps(p);RF.t=0}R.po=wdX.po==null?1:wdX.po;if(now>(RF.t||0)){RF.t=now+400;R.paint(p)}
  const e=Math.max(na,LUM.gd||0);U.tlT.value=R.mt;U.tlO.value.set(R.mo[0],R.mo[1],R.mo[2],R.mo[2]);U.tlK.value.x=Math.max(U.tlK.value.x,1.5*e);U.tlK.value.y=FWY[6]+2.4;U.tlK.value.z=FWY[6]+9;U.tlE.value.set(1+.42*na,1+.30*na,1+.14*na);RF.up=1}));
 const back=R.back;R.back=function(){if(RF.on)return;return back.apply(this,arguments)};H.push(()=>{if(!RF.on&&RF.up){RF.up=0;RF.lit=null;E(back)}})}'''+s[j:]
one("STYLE.shadowHalf=0;lens(0)}else STYLE.shadowHalf=0};","STYLE.shadowHalf=0;R.pid=null;lens(0)}else STYLE.shadowHalf=0};")
open(p,'w',encoding='utf8').write(s)
p='1-light.js';s=open(p,encoding='utf8').read()
one("(FGW.cur||1)===1?[[-7,-5.4,5.5,.8]","FGW.cur===6?[[-7.6,-4.0,5,.66],[-3,-4.0,5,.52],[2.6,-4.0,5,.52],[7.6,-4.0,5,.66],[8,-.6,4.6,.5],[-8,-.6,4.6,.5],[-6.5,2.7,5,.6],[-1,2.7,5,.62],[4.6,2.7,5,.62],[6.6,-1.6,3,.5]]:(FGW.cur||1)===1?[[-7,-5.4,5.5,.8]")
one("FXM.nb=1;STYLE.skyHooks.push(()=>E(R.tick));","FXM.nb=1;R.h0=STYLE.skyHooks.length;STYLE.skyHooks.push(()=>E(R.tick));")
open(p,'w',encoding='utf8').write(s)
