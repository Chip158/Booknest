#!/bin/bash
cd /tmp/r2/feel/tests; S=/tmp/r2/feel/save14.json
for f in before.html index.html; do
 timeout 900 node shots.js $f - 390 844 d1 map,me,md1
 timeout 1200 node shots.js $f $S 390 844 p14
 timeout 900 node shots.js $f $S 844 390 l14 map,me,set
 timeout 900 node shots.js $f $S 1280 760 w14 map,me
done > out-shots.txt 2>&1
python3 sheet.py d1 map me md1 >> out-shots.txt
python3 sheet.py p14 map diary me me2 cal letters people tnews you set set2 set3 md1 md3 md-showme >> out-shots.txt
python3 sheet.py l14 map me set >> out-shots.txt
python3 sheet.py w14 map me >> out-shots.txt
echo SHOTS DONE >> out-shots.txt
