exec(open('/tmp/claude-0/s/506499491324/scratchpad/v24/cards/judge2/rep2.py').read().split('G=[')[0])
G=[("if(d<4.6&&F.y<N.y+4.2||d<7&&F.lg>2.5){N.hold=1;N.t=0;N.o=sideOf(b)[0];","if(d<4.6&&F.y<N.y+4.2||d<7&&F.lg>2.5){const so=sideOf(b);/* (judge2) he goes along a house wall and no side is free: somebody else, or straight to the next window. Else one saw nothing but bricks */if(so[1]>6.5&&F.lg<5){N.b=null;N.tr=F.lg+.4;return 0}N.hold=1;N.t=0;N.o=so[0];")]
rep('ghost/3c-way.js',G);rep('ghost/w/3c-way.js',G)
