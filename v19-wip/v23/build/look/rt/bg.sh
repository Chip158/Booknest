#!/bin/bash
# bg.sh FILE OUT : send js to the player without holding the shell
setsid nohup curl -s --max-time 900 --data-binary @$1 http://127.0.0.1:9731/ > $2 2>&1 < /dev/null &
