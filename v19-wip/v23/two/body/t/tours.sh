#!/bin/bash
cd $(dirname $0)
while read -r n d h wx;do timeout 280 curl -s --noproxy '*' -X POST --data-binary "await boot('$PWD/../../../../../../../../dev/shm/town/c/test'.replace(/.*dev.shm/,'/dev/shm'),'$d','$h','save14','2');$( [ -n "$wx" ] && echo "await wx('$wx');await step(120);")K.nm='tour';$(sed "s/sheet('tour',6,300)/sheet('tour-$n',6,300)/" tour.js)" http://127.0.0.1:7801/ > /dev/shm/town/tour-$n.txt;done <<X
jul 2027-07-20 20.6
oct 2026-10-20 18.6
snow 2026-12-22 13 snow
night 2026-12-24 19.5 snow
rain 2027-01-06 12 rain
X
echo done > /dev/shm/town/tours.done
