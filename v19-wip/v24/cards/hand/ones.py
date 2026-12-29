# the few old lines that listen to card hand now (each once; a page that has them already is left alone)
for a,b in [
 ("hhDist=()=>hhPor()?6.2:5.8;","hhDist=()=>HH.D1||(hhPor()?6.2:5.8);"),
 ("return HH.cv.set(YOU.x*.37+G.x*.63+(HH.oX||0),f+1.12,","return HH.cv.set(YOU.x*.37+G.x*.63+(HH.oX||0),f+1.12+(HH.oY||0),"),
 ("k=HH.bye?0:(4.3+.5*Math.sin(T*.3))/8/","k=HH.bye?0:(HH.v!=null?HH.v:4.3+.5*Math.sin(T*.3))/8/")]:
    if b in s:continue
    n=s.count(a)
    if n!=1:raise SystemExit('hand: NOT ONCE (%d): %s'%(n,a[:90]))
    s=s.replace(a,b)
