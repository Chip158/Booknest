#!/bin/bash
# with23.sh OUT [key=folder ...] : the whole v23 as it stands: base + the edit script of every card in the order of joining + the new people + the pack.
# A card that has a file READY in S/v23/build/<key>/ is taken from there, all others from S/v23/start/<key>/. key=folder takes your own folder instead; key=- leaves a card out. 15 s
S=/tmp/claude-0/s/506499491324/scratchpad;V=$S/v23;O=$1;shift;declare -A F;for a in "$@";do F[${a%%=*}]=${a#*=};done
L=();for k in join look rooms body air hands lamp corner sound year;do d=${F[$k]:-};[ "$d" = - ]&&continue;if [ -z "$d" ];then d=$V/start/$k;[ -f $V/build/$k/READY ]&&d=$V/build/$k;fi;L+=("$d/edits.py");done
J=$V/start/join;[ -f $V/build/join/READY ]&&J=$V/build/join
TOWN=$V/base.html bash $S/v22/join/mk.sh "$O" "${L[@]}"||exit 1
if [ "${F[join]:-}" != - ];then for k in test site;do python3 -I $J/kit.py $O/$k/index.html||exit 1;done;node $S/v22/join/fix/speed/pack.js $O/site $O/pack ext;fi
