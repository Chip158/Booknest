#!/bin/bash
# chain.sh NAME SAVE STARTDATE DAYS_PER_CHUNK CHUNKS [DIR]
cd $(dirname $0); N=$1; SV=$2; D=$3; K=$4; C=$5; DIR=${6:-/tmp/claude-0/s/506499491324/scratchpad/v23/test}
for i in $(seq 0 $((C-1))); do DD=$(date -d "$D +$((i*K)) days" +%F); node week.js $DIR $DD $K ../log/$N-$i.json $SV "${PLAN:-7.8:6,12.4:7,17.6:7,20.4:9}" >> ../log/$N.txt 2>&1; SV=$(pwd)/../log/$N-$i.save.json; unset SHIFT; done; echo DONE >> ../log/$N.txt
