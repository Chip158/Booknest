V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    s=open(V+f).read();assert s.count(a)==1,(f,s.count(a),a[:60]);open(V+f,'w').write(s.replace(a,b))
# 7. July 4, 21:49: the card "Somebody with horns is standing outside your cabin" lay on Mocha in the middle of the rockets, and whoever tapped it was taken away from them
rep('flow/five.js',"F.busy=()=>!!(X.o||X.go||X.as);","F.busy=()=>!!(X.o||X.go||X.as||F.boom&&F.boom()&&hhD()<12);/* (nor into the rockets of July 4) */")
