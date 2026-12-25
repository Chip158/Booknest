#!/bin/bash
for i in $(seq ${2:-100}); do [ -f /dev/shm/lamp/$1.done ] && break; sleep 1; done; [ -f /dev/shm/lamp/$1.done ] || echo STILL RUNNING; cat /dev/shm/lamp/$1.txt
