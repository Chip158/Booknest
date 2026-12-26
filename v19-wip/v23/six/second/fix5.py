V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    s=open(V+f).read();assert s.count(a)==1,(f,s.count(a),a[:60]);open(V+f,'w').write(s.replace(a,b))
# 5. the long present in his arms and nobody opens it: he stood by the door for four minutes without a word (everything that is not about it is kept quiet there, his net too)
rep('flow/six.js',"// ---------- 2. his work and his errands.","""/* the long present, and nobody opens it: everything else is kept quiet there, and he waited for minutes without a word */
{let t=0,i=0;const L=['it is still long. i checked','guess. no, don\\'t guess. open it','take your time. it stays long','i wrapped it four times. i kept looking inside. open it?'],f=F.tick;F.tick=dt=>{f(dt);const a=G.act;if(!a||a.xm!==1||XM().u||!VY.on||VY.a!==a||!ylHome()||!mocha.visible||TK.open||YLX.s||bubbleT>0){t=0;return}if((t+=dt)>38&&i<L.length){t=0;tr(()=>say(L[i++],4.2))}}}
// ---------- 2. his work and his errands.""")
# 6. in his own cabin the lens left the one who plays and the fire for a Mocha who stands in the corner by the wall: half a picture of log wall, dark, minutes long. There it stays where it was (as in j7); the small ghost sign shows the way
rep('safe/six.js',"const b=(G.x-tx)*s+(G.z-tz)*q,n=hid(P,w,p,G.x-s*b*.4,G.z-q*b*.4);","if(P.id==='cabin'&&(inLocal(P,G.x,G.z,INL),Math.abs(INL.x)>P.w/2-1.7))continue;const b=(G.x-tx)*s+(G.z-tz)*q,n=hid(P,w,p,G.x-s*b*.4,G.z-q*b*.4);")
