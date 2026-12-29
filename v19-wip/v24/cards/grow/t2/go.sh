#!/bin/bash
# go.sh PORT NAME 'L entries' DIR
cd $(dirname $0); { echo "const DD='$4';"; echo "const L=[$3];"; cat pl.js; } | curl -s --max-time 6000 --data-binary @- http://127.0.0.1:$1/ > o_$2.txt
