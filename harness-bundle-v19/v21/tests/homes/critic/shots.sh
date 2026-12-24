#!/bin/bash
cd /tmp/v21/homes/tests/critic;D=${1:-t1};O=${2:-sh/e-}
timeout 280 node walk.js $D ${O}fall- 13 2026-10-20 'door|40,56,0' 'close|40,53.5,0,.1,5' 2>&1|tail -1
timeout 280 node walk.js $D ${O}dusk- 17 2026-12-22 'door|40,56,0' 2>&1|tail -1
timeout 280 node walk.js $D ${O}night- 22 2026-10-20 'door|40,56,0' 2>&1|tail -1
timeout 280 node walk.js $D ${O}rain- 20 2026-10-20 'door|40,56,0' 2>&1|tail -1
timeout 280 node walk.js $D ${O}snow- 13 2026-12-22 'door|40,56,0' 'pinkw|18,61.5,3.14,.15,9' 2>&1|tail -1
timeout 280 node walk.js $D ${O}spring- 13 2027-04-20 'door|40,56,0' 2>&1|tail -1
DIR=$D timeout 200 node /tmp/v21/tools/cam.js ${O}st- 13 2026-10-20 390 844 'back|h40,30|40,4,24|40,6,42' 'backw|h40,30|52,6,18|40,5,40' 2>&1 | tail -1
