#!/bin/bash
# the newest version becomes the one everybody builds with
cd $(dirname $0)/..;cp far/inside.js far/inside.before.js;cp far/new.js far/inside.js;cp -r src far/src-$(date +%H%M) 2>/dev/null;rm -rf $(ls -d far/src-* | head -n -4);date > READY;ls -l far/inside.js
