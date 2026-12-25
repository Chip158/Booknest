#!/bin/bash
# bg.sh PORT OUT 'code' : a long command, the answer goes into a file
curl -s --noproxy '*' --max-time 900 -X POST --data-binary "$3" http://127.0.0.1:$1/ > $2; echo END >> $2
