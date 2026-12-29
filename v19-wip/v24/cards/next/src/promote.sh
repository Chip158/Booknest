#!/bin/bash
# the newest version becomes the one everybody builds with (the last one stays beside it as far/next.before.js)
cd $(dirname $0)/..;[ -f far/next.js ]&&cp far/next.js far/next.before.js;cp far/new.js far/next.js;date > READY;ls -l far/next.js
