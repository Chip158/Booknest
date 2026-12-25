#!/bin/bash
cd $(dirname $0)
timeout 1800 node snd.js /dev/shm/sound/jS/test /dev/shm/sound/B 40 rain,main_day,cafe,water,square,night_july,home; echo DONEB
