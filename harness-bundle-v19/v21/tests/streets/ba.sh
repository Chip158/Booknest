#!/bin/bash
# ba.sh DIR PREFIX : the six BA cameras (one browser at a time)
D=$1;P=$2;W=/tmp/v21/streets/tests/walk.js
timeout 200 node $W $D ${P}1- 13 2026-12-22 'snow|-1,4.2,0'
timeout 200 node $W $D ${P}2- 13 2026-10-20 'fall|96,40,0,.25,10' 'fall2|-5,-86,0'
timeout 200 node $W $D ${P}3- 13 2027-04-20 'spring|10,3.5,1.57'
timeout 200 node $W $D ${P}4- 17 2026-12-22 'dusk|-46,4.2,1.57'
timeout 200 node $W $D ${P}5- 20 2026-10-20 "eval:__mocha.weather('rain')" 'wait:6000' 'rain|10,3.5,-1.57'
