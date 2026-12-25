#!/bin/bash
# bt.sh NAME DIR DATE HOUR WX COLS W : boot.js in the background + sheet
n=$1; rm -f /dev/shm/lamp/$n-*.png /dev/shm/lamp/$n.txt /dev/shm/lamp/$n.done; (setsid timeout 560 node boot.js $2 /dev/shm/lamp/$n $3 $4 $5 > /dev/shm/lamp/$n.txt 2>&1; python3 sheet.py /dev/shm/lamp/$n.jpg ${6:-8} ${7:-240} /dev/shm/lamp/$n-*.png; touch /dev/shm/lamp/$n.done) > /dev/null 2>&1 &
