#!/bin/bash
cd $(dirname $0)
timeout 1800 node snd.js /dev/shm/sound/j5/test /dev/shm/sound/B 40 main_day,rain,cafe,water,home,square,night_july,main_eve; echo DONEB
