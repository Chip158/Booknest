p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("[(c-(R.length-1)/2)*e.sp(row)*(R.length<5?1.12:1)+(k==='stick'?.10:k==='scarf'?-.05:0),","[row&&R.length===4?e.sp(1)*5*[-.40,-.19,.19,.39][['coal','carrot','stick','scarf'].indexOf(k)]:(c-(R.length-1)/2)*e.sp(row),")
open(p,'w',encoding='utf8').write(s)
