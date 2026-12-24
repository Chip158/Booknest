import json,urllib.request,subprocess
def q(S):
    r=urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=json.dumps(S).encode()),timeout=590).read().decode();print(r.strip());return r
q([{"js":"WEATHER.kind='rain';WEATHER.t=1e7;S.p21.fd='';G.mode='idle';G.act=null;startAct(ACTS.find(a=>a.p==='home'&&/armchair/.test(a.doing))||ACTS.find(a=>a.p==='home'&&!a.fx));G.x=40;G.z=46;G.act=null;G.x=40;G.z=46;startAct({p:'home',doing:'reading in the armchair',tags:['cozy'],need:{}});window.__hold=setInterval(()=>{if(G.mode==='activity')G.timer=999},500);setCamMode('follow');G.act.doing"}])
start="new Promise(r=>{let n=0;const t=setInterval(()=>{if(IN.on&&IN.pid==='home'&&wdF.k>=1||n++>300){clearInterval(t);r(JSON.stringify({IN:IN.on,pid:IN.pid,k:wdF.k,left:Math.round((V21P.fog.end-Date.now())/1e3)}))}},200)})"
cov="(()=>{let n=0,m=0,t=0;for(let y=0;y<innerHeight;y+=8)for(let x=0;x<innerWidth;x+=8){m++;if(wdFAt(x,y)>.3)n++}return 'cover '+(n/m).toFixed(3)})()"
q([{"wait":9000},{"js":"JSON.stringify({IN:IN.on,ph:IN.ph,pid:IN.pid,glass:SET.glass,saver:SET.saver,tier:TIER.n,wdl:wdL.on,arm:wdL.arm,sleep:G.sleep,own:CAM.cur&&CAM.cur.owner,wx:WEATHER.kind,m:G.mode,busy:p21Busy(),born:(Date.now()-S.born)/864e5,want:wdFWant()})"}])
q([{"js":"try{f6Close()}catch(e){};S.p21.fd=\"\";1"},{"js":start},{"js":cov},{"snap":"sh/w0.png"}])
again="S.p21.fd='';V21P.fog.on=0;V21P.fog.end=0;wdF.k=.95;wdF.cv&&(wdF.cv.style.display='block');wdF.lv=1;wdF.full=0;wdF.low=0;wdF.S.length=0;try{f6Close()}catch(e){};wdF.dirty=1;'again'"
tests=[('edge to edge',[8,430,380,430,350]),('from the clear middle to the rim',[150,420,385,400,350]),('short, middle only (a look around, must stay)',[120,430,260,430,350]),('along the top',[60,60,330,70,450]),('rim to the middle, slow (a drawing, must stay)',[10,60,330,66,4500])]
for i,(n,s) in enumerate(tests):
    nn=40 if 'slow' in n else 6
    q([{"js":again},{"js":start},{"swipe":s,"n":nn},{"wait":120,"snap":"sh/w%d.png"%(i+1)},{"js":"'%s: k '+wdF.k.toFixed(2)+' ending '+(V21P.fog.end<=Date.now())"%n},{"wait":3500},{"js":"'after 3.5 s k '+wdF.k.toFixed(2)"}])
q([{"errs":1}])
subprocess.run(['python3','sheet.py','sw','6']+['w%d'%i for i in range(6)])
