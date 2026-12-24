#!/bin/bash
# ba.sh DIR PREFIX : the six BA cameras (sequential, one browser at a time)
D=$1;P=$2;C=/tmp/v21/tools/cam.js
NE='needle|h11,-46.5|11,1.9,-46.5|6,19,-72'
LO='lookout|h-47.5,-116|-47.5,13.6,-116|8,15,-70'
TR='troll|h104.5,-44.5|104.5,2.2,-44.5|122,3.4,-46'
WH='wheel|h-52.5,25|-52.5,2.6,25|-80,13,14'
FE='ferry|h-52.5,38|-52.5,2.6,38|-90,4,46'
LH='lighthouse|h-53.5,-85|-53.5,2.2,-85|-64,11,-104'
RAIN="eval:WEATHER.kind='rain';WEATHER.wet=1;WEATHER.over=.8;WEATHER.t=1e9;1"
DIR=$D timeout 300 node $C ${P}snow- 13 2026-12-22 390 844 "$NE"
DIR=$D timeout 300 node $C ${P}fall- 13 2026-10-20 390 844 "$LO" "$LH"
DIR=$D timeout 300 node $C ${P}spring- 13 2027-04-20 390 844 "$TR"
DIR=$D timeout 300 node $C ${P}dusk- 17 2026-12-22 390 844 "$WH"
DIR=$D timeout 300 node $C ${P}rain- 20 2026-12-22 390 844 "$RAIN" wait:3000 "$FE"
