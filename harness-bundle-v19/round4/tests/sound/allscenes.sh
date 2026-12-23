#!/bin/bash
# allscenes.sh <tag> <dir> [scenes...]
export NODE_PATH=/opt/node22/lib/node_modules
tag=$1;dir=$2;shift 2;sc=${@:-rainfire market blackout cafe train sleep street}
for s in $sc; do timeout 420 node /tmp/r4/f/tests/scene.js $dir $s /tmp/r4/f/wav/sc-$tag-$s.json 2>&1 | tail -2; done
