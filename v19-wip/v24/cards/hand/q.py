# q.py SRC_TEST_DIR OUT_DIR : the present state of side, door and hand in a finished test page, without the whole build (15 s)
import sys,os,re,shutil,glob
N='/tmp/claude-0/s/506499491324/scratchpad/v24';H=N+'/cards/side';D=N+'/cards/door';M=N+'/cards/hand';A,B=sys.argv[1:3];os.makedirs(B,exist_ok=True)
mine=('far-side','far-hand')
for f in glob.glob(A+'/*'):
    n=os.path.basename(f)
    if not n.startswith(mine) and n!='index.html':
        t=B+'/'+n
        if os.path.exists(t):os.remove(t)
        try:os.link(f,t)
        except OSError:shutil.copy(f,t)
for k in mine:
    for f in glob.glob(B+'/'+k+'*'):os.remove(f)
s=open(A+'/index.html',encoding='utf8').read();rd=lambda f:open(f,encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
def block(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i)+len(b);s=s[:i]+new.strip()+s[j:]
block('// ==== V24 SIDE 1 ====','// ==== V24 SIDE 1 END ====',rd(H+'/1-side.js'))
for n,f in (('1','1-words'),('2','2-when'),('4','4-first'),('5','5-list')):
    block('// ==== V24 DOOR %s ===='%n,'// ==== V24 DOOR %s END ===='%n,rd(D+'/%s.js'%f))
i=s.index('// ==== V24 DOOR 3 ==== one order');j=s.index('// ==== V24 DOOR 3 END ====',i)+len('// ==== V24 DOOR 3 END ====');s=s[:i]+rd(D+'/3-order.js').strip()+s[j:]
i=s.index('// ==== V24 DOOR 3 ==== (lead)');j=s.index('// ==== V24 DOOR 3 END ====',i)+len('// ==== V24 DOOR 3 END ====');s=s[:i]+rd(D+'/6-room.js').strip()+s[j:]
if '// ==== V26 HAND ====' in s:
    i=s.index('// ==== V26 HAND ====');b='// ==== V26 HAND END ====\n';j=s.index(b,i)+len(b);s=s[:i]+s[j:]
for k in ('side','hand'):s=re.sub(r"ACR\.F\."+k+r"=\{.*?\};\n(?=ACR|//|BOOT|\(|const|\{)",'',s,count=1,flags=re.S)
assert 'ACR.F.side={' not in s and 'ACR.F.hand={' not in s
sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'side',[H+'/far/doings.js'],B+'/index.html')
exec(open(M+"/ones.py",encoding="utf8").read())
if os.path.exists(M+"/0-page.js"):
    s=s.replace(END,rd(M+'/0-page.js').strip()+'\n'+END);s=far(s,'hand',[M+'/far/hand.js'],B+'/index.html')
if os.path.exists(B+'/index.html'):os.remove(B+'/index.html')
open(B+'/index.html','w',encoding='utf8').write(s)
for k in mine:
    for f in glob.glob(B+'/test/'+k+'*'):shutil.copy(f,B)
for d in ('test','site'):shutil.rmtree(B+'/'+d,ignore_errors=True)
