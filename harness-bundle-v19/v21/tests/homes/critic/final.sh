#!/bin/bash
cd /tmp/v21/homes/tests/critic;D=t1;O=../../shots/ba;P=../../shots/proof
for c in "snow 13 2026-12-22" "fall 13 2026-10-20" "spring 13 2027-04-20" "dusk 17 2026-12-22" "rain 20 2026-10-20";do set -- $c
 timeout 280 node walk.js $D $O/c1-$1- $2 $3 'house|40,58.6,0,.16,10' 'pink|18,61.5,3.14,.15,9' 2>&1 | tail -3 | sed "s/^/$1 /"
done
timeout 280 node walk.js $D $P/c-day- 13 2026-10-20 'door|40,56,0' 'close|40,53.5,0,.1,5' 'side|52,58,.6' 'back|40,28,3.14' 'willa|116.5,59,-1.2,.2,9' 'pink|18,61.5,3.14,.15,9' 'blue|80,54.5,0,.15,9' 'wendell|14,54,0' 2>&1 | tail -9
timeout 280 node walk.js $D $P/c-night- 22 2026-10-20 'door|40,56,0' 'willa|116.5,59,-1.2,.2,9' 'pink|18,61.5,3.14,.15,9' 'wendell|14,54,0' 2>&1 | tail -5
timeout 280 node walk.js $D $P/c-snow- 13 2026-12-22 'door|40,56,0' 'pinks|14,61.5,2.8,.15,7' 'wendell|14,54,0' 2>&1 | tail -4
timeout 280 node walk.js $D $P/c-spring- 13 2027-04-20 'door|40,56,0' 'willa|116.5,59,-1.2,.2,9' 2>&1 | tail -3
timeout 280 node walk.js $D $P/c-dusk- 17 2026-12-22 'door|40,56,0' 2>&1 | tail -2
DIR=$D timeout 250 node ../room.js 13 390 844 $P/c-d14- home 'home:liv:0,3.6,6.5>0,1.8,-5' 'home:wide:0,7,12>0,1,-3>60' 2>&1 | tail -2
DIR=$D SV=../new.json timeout 250 node ../room.js 20 390 844 $P/c-new20- home 'home:liv:0,3.6,6.5>0,1.8,-5' 2>&1 | tail -2
DIR=$D SV=/tmp/v21/saves/save60.json timeout 250 node ../room.js 13 390 844 $P/c-s60- home 'home:liv:0,3.6,6.5>0,1.8,-5' 2>&1 | tail -2
DIR=$D timeout 250 node ../room.js 13 390 844 $P/c-wend- neighbor 'neighbor:fire:1,3,3>-5.5,1.5,0>60' 2>&1 | tail -2
