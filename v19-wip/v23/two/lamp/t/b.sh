#!/bin/bash
# b.sh OUT : joined game with my card as it stands (air from its folder: far rule)
V=/tmp/claude-0/s/506499491324/scratchpad/v23; bash $V/with23.sh $1 lamp=$V/build/lamp ${AIR:-corner=- air=$V/build/air} 2>&1 | grep -v 'ok$' | tail -${2:-6}
