#!/bin/bash
# the newest version becomes the one everybody builds with (the last one stays beside it as far/some.before.js)
cd $(dirname $0)/..;[ -f far/some.js ]&&cp far/some.js far/some.before.js;cp far/new.js far/some.js;date > READY;ls -l far/some.js
