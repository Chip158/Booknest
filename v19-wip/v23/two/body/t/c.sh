#!/bin/bash
# c.sh PORT 'code' : one command for the lab
curl -s --noproxy '*' --max-time 115 -X POST --data-binary "$2" http://127.0.0.1:$1/
