#!/bin/bash
# mk.sh OUT [edits.py ...] : v23 base (test link 16 without the new people) + edit scripts (each: python3 -I edits.py IN OUT) -> OUT/test (with window.__ev), OUT/site, OUT/pack (as shipped), OUT/town.html. 13 s
S=/tmp/claude-0/s/506499491324/scratchpad; O=$1; shift; TOWN=${TOWN:-$S/v23/base.html} PACK=1 bash $S/v22/join/mk.sh "$O" "$@"
