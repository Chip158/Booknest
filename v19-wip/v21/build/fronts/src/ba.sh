#!/bin/bash
# ba.sh t0|t : the six cameras of BA-fronts.png
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/fronts; export MOCHA_SLOTS=7 W=900 H=760 WT=2000 DSF=1.4;d=$1
timeout 60 node src/shots.js $d shots/ba-$d- 13 2026-12-22 "c:1snow,-25.5,4.3,-8.5,-26,4.8,9" "c:6station,72,4.4,2,140,7.6,-4" | grep errs | cut -c1-30
timeout 50 node src/shots.js $d shots/ba-$d- 13 2026-10-20 "c:2fall,33,4.4,-10.5,37,5.6,10" | grep errs | cut -c1-30
