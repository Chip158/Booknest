#!/bin/bash
# fresh.sh : a copy of the dev build of its own with the newest files of this card (a running test keeps its files). Prints the folder
D=/dev/shm/rooms;n=$(( $(cat $D/.n 2>/dev/null||echo 0)+1 ));echo $n > $D/.n;O=$D/t$n;mkdir -p $O;cp -al $D/g2/test $O/test;rm $O/test/index.html;cp $D/g2/test/index.html $O/test/;python3 -I $(dirname $0)/hot.py $O >&2||exit 1
rm -rf $O/site;for i in $(seq 2 $((n-14)));do [ -d $D/t$i ]&&rm -rf $D/t$i;done;echo $O/test
