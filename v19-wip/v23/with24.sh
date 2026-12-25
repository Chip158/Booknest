#!/bin/bash
# with24.sh OUT [key=folder|key=- ...] : the whole v23 in its SECOND round: base + every card in the order of joining + the layers of the second round + the new people + the pack. 15 s
# A card is taken from V/two/<key>/ when a file READY lies there, else from V/build/<key>/ (corner: V/start/corner). Layers: speed (its edits.py + layer.py + kit.py) and flow, safe (edits.py), only when READY.
# key=folder takes your own folder instead (it needs no READY); key=- leaves it out. Example for card air: with24.sh /dev/shm/air/j1 air=$V/two/air
S=/tmp/claude-0/s/506499491324/scratchpad;V=$S/v23;O=$1;shift;declare -A F;for a in "$@";do F[${a%%=*}]=${a#*=};done
pick(){ local k=$1;if [ -n "${F[$k]:-}" ];then echo "${F[$k]}";elif [ -f $V/two/$k/READY ];then echo $V/two/$k;elif [ -f $V/build/$k/READY ];then echo $V/build/$k;else echo $V/start/$k;fi;}
SP=${F[speed]:-};[ -z "$SP" ]&&{ [ -f $V/two/speed/READY ]&&SP=$V/two/speed||SP=$V/start/join;};[ "$SP" = - ]&&SP=$V/start/join
L=("$SP/edits.py");for k in look rooms body air hands lamp corner sound year;do d=$(pick $k);[ "$d" = - ]||L+=("$d/edits.py");done
[ -f $SP/layer.py ]&&L+=("$SP/layer.py")
for k in flow safe;do d=${F[$k]:-};[ "$d" = - ]&&continue;[ -z "$d" ]&&[ -f $V/two/$k/READY ]&&d=$V/two/$k;[ -n "$d" ]&&L+=("$d/edits.py");done
echo "from: ${L[*]}"|sed "s#$V/##g;s#/edits.py##g"
TOWN=$V/base.html bash $S/v22/join/mk.sh "$O" "${L[@]}"||exit 1
for k in test site;do python3 -I $SP/kit.py $O/$k/index.html||exit 1;done;rm -f $O/pack/town-*.js;node $S/v22/join/fix/speed/pack.js $O/site $O/pack ext
