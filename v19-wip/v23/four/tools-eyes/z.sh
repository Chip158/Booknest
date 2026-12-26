#!/bin/bash
# z.sh OUT TAG n n n ... : enlarge pictures, columns = count, name:num allowed as tag_num
O=$1;shift;L=();for a in "$@";do f=$(ls /dev/shm/eyes/pic/${a}*.jpg 2>/dev/null|head -1);[ -z "$f" ]&&f=$(ls $(dirname $0)/p/${a}*.jpg 2>/dev/null|head -1);[ -n "$f" ]&&L+=("$f");done
echo ${L[@]##*/};python3 $(dirname $0)/sheet.py $O ${#L[@]} $((2000/${#L[@]})) "${L[@]}"
