import sys,re
f=sys.argv[1];b=int(sys.argv[2]);a=int(sys.argv[3]);m=int(sys.argv[4])
s=open(f,encoding='utf8').read()
for t in sys.argv[5:]:
    L=[x.start() for x in re.finditer(t,s)]
    print('=====',t,len(L))
    for i in L[:m]:
        print('  @%d:'%(s.count('\n',0,i)+1),s[max(0,i-b):i+a].replace('\n',' // '))
