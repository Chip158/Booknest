#!/bin/bash
cd $(dirname $0);for i in $(seq 1 220);do [ -f o_$1.txt ]&&{ tail -c 3500 o_$1.txt;exit;};sleep .5;done;echo WAIT
