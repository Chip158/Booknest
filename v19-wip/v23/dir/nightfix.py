import sys
s=open(sys.argv[1],encoding='utf8').read()
a="${m.userData.ghost?'.25':'.6'}*smoothstep(.12,.7,tl.r)"
assert s.count(a)==1
s=s.replace(a,"${m.userData.ghost?'.25':m.userData.wk||m.userData.ppl?'.10':'.6'}*smoothstep(.12,.7,tl.r)")
a="m.userData.ghost?'.42':m.userData.wk?'.6':"
assert s.count(a)==1
s=s.replace(a,"m.userData.ghost?'.42':m.userData.wk||m.userData.ppl?'.42':")
open(sys.argv[2],'w',encoding='utf8').write(s)
