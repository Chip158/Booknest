#!/bin/bash
# go.sh : maple block -> a.js, build, join with the newest town (town1)
cd /tmp/v21/streets4; [ -f "$1" ] && python3 tests/ins.py "$1"; bash tests/join.sh
