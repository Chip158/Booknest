# arr.py OUT [ids] : "Take me there" for each place: the picture at 1.5 s, and the normal camera after it
import json,sys,subprocess,urllib.request
o=sys.argv[1];ids=sys.argv[2].split(',')
def q(S):return urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=590).read().decode()
fs=[]
q([{"js":"window.__at=t=>new Promise(r=>{const k=setInterval(()=>{const a=V21P.arv;if(!a||a.end||a.t>=t){clearInterval(k);r('t '+(a&&a.t))}},40)});try{for(const p of PLACES)S.known&&0}catch(e){}'k'"}])
for i in ids:
    js="fmGoMocha();1" if i=='mocha' else "fmGoPlace(byId['%s']);1"%i
    print(i,q([{"js":"[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.textContent.trim()=='Close').forEach(b=>b.click());try{f6Close()}catch(e){};F6.pend=0"},{"js":js},{"js":"__at(1.6)","snap":"sh/%s-%s.png"%(o,i)},{"js":"(()=>{const v=new THREE.Vector3(YOU.x,navFloor(YOU.x,YOU.z),YOU.z).project(camera);return 'feet '+[((v.x+1)/2).toFixed(2),((1-v.y)/2).toFixed(2)]+' fov '+camera.fov.toFixed(0)})()"},{"wait":3600,"snap":"sh/%s-%s2.png"%(o,i)},{"js":"JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),walkable(YOU.x,YOU.z),youFree(YOU.x,YOU.z),camera.fov,V21P.err])"}]).replace('\n',' '))
    fs+=['%s-%s'%(o,i),'%s-%s2'%(o,i)]
print(q([{"errs":1}]))
n=len(ids);c=(n+1)//2 if n>7 else n
a=fs[0::2];b=fs[1::2]
if n>7: subprocess.run(['python3','sheet.py',o+'A',str(c)]+a[:c]+b[:c]);subprocess.run(['python3','sheet.py',o+'B',str(n-c)]+a[c:]+b[c:])
else: subprocess.run(['python3','sheet.py',o+'A',str(c)]+a+b)
