# hot4.py J key... : only my cards (second files and their blocks in the page) new in the joined build J/test, from cards/mend/w4. The page of the build itself is kept as J/test/base.html
import re,subprocess,json,os,sys,shutil
N='/tmp/claude-0/s/506499491324/scratchpad/v24';W=N+'/cards/mend/w4';O4=N+'/cards/mend/orig4';J=sys.argv[1];p=J+'/test/index.html'
if not os.path.exists(J+'/test/base.html'):shutil.copy(p,J+'/test/base.html')
s=open(p,encoding='utf8').read();rd=lambda f:open(f,encoding='utf8').read().strip()
def page(k,f,a=None,b=None):# the block of a card in the page: what stands there now (last one put in, else the original) becomes the new one
    global s
    last=J+'/test/.blk-%s-%s'%(k,f.replace('/','_'));old=rd(last) if os.path.exists(last) else rd(O4+'/'+k+'/'+f);new=rd(W+'/'+k+'/'+f)
    if old==new:return
    n=s.count(old)
    if n!=1:raise SystemExit('block %s/%s found %d times'%(k,f,n))
    s=s.replace(old,new);open(last,'w',encoding='utf8').write(new);print('page',k,f,len(new)-len(old))
def far(name,F):
    global s
    tmp=J+'/test/.in-%d.html'%os.getpid();open(tmp,'w',encoding='utf8').write(s)
    old={f:open(J+'/test/'+f,'rb').read() for f in os.listdir(J+'/test') if f.startswith('far-'+name+'-')}
    q=subprocess.run(['node',N+'/cards/across/far-pack.js',tmp,name,J]+F,capture_output=True,text=True);os.remove(tmp)
    for f in old:open(J+'/test/'+f,'wb').write(old[f])# (a page that is open just now may still ask for the old one)
    if q.returncode:raise SystemExit(name+': '+q.stderr[-1500:])
    j=json.loads(q.stdout);m=re.search(r"ACR\.F\."+name+r"=\{u:'([^']+)',W:.*?\};\n",s,re.S);s=s[:m.start()]+"ACR.F.%s={u:'%s',W:%s};\n"%(name,j['u'],j['get'])+s[m.end():];print('hot',name,j['u'],'raw',j['raw'],'gz',j['gz'])
for k in sys.argv[2:]:
    t='/dev/shm/mend/.hot-%s-%d.js'%(k,os.getpid());w=W+'/'+k+'/'
    if k=='mind':far(k,[w+'mind.js',w+'end.js'])
    elif k=='play':page(k,'0-page.js');far(k,[w+f for f in ['1-snow.js','2-hand.js','3-folk.js','3b-stage.js','4-fight.js','5-small.js','6-sled.js','7-birds.js','9-end.js']])
    elif k=='ghost':
        L=['1-cloth.js','2-fly.js','3-secrets.js','3b-stage.js','3c-way.js','4-see.js','4b-line.js','5-tale.js','6-day.js','6b-land.js','9-end.js']
        b='\n'.join(rd(w+f) for f in L);b=b.replace("typeof HAP!=='undefined'?HAP:null",'window.HAP||null');b=re.sub(r"(?<![\w.$'])(GRW|HAP|MND|PLY|X24|__LMP|__FLW)(?=\.)",r'window.\1',b)+'\nreturn {ok:1};\n';open(t,'w',encoding='utf8').write(b);far(k,[t])
    elif k=='grow':
        page(k,'page.js');subprocess.run([sys.executable,'-I',w+'mkall.py',t],check=True);subprocess.run(['node',w+'min.js',t],check=True);far(k,[t])
    elif k in('inside','next'):
        subprocess.run(['bash',w+'src/mk.sh'],check=True,capture_output=True);shutil.copy(w+'far/new.js',w+'far/%s.js'%k);page(k,'0-page.js');far(k,[w+'far/%s.js'%k])
    elif k=='across':page(k,'main.js');page(k,'loader.js');far(k,[w+'far/'+f for f in ['a-base.js','b-sea.js','c-boat.js','d-isle.js','e-octo.js','f-play.js','g-rise.js','h-home.js','i-back.js','y-lead.js','z-run.js']])
    elif k=='keep':page(k,'1-page.js');far(k,[w+'far/'+f for f in ['1-snap.js','2-hand.js','3-album.js','4-next.js','9-end.js']])
    elif k=='ears':page(k,'1-ears.js');far(k,[w+'far/1-bake.js',w+'far/2-play.js'])
    elif k=='happen':
        q=subprocess.run(['bash',w+'src/mk.sh','..'],check=True,capture_output=True,text=True);print(q.stdout.strip());page(k,'happen.js');far('happen',[w+'far/big.js']);far('happen2',[w+'far/new.js'])
    elif k=='phone':page(k,'phone.js')
    else:raise SystemExit('? '+k)
    if os.path.exists(t):os.remove(t)
open(p+'.n','w',encoding='utf8').write(s);os.replace(p+'.n',p)
