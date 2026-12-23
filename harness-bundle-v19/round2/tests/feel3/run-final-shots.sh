#!/bin/bash
# final sheets: before.html | builder-final.html | index.html (critic), same spot and hour. Output shots/final-*.png
cd /tmp/r2/feel/tests; S=/tmp/r2/feel/save14.json
for f in before.html builder-final.html index.html; do
 timeout 900 node shots.js $f - 390 844 d1 map,me,md1
 timeout 1500 node shots.js $f $S 390 844 p14 map,me,me2,letters,set,set2,set3,md3
 timeout 900 node shots.js $f $S 844 390 l14 map,me,set,md3
 timeout 900 node shots.js $f $S 1280 760 w14 map,me
done > out-final-shots.txt 2>&1
python3 sheet3.py >> out-final-shots.txt
echo FINAL DONE >> out-final-shots.txt
