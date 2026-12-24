import json,sys,subprocess
# cam.py OUT COLS "x,y,z,lx,ly,lz" ...
o,c,v=sys.argv[1],sys.argv[2],sys.argv[3:]
S=[{"js":"if(!window.__fc){window.__fc=1;const b0=fsBend;fsBend=function(){const c=window.__c;if(c){camera.position.set(c[0],c[1],c[2]);camera.lookAt(c[3],c[4],c[5]);skyDome.position.copy(camera.position);visitor.visible=!window.__nv}return b0.apply(this,arguments)}}'k'"}]
for i,q in enumerate(v):S+=[{"js":"window.__c=[%s];'c'"%q,"wait":900,"snap":"sh/c%d.png"%i}]
S+=[{"js":"window.__c=null;'c'"}]
open('/tmp/v21/play/tests/crit/_c.json','w').write(json.dumps(S))
print(subprocess.run(['python3','q.py','-f','_c.json'],capture_output=True,text=True).stdout[-300:])
subprocess.run(['python3','sheet.py',o,c]+['c%d'%i for i in range(len(v))])
