#!/bin/bash
# one save test: svrun.sh NAME cmd...
S=/tmp/claude-0/s/506499491324/scratchpad; J=$S/v22/join; F=$J/fix/save; cd $F/tl; export MY=${D:-$J/c3/test} LIMIT=420000; n=$1; shift
timeout 460 node "$@" > $J/log/${O:-sv3}/$n.txt 2>&1; echo "$n rc $? pass $(grep -c '^PASS' $J/log/${O:-sv3}/$n.txt) fail $(grep -c '^FAIL' $J/log/${O:-sv3}/$n.txt)" >> $J/log/${O:-sv3}/ALL.txt
