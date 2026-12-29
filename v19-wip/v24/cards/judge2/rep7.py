exec(open('/tmp/claude-0/s/506499491324/scratchpad/v24/cards/judge2/rep2.py').read().split('G=[')[0])
I=[("S.has='mo';S.m.fix=1;S.m.x=L[2][0];S.m.z=L[2][1];S.m.ry=Math.atan2(dir(2)[0],dir(2)[1]);S.mh=[L[2][0],.75,L[2][1]];say_('mocha','i have it.',2.4);",
    "S.has='mo';S.m.fix=1;/* (judge2) he stood right inside the guy, and nobody said what happens now: beside him, a step off, and one sentence */{let b=null;for(const s of [1,-1])for(const e of [1.45,1.8]){const x=YOU.x+h.u[1]*e*s,z=YOU.z-h.u[0]*e*s;if(!b||COL.hit(b[0],b[1],.4)>.02&&!(COL.hit(x,z,.4)>.02))b=[x,z]}S.m.x=b[0];S.m.z=b[1]}S.m.ry=Math.atan2(YOU.x-S.m.x,YOU.z-S.m.z);S.mh=[S.m.x,.75,S.m.z];idle=0;say_('mocha','i have it.',2.4);h.at(2.9,()=>{if(S.has==='mo'&&S.i<N-14)say_('mocha','you go and look where it ends.',2.8)});"),
   ("if(S.has==='you'&&!gave){let v=0;","if(S.has==='you'&&!gave||gave&&idle>6.5/* (judge2) and if he only stands there his own feet want to know */){let v=0;"),
]
rep('inside/src/3-hold.js',I);rep('inside/far/inside.js',I)
