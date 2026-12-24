#!/bin/bash
# c.sh OUT hour date W H views... : tools/cam.js on t
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; export DIR=${D:-t} MOCHA_SLOTS=7 WT=${WT:-2500}; timeout 175 node ../../tools/cam.js "$@"
