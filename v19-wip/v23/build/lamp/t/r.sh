#!/bin/bash
# r.sh NAME DIR DATE HOUR SC WX COLS W : lab + sheet
n=$1; rm -f /dev/shm/lamp/$n-*.png; timeout ${TMO:-108} node lab.js $2 /dev/shm/lamp/$n $3 $4 $5 $6 2>&1 | tail -${TAIL:-26}; python3 sheet.py /dev/shm/lamp/$n.jpg ${7:-4} ${8:-390} /dev/shm/lamp/$n-*.png && ls -la /dev/shm/lamp/$n.jpg
