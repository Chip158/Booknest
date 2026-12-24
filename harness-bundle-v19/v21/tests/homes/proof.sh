#!/bin/bash
# proof.sh DIR TAG : the job card's proof pictures, one browser at a time
D=${1:-t1};T=${2:-p};cd /tmp/v21/homes/tests;O=../shots/proof;mkdir -p $O
timeout 280 node walk.js $D $O/$T-day- 13 2026-10-20 'door|40,56,0' 'side|52,58,.6' 'willa|116.5,59,-1.2,.2,9' 'pink|18,61.5,3.14,.15,9' 'blue|80,54.5,0,.15,9' 'wendell|14,54,0' 2>&1 | tail -7
timeout 280 node walk.js $D $O/$T-night- 22 2026-10-20 'door|40,56,0' 'willa|116.5,59,-1.2,.2,9' 'pink|18,61.5,3.14,.15,9' 2>&1 | tail -4
timeout 280 node walk.js $D $O/$T-snow- 13 2026-12-22 'door|40,56,0' 'wendell|14,54,0' 2>&1 | tail -3
timeout 280 node walk.js $D $O/$T-spring- 13 2027-04-20 'door|40,56,0' 'willa|116.5,59,-1.2,.2,9' 2>&1 | tail -3
DIR=$D timeout 200 node /tmp/v21/tools/cam.js $O/$T-street- 13 2026-10-20 390 844 'house|h40,58|40,2.6,66.4|40,6,46' 'back|h40,30|40,4,24|40,6,42' 2>&1 | tail -3
DIR=$D timeout 250 node room.js 13 390 844 $O/$T-d14- home 'home:liv:0,3.6,6.5>0,1.8,-5' 'home:wide:0,7,12>0,1,-3>60' 2>&1 | tail -2
DIR=$D SV=new.json timeout 250 node room.js 20 390 844 $O/$T-new20- home 'home:liv:0,3.6,6.5>0,1.8,-5' 2>&1 | tail -2
DIR=$D timeout 250 node room.js 13 390 844 $O/$T-wend- neighbor 'neighbor:fire:1,3,3>-5.5,1.5,0>60' 2>&1 | tail -2
