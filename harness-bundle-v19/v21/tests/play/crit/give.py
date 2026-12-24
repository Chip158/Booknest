import json,urllib.request,subprocess
def q(S):
    r=urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=590).read().decode();print(r.strip());return r
q([{"js":"window.__hold=setInterval(()=>{if(G.mode==='activity'&&G.act&&G.act.tst)G.timer=60},400);G.mode='idle';G.act=null;G.x=-24;G.z=22;startAct({p:'square',at:[-24,20],doing:'watching the fountain',tags:[],need:{},tst:1,face:{x:-31,z:35}});1","wait":3500},{"js":"fmGoMocha();1"},{"js":"new Promise(r=>setTimeout(()=>r(1),1400))","snap":"sh/gm0.png"},{"wait":3000,"snap":"sh/gm1.png"}])
fs=['gm0','gm1']
items=q([{"js":"(()=>{const o={};for(const c in CAT.by){const it=CAT.by[c],r=giftOk('mocha',c,0);if(!o[it.cat+':'+r])o[it.cat+':'+r]=c}return JSON.stringify(o)})()"}])
for i,(c) in enumerate(['pie','ccj']):
    q([{"js":"S.gifts.d.mocha='';putItem('%s',0);talkOpen('mocha');1"%c,"wait":700},{"js":"const r=giveTo('mocha','%s',0);if(r.ok)tkSay(r.say);JSON.stringify(r)"%c,"wait":1500,"snap":"sh/gv%d0.png"%i},{"wait":1300,"snap":"sh/gv%d1.png"%i},{"wait":2200,"snap":"sh/gv%d2.png"%i},{"wait":1500},{"js":"talkClose();JSON.stringify([!!P21G.g,V21P.err])"}])
    fs+=['gv%d0'%i,'gv%d1'%i,'gv%d2'%i]
q([{"errs":1}])
subprocess.run(['python3','sheet.py','sg','8']+fs)
