#!/bin/bash
# ba4.sh DIR PREFIX SEASON(f|w|s|u) [views...] : the cameras of streets4 (one browser)
cd /tmp/v21/streets4;D=$1;P=$2;S=$3;shift 3;case $S in f)T=2026-10-20;;w)T=2026-12-22;;s)T=2027-04-20;;u)T=2027-07-20;;esac
[ $# = 0 ] && set -- 'lawn|100,-60,3.14' 'lawn2|-15,-24,0,.4,5' 'L1|60,22,.5' 'L9|5,63,3.14' 'L7|-40,61,3.14' 'L2|72,-40,-1.57' 'corn|110,42,-1.57' 'sign|-9.3,-90,.35' 'bank|73,22,-1.57' 'ring|96,36,0' 'ring2|80,14,.9' 'wend|14,33,0' 'bush|-13,-88,1.2' 'wil1|32.5,4,-1.57' 'wil2|34.8,4,-1.57'
timeout 280 node tests/vw.js $D shots/w/$P-$S- 13 $T "$@"
