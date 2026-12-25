#!/bin/bash
T=/dev/shm/corner/t;B=${3:-a};for i in $(seq 1 ${2:-100});do grep -q "^END" $T/cmd/$B/$1.out 2>/dev/null&&break;sleep 1;done;cut -c1-900 $T/cmd/$B/$1.out 2>/dev/null
