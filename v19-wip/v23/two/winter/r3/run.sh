#!/bin/bash
# run.sh NAME.js : in the background, output NAME.out (the browser queue can take minutes)
D=/tmp/claude-0/s/506499491324/scratchpad/v23/two/winter/r3; cd $D; cat dpre2.js s1.js fish.js nov.js alltrees.js $1 > _$1; (curl -s --max-time 6000 --data-binary @_$1 localhost:9482 > ${1%.js}.out 2>&1; echo DONE >> ${1%.js}.out) &
