# ride.py KIND OUT [n] : start the ride by the real button, a picture every few seconds of ride time, to the end
import json,sys,subprocess,urllib.request
k,o=sys.argv[1],sys.argv[2];marks=json.loads(sys.argv[3])
def q(S):return urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=590).read().decode()
pos={'needle':"YOU.x=NEL.dx;YOU.z=NEL.dz+1.6",'wheel':"(()=>{const w=byId.wheel;for(let r=1;r<6.3;r+=.5)for(let a=0;a<6.3;a+=.5){const x=w.x+Math.cos(a)*r,z=w.z+Math.sin(a)*r;if(walkable(x,z)&&youFree(x,z)){YOU.x=x;YOU.z=z;return}}})()",'ferry':"YOU.x=p21DockX();YOU.z=FERRY.dockZ"}[k]
q([{"js":"[...document.querySelectorAll(\"button\")].filter(b=>b.offsetParent&&b.textContent.trim()==\"Close\").forEach(b=>b.click())","wait":700}])
print(q([{"js":"if(TK.open)talkClose();"+pos+";camS.tx=YOU.x;camS.tz=YOU.z;JSON.stringify([YOU.x,YOU.z,walkable(YOU.x,YOU.z)])","wait":1800},{"js":"$('#near').style.display+'|'+$('#near').textContent","snap":"sh/%s-a.png"%o}]))
if k=='ferry':print(q([{"js":"new Promise(r=>{const t=setInterval(()=>{const p=ferryPh();if(p>.86&&p<.97||p>.9){clearInterval(t);r('ph '+p)}},300)})"}]))
print(q([{"tapsel":"#near"},{"wait":1200},{"js":"JSON.stringify({on:P21R.on&&P21R.on.k,wait:P21R.wait,ph:ferryPh()})"}]))
if k=='ferry':print(q([{"js":"new Promise(r=>{const t=setInterval(()=>{if(P21R.on){clearInterval(t);r('aboard '+ferryPh())}},300)})"}]))
fs=['%s-a'%o]
for i,m in enumerate(marks):
    print(m,q([{"js":"new Promise(r=>{const t=setInterval(()=>{if(!P21R.on||P21R.on.t>%s){clearInterval(t);r(JSON.stringify(P21R.on&&{t:P21R.on.t,shot:P21R.on.shot,ph:ferryPh()}))}},150)})"%m,"snap":"sh/%s-%d.png"%(o,i)}]).strip());fs.append('%s-%d'%(o,i))
print(q([{"js":"new Promise(r=>{const t=setInterval(()=>{if(!P21R.on){clearInterval(t);r('ended')}},200)})","wait":2500,"snap":"sh/%s-z.png"%o},{"js":"JSON.stringify({at:[YOU.x,YOU.z],vis:visitor.visible,err:V21P.err,joy:getComputedStyle($('#joy')).display})","errs":1}]));fs.append(o+'-z')
subprocess.run(['python3','sheet.py',o,str((len(fs)+1)//2)]+fs)
