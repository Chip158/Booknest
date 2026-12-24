#!/bin/bash
# j.sh : build, merge into the newest town, test copy tn
cd /tmp/v21/landmarks4/tests; bash mk.sh && python3 /tmp/v19/merge3.py ../before.html /tmp/v21/town3/index.html ../index.html joined.html && bash ../../tools/mk.sh joined.html tn
