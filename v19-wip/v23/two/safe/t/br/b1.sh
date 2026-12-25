#!/bin/bash
T=/tmp/claude-0/s/506499491324/scratchpad/v23/two/safe/t; cd $T/br; export TL=3000
case $1 in
1) $T/r.sh k1 node sc.js k1 2026-12-28 18 s14 open,lampA,lampB,fly,snow,fish,talk,hand,ball kill;;
2) $T/r.sh h1 node sc.js h1 2026-12-28 18 s14 lampA,lampB,fly,snow,fish,talk,hand hide1m,hide1h,gl,turn,call,hideN;;
3) SET='s.lmp=[5,20261230]' $T/r.sh m1 node sc.js m1 2026-12-31 23.5 s14 mid kill,leave,hide1m,hide1mi,gl,turn;;
4) SET='s.lmp=[5,20270103]' $T/r.sh br1 node sc.js br1 2027-01-04 17.6 s14 broke none,kill,hide1m,hide1h,gl,turn,hideN,leave;;
5) SET='s.lmp=[12,20270110];s.hc={i:7,d:1,s:0,c:2,a:1}' $T/r.sh br7 node sc.js br7 2027-01-11 17.6 s14 seven none,kill,hide1m,gl,turn,leave;;
esac
