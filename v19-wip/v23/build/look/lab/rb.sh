#!/bin/bash
# rb.sh N : rebuild the joined game into jN (and msN with edge smoothing on)
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/look; N=$1; bash ../../with23.sh /dev/shm/look/j$N look=$PWD 2>&1 | grep "NOT ONCE\|syntax\|rror\|MB"; rm -rf /dev/shm/look/j$N/site; mkdir -p /dev/shm/look/ms$N; cp -r /dev/shm/look/j$N/test /dev/shm/look/ms$N/; sed -i 's/const swGL=(()=>{/const swGL=false\&\&(()=>{/' /dev/shm/look/ms$N/test/index.html
