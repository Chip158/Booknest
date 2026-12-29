#!/bin/bash
# put.sh : what is in w/ becomes the card (only if it passes the packer)
cd $(dirname $0); t/lint.sh | grep -q '^{"u"' || { echo "lint failed"; t/lint.sh | head -3; exit 1; }
for f in 1-cloth 2-fly 3-secrets 3b-stage 3c-way 4-see 4b-line 5-tale 6-day 6b-land 9-end; do cp w/$f.js .$f.tmp && mv .$f.tmp $f.js; done; cp w/edits.py .e.tmp && mv .e.tmp edits.py; rm -f all.js end.js pre.py bld.sh; echo put $(date +%H:%M)
