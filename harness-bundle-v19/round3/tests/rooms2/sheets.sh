#!/bin/bash
# before/after sheets at 390x844: shots/<room>.png = before 13 | after 13 | before 21 | after 21 ; shots/window.png ; shots/others-<n>.png
W=/tmp/r3/b/work; S=/tmp/r3/b/shots; P="python3 /tmp/r3/b/tests/pair.py"
for r in grocery petstore records cabin home neighbor cafe bookstore library thrift nursery studio arcade evergreen lantern; do
 $P $S/sheet-$r.png "$r 13:00 before" $W/b13-$r.png "after" $W/a13-$r.png "$r 21:00 before" $W/b21-$r.png "after" $W/n21-$r.png; done
$P $W/w1.png "bedroom 13 clear before" $S/win-before-13.png "after" $S/win-after-13.png "18 rain before" $S/win-before-18.png "after" $S/win-after-18.png
$P $W/w2.png "21 snow before" $S/win-before-21.png "after" $S/win-after-21.png "23 clear before" $S/win-before-23.png "after" $S/win-after-23.png
python3 -c "
from PIL import Image
a=Image.open('$W/w1.png');b=Image.open('$W/w2.png');S=Image.new('RGB',(a.width,a.height+b.height+6),'#2a201a');S.paste(a,(0,0));S.paste(b,(0,a.height+6));S.save('$S/sheet-bedroom-window.png')"
ls $S
