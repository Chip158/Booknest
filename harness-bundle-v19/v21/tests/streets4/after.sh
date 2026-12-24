#!/bin/bash
# after.sh SEASON OUTNAME views... : cameras on the joined town and one sheet
cd /tmp/v21/streets4;S=$1;N=$2;shift 2;tests/ba4.sh town1 $N $S "$@";F=();for v in "$@";do case $v in wait*|eval*) continue;; esac;v=${v#cam:};F+=(shots/w/$N-$S-${v%%|*}.png);done;python3 tests/sheet.py shots/w/$N-$S.png ${COL:-4} 1 "${F[@]}"
