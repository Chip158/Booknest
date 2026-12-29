# card grow: the old lines on the green and a few words stay in the page, the boat itself is the second file "grow"
import sys,os,subprocess
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));A=H
while not os.path.isdir(os.path.join(A,'across')):A=os.path.dirname(A)
sys.path.insert(0,os.path.join(A,'across'));from far import far
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('grow: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
END="BOOT.done();// V20 speed: all is built, the clock may run"
for l in open(os.path.join(H,'page5.py'),encoding='utf8').read().split('\n'):
    if l.startswith('one(') and 'END' not in l:exec(l)
AL=os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])),'.grow-all.js');subprocess.run([sys.executable,'-I',os.path.join(H,'mkall.py'),AL],check=True);subprocess.run(['node',os.path.join(H,'min.js'),AL],check=True)
s=far(s,'grow',[AL],sys.argv[2]);os.remove(AL)
one(END,"// ==== V24 GROW PAGE ====\n"+open(os.path.join(H,'page.js'),encoding='utf8').read().strip()+"\n// ==== V24 GROW PAGE END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 grow ok')
