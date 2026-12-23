#!/bin/bash
# before/after sheets (390x844 each): shots/rooms-<day|night>-<n>.png, pairs before|after per room; shots/window-4wx.png
W=/tmp/r2/life/work; S=/tmp/r2/life/shots
R1="neighbor cafe bookstore library thrift"; R2="grocery petstore records nursery studio"; R3="arcade evergreen lantern home cabin"
for t in day night; do b=$([ $t = day ] && echo b13 || echo b21); a=$([ $t = day ] && echo a13 || echo n21); n=1
 for R in "$R1" "$R2" "$R3"; do args=(); for r in $R; do args+=(-label "$r before" $W/$b-$r.png -label "$r after" $W/$a-$r.png); done
  montage "${args[@]}" -tile 10x1 -geometry 390x844+3+3 -pointsize 20 -background '#2a201a' -fill '#f4ead8' $S/rooms-$t-$n.png; n=$((n+1)); done; done
args=(); for h in 13 18 21 23; do args+=(-label "before $h:00" $S/win-before-$h.png); done; for h in 13 18 21 23; do args+=(-label "after $h:00" $S/win-after-$h.png); done
montage "${args[@]}" -tile 4x2 -geometry 390x844+3+3 -pointsize 20 -background '#2a201a' -fill '#f4ead8' $S/window-4wx.png
ls -la $S
