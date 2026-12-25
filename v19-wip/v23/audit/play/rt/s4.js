const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
K.files=[];await ev("window.zz=setInterval(()=>{EYE.rest.idle=0},300);1");
for(const [x,z,y] of [[98,42,0],[84,38,0.4],[72,74,-1.2],[20,86,0.6],[-28,76,0],[6,76,3.14],[88,6,3.14],[52,30,1.2],[110,40,0.8],[60,-26,0]]){await where(x,z,y);await W(1800);await K.shot()}
K.sheet(5,300);
