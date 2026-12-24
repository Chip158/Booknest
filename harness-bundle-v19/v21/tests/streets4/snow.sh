#!/bin/bash
# snow.sh DIR PREFIX : the west end in snow, day and dusk (17:00), looking west and east
for h in 13 17; do timeout 200 node tests/walk.js $1 $2$h- $h 2026-12-22 "eval:__mocha.weather('snow')" wait:9000 'w55|-55,0,1.57' 'w|-49,1,1.57' 'e|-52,0,-1.57' 'mid|-36,0,1.57' 'cr|-40,9,.3,.3,7'; done
