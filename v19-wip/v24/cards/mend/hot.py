# hot.py J key... : only my second files (and my blocks in the page) new in the joined build J/test. key: play ghost grow inside across
import re,subprocess,json,os,sys,glob
N='/tmp/claude-0/s/506499491324/scratchpad/v24';W=N+'/cards/mend/w';J=sys.argv[1];p=J+'/test/index.html';s=open(p,encoding='utf8').read()
rd=lambda f:open(f,encoding='utf8').read().strip()
def block(a,b,t):
    global s
    i=s.index(a)+len(a);k=s.index(b,i);s=s[:i]+t+'\n'+s[k:]
for k in sys.argv[2:]:
    t='/dev/shm/mend/.hot-%s-%d.js'%(k,os.getpid())
    if k=='play':F=[W+'/play/'+f for f in ['1-snow.js','2-hand.js','3-folk.js','3b-stage.js','4-fight.js','5-small.js','6-sled.js','7-birds.js','9-end.js']]
    elif k=='ghost':
        L=['1-cloth.js','2-fly.js','3-secrets.js','3b-stage.js','3c-way.js','4-see.js','4b-line.js','5-tale.js','6-day.js','6b-land.js','9-end.js']
        b='\n'.join(rd(W+'/ghost/'+f) for f in L);b=b.replace("typeof HAP!=='undefined'?HAP:null",'window.HAP||null');b=re.sub(r"(?<![\w.$'])(GRW|HAP|MND|PLY|X24|__LMP|__FLW)(?=\.)",r'window.\1',b)+'\nreturn {ok:1};\n';open(t,'w',encoding='utf8').write(b);F=[t]
    elif k=='grow':
        subprocess.run([sys.executable,'-I',W+'/grow/mkall.py',t],check=True);subprocess.run(['node',W+'/grow/min.js',t],check=True);F=[t]
    elif k=='inside':
        subprocess.run(['bash',W+'/inside/src/mk.sh'],check=True,capture_output=True);import shutil;shutil.copy(W+'/inside/far/new.js',W+'/inside/far/inside.js');F=[W+'/inside/far/inside.js']
        i=s.index('// ==== V24 CARD INSIDE END ====');q=rd(W+'/inside/0-page.js');h=q.split('\n')[0];a=s.rindex(h[:60],0,i);s=s[:a]+q+'\n'+s[i:]
    elif k=='across':
        F=[os.path.join(W,'across/far',f) for f in ['a-base.js','b-sea.js','c-boat.js','d-isle.js','e-octo.js','f-play.js','g-rise.js','h-home.js','i-back.js','y-lead.js','z-run.js']]
        block('// ==== V24 CARD ACROSS ====\n','// ==== V24 CARD ACROSS END ====',rd(W+'/across/main.js'));block('// ==== V24 LOADER ====\n','// ==== V24 LOADER END ====',rd(W+'/across/loader.js'))
    tmp=J+'/test/.in-%d.html'%os.getpid();open(tmp,'w',encoding='utf8').write(s)
    q=subprocess.run(['node',N+'/cards/across/far-pack.js',tmp,k,J]+F,capture_output=True,text=True);os.remove(tmp)
    if os.path.exists(t):os.remove(t)
    if q.returncode:raise SystemExit(k+': '+q.stderr[-1500:])
    j=json.loads(q.stdout);m=re.search(r"ACR\.F\."+k+r"=\{u:'([^']+)',W:.*?\};\n",s,re.S);s=s[:m.start()]+"ACR.F.%s={u:'%s',W:%s};\n"%(k,j['u'],j['get'])+s[m.end():]
    print('hot',k,j['u'],'raw',j['raw'],'gz',j['gz'])
open(p+'.n','w',encoding='utf8').write(s);os.replace(p+'.n',p)
