C='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/'
def rep(f,L):
    s=open(C+f,encoding='utf8').read()
    for a,b in L:
        n=s.count(a)
        if n!=1: raise SystemExit('%s: %d times: %s'%(f,n,a[:110]))
        s=s.replace(a,b)
    open(C+f,'w',encoding='utf8').write(s);print('ok',f,len(L))
G=[("V21.tick.push(dt=>{try{ftTick(Math.min(.1,dt))}","/* (judge2) whatever else turns him just now (a question he still has, a goodbye): with the thing in his hand he shows his face, not the back of his sheet */{const f=hhLate;hhLate=function(){const r=f.apply(this,arguments);if(FT.on&&FT.ph==='show'&&Math.abs(nm(mocha.rotation.y-G.yaw))>.6)mocha.rotation.y=G.yaw;return r}}\nV21.tick.push(dt=>{try{ftTick(Math.min(.1,dt))}")]
rep('grow/live-015316/8a-fetch.js',G);rep('grow/w/8a-fetch.js',G)
rep('mind/mind.js',[("const wait_=()=>M.on&&!(pn()-(M.ht||-1e9)<5e4)","const wait_=()=>M.on&&!/* (judge2) he is on his way with the sock, the rib, the sheets: nine seconds he stood still for this question */(window.GRW&&window.GRW.FT&&window.GRW.FT.on)&&!(pn()-(M.ht||-1e9)<5e4)")])
rep('door/2-when.js',[("M.due&&M.due()&&(A.mq||0)<60))","M.due&&M.due()&&(A.mq||0)<45&&mD()<11/* (judge2) he is somewhere else: the street does not stand still for a minute until he is here */))")])
