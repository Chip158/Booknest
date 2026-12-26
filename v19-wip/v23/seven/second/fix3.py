import sys
B='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b,n=1):
    s=open(B+f).read();c=s.count(a)
    if c!=n: sys.exit(f'{f}: {c} x {a[:60]}')
    open(B+f,'w').write(s.replace(a,b))
# 5. right after the shift a tray fell almost every time (the clock of the tray ran on while you poured): the fright cut off his sentence about the coins and "and now?"
rep('flow/seven.js',"/* the jug is what they came for: its button stands there large */","/* a tray that falls would cut off the sentence about the coins and \"and now?\" (its clock ran on while you poured, so it fell nearly every time): not on a shift, and never into words of his */{const f=hhFright;hhFright=function(k){if(k==='tray'&&(bubbleT>0||X.o||X.as||F.at&&F.at.id==='shift'))return false;return f.apply(this,arguments)}}\n /* the jug is what they came for: its button stands there large */")
print('ok')
