#!/bin/bash
# all2.sh OUT [more edits.py ...] : town2.html (round 1 inside) + the seven repairs of round 2 in the fixed order, then more edits
J=/tmp/claude-0/s/506499491324/scratchpad/v22/join; O=$1; shift
E=""; for k in perf lens look2 morn2 first words break; do E="$E $J/fix2/$k/edits.py"; done
TOWN=$J/town2.html PACK=1 bash $J/mk.sh $O $E "$@"
