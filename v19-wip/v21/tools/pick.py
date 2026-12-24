# python3 -I pick.py IN OUT ours|theirs [n=ours|theirs ...] : settles conflicts that are left after union.py; prints each one
import sys,re
a,b,d=sys.argv[1:4];sp=dict(x.split('=') for x in sys.argv[4:])
s=open(a,encoding='utf8').read().split('\n');o=[];i=0;n=0
while i<len(s):
    if s[i].startswith('<<<<<<< '):
        n+=1;L={'o':[],'b':[],'t':[]};k='o';i+=1
        while not s[i].startswith('>>>>>>> '):
            if s[i].startswith('||||||| '):k='b'
            elif s[i]=='=======':k='t'
            else:L[k].append(s[i])
            i+=1
        w=sp.get(str(n),d);o+=L['o' if w=='ours' else 't'];print(n,w,(L['b'] or L['o'] or [''])[0].strip()[:90])
    else:o.append(s[i])
    i+=1
t='\n'.join(o);open(b,'w',encoding='utf8').write(t);open(b+'.chk.js','w').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',t,re.S)))
