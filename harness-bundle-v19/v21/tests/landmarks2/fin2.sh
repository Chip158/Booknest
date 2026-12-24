#!/bin/bash
# fin.sh : the finished checks on tests/t1, one browser at a time
cd /tmp/v21/landmarks2/tests; bash chk.sh > chk.log 2>&1
for q in 13,2026-12-22 13,2026-10-20 13,2027-04-20 21,2026-12-22; do IFS=, read h d <<<"$q"; timeout 110 node meas.js $PWD/t1 $h $d; done > meas.log 2>&1
timeout 400 node ../../tools/cpu.js 7 $PWD/t0 $PWD/t1 > cpu.log 2>&1
echo done > fin.done
O=../shots/w
bash ba1.sh > ba1.log 2>&1
bash fogcam.sh $PWD/t0 $O/b- > fog-before.log 2>&1; bash fogcam.sh $PWD/t1 $O/c- > fog-after.log 2>&1
PX=a- timeout 100 node trip.js $PWD/t1 ferry 20 7,9,11,12,13,14,15,17 > ferry-after.log 2>&1
PX=a- timeout 115 node trip.js $PWD/t1 wheel 58 14,28,42,56 > wheel-after.log 2>&1
timeout 100 node run.js 13 2026-10-20 @walk.js 'fmGoPlace(byId.hill)' wait:2500 "youSit(SEATS.filter(s=>(s.y0||0)>8&&s.x<-30)[0],0)" wait:7000 snap:../shots/final-bench.png > walk.log 2>&1
two(){ python3 -c "
from PIL import Image
import sys
a,b=[Image.open(f) for f in sys.argv[2:4]];w=Image.new('RGB',(max(a.width,b.width),a.height+b.height+12));w.paste(a,(0,0));w.paste(b,(0,a.height+12));w.save(sys.argv[1])" "$@"; }
python3 sheet.py $O/x1.png $O/b-{fall-front,fall-west,fall-east,snow-front,spring-west,night-front,night-east}.png; python3 sheet.py $O/x2.png $O/c-{fall-front,fall-west,fall-east,snow-front,spring-west,night-front,night-east}.png; two ../shots/final-BA-fogwell.png $O/x1.png $O/x2.png
python3 sheet.py $O/x1.png $O/b-wheel-{14,28,42,56}.png; python3 sheet.py $O/x2.png $O/a-wheel-{14,28,42,56}.png; two ../shots/final-BA-wheelride.png $O/x1.png $O/x2.png
python3 sheet.py $O/x1.png $O/b-ferry-{9,11,12,13,14,15,17}.png; python3 sheet.py $O/x2.png $O/a-ferry-{9,11,12,13,14,15,17}.png; two ../shots/final-BA-ferry-boarding.png $O/x1.png $O/x2.png
for n in snow fall spring dusk rain; do cp $O/A-$n.png ../shots/final-postcard-$n.png; done
echo done > pics.done
timeout 110 node ftrip.js v- > ftrip.log 2>&1
python3 sheet.py ../shots/final-ferry-trip.png $O/v-go{2,8,12,14,22}.png $O/v-home2.png $O/v-land{2,7}.png
for q in snow,13,2026-12-22 fall,13,2026-10-20 dusk,17,2026-12-22 night,21,2026-10-20; do IFS=, read n h d <<<"$q"; W=844 H=390 timeout 110 node run.js $h $d 'fmGoPlace(byId.hill)' wait:5000 snap:$O/L-$n.png tri; done > land.log 2>&1
cp $O/L-fall.png ../shots/final-postcard-landscape.png
for q in 21,2026-12-22,night 13,2026-10-20,fall; do IFS=, read h d n <<<"$q"; timeout 110 node run.js $h $d 'fmGoPlace(byId.hill)' wait:5000 snap:$O/P-$n.png tri; done > port.log 2>&1
echo done > all.done
