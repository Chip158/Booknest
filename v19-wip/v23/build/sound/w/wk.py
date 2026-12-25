import re,json,sys
for m in re.finditer(r'^(\w{3} \d\d:\d\d) (\{.*?^\})',open(sys.argv[1]).read(),re.S|re.M):
    j=json.loads(m[2]);print(m[1],'|',j['on'] and j['on'][0:2],'|',j['ev'],j['ppl'],'|',j['open'],'| pe',j['pe'],'|',j['top'][:3],j['wx'])
