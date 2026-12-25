#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/rooms
echo xx > t/w/q.sv; TAG= DIR=/dev/shm/rooms/j7/test IDLE=8 t/hotq.sh save14 l1 12 < /dev/shm/rooms/l1.txt > /dev/shm/rooms/l1.out 2>&1; cp t/w/q.log /dev/shm/rooms/l1.log; sleep 9
echo xx > t/w/q.sv; TAG= DIR=/dev/shm/rooms/j7/test IDLE=8 t/hotq.sh old l2 12 < /dev/shm/rooms/l2.txt > /dev/shm/rooms/l2.out 2>&1; cp t/w/q.log /dev/shm/rooms/l2.log
node t/dates.js /dev/shm/rooms/j7/test "2026-12-28|13|save14|snow|home,cafe;2027-04-20|17.5|b12|clear|home,fogwell^6;2027-07-20|14|new|clear|home,market" > /dev/shm/rooms/dates2.out 2>&1
