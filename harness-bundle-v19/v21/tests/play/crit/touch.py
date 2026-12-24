# real fingers on real pixels: for each kind, stand in front of it with the normal camera, touch the pixel, read what answered
import json,urllib.request
def q(S):return urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=200).read().decode().strip()
q([{"js":"WEATHER.kind='rain';WEATHER.t=1e7;1"}]);ok=0
for k in ['tree','lamp','bell','puddle','bench','fountain','duck','mailbox','clock','needle','lighthouse','troll','station','pumpkin','chimes','bikes','wheel','ferry','cat']:
  js="""(()=>{const A=P21T.find(a=>a.id==='%s');let L;try{L=A.pts()}catch(e){}if(!L||!L.length)return 'none';let best=null;const far=/lighthouse|troll|station|wheel|ferry|clock|needle/.test('%s')?[16,22,12]:[6,8,5];for(let i=0;i<Math.min(L.length,40)&&!best;i++){const p=A.pt(L[i]);for(const f of far)for(let k=0;k<24;k++){const a=k*.262,x=p[0]+Math.cos(a)*f,z=p[2]+Math.sin(a)*f;if(walkable(x,z)&&youFree(x,z)&&!inFoot(x,z,.6)){best=[x,z,p];break}}}if(!best)return 'nospot';const [x,z,p]=best;if(YOU.seat)youStand();YOU.x=x;YOU.z=z;YOU.yaw=Math.atan2(p[0]-x,p[2]-z);camS.yaw=YOU.yaw+Math.PI;CTL.h=camS.yaw;camS.tx=x;camS.tz=z;camS.pitch=p[1]>5?.02:.25;window.__p=p;return 'k'})()"""%(k,k)
  r=q([{"js":js,"wait":1300}])
  if r!='k':print(k,r);continue
  s=json.loads(q([{"js":"const v=new THREE.Vector3(__p[0],__p[1],__p[2]).project(camera);window.__n=V21P.tapMs.length;JSON.stringify([(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight,v.z<1])"}]))
  x,y=s[0],s[1]
  if not(s[2] and 5<x<385 and 90<y<620):print(k,'not in the picture',s);continue
  g=q([{"tap":[x,y]},{"wait":500},{"js":"JSON.stringify(V21P.tapMs.slice(__n))"}]);print(k,[round(x),round(y)],g);ok+=k in g
print('answered',ok,q([{"js":"V21P.err+''","errs":1}]))
