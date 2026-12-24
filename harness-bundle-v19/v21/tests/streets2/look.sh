#!/bin/bash
# look.sh DIR PREFIX SEASON(w|f|s)
D=$1;P=$2;case $3 in w)T=2026-12-22;;f)T=2026-10-20;;s)T=2027-04-20;;esac
timeout 170 node tests/walk.js $D ${P}$3- 13 $T 'cr|-40,9,.3,.3,7' 'wide|-41,12.5,.28,.34,8' 'pw|-44,10,0' 'mc|-43.5,3.6,.3' 'sth|-42,3.6,3.3,.3,7'
