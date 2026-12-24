import sys
F='/tmp/v21/play/tests/crit/merged.html'
s=open('/tmp/v21/landmarks/index.html',encoding='utf8').read()
B=''.join(open('/tmp/v21/play/src/b%d.js'%i,encoding='utf8').read() for i in range(1,9))
# the long comments stay in src/*.js; the page gets the code and the section titles
import re
def slim(t):
  o=[];keep=0
  for l in t.split('\n'):
    if l.startswith('// ===='):o.append(l);keep=5;continue
    if l.startswith('//'):
      if keep>0 or re.match(r'// (10\.\d|HIS BODY)',l):o.append(l[:150]);keep-=1
      continue
    keep=0;l=re.sub(r'(?<=[;{}),])\s*// [^\'"`]*$','',l);o.append(l.rstrip())
  return '\n'.join(o)
B=slim(B)
# 'it\'s' -> "it's" in the word tables (saves about 2 KB)
def q(m):
  x=m.group(0)
  return '"'+x[1:-1].replace("\\'","'")+'"' if "\\'" in x and '"' not in x else x
for n in ('const P21F=[','const P21W={','for(const [id,d,m,q] of ['):
  i=B.index(n);j=B.index('\nfunction' if 'P21F' in n else '\nfunction p21Wx',i)
  seg=B[i:j].split('\n')
  # only the lines that hold plain sentences (no regular expression, no template)
  seg=[l if ("/\\b" in l or '`' in l or "/^" in l) else re.sub(r"'(?:[^'\\]|\\.)*'",q,l) for l in seg]
  B=B[:i]+'\n'.join(seg)+B[j:]
a=s.index('// ==== V21 PLAY B ==== behaviour\n');b=s.index('// ==== V21 PLAY B END ====\n')+len('// ==== V21 PLAY B END ====\n')
s=s[:a]+B+s[b:]
def rep(old,new,n=1):
  global s
  assert s.count(old)==n,(old[:60],s.count(old))
  s=s.replace(old,new)
rep("if(YOU.seat)add('stand','🧍 Stand up',null);","if(YOU.seat)add('stand','🧍 Stand up',null);{const q=typeof p21Pre==='function'?p21Pre(now):null;if(q)add('v21',typeof q.label==='function'?q.label():q.label,q)}")
rep("if(k==='v21'){try{a.run(a)}catch(err){v21Err(err)}POP.prT=0}","if(k==='v21'){try{p21Run(a)}catch(err){v21Err(err)}POP.prT=0}")
rep("`oh! it's very... ${vn||'interesting'}. thank you! 👻`","`oh! a ${nm}… it's very… ${p21Odd(it)}. thank you! 👻`")
rep("`${yn} gave me a ${nm}. It's very ${vn||'interesting'}. I said thank you, and I meant the thank you part.`","`${yn} gave me a ${nm}. It's very… ${p21Odd(it)}. I said thank you, and I meant the thank you part.`")
open(F,'w',encoding='utf8').write(s)
print('ok',len(B.encode()))
