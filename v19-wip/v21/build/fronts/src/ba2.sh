#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/fronts; export MOCHA_SLOTS=7 W=900 H=760 WT=2000 DSF=1.4;d=$1
timeout 50 node src/shots.js $d shots/ba-$d- 13 2027-04-20 "c:3spring,13.2,4.3,-55,13.2,5.3,-41" | grep errs | cut -c1-30
timeout 50 node src/shots.js $d shots/ba-$d- 17 2026-12-22 "c:4dusk,-41,4.2,-6,-14,4.9,8.6" | grep errs | cut -c1-30
WX="__mocha.weather('rain');WEATHER.wet=1;WEATHER.over=.8;1" timeout 50 node src/shots.js $d shots/ba-$d- 20 2026-10-20 "c:5rain,9,3.8,5,24,5.6,-20" | grep errs | cut -c1-30
