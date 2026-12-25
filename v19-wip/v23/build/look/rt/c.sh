#!/bin/bash
# c.sh FILE|- : send js to the player
curl -s --max-time ${T:-105} --data-binary @$1 http://127.0.0.1:9731/
