#!/bin/bash
# chain.sh : reads lines PORT|NAME|script|consts from a file and runs them one after the other
while IFS='|' read -r p n s c; do bash $(dirname $0)/run.sh $p $n $s "$c"; done < $1
