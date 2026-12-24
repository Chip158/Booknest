#!/bin/bash
D=/tmp/v21/streets/t1;O=/tmp/v21/streets/shots/final-proof;W=/tmp/v21/streets/tests/walk.js
timeout 300 node $W $D $O/fall- 13 2026-10-20 'c1w|-0.8,4.25,1.57' 'c1e|-0.8,4.25,-1.57' 'c2n|61.75,-43.75,0' 'c2s|61.75,-43.75,3.14' 'c3w|-0.75,53.75,1.57' 'c3e|-0.75,53.75,-1.57' 'endMainW|-46,4.2,1.57' 'endNeedleN|-5,-88,0' 'endCedarN|66,-58,0' 'endCedarS|66,68,3.14' 'endMapleW|-47,58,1.57' 'lake1|96,40,0,.25,10' 'lake2|74,22,-1.57,.25,10' 'hyd|-26.5,6,1.57,.3,5'
timeout 250 node $W $D $O/winter- 13 2026-12-22 'lake1|96,40,0,.25,10' 'lake2|74,22,-1.57,.25,10' 'c1w|-0.8,4.25,1.57' 'fog|20,-44,1.57'
timeout 250 node $W $D $O/spring- 13 2027-04-20 'c1e|-0.8,4.25,-1.57' 'lake1|96,40,0,.25,10' 'lane|0,-30.6,-1.57' 'fog|20,-44,1.57'
timeout 250 node $W $D $O/night- 21 2026-10-20 'rac|-17.5,-49.6,2.6,.3,5' 'glass|-30,1.6,2.2,.35,6' 'mainE|10,3.5,-1.57'
timeout 250 node $W $D $O/rain- 20 2026-10-20 "eval:__mocha.weather('rain')" 'wait:6000' 'mainE|10,3.5,-1.57' 'fog|20,-44,1.57'
DIR=$D timeout 250 node /tmp/v21/tools/cam.js $O/dusk- 17 2026-12-22 390 844 'city|h|10,2.4,-50|0,14,-200' 'city2|h|-5,3,-88|-5,8,-200'
DIR=$D timeout 250 node /tmp/v21/tools/cam.js $O/fallcity- 13 2026-10-20 390 844 'city2|h|-5,3,-88|-5,8,-200'
echo done
