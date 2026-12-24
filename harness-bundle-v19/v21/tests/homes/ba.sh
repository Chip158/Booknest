#!/bin/bash
# ba.sh : the before/after cameras (t0 = before.html, t1 = mine) in five lights; one browser at a time
cd /tmp/v21/homes/tests;mkdir -p ../shots/ba
for d in t0 t1;do for c in "snow 13 2026-12-22" "fall 13 2026-10-20" "spring 13 2027-04-20" "dusk 17 2026-12-22" "rain 20 2026-10-20";do set -- $c
 timeout 280 node walk.js $d ../shots/ba/$d-$1- $2 $3 'house|40,58.6,0,.16,10' 'pink|18,61.5,3.14,.15,9' 2>&1 | tail -3 | sed "s/^/$d $1 /"
done;done
