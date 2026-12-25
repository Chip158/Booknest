#!/bin/bash
cd $(dirname $0); while pgrep -f "sound/A 20 cafe" >/dev/null; do sleep 1; done
timeout 900 node snd.js /tmp/claude-0/s/506499491324/scratchpad/v23/test /dev/shm/sound/A 20 water,home,square,night_july,main_eve; echo DONEA
