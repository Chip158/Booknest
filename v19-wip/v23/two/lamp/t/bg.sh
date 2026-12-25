#!/bin/bash
# bg.sh NAME ... : r.sh in the background with its own long time limit, output in /dev/shm/lamp/NAME.txt ; w.sh NAME waits up to 100 s
n=$1; rm -f /dev/shm/lamp/$n.txt /dev/shm/lamp/$n.done; (TMO=${TMO:-560} setsid ./r.sh "$@" > /dev/shm/lamp/$n.txt 2>&1; touch /dev/shm/lamp/$n.done) > /dev/null 2>&1 &
