#!/bin/bash
# join.sh : build, then merge into the town snapshot (town1 = joined test copy)
set -e;cd /tmp/v21/streets4;bash tests/build.sh;python3 /tmp/v19/merge3.py before.html /tmp/v21/town3/index.html index.html town1.html;/tmp/v21/tools/mk.sh town1.html town1
