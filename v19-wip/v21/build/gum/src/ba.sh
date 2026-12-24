#!/bin/bash
# ba.sh t0|t b|a [which...] : the twelve pictures of BA-gum.png
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; export D=$1 WT=2800;O=pics/BA-$2-;shift 2
N="eval:(CAM.push('gumshot',{prio:9,tx:0,ty:0,tz:0,dist:5,lock:true}),1)"
for s in "$@";do case $s in
snow) src/c.sh ${O}1 13 2026-12-22 390 844 "arch|h-30,-60|-48.7,2.5,-1.8|-48.7,2.75,-20" "$N" "close|h-30,-35|-41.75,1.62,-25.1|-41.45,1.40,-22.3";;
fall) src/c.sh ${O}2 13 2026-10-20 390 844 "east|h|-50.4,2.1,-24.2|-36,1.9,-24.8";;
spring) src/c.sh ${O}3 13 2027-04-20 390 844 "west|h|-33,2.1,-24.2|-52,2,-24.6";;
dusk) src/c.sh ${O}4 17 2026-12-22 390 844 "walk|-48.5,-20.4|-48.7,3.5,-12.4|-48.7,2.1,-26";;
rain) WX="window.__mocha.weather('rain')" src/c.sh ${O}5 20 2026-10-20 390 844 "prom|h|-60.8,3.1,-23.7|-46,3.0,-25";;esac;done
