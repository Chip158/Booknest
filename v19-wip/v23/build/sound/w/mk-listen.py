# mk-listen.py : cuts the pairs and the new sounds for listen/ (under 15 s each, mp3), and says how loud each is through a small phone speaker
import numpy as np,subprocess,os,sys,json
sys.path.insert(0,os.path.dirname(__file__));import an
SR=44100;O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','listen');D='/dev/shm/sound/'
def cut(src,n,t0,dur,name):
    a=an.load(D+src,n)[int(t0*SR):int((t0+dur)*SR),:2].copy();f=int(.35*SR);r=np.linspace(0,1,f)[:,None];a[:f]*=r;a[-f:]*=r[::-1];p=f'{O}/{name}.mp3'
    q=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','96k',p],input=a.astype('<f4').tobytes());return round(an.lufs(an.phone(a))[0],1),os.path.getsize(p)
P=[('main_day','Main Street at one o\'clock',3,3),('rain','Rain on Main Street',3,3),('cafe','In the caf\u00e9, rain outside',3,3),('square','Lantern Square in a drizzle',3,3),('water','At the water, July',3,3),('night_july','The lake on a July night',3,3)]
N=[('snd/c-snow','fx','Steps in the snow',2.4,13),('snd/c-ball','fx','Rolling a snowball',2.4,14),('snd/c-reel','fx','The rod: throw, bite, reel, fish',2.4,12),('snd/c-lamp','fx','The first lamp, and the one far away',2.4,14),('snd/plane','fx','In the yellow plane: start, climb, quiet flight',4,14)]
if os.path.exists(D+'snd/c-year/fx.f32'):N.append(('snd/c-year','fx','Midnight: bells, far fireworks, the ferry',2.4,14.5))
R=[];S={}
OFF=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/off.json')) if os.path.exists(os.path.dirname(os.path.abspath(__file__))+'/off.json') else {}
for n,t,a,b in P:
    x=cut('A',n,a,14,n+'-1before');y=cut('B',n,OFF.get(n,b),14,n+'-2now');R.append(('pair',n,t));print(n,x,y)
for d,f,t,a,l in N:
    k=d.split('/')[-1].replace('c-','');x=cut(d,f,a,l,'new-'+k);R.append(('one','new-'+k,t));print(k,x)
h='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Listen to the town</title><style>body{font:17px/1.45 ui-rounded,system-ui,sans-serif;margin:0 auto;max-width:560px;padding:22px 18px 60px;background:#FBF3E4;color:#3A2420}h1{font:700 27px/1.2 Georgia,serif;margin:0 0 6px}h2{font:700 21px/1.2 Georgia,serif;margin:34px 0 4px}h3{font-size:17px;margin:20px 0 4px}p{margin:4px 0 10px;color:#6B4A36}.r{display:flex;align-items:center;gap:10px;margin:6px 0}.r span{flex:0 0 58px;font-size:15px;color:#6B4A36}audio{flex:1;width:100%;height:44px}</style><h1>Listen to the town</h1><p>First with the phone's own speaker at a normal volume, then with headphones. The same place at the same hour, before and now. Nothing is longer than 15 seconds.</p><h2>Before and now</h2>'''
for k,n,t in R:
    if k=='pair':h+=f'<h3>{t}</h3><div class="r"><span>before</span><audio controls preload="none" src="{n}-1before.mp3"></audio></div><div class="r"><span>now</span><audio controls preload="none" src="{n}-2now.mp3"></audio></div>'
h+='<h2>New</h2><p>These are soft on purpose. If one of them bothers you, that one goes.</p>'
for k,n,t in R:
    if k=='one':h+=f'<h3>{t}</h3><div class="r"><audio controls preload="none" src="{n}.mp3"></audio></div>'
h+='''<h2>What to listen for</h2><p>Can you make out words in the voices? You should not. Does anything keep going when you wish it would stop? Is the rain too loud? One line about each is enough.</p><script>addEventListener('play',e=>{for(const a of document.querySelectorAll('audio'))if(a!==e.target)a.pause()},true)</script></html>'''
open(O+'/index.html','w',encoding='utf8').write(h);print('MB',round(sum(os.path.getsize(O+'/'+f) for f in os.listdir(O))/1e6,2))
