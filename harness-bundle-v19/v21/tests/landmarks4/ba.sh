# ba.sh TAG HOUR DATE : same cameras on the old (tj) and the new town (tn) -> ../shots/final-BA-*-TAG.png
cd /tmp/v21/landmarks4/tests; mkdir -p ../shots
V=("platS|147,-14,3.14,.2,7" "platN|147,22,-.35,.2,7" "wall|c:149.7,3.1,6|141,4.2,-3" "hillS|-49,-96,.35" "hillW|-57,-92,.25" "hillE|-15,-98,.9" "booth|-68.5,14,1.57,.18,6" "boothW|c:-79.5,2.7,16.5|-75,1.7,14" "hut|-59.8,-100,2.2" "ferryhut|-63,46.5,.95,.2,8" "ferryS|c:-61,2.7,55|-68.2,2,48.9" "lh|-58.5,-104,1.57,.1,7")
for b in tj tn; do DIR=$PWD/$b timeout 420 node vw.js p/$b-$1- $2 $3 "${V[@]}" | sed "s/^/$b $1 /"; done
sh(){ o=$1; shift; a=(); b=(); for n in $@; do a+=(p/tj-$T-$n.png); b+=(p/tn-$T-$n.png); done; python3 -I sheet.py p/_a.png ${a[@]}; python3 -I sheet.py p/_b.png ${b[@]}; python3 -I -c "
from PIL import Image;a=Image.open('p/_a.png');b=Image.open('p/_b.png');W=Image.new('RGB',(a.width,a.height*2+12),'white');W.paste(a,(0,0));W.paste(b,(0,a.height+12));W.save('../shots/final-BA-$o-$T.png')"; }
T=$1; sh platform platS platN wall; sh hill hillS hillW hillE; sh huts booth boothW hut ferryhut ferryS lh
