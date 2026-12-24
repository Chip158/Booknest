#!/bin/bash
# ba.sh DIR OUT : the final cameras (joined town)
D=$1;P=$2
timeout 170 node tests/walk.js $D ${P}f- 13 2026-10-20 'cr|-40,9,.3,.3,7' 'mc|-43.5,3.6,.3'
timeout 170 node tests/walk.js $D ${P}s- 13 2027-04-20 'cr|-40,9,.3,.3,7'
timeout 170 node tests/walk.js $D ${P}w- 13 2026-12-22 'cr|-40,9,.3,.3,7' "eval:__mocha.weather('snow')" wait:9000 'road|-49,1,1.57' 'back|-52,0,-1.57'
