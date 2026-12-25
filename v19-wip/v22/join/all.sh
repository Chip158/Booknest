#!/bin/bash
# all.sh OUT [more edits.py ...] : the joined town with all seven repairs in the fixed order, then more edits
J=/tmp/claude-0/s/506499491324/scratchpad/v22/join; O=$1; shift
E=""; for k in speed cam looks evemorn ui save play; do E="$E $J/fix/$k/edits.py"; done
PACK=1 bash $J/mk.sh $O $E "$@"
