V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    s=open(V+f).read();assert s.count(a)==1,(f,s.count(a),a[:60]);open(V+f,'w').write(s.replace(a,b))
# 9. fishing: "HOLD ON!" at every single fish (15 and 24 times in one play): the two other calls are longer and may not come twice in ten minutes. Short ones beside it, never the same twice running
rep('hands/src/2-fish.js',"hhTell(pick(['HOLD ON!','it\\'s pulling! you pull too!','oh! oh oh oh!']),2)","hhTell(f.ls=pick(['HOLD ON!','it\\'s pulling! you pull too!','oh! oh oh oh!','pull!!','a fish!','ours!!','wheee','oh! oh!'].filter(s=>s!==f.ls)),2)")
