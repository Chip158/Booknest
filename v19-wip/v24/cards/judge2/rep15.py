exec(open('/tmp/claude-0/s/506499491324/scratchpad/v24/cards/judge2/rep2.py').read().split('G=[')[0])
G=[("if(Math.hypot(G.x-YOU.x,G.z-YOU.z)>=6){/* he comes over with it first */","if(Math.hypot(G.x-YOU.x,G.z-YOU.z)>=9/* (judge2: was 6; he comes after him with it now) */){/* he comes over with it first */"),
 ("return Math.hypot(G.x-YOU.x,G.z-YOU.z)<6.5?1:no('far')","return Math.hypot(G.x-YOU.x,G.z-YOU.z)<(inv?9.5:6.5)?1:no('far')")]
rep('ghost/6-day.js',G);rep('ghost/w/6-day.js',G)
rep('door/2-when.js',[("if(!L.length)return null;return L.map(d=>[d,ago(d.id)","if(!L.length)return null;/* (judge2) the seven ducks came twice in one sitting, and the coat stand: rather half a minute of nothing, then once more */{const N_=L.filter(d=>!H.log.some(q=>q[0]===d.id));if(N_.length){A.rp=0;L.length=0;L.push(...N_)}else if((A.rp=(A.rp||0)+1)<14)return null;else A.rp=0}return L.map(d=>[d,ago(d.id)")])
