#!/bin/bash
# fogcam.sh DIR PREFIX : the Fogwell from the street, day (fall, snow, spring) and night
D=$1;P=$2;A='front|30,-47.5|30,2.6,-37|30,9,-55';B='west|14,-50|5,3,-43|24,8,-60';C='east|44,-49|53,3,-42|34,8,-60'
cd /tmp/v21/landmarks2/tests
DIR=$D timeout 200 node cam2.js ${P}fall- 13 2026-10-20 390 844 "$A" "$B" "$C"
DIR=$D timeout 200 node cam2.js ${P}night- 20 2026-10-20 390 844 "$A" "$B" "$C"
DIR=$D timeout 200 node cam2.js ${P}snow- 13 2026-12-22 390 844 "$A"
DIR=$D timeout 200 node cam2.js ${P}spring- 13 2027-04-20 390 844 "$B"
