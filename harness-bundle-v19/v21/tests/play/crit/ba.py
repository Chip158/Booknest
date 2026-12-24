import json,subprocess,urllib.request,os
def q(S):return urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=300).read().decode().strip()
V=[('market','13','2026-12-22'),('needle','13','2026-10-20'),('wheel','13','2027-04-20'),('home','17','2026-12-22'),('cafe','20','2026-11-20'),('station','13','2026-12-22')]
fs={'b':[],'a':[]}
for k,g in (('b','/tmp/v21/play/before.html'),('a','/tmp/v21/play/index.html')):
  for id,h,d in V:
    subprocess.run(['bash','up.sh',h,d],env=dict(os.environ,GAME=g,DIR='/tmp/v21/play/tests/crit/hp'),capture_output=True)
    f='ba-%s-%s'%(k,id)
    print(k,id,q([{"wait":2500},{"js":"WEATHER.kind='rain';WEATHER.t=1e7;1" if h=='20' else "1"},{"js":"try{f6Close()}catch(e){};F6.pend=0;fmGoPlace(byId['%s']);1"%id,"wait":300},{"js":"new Promise(r=>{const t0=performance.now(),k=setInterval(()=>{const a=typeof V21P===\"object\"&&V21P.arv;if(a?a.t>1.45:performance.now()-t0>1700){clearInterval(k);r(1)}},30)})","snap":"sh/%s.png"%f},{"errs":1}]).replace('\n',' '));fs[k].append(f)
subprocess.run(['python3','sheet.py','/tmp/v21/play/shots/final-BA-play.png','6']+fs['b']+fs['a'])
