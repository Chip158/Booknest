#!/bin/bash
# with25.sh OUT [key=folder|key=- ...] : the whole v23 in its SECOND round: base + every card in the order of joining + the layers of the second round + the new people + the pack. 15 s
# A card is taken from V/two/<key>/ when a file READY lies there, else from V/build/<key>/ (corner: V/start/corner). Layers: speed (its edits.py + layer.py + kit.py) and flow, safe (edits.py), only when READY.
# key=folder takes your own folder instead (it needs no READY); key=- leaves it out. Example for card air: with24.sh /dev/shm/air/j1 air=$N/two/air
S=/tmp/claude-0/s/506499491324/scratchpad;V=$S/v23;N=$S/v24;O=$1;shift;declare -A F;for a in "$@";do F[${a%%=*}]=${a#*=};done
pick(){ local k=$1;if [ -n "${F[$k]:-}" ];then echo "${F[$k]}";elif [ -f $N/two/$k/READY ];then echo $N/two/$k;elif [ -f $V/build/$k/READY ];then echo $V/build/$k;else echo $V/start/$k;fi;}
SP=${F[speed]:-};[ -z "$SP" ]&&{ [ -f $N/two/speed/READY ]&&SP=$N/two/speed||SP=$V/start/join;};[ "$SP" = - ]&&SP=$V/start/join
L=("$SP/edits.py");for k in look rooms body air hands lamp corner sound year;do d=$(pick $k);[ "$d" = - ]||L+=("$d/edits.py");done
[ -f $SP/layer.py ]&&L+=("$SP/layer.py")
for k in flow safe;do d=${F[$k]:-};[ "$d" = - ]&&continue;[ -z "$d" ]&&[ -f $N/two/$k/READY ]&&d=$N/two/$k;[ -n "$d" ]&&L+=("$d/edits.py");done
# v24: every card in N/cards with a file READY, in this order; key=folder takes yours without READY; ONLY="a b" takes only those
for k in ${ORDER:-door mind ghost play happen grow inside across next side keep lens ears phone eve some tales hand rooms eyes lean}; do d=${F[$k]:-};[ "$d" = - ]&&continue;[ -z "$d" ]&&[ -f $N/cards/$k/READY ]&&d=$N/cards/$k;[ -n "$d" ]&&L+=("$d/edits.py");[ "$k" = door ]&&DOOR=$d;done
# the second half of card door (calendar, clock, order of tags) comes after all cards
[ -n "${DOOR:-}" ]&&[ -f $DOOR/late.py ]&&L+=("$DOOR/late.py")
echo "from: ${L[*]}"|sed "s#$V/##g;s#/edits.py##g"
TOWN=$V/base.html bash $S/v22/join/mk.sh "$O" "${L[@]}"||exit 1
for k in test site;do python3 -I $SP/kit.py $O/$k/index.html||exit 1;done;rm -f $O/pack/town-*.js;node $S/v22/join/fix/speed/pack.js $O/site $O/pack ext

# (w4, card lean) short names inside the game script, the very last step: only for the joined builds (NAMES=1), 40 to 70 s, 2.5 GB
[ -n "$NAMES" ]&&{ node --max-old-space-size=7000 $N/cards/lean/names.js $O/pack||exit 1;}
exit 0
