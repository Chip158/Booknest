#!/bin/bash
# on.sh PORT DIR DATE HOUR SAVE DSF : start the lab in the background and wait for it
rm -f /dev/shm/town/lab-$1.log;cd $(dirname $0);setsid nohup node lab.js "$@" >/dev/shm/town/lab-$1.log 2>&1 & 
for i in $(seq 1 210);do grep -qE 'ready|FAIL' /dev/shm/town/lab-$1.log 2>/dev/null&&break;sleep .5;done;cat /dev/shm/town/lab-$1.log
