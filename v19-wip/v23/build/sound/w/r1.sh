#!/bin/bash
cd $(dirname $0); for n in main_day rain cafe water; do timeout 300 node snd.js /tmp/claude-0/s/506499491324/scratchpad/v23/test /dev/shm/sound/A 20 $n; timeout 400 node snd.js /dev/shm/sound/j2/test /dev/shm/sound/B 45 $n; done; echo DONE1
for n in home square night_july main_eve; do timeout 300 node snd.js /tmp/claude-0/s/506499491324/scratchpad/v23/test /dev/shm/sound/A 20 $n; timeout 400 node snd.js /dev/shm/sound/j2/test /dev/shm/sound/B 45 $n; done; echo DONE2
