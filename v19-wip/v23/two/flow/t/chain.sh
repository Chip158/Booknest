#!/bin/bash
# chain.sh PORT BUILD MIN "tag date hour" ... : evenings one after the other, the save goes from one to the next
cd $(dirname $0);P=$1;B=$2;M=$3;shift 3;S="K.s14()"
for a in "$@";do set -- $a;[ -n "$4" ]&&S="$4";(echo "const MIN=$M;const OPT=${OPT:-{\}};";cat eve15.txt;echo "await K.close();") > e_$1.txt;./run1.sh $P $1 $2 $3 $B "$S" e_$1.txt >/dev/null;S="K.fs.readFileSync(K.D+'/s_$1.json','utf8')";done;echo CHAIN DONE
