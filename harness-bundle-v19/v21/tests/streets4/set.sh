#!/bin/bash
# set.sh DIR PREFIX : the cameras of this job, three seasons (one browser at a time)
D=$1;P=$2;C=/tmp/v21/tools/cam.js
CAMS=('arr|-43.8,-1.1|-42.3,2.4,3.2|-45.6,3.5,-7' 'pc|-36,9|-36,2.8,17|-35,5,-12' 'mc|-43.5,3.6|-41.1,3.6,11.4|-44,2.4,1' 'lawn|h|-39,2.5,3.6|-45,.2,9.5' 'west|h|-46,2.4,1|-58,.6,0' 'west2|h|-53,2.6,6|-56,.1,-1')
[ -z "$3" -o "$3" = w ] && DIR=$D timeout 170 node $C ${P}w- 13 2026-12-22 390 844 "${CAMS[@]}"
[ -z "$3" -o "$3" = f ] && DIR=$D timeout 170 node $C ${P}f- 13 2026-10-20 390 844 "${CAMS[@]}"
[ -z "$3" -o "$3" = s ] && DIR=$D timeout 170 node $C ${P}s- 13 2027-04-20 390 844 "${CAMS[@]}"
true
