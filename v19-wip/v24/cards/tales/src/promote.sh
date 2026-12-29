#!/bin/bash
# the newest version becomes the one everybody builds with (the last one stays beside it as far/tales.before.js)
cd $(dirname $0)/..;[ -f far/tales.js ]&&cp far/tales.js far/tales.before.js;cp far/new.js far/tales.js;date > READY;ls -l far/tales.js
