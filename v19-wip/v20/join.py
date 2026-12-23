# join.py IN OUT : text repairs for the fully merged file + the JOIN block (before the last save line). Stops when an anchor is not found exactly once.
import sys,re
s=open(sys.argv[1],encoding='utf8').read()
R=[
("<p>He's a small ghost who just moved into a little house in Rain City.</p><p>He lives his own life here, every hour, whether you're watching or not.</p><p>Watch him wander, text him from 📱, or tap 🚶 to walk over and say hi.</p>",
 "<p>He's a small ghost who just moved to Rain City. He lives his own life here, whether you're watching or not.</p><p>Text him any time, or walk over and say hi.</p>"),
("t.textContent='🕯️ power out · '+t.textContent.split(' · ').slice(1).join(' · ')","t.textContent=document.body.classList.contains('flcalm')?'🕯️ power out':'🕯️ power out · '+t.textContent.split(' · ').slice(1).join(' · ')"),
("shadowBlob.visible&&shadowBlob.position.y<.17)shadowBlob.position.y=.172;","shadowBlob.visible)shadowBlob.position.y=Math.max(shadowBlob.position.y,navFloor(shadowBlob.position.x,shadowBlob.position.z)+.018);"),
("floorAt=function(x,z){const f=f0(x,z);if(f!==.12)return f;const k=.12+.183*moKerb(x,z);","floorAt=function(x,z){return f0(x,z);const f=.12,k=.12+.183*moKerb(x,z);"),
("logM:new ToonM({color:'#ffffff'})","logM:(m=>{m.userData.port=1;return m})(new ToonM({color:'#ffffff'}))"),
("smoothstep(.20,.33,pd/pP.w))<pxB2","max(smoothstep(.20,.33,pd/pP.w)*step(7.,pP.w),smoothstep(1.5,3.1,pd)*step(pP.w,7.)))<pxB2"),
("{float pr=length((gl_FragCoord.xy-pP.xy)/vec2(pP.z,pP.z*1.35));if(min(","{float pr=length((gl_FragCoord.xy-pP.xy)/vec2(pP.z,pP.z*1.35))*mix(.5,1.,clamp((pP.w-3.)*.2,0.,1.));if(min("),
]
for a,b in R:
    n=s.count(a)
    if n!=1: sys.exit('anchor found %d times: %s'%(n,a[:70]))
    s=s.replace(a,b)
a='try{window.__mocha.sv=()=>SV;'
if s.count(a)!=1: sys.exit('save line not found')
import os
s=s.replace(a,open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'join.js'),encoding='utf8').read()+a)
open(sys.argv[2],'w',encoding='utf8').write(s);print('join ok')
