#!/bin/bash
# q0.sh 'code' : one question to the open page
printf 'log(await ev(%s));' "$(node -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$1")" | curl -s --data-binary @- localhost:9482
