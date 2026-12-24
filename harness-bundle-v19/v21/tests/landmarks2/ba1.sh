#!/bin/bash
# ba1.sh : postcard, first look of each build (before = its arrival camera, after = the game's own camera after "Take me there"); one browser at a time
cd /tmp/v21/landmarks2/tests; O=../shots/w; PC='postcard|h-44.5,-111|-50,15.6,-112.5|6,20,-72'; R="WEATHER.kind='rain';WEATHER.wet=1;WEATHER.over=.8;WEATHER.t=1e9;1"
for q in snow,13,2026-12-22 fall,13,2026-10-20 spring,13,2027-04-20 dusk,17,2026-12-22 rain,20,2026-10-20; do IFS=, read n h d <<<"$q"
W="1"; [ $n = rain ] && W="$R"
DIR=$PWD/t0 timeout 100 node cam2.js $O/B-$n- $h $d 390 844 "eval:$W" wait:3000 "$PC" 'new|-43.6,-110.6|-51.35,15.6,-119.5|-2,15.9,-65' 
DIR=$PWD/t1 timeout 100 node run.js $h $d "$W" 'fmGoPlace(byId.hill)' wait:5000 snap:$O/A-$n.png tri
done
FOV=64 DIR=$PWD/t0 timeout 100 node cam2.js $O/S- 13 2026-10-20 390 844 'same|-43.6,-110.6|-51.35,15.6,-119.5|2.3,17.4,-61.4'
P() { python3 sheet.py "$@"; }
P $O/r1.png $O/B-{snow,fall,spring,dusk,rain}-postcard.png; P $O/r2.png $O/A-{snow,fall,spring,dusk,rain}.png
python3 -c "
from PIL import Image
a,b=[Image.open('$O/r%d.png'%i) for i in (1,2)];w=Image.new('RGB',(a.width,a.height*2+12));w.paste(a,(0,0));w.paste(b,(0,a.height+12));w.save('../shots/final-BA-postcard.png')"
