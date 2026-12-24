#!/bin/bash
# bud.sh DIR DATE : draws/triangles of the budget views, lowest of three, and without walkers ("still")
cd /tmp/v21/streets4;echo "== $1 $2";NOSHOT=1 WT=1500 timeout 200 node tests/vw.js $1 x 13 $2 'mainW|10,3.5,1.57' 'mainE|10,3.5,-1.57' 'fog|20,-44,1.57' 'square|-30,42,.2' 'lake|96,22,0' 'corner|-43.5,3.6,.3' 'gate|40,56,0' 'lakeS|96,36,3.14'
