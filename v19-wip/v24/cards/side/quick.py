# quick.py SRC_TEST_DIR OUT_DIR : put the present 1-side.js, far/doings.js (and the door files) into a finished test page, without the whole build (about 10 s)
import sys,os,re,shutil,glob
N='/tmp/claude-0/s/506499491324/scratchpad/v24';H=N+'/cards/side';D=N+'/cards/door';A,B=sys.argv[1:3];os.makedirs(B,exist_ok=True)
for f in glob.glob(A+'/*'):
    if not os.path.basename(f).startswith('far-side') and not f.endswith('index.html'):
        t=B+'/'+os.path.basename(f)
        if os.path.exists(t):os.remove(t)
        os.link(f,t)
for f in glob.glob(B+'/far-side*'):os.remove(f)
s=open(A+'/index.html',encoding='utf8').read()
def block(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i)+len(b);s=s[:i]+new.strip()+s[j:]
rd=lambda f:open(f,encoding='utf8').read()
block('// ==== V24 SIDE 1 ====','// ==== V24 SIDE 1 END ====',rd(H+'/1-side.js'))
for n,f in (('1','1-words'),('2','2-when'),('4','4-first'),('5','5-list')):
    block('// ==== V24 DOOR %s ===='%n,'// ==== V24 DOOR %s END ===='%n,rd(D+'/%s.js'%f))
i=s.index('// ==== V24 DOOR 3 ==== one order');j=s.index('// ==== V24 DOOR 3 END ====',i)+len('// ==== V24 DOOR 3 END ====');s=s[:i]+rd(D+'/3-order.js').strip()+s[j:]
i=s.index('// ==== V24 DOOR 3 ==== (lead)');j=s.index('// ==== V24 DOOR 3 END ====',i)+len('// ==== V24 DOOR 3 END ====');s=s[:i]+rd(D+'/6-room.js').strip()+s[j:]
s=re.sub(r"ACR\.F\.side=\{.*?\};\n(?=ACR|//|BOOT|\(|const|\{)",'',s,count=1,flags=re.S)
assert 'ACR.F.side={' not in s
sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'side',[H+'/far/doings.js'],B+'/index.html')
if os.path.exists(B+'/index.html'):os.remove(B+'/index.html')
open(B+'/index.html','w',encoding='utf8').write(s)
for f in glob.glob(B+'/test/far-side*'):shutil.copy(f,B)
for d in ('test','site'):shutil.rmtree(B+'/'+d,ignore_errors=True)
